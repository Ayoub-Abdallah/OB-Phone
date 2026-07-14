import { d as defineEventHandler, b as useDB, x as readBody, c as createError, n as ensureOwnerUser, q as users, y as verifyPassword, z as setUserSession } from '../../../nitro/nitro.mjs';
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

const login_post = defineEventHandler(async (event) => {
  var _a;
  const db = useDB();
  const body = await readBody(event);
  if (!body.email || !body.password) {
    throw createError({
      statusCode: 400,
      message: "Email and password are required"
    });
  }
  if (body.email.toLowerCase().trim() === ((_a = process.env.OWNER_EMAIL) == null ? void 0 : _a.toLowerCase().trim())) {
    await ensureOwnerUser();
  }
  const user = await db.select().from(users).where(
    and(
      eq(users.email, body.email.toLowerCase().trim()),
      eq(users.isActive, true)
    )
  ).get();
  if (!user) {
    throw createError({
      statusCode: 401,
      message: "Invalid email or password"
    });
  }
  const isValid = await verifyPassword(user.passwordHash, body.password);
  if (!isValid) {
    throw createError({
      statusCode: 401,
      message: "Invalid email or password"
    });
  }
  await setUserSession(event, {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    }
  });
  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    }
  };
});

export { login_post as default };
//# sourceMappingURL=login.post.mjs.map
