import { d as defineEventHandler, b as useDB, q as users, c as createError, x as readBody, o as hashPassword, r as generateId, z as setUserSession } from '../../../nitro/nitro.mjs';
import { count } from 'drizzle-orm';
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

const setup_post = defineEventHandler(async (event) => {
  const db = useDB();
  const [result] = await db.select({ count: count() }).from(users);
  if (result.count > 0) {
    throw createError({
      statusCode: 403,
      message: "Setup already completed. Please use the login page."
    });
  }
  const body = await readBody(event);
  if (!body.email || !body.password || !body.name) {
    throw createError({
      statusCode: 400,
      message: "Email, password, and name are required"
    });
  }
  if (body.password.length < 8) {
    throw createError({
      statusCode: 400,
      message: "Password must be at least 8 characters"
    });
  }
  const passwordHash = await hashPassword(body.password);
  const newUser = {
    id: generateId(),
    email: body.email.toLowerCase().trim(),
    passwordHash,
    name: body.name.trim(),
    role: "admin",
    isActive: true
  };
  await db.insert(users).values(newUser);
  await setUserSession(event, {
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role
    }
  });
  return {
    success: true,
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role
    }
  };
});

export { setup_post as default };
//# sourceMappingURL=setup.post.mjs.map
