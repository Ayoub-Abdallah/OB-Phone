import { d as defineEventHandler, F as readFormData, c as createError, G as storeSiteAsset } from '../../../nitro/nitro.mjs';
import 'aws4fetch';
import 'drizzle-orm';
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

const siteAsset_post = defineEventHandler(async (event) => {
  const form = await readFormData(event);
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    throw createError({ statusCode: 400, message: "No file provided" });
  }
  const stored = await storeSiteAsset({
    scope: "branding",
    data: file,
    filename: file.name,
    mimeType: file.type
  });
  return { url: stored.url, pathname: stored.pathname };
});

export { siteAsset_post as default };
//# sourceMappingURL=site-asset.post.mjs.map
