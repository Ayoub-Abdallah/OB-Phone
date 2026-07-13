import { asc, eq } from 'drizzle-orm';
import { mediaAssets } from '../database/schema';
import type { MediaAsset } from '../database/schema';

export const IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
  'image/svg+xml',
];
export const DOCUMENT_MIME_TYPES = ['application/pdf'];

export const MAX_IMAGE_SIZE = 8 * 1024 * 1024; // 8 MB
export const MAX_DOCUMENT_SIZE = 25 * 1024 * 1024; // 25 MB

export function mediaKindForMime(mime: string): 'image' | 'document' | null {
  if (IMAGE_MIME_TYPES.includes(mime)) return 'image';
  if (DOCUMENT_MIME_TYPES.includes(mime)) return 'document';
  return null;
}

function sanitizeFilename(name: string): string {
  const dot = name.lastIndexOf('.');
  const base = (dot > 0 ? name.slice(0, dot) : name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'file';
  const ext = dot > 0 ? name.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, '') : '';
  return ext ? `${base}.${ext}` : base;
}

/**
 * Store a file in blob storage (R2 in production, local disk in dev) and
 * record it as a media asset of the product. Returns the created row.
 */
export async function storeProductMedia(opts: {
  productId: string;
  data: Blob | ArrayBuffer;
  filename: string;
  mimeType: string;
  alt?: string;
  sortOrder?: number;
  /** Optional small variant (generated client-side) used by product cards */
  thumb?: Blob;
}): Promise<MediaAsset> {
  const kind = mediaKindForMime(opts.mimeType);
  if (!kind) {
    throw createError({
      statusCode: 415,
      message: `Unsupported file type: ${opts.mimeType}. Allowed: images (jpeg, png, webp, gif, avif) and PDF.`,
    });
  }

  const blob = opts.data instanceof Blob
    ? opts.data
    : new Blob([opts.data], { type: opts.mimeType });

  const maxSize = kind === 'image' ? MAX_IMAGE_SIZE : MAX_DOCUMENT_SIZE;
  if (blob.size > maxSize) {
    throw createError({
      statusCode: 413,
      message: `File too large (${Math.round(blob.size / 1024 / 1024)} MB). Max ${Math.round(maxSize / 1024 / 1024)} MB.`,
    });
  }

  const safeName = sanitizeFilename(opts.filename);
  const uid = crypto.randomUUID().slice(0, 8);
  const pathname = `products/${opts.productId}/${uid}-${safeName}`;

  // Active storage driver: in-app R2 credentials, or NuxtHub blob fallback
  await storagePut(pathname, blob, opts.mimeType);

  let thumbPathname: string | null = null;
  if (opts.thumb && kind === 'image' && opts.thumb.size > 0) {
    thumbPathname = `products/${opts.productId}/${uid}-thumb-${safeName}`;
    await storagePut(thumbPathname, opts.thumb, opts.thumb.type || opts.mimeType);
  }

  const db = useDB();

  let sortOrder = opts.sortOrder;
  if (sortOrder === undefined) {
    const existing = await db
      .select({ sortOrder: mediaAssets.sortOrder })
      .from(mediaAssets)
      .where(eq(mediaAssets.productId, opts.productId))
      .orderBy(asc(mediaAssets.sortOrder));
    sortOrder = existing.length > 0
      ? Math.max(...existing.map((m) => m.sortOrder ?? 0)) + 1
      : 0;
  }

  const [asset] = await db
    .insert(mediaAssets)
    .values({
      id: generateId('media'),
      productId: opts.productId,
      kind,
      pathname,
      url: `/media/${pathname}`,
      thumbPathname,
      thumbUrl: thumbPathname ? `/media/${thumbPathname}` : null,
      filename: opts.filename,
      mimeType: opts.mimeType,
      size: blob.size,
      alt: opts.alt,
      sortOrder,
    })
    .returning();

  return asset!;
}

/** Delete a media asset row and its blob object. */
export async function deleteProductMedia(asset: MediaAsset): Promise<void> {
  const db = useDB();
  await db.delete(mediaAssets).where(eq(mediaAssets.id, asset.id));
  try {
    await storageDelete(asset.pathname);
    if (asset.thumbPathname) await storageDelete(asset.thumbPathname);
  } catch {
    // Object already gone; the DB row removal is what matters
  }
}

/**
 * Store a standalone site asset (logo, favicon, banner image) outside any
 * product. Returns its pathname and serving URL.
 */
export async function storeSiteAsset(opts: {
  scope: 'branding' | 'banner';
  data: Blob | ArrayBuffer;
  filename: string;
  mimeType: string;
}): Promise<{ pathname: string; url: string }> {
  if (!IMAGE_MIME_TYPES.includes(opts.mimeType) && opts.mimeType !== 'image/x-icon') {
    throw createError({
      statusCode: 415,
      message: `Unsupported image type: ${opts.mimeType}`,
    });
  }
  const blob = opts.data instanceof Blob
    ? opts.data
    : new Blob([opts.data], { type: opts.mimeType });
  if (blob.size > MAX_IMAGE_SIZE) {
    throw createError({ statusCode: 413, message: 'Image too large (max 8 MB)' });
  }

  const safeName = sanitizeFilename(opts.filename);
  const pathname = `${opts.scope}/${crypto.randomUUID().slice(0, 8)}-${safeName}`;
  await storagePut(pathname, blob, opts.mimeType);
  return { pathname, url: `/media/${pathname}` };
}
