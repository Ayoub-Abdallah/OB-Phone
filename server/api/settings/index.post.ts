import { eq } from 'drizzle-orm';
import { settings } from '~~/server/database/schema';

export default defineEventHandler(async (event) => {
  const db = useDB();
  const body = await readBody(event);

  // R2 credentials only change through /api/settings/storage (admin-only,
  // handles encryption); never through the generic settings write.
  const {
    r2AccountId, r2AccessKeyId, r2SecretEnc, r2Bucket, r2Endpoint,
    r2PublicUrl, r2HasSecret, id,
    ...safeBody
  } = body || {};

  // Update settings (ID 1)
  const [updatedSettings] = await db.update(settings)
    .set({
      ...safeBody,
      updatedAt: new Date(),
    })
    .where(eq(settings.id, 1))
    .returning();

  const { r2SecretEnc: _secret, ...rest } = updatedSettings!;
  return rest;
});
