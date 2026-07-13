import { eq } from 'drizzle-orm';
import { encryptSecret } from '../../utils/crypto';
import { invalidateStorageCache, normalizeEndpoint } from '../../utils/storage';

/**
 * Admin-only (enforced in server middleware): save Cloudflare R2 credentials.
 * The secret access key is write-only: it is encrypted at rest (AES-GCM with
 * an app secret from env) and never returned by any endpoint. Sending an
 * empty secret keeps the stored one; sending null clears it.
 */
export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const db = useDB();

  const updates: Record<string, unknown> = {
    r2AccountId: body.accountId?.trim() || null,
    r2AccessKeyId: body.accessKeyId?.trim() || null,
    r2Bucket: body.bucket?.trim() || null,
    r2Endpoint: body.endpoint
      ? normalizeEndpoint(body.endpoint, body.bucket?.trim())
      : null,
    r2PublicUrl: body.publicUrl?.trim().replace(/\/+$/, '') || null,
    updatedAt: new Date(),
  };

  if (body.secretAccessKey === null) {
    updates.r2SecretEnc = null;
  } else if (typeof body.secretAccessKey === 'string' && body.secretAccessKey.trim()) {
    updates.r2SecretEnc = await encryptSecret(body.secretAccessKey.trim());
  }
  // empty string / undefined -> keep the existing secret

  await db.update(tables.settings).set(updates).where(eq(tables.settings.id, 1));
  invalidateStorageCache();

  return { success: true };
});
