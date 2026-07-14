import { d as defineEventHandler, B as getUserSession, c as createError, b as useDB, x as readBody, q as users, o as hashPassword, r as generateId } from '../../nitro/nitro.mjs';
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
      message: "Only administrators can create users"
    });
  }
  const db = useDB();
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
  const existingUser = await db.select().from(users).where(eq(users.email, body.email.toLowerCase().trim())).get();
  if (existingUser) {
    throw createError({
      statusCode: 400,
      message: "A user with this email already exists"
    });
  }
  const passwordHash = await hashPassword(body.password);
  const allowedRoles = ["member", "viewer"];
  const role = allowedRoles.includes(body.role) ? body.role : "member";
  const newUser = {
    id: generateId(),
    email: body.email.toLowerCase().trim(),
    passwordHash,
    name: body.name.trim(),
    role,
    isActive: true
  };
  await db.insert(users).values(newUser);
  return {
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
    role: newUser.role,
    isActive: newUser.isActive
  };
});

export { index_post as default };
//# sourceMappingURL=index.post14.mjs.map
