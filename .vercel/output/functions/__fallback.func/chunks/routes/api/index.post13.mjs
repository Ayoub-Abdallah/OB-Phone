import { d as defineEventHandler, b as useDB, x as readBody, r as generateId, t as taxes } from '../../nitro/nitro.mjs';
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

const index_post = defineEventHandler(async (event) => {
  var _a;
  const db = useDB();
  const body = await readBody(event);
  const id = generateId("tax");
  if (body.isDefault) {
    await db.update(taxes).set({ isDefault: false }).where(eq(taxes.isDefault, true));
  }
  await db.insert(taxes).values({
    id,
    name: body.name,
    rate: body.rate,
    isDefault: (_a = body.isDefault) != null ? _a : false
  });
  return { id };
});

export { index_post as default };
//# sourceMappingURL=index.post13.mjs.map
