import { d as defineEventHandler, a0 as activeDbDriver, b as useDB } from '../../../nitro/nitro.mjs';
import { sql } from 'drizzle-orm';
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

const database_get = defineEventHandler(async () => {
  const driver = activeDbDriver();
  const status = {
    driver,
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID || null,
    databaseId: process.env.CLOUDFLARE_D1_DATABASE_ID || null,
    hasToken: !!process.env.CLOUDFLARE_API_TOKEN,
    reachable: false,
    error: null,
    tables: null,
    products: null
  };
  const countOf = (row) => {
    var _a, _b;
    return Array.isArray(row) ? Number((_a = row[0]) != null ? _a : 0) : Number((_b = row == null ? void 0 : row.n) != null ? _b : 0);
  };
  try {
    const db = useDB();
    const [tables] = await db.all(
      sql`SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf%'`
    );
    const [products] = await db.all(sql`SELECT COUNT(*) AS n FROM products`);
    status.tables = countOf(tables);
    status.products = countOf(products);
    status.reachable = true;
  } catch (e) {
    status.error = String((e == null ? void 0 : e.message) || e);
  }
  return status;
});

export { database_get as default };
//# sourceMappingURL=database.get.mjs.map
