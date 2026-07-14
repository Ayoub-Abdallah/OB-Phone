import { d as defineEventHandler, b as useDB, o as hashPassword, q as users } from '../../nitro/nitro.mjs';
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

const __reset = defineEventHandler(async (event) => {
  const db = useDB();
  const passwordHash = await hashPassword("12345678");
  await db.update(users).set({ passwordHash }).where(eq(users.email, "ayoubabdallah.dev@gmail.com"));
  return { success: true };
});

export { __reset as default };
//# sourceMappingURL=__reset.mjs.map
