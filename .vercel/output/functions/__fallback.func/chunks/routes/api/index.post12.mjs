import { d as defineEventHandler, b as useDB, x as readBody, r as generateId, j as suppliers } from '../../nitro/nitro.mjs';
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
  const id = generateId("supp");
  await db.insert(suppliers).values({
    id,
    name: body.name,
    email: body.email || null,
    phone: body.phone || null,
    address: body.address || null,
    city: body.city || null,
    postalCode: body.postalCode || null,
    country: body.country || "France",
    notes: body.notes || null,
    isActive: true
  });
  return { id };
});

export { index_post as default };
//# sourceMappingURL=index.post12.mjs.map
