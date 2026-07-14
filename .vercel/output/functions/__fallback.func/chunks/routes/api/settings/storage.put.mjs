import { d as defineEventHandler, x as readBody, b as useDB, a2 as normalizeEndpoint, a3 as encryptSecret, $ as settings, a4 as invalidateStorageCache } from '../../../nitro/nitro.mjs';
import { eq } from 'drizzle-orm';
import 'aws4fetch';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
import 'node:crypto';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'vue-router';
import 'drizzle-orm/d1';
import 'drizzle-orm/sqlite-proxy';
import 'drizzle-orm/sqlite-core';
import '@iconify/utils';
import 'consola';

const storage_put = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e;
  const body = await readBody(event);
  const db = useDB();
  const updates = {
    r2AccountId: ((_a = body.accountId) == null ? void 0 : _a.trim()) || null,
    r2AccessKeyId: ((_b = body.accessKeyId) == null ? void 0 : _b.trim()) || null,
    r2Bucket: ((_c = body.bucket) == null ? void 0 : _c.trim()) || null,
    r2Endpoint: body.endpoint ? normalizeEndpoint(body.endpoint, (_d = body.bucket) == null ? void 0 : _d.trim()) : null,
    r2PublicUrl: ((_e = body.publicUrl) == null ? void 0 : _e.trim().replace(/\/+$/, "")) || null,
    updatedAt: /* @__PURE__ */ new Date()
  };
  if (body.secretAccessKey === null) {
    updates.r2SecretEnc = null;
  } else if (typeof body.secretAccessKey === "string" && body.secretAccessKey.trim()) {
    updates.r2SecretEnc = await encryptSecret(body.secretAccessKey.trim());
  }
  await db.update(settings).set(updates).where(eq(settings.id, 1));
  invalidateStorageCache();
  return { success: true };
});

export { storage_put as default };
//# sourceMappingURL=storage.put.mjs.map
