import { d as defineEventHandler, C as getRouterParam, b as useDB, D as bannerSlides, c as createError, E as storageDelete } from '../../../nitro/nitro.mjs';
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

const _id__delete = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const db = useDB();
  const slide = await db.query.bannerSlides.findFirst({
    where: eq(bannerSlides.id, id)
  });
  if (!slide) {
    throw createError({ statusCode: 404, message: "Slide not found" });
  }
  await db.delete(bannerSlides).where(eq(bannerSlides.id, id));
  if (slide.imagePathname) {
    try {
      await storageDelete(slide.imagePathname);
    } catch {
    }
  }
  return { success: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
