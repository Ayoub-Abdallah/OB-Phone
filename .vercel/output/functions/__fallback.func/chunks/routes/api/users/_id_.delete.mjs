import { d as defineEventHandler, B as getUserSession, c as createError, b as useDB, C as getRouterParam, q as users } from '../../../nitro/nitro.mjs';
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

const _id__delete = defineEventHandler(async (event) => {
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
      message: "Only administrators can delete users"
    });
  }
  const db = useDB();
  const id = getRouterParam(event, "id");
  if (!id) {
    throw createError({
      statusCode: 400,
      message: "User ID is required"
    });
  }
  if (id === session.user.id) {
    throw createError({
      statusCode: 403,
      message: "You cannot delete your own account"
    });
  }
  const existingUser = await db.select().from(users).where(eq(users.id, id)).get();
  if (!existingUser) {
    throw createError({
      statusCode: 404,
      message: "User not found"
    });
  }
  await db.delete(users).where(eq(users.id, id));
  return { success: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
