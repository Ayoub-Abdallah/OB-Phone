import { d as defineEventHandler, C as getRouterParam, F as readFormData, b as useDB, D as bannerSlides, c as createError, G as storeSiteAsset, E as storageDelete } from '../../../nitro/nitro.mjs';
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

const _id__put = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const form = await readFormData(event);
  const db = useDB();
  const slide = await db.query.bannerSlides.findFirst({
    where: eq(bannerSlides.id, id)
  });
  if (!slide) {
    throw createError({ statusCode: 404, message: "Slide not found" });
  }
  const updates = { updatedAt: /* @__PURE__ */ new Date() };
  const image = form.get("image");
  if (image instanceof File && image.size > 0) {
    const stored = await storeSiteAsset({
      scope: "banner",
      data: image,
      filename: image.name,
      mimeType: image.type
    });
    updates.imagePathname = stored.pathname;
    updates.imageUrl = stored.url;
    if (slide.imagePathname) {
      try {
        await storageDelete(slide.imagePathname);
      } catch {
      }
    }
  }
  for (const key of ["headline", "subheadline", "cta1Label", "cta1Url", "cta2Label", "cta2Url"]) {
    const v = form.get(key);
    if (typeof v === "string") updates[key] = v.trim().slice(0, 300) || null;
  }
  const VALID_POSITIONS = ["top-start", "top-center", "top-end", "middle-start", "middle-center", "middle-end", "bottom-start", "bottom-center", "bottom-end", "start", "center", "end"];
  const position = form.get("textPosition");
  if (typeof position === "string" && VALID_POSITIONS.includes(position)) {
    updates.textPosition = position;
  }
  const external = form.get("cta2External");
  if (typeof external === "string") updates.cta2External = external === "true";
  const active = form.get("active");
  if (typeof active === "string") updates.active = active === "true";
  await db.update(bannerSlides).set(updates).where(eq(bannerSlides.id, id));
  return db.query.bannerSlides.findFirst({ where: eq(bannerSlides.id, id) });
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
