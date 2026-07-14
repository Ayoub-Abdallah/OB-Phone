import { d as defineEventHandler, b as useDB, x as readBody, $ as settings } from '../../nitro/nitro.mjs';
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

const index_post = defineEventHandler(async (event) => {
  const db = useDB();
  const body = await readBody(event);
  const {
    r2AccountId,
    r2AccessKeyId,
    r2SecretEnc,
    r2Bucket,
    r2Endpoint,
    r2PublicUrl,
    r2HasSecret,
    id,
    ...safeBody
  } = body || {};
  const [updatedSettings] = await db.update(settings).set({
    ...safeBody,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(settings.id, 1)).returning();
  const { r2SecretEnc: _secret, ...rest } = updatedSettings;
  return rest;
});

export { index_post as default };
//# sourceMappingURL=index.post11.mjs.map
