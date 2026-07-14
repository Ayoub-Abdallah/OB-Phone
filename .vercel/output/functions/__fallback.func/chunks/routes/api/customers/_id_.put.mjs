import { d as defineEventHandler, b as useDB, C as getRouterParam, x as readBody, c as createError, I as customers } from '../../../nitro/nitro.mjs';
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
      message: "Customer ID is required"
    });
  }
  await db.update(customers).set({
    name: body.name,
    email: body.email || null,
    phone: body.phone || null,
    address: body.address || null,
    city: body.city || null,
    notes: body.notes || null,
    creditLimit: body.creditLimit,
    isActive: body.isActive,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(customers.id, id));
  return { success: true };
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
