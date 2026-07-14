import { d as defineEventHandler, x as readBody, c as createError, b as useDB, D as bannerSlides } from '../../../nitro/nitro.mjs';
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

const reorder_put = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const orderedIds = Array.isArray(body == null ? void 0 : body.orderedIds) ? body.orderedIds : [];
  if (orderedIds.length === 0) {
    throw createError({ statusCode: 400, message: "orderedIds is required" });
  }
  const db = useDB();
  for (let i = 0; i < orderedIds.length; i++) {
    await db.update(bannerSlides).set({ sortOrder: i, updatedAt: /* @__PURE__ */ new Date() }).where(eq(bannerSlides.id, orderedIds[i]));
  }
  return { success: true };
});

export { reorder_put as default };
//# sourceMappingURL=reorder.put.mjs.map
