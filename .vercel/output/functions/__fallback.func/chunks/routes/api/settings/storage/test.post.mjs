import { d as defineEventHandler, x as readBody, b as useDB, $ as settings, a5 as decryptSecret, a2 as normalizeEndpoint, a6 as storagePut, a7 as storageGet, E as storageDelete } from '../../../../nitro/nitro.mjs';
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

const test_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e;
  const body = await readBody(event);
  const db = useDB();
  const row = await db.query.settings.findFirst({
    where: eq(settings.id, 1)
  });
  let secret = ((_a = body.secretAccessKey) == null ? void 0 : _a.trim()) || void 0;
  if (!secret && (row == null ? void 0 : row.r2SecretEnc)) {
    try {
      secret = await decryptSecret(row.r2SecretEnc);
    } catch {
      return {
        success: false,
        step: "decrypt",
        error: "Stored secret could not be decrypted (app secret changed?). Re-enter the secret access key."
      };
    }
  }
  const accountId = ((_b = body.accountId) == null ? void 0 : _b.trim()) || (row == null ? void 0 : row.r2AccountId) || "";
  const accessKeyId = ((_c = body.accessKeyId) == null ? void 0 : _c.trim()) || (row == null ? void 0 : row.r2AccessKeyId) || "";
  const bucket = ((_d = body.bucket) == null ? void 0 : _d.trim()) || (row == null ? void 0 : row.r2Bucket) || "";
  const rawEndpoint = ((_e = body.endpoint) == null ? void 0 : _e.trim()) || (row == null ? void 0 : row.r2Endpoint) || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : "");
  if (!accessKeyId || !secret || !bucket || !rawEndpoint) {
    return {
      success: false,
      step: "config",
      error: "Missing values: access key ID, secret access key, bucket and endpoint are all required."
    };
  }
  const config = {
    driver: "s3",
    accountId,
    accessKeyId,
    secretAccessKey: secret,
    bucket,
    endpoint: normalizeEndpoint(rawEndpoint, bucket)
  };
  const pathname = `__connection-test/${crypto.randomUUID().slice(0, 8)}.txt`;
  const payload = `atlas storage test ${(/* @__PURE__ */ new Date()).toISOString()}`;
  try {
    await storagePut(pathname, new TextEncoder().encode(payload).buffer, "text/plain", config);
  } catch (e) {
    return { success: false, step: "putObject", error: String((e == null ? void 0 : e.message) || e) };
  }
  try {
    const got = await storageGet(pathname, config);
    if (!got) {
      return { success: false, step: "getObject", error: "Object was written but could not be read back." };
    }
  } catch (e) {
    return { success: false, step: "getObject", error: String((e == null ? void 0 : e.message) || e) };
  }
  try {
    await storageDelete(pathname, config);
  } catch (e) {
    return { success: false, step: "deleteObject", error: String((e == null ? void 0 : e.message) || e) };
  }
  return { success: true, endpoint: config.endpoint, bucket };
});

export { test_post as default };
//# sourceMappingURL=test.post.mjs.map
