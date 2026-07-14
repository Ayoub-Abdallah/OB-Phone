import { d as defineEventHandler, B as getUserSession, c as createError, b as useDB, q as users } from '../../nitro/nitro.mjs';
import { desc } from 'drizzle-orm';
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

const index_get = defineEventHandler(async (event) => {
  const session = await getUserSession(event);
  if (!session.user) {
    throw createError({
      statusCode: 401,
      message: "Not authenticated"
    });
  }
  if (session.user.role !== "admin") {
    throw createError({
      statusCode: 403,
      message: "Only administrators can manage users"
    });
  }
  const db = useDB();
  const allUsers = await db.select({
    id: users.id,
    email: users.email,
    name: users.name,
    role: users.role,
    isActive: users.isActive,
    createdAt: users.createdAt
  }).from(users).orderBy(desc(users.createdAt));
  return allUsers;
});

export { index_get as default };
//# sourceMappingURL=index.get15.mjs.map
