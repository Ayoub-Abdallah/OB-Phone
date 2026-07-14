import { d as defineEventHandler, b as useDB, C as getRouterParam, x as readBody, c as createError, M as expenseCategories } from '../../../../nitro/nitro.mjs';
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
  const db = useDB();
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Category ID is required"
    });
  }
  await db.update(expenseCategories).set({
    name: body.name,
    description: body.description || null,
    color: body.color,
    isActive: body.isActive,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(expenseCategories.id, id));
  return { success: true };
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
