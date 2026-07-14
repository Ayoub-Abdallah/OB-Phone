import { d as defineEventHandler, F as readFormData, b as useDB, G as storeSiteAsset, c as createError, $ as settings } from '../../../nitro/nitro.mjs';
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

const branding_post = defineEventHandler(async (event) => {
  var _a, _b, _c;
  const form = await readFormData(event);
  const db = useDB();
  const updates = { updatedAt: /* @__PURE__ */ new Date() };
  const logo = form.get("logo");
  if (logo instanceof File) {
    const stored = await storeSiteAsset({
      scope: "branding",
      data: logo,
      filename: logo.name,
      mimeType: logo.type
    });
    updates.logoUrl = stored.url;
  }
  const favicon = form.get("favicon");
  if (favicon instanceof File) {
    const stored = await storeSiteAsset({
      scope: "branding",
      data: favicon,
      filename: favicon.name || "favicon.png",
      mimeType: favicon.type || "image/png"
    });
    updates.faviconUrl = stored.url;
  }
  const ogImage = form.get("ogImage");
  if (ogImage instanceof File) {
    const stored = await storeSiteAsset({
      scope: "branding",
      data: ogImage,
      filename: ogImage.name || "og-image.png",
      mimeType: ogImage.type || "image/png"
    });
    updates.ogImageUrl = stored.url;
  }
  if (Object.keys(updates).length === 1) {
    throw createError({ statusCode: 400, message: "No branding files provided" });
  }
  await db.update(settings).set(updates).where(eq(settings.id, 1));
  return {
    logoUrl: (_a = updates.logoUrl) != null ? _a : null,
    faviconUrl: (_b = updates.faviconUrl) != null ? _b : null,
    ogImageUrl: (_c = updates.ogImageUrl) != null ? _c : null
  };
});

export { branding_post as default };
//# sourceMappingURL=branding.post.mjs.map
