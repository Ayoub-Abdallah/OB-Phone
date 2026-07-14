import { d as defineEventHandler, g as getQuery, b as useDB, aa as shopProductWith, i as products, ab as toShopCard } from '../../../nitro/nitro.mjs';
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

function normalize(s) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}
const search_get = defineEventHandler(async (event) => {
  const query = getQuery(event);
  const q = typeof query.q === "string" ? query.q.trim().slice(0, 80) : "";
  const limit = Math.min(12, Math.max(1, Number(query.limit) || 8));
  if (q.length < 2) {
    return { items: [], total: 0, q };
  }
  const db = useDB();
  const rows = await db.query.products.findMany({
    where: and(
      eq(products.published, true),
      eq(products.isActive, true)
    ),
    with: shopProductWith
  });
  const terms = normalize(q).split(/\s+/).filter(Boolean);
  const matches = rows.filter((p) => {
    var _a;
    const haystack = normalize(
      [p.name, p.sku, p.brand, p.description, (_a = p.category) == null ? void 0 : _a.name].filter(Boolean).join(" ")
    );
    return terms.every((term) => haystack.includes(term));
  });
  const nq = normalize(q);
  matches.sort((a, b) => {
    const aName = normalize(a.name).includes(nq) ? 0 : 1;
    const bName = normalize(b.name).includes(nq) ? 0 : 1;
    return aName - bName;
  });
  return {
    items: matches.slice(0, limit).map(toShopCard),
    total: matches.length,
    q
  };
});

export { search_get as default };
//# sourceMappingURL=search.get.mjs.map
