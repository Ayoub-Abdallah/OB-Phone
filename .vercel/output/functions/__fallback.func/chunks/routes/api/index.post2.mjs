import { d as defineEventHandler, b as useDB, x as readBody, r as generateId, m as slugify, k as categories } from '../../nitro/nitro.mjs';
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
  const id = generateId("cat");
  const base = slugify(body.name);
  const taken = await db.select({ slug: categories.slug }).from(categories);
  const used = new Set(taken.map((r) => r.slug));
  let slug = base;
  for (let i = 2; used.has(slug); i++) slug = `${base}-${i}`;
  await db.insert(categories).values({
    id,
    name: body.name,
    slug,
    description: body.description || null,
    parentId: body.parentId || null,
    color: body.color || "#6B7280"
  });
  return { id };
});

export { index_post as default };
//# sourceMappingURL=index.post2.mjs.map
