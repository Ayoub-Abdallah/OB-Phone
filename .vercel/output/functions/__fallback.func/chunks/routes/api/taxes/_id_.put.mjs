import { d as defineEventHandler, b as useDB, C as getRouterParam, x as readBody, c as createError, t as taxes } from '../../../nitro/nitro.mjs';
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
  var _a;
  const db = useDB();
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  if (!id) {
    throw createError({ statusCode: 400, message: "Tax ID is required" });
  }
  if (body.isDefault) {
    await db.update(taxes).set({ isDefault: false }).where(eq(taxes.isDefault, true));
  }
  await db.update(taxes).set({
    name: body.name,
    rate: body.rate,
    isDefault: (_a = body.isDefault) != null ? _a : false,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(taxes.id, id));
  return { success: true };
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
