import { d as defineEventHandler, C as getRouterParam, x as readBody, c as createError, b as useDB, S as mediaAssets } from '../../../../../nitro/nitro.mjs';
import { and, eq } from 'drizzle-orm';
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
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  const orderedIds = Array.isArray(body == null ? void 0 : body.orderedIds) ? body.orderedIds : [];
  if (orderedIds.length === 0) {
    throw createError({ statusCode: 400, message: "orderedIds is required" });
  }
  const db = useDB();
  for (let i = 0; i < orderedIds.length; i++) {
    await db.update(mediaAssets).set({ sortOrder: i }).where(
      and(
        eq(mediaAssets.id, orderedIds[i]),
        eq(mediaAssets.productId, id)
      )
    );
  }
  return { success: true };
});

export { reorder_put as default };
//# sourceMappingURL=reorder.put.mjs.map
