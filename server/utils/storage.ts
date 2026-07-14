import { AwsClient } from 'aws4fetch';
import { eq } from 'drizzle-orm';
import { settings } from '../database/schema';
import { decryptSecret } from './crypto';

/**
 * Media storage driver. Two backends:
 *
 * 1. Cloudflare R2 via its S3 API (aws4fetch SigV4) when credentials are
 *    configured in Settings → Storage (or R2_* env vars).
 * 2. NuxtHub blob otherwise: local disk in dev, the bound R2 bucket in
 *    production. This is the zero-config fallback.
 *
 * All uploads (products, banner, logo, PDFs) go through this module.
 */

export interface StorageConfig {
  driver: 's3' | 'blob';
  accountId?: string;
  accessKeyId?: string;
  secretAccessKey?: string;
  bucket?: string;
  endpoint?: string;
  publicUrl?: string | null;
}

let cached: { config: StorageConfig; at: number } | null = null;
const CACHE_TTL = 30_000;

/** Strip a trailing /<bucket> (people paste bucket-style URLs) and slashes. */
export function normalizeEndpoint(endpoint: string, bucket?: string): string {
  let url = endpoint.trim().replace(/\/+$/, '');
  if (bucket && url.toLowerCase().endsWith(`/${bucket.toLowerCase()}`)) {
    url = url.slice(0, -(bucket.length + 1));
  }
  return url;
}

export function invalidateStorageCache() {
  cached = null;
}

export async function resolveStorageConfig(): Promise<StorageConfig> {
  if (cached && Date.now() - cached.at < CACHE_TTL) return cached.config;

  const db = useDB();
  const row = await db.query.settings.findFirst({ where: eq(settings.id, 1) });

  const accountId = row?.r2AccountId || process.env.R2_ACCOUNT_ID;
  const accessKeyId = row?.r2AccessKeyId || process.env.R2_ACCESS_KEY_ID;
  const bucket = row?.r2Bucket || process.env.R2_BUCKET;
  let secretAccessKey: string | undefined;
  if (row?.r2SecretEnc) {
    try {
      secretAccessKey = await decryptSecret(row.r2SecretEnc);
    } catch {
      secretAccessKey = undefined; // wrong app secret; fall back to blob
    }
  }
  if (!secretAccessKey) secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;

  const publicUrl =
    (row?.r2PublicUrl || process.env.R2_PUBLIC_URL)?.replace(/\/+$/, '') || null;

  let config: StorageConfig;
  if (accessKeyId && secretAccessKey && bucket && (accountId || row?.r2Endpoint)) {
    const endpoint = normalizeEndpoint(
      row?.r2Endpoint || `https://${accountId}.r2.cloudflarestorage.com`,
      bucket
    );
    config = {
      driver: 's3',
      accountId,
      accessKeyId,
      secretAccessKey,
      bucket,
      endpoint,
      publicUrl,
    };
  } else {
    config = { driver: 'blob', publicUrl };
  }

  cached = { config, at: Date.now() };
  return config;
}

/**
 * The NuxtHub blob binding only exists inside the Cloudflare runtime. On any
 * other host (Vercel, Node) R2 credentials must be configured, otherwise
 * there is nowhere to put the file — say so plainly instead of throwing an
 * opaque "hubBlob is not defined".
 */
function requireBlob() {
  if (typeof hubBlob !== 'function') {
    throw createError({
      statusCode: 500,
      message:
        'No media storage available: this host has no Cloudflare blob binding. Configure Cloudflare R2 credentials in Settings → Storage.',
    });
  }
  return hubBlob();
}

function s3Client(config: StorageConfig): AwsClient {
  return new AwsClient({
    accessKeyId: config.accessKeyId!,
    secretAccessKey: config.secretAccessKey!,
    service: 's3',
    region: 'auto',
  });
}

function s3ObjectUrl(config: StorageConfig, pathname: string): string {
  const key = pathname.split('/').map(encodeURIComponent).join('/');
  return `${config.endpoint}/${config.bucket}/${key}`;
}

export async function storagePut(
  pathname: string,
  data: Blob | ArrayBuffer,
  contentType: string,
  configOverride?: StorageConfig
): Promise<void> {
  const config = configOverride || (await resolveStorageConfig());
  if (config.driver === 's3') {
    const body = data instanceof Blob ? await data.arrayBuffer() : data;
    const res = await s3Client(config).fetch(s3ObjectUrl(config, pathname), {
      method: 'PUT',
      body,
      headers: { 'Content-Type': contentType },
    });
    if (!res.ok) {
      throw new Error(`R2 putObject failed: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
    }
    return;
  }
  await requireBlob().put(pathname, data instanceof Blob ? data : new Blob([data], { type: contentType }), {
    contentType,
    addRandomSuffix: false,
  });
}

export async function storageGet(
  pathname: string,
  configOverride?: StorageConfig
): Promise<{ body: ReadableStream; contentType: string } | null> {
  const config = configOverride || (await resolveStorageConfig());
  if (config.driver === 's3') {
    const res = await s3Client(config).fetch(s3ObjectUrl(config, pathname));
    if (res.status === 404) return null;
    if (!res.ok) {
      throw new Error(`R2 getObject failed: HTTP ${res.status}`);
    }
    return {
      body: res.body!,
      contentType: res.headers.get('content-type') || 'application/octet-stream',
    };
  }
  const blob = await requireBlob().get(pathname);
  if (!blob) return null;
  // A web ReadableStream: h3 streams it as-is (a raw ArrayBuffer would be
  // JSON-serialized into "{}")
  return { body: blob.stream(), contentType: blob.type || 'application/octet-stream' };
}

export async function storageDelete(
  pathname: string,
  configOverride?: StorageConfig
): Promise<void> {
  const config = configOverride || (await resolveStorageConfig());
  if (config.driver === 's3') {
    const res = await s3Client(config).fetch(s3ObjectUrl(config, pathname), {
      method: 'DELETE',
    });
    if (!res.ok && res.status !== 404) {
      throw new Error(`R2 deleteObject failed: HTTP ${res.status}`);
    }
    return;
  }
  await requireBlob().del(pathname);
}

/**
 * Public URL for a stored object. When a CDN public base URL is configured
 * the asset is served straight from Cloudflare; otherwise through /media/*.
 */
export async function storagePublicUrl(pathname: string): Promise<string> {
  const config = await resolveStorageConfig();
  return config.publicUrl ? `${config.publicUrl}/${pathname}` : `/media/${pathname}`;
}

/** Map a stored /media/<pathname> URL to the configured CDN base, if any. */
export function rewriteMediaUrl(url: string | null | undefined, publicBase: string | null): string | null {
  if (!url) return null;
  if (!publicBase || !url.startsWith('/media/')) return url;
  return `${publicBase}/${url.slice('/media/'.length)}`;
}
