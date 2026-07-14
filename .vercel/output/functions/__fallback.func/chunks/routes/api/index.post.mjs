import { d as defineEventHandler, F as readFormData, b as useDB, G as storeSiteAsset, D as bannerSlides, r as generateId } from '../../nitro/nitro.mjs';
import { asc } from 'drizzle-orm';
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
  const form = await readFormData(event);
  const db = useDB();
  let imagePathname = null;
  let imageUrl = null;
  const image = form.get("image");
  if (image instanceof File && image.size > 0) {
    const stored = await storeSiteAsset({
      scope: "banner",
      data: image,
      filename: image.name,
      mimeType: image.type
    });
    imagePathname = stored.pathname;
    imageUrl = stored.url;
  }
  const existing = await db.query.bannerSlides.findMany({
    orderBy: [asc(bannerSlides.sortOrder)]
  });
  const sortOrder = existing.length > 0 ? Math.max(...existing.map((s) => {
    var _a;
    return (_a = s.sortOrder) != null ? _a : 0;
  })) + 1 : 0;
  const str = (key) => {
    const v = form.get(key);
    return typeof v === "string" && v.trim() ? v.trim().slice(0, 300) : null;
  };
  const VALID_POSITIONS = ["top-start", "top-center", "top-end", "middle-start", "middle-center", "middle-end", "bottom-start", "bottom-center", "bottom-end", "start", "center", "end"];
  const position = str("textPosition");
  const id = generateId("slide");
  await db.insert(bannerSlides).values({
    id,
    imagePathname,
    imageUrl,
    headline: str("headline"),
    subheadline: str("subheadline"),
    textPosition: VALID_POSITIONS.includes(position || "") ? position : "middle-center",
    cta1Label: str("cta1Label"),
    cta1Url: str("cta1Url") || "/shop",
    cta2Label: str("cta2Label"),
    cta2Url: str("cta2Url"),
    cta2External: form.get("cta2External") === "true",
    sortOrder,
    active: true
  });
  return db.query.bannerSlides.findFirst({
    where: (slides, { eq }) => eq(slides.id, id)
  });
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
