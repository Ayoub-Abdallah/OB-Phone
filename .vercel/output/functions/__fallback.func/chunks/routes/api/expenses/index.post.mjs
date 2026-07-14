import { d as defineEventHandler, b as useDB, x as readBody, c as createError, r as generateId, M as expenseCategories } from '../../../nitro/nitro.mjs';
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
      message: "Category name is required"
    });
  }
  const id = generateId("expcat");
  await db.insert(expenseCategories).values({
    id,
    name: body.name,
    description: body.description || null,
    color: body.color || "#6B7280",
    isActive: true
  });
  return { id };
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
