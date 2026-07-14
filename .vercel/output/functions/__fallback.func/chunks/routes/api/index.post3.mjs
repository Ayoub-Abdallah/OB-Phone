import { d as defineEventHandler, b as useDB, x as readBody, c as createError, r as generateId, I as customers } from '../../nitro/nitro.mjs';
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

const index_post = defineEventHandler(async (event) => {
  const db = useDB();
  const body = await readBody(event);
  if (!body.name) {
    throw createError({
      statusCode: 400,
      message: "Customer name is required"
    });
  }
  const id = generateId("cust");
  await db.insert(customers).values({
    id,
    name: body.name,
    email: body.email || null,
    phone: body.phone || null,
    address: body.address || null,
    city: body.city || null,
    notes: body.notes || null,
    creditLimit: body.creditLimit || 0,
    currentBalance: 0,
    isActive: true
  });
  return { id };
});

export { index_post as default };
//# sourceMappingURL=index.post3.mjs.map
