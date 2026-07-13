import { eq } from 'drizzle-orm';
import { decryptSecret } from '../../../utils/crypto';
import {
  normalizeEndpoint,
  storageDelete,
  storageGet,
  storagePut,
  type StorageConfig,
} from '../../../utils/storage';

/**
 * Admin-only: verify R2 credentials with a real putObject + getObject +
 * deleteObject round trip. Accepts draft credentials from the form so the
 * admin can test before saving; a blank secret falls back to the stored one.
 */
export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const db = useDB();
  const row = await db.query.settings.findFirst({
    where: eq(tables.settings.id, 1),
  });

  let secret: string | undefined = body.secretAccessKey?.trim() || undefined;
  if (!secret && row?.r2SecretEnc) {
    try {
      secret = await decryptSecret(row.r2SecretEnc);
    } catch {
      return {
        success: false,
        step: 'decrypt',
        error: 'Stored secret could not be decrypted (app secret changed?). Re-enter the secret access key.',
      };
    }
  }

  const accountId = body.accountId?.trim() || row?.r2AccountId || '';
  const accessKeyId = body.accessKeyId?.trim() || row?.r2AccessKeyId || '';
  const bucket = body.bucket?.trim() || row?.r2Bucket || '';
  const rawEndpoint =
    body.endpoint?.trim() ||
    row?.r2Endpoint ||
    (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '');

  if (!accessKeyId || !secret || !bucket || !rawEndpoint) {
    return {
      success: false,
      step: 'config',
      error: 'Missing values: access key ID, secret access key, bucket and endpoint are all required.',
    };
  }

  const config: StorageConfig = {
    driver: 's3',
    accountId,
    accessKeyId,
    secretAccessKey: secret,
    bucket,
    endpoint: normalizeEndpoint(rawEndpoint, bucket),
  };

  const pathname = `__connection-test/${crypto.randomUUID().slice(0, 8)}.txt`;
  const payload = `atlas storage test ${new Date().toISOString()}`;

  try {
    await storagePut(pathname, new TextEncoder().encode(payload).buffer as ArrayBuffer, 'text/plain', config);
  } catch (e: any) {
    return { success: false, step: 'putObject', error: String(e?.message || e) };
  }

  try {
    const got = await storageGet(pathname, config);
    if (!got) {
      return { success: false, step: 'getObject', error: 'Object was written but could not be read back.' };
    }
  } catch (e: any) {
    return { success: false, step: 'getObject', error: String(e?.message || e) };
  }

  try {
    await storageDelete(pathname, config);
  } catch (e: any) {
    return { success: false, step: 'deleteObject', error: String(e?.message || e) };
  }

  return { success: true, endpoint: config.endpoint, bucket };
});
