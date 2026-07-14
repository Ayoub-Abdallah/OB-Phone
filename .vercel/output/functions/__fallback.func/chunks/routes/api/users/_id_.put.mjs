import { d as defineEventHandler, B as getUserSession, c as createError, b as useDB, C as getRouterParam, x as readBody, q as users, o as hashPassword } from '../../../nitro/nitro.mjs';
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
      message: "Only administrators can update users"
    });
  }
  const db = useDB();
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  if (!id) {
    throw createError({
      statusCode: 400,
      message: "User ID is required"
    });
  }
  const existingUser = await db.select().from(users).where(eq(users.id, id)).get();
  if (!existingUser) {
    throw createError({
      statusCode: 404,
      message: "User not found"
    });
  }
  if (id === session.user.id && body.role && body.role !== session.user.role) {
    throw createError({
      statusCode: 403,
      message: "You cannot change your own role"
    });
  }
  if (id === session.user.id && body.isActive === false) {
    throw createError({
      statusCode: 403,
      message: "You cannot deactivate your own account"
    });
  }
  const updateData = {
    updatedAt: /* @__PURE__ */ new Date()
  };
  if (body.name) {
    updateData.name = body.name.trim();
  }
  if (body.email) {
    const emailUser = await db.select().from(users).where(eq(users.email, body.email.toLowerCase().trim())).get();
    if (emailUser && emailUser.id !== id) {
      throw createError({
        statusCode: 400,
        message: "A user with this email already exists"
      });
    }
    updateData.email = body.email.toLowerCase().trim();
  }
  if (body.password) {
    if (body.password.length < 8) {
      throw createError({
        statusCode: 400,
        message: "Password must be at least 8 characters"
      });
    }
    updateData.passwordHash = await hashPassword(body.password);
  }
  if (typeof body.isActive === "boolean") {
    updateData.isActive = body.isActive;
  }
  if (body.role && existingUser.role !== "admin") {
    const allowedRoles = ["member", "viewer"];
    if (allowedRoles.includes(body.role)) {
      updateData.role = body.role;
    }
  }
  await db.update(users).set(updateData).where(eq(users.id, id));
  const updatedUser = await db.select({
    id: users.id,
    email: users.email,
    name: users.name,
    role: users.role,
    isActive: users.isActive,
    createdAt: users.createdAt
  }).from(users).where(eq(users.id, id)).get();
  return updatedUser;
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
