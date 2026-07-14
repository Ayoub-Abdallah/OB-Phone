import { d as defineEventHandler, b as useDB, i as products } from '../../../nitro/nitro.mjs';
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

const categories_get = defineEventHandler(async () => {
  const db = useDB();
  const [cats, published] = await Promise.all([
    db.query.categories.findMany(),
    db.select({ categoryId: products.categoryId }).from(products).where(
      and(
        eq(products.published, true),
        eq(products.isActive, true)
      )
    )
  ]);
  const directCounts = /* @__PURE__ */ new Map();
  for (const p of published) {
    if (p.categoryId) {
      directCounts.set(p.categoryId, (directCounts.get(p.categoryId) || 0) + 1);
    }
  }
  const byId = new Map(cats.map((c) => [c.id, c]));
  const totals = /* @__PURE__ */ new Map();
  for (const [catId, count] of directCounts) {
    let current = byId.get(catId);
    const visited = /* @__PURE__ */ new Set();
    while (current && !visited.has(current.id)) {
      visited.add(current.id);
      totals.set(current.id, (totals.get(current.id) || 0) + count);
      current = current.parentId ? byId.get(current.parentId) : void 0;
    }
  }
  return cats.filter((c) => (totals.get(c.id) || 0) > 0).map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    color: c.color,
    parentId: c.parentId,
    count: totals.get(c.id) || 0
  })).sort((a, b) => b.count - a.count);
});

export { categories_get as default };
//# sourceMappingURL=categories.get.mjs.map
