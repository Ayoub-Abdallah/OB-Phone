import { d as defineEventHandler, b as useDB, i as products, K as reparations, I as customers, H as sales } from '../../../nitro/nitro.mjs';
import { sql, and, eq } from 'drizzle-orm';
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

const stats_get = defineEventHandler(async () => {
  const db = useDB();
  const [products$1] = await db.select({ count: sql`count(*)` }).from(products).where(and(eq(products.published, true), eq(products.isActive, true)));
  const [repairs] = await db.select({ count: sql`count(*)` }).from(reparations);
  const [clients] = await db.select({ count: sql`count(*)` }).from(customers).where(eq(customers.isActive, true));
  const [orders] = await db.select({ count: sql`count(*)` }).from(sales).where(eq(sales.status, "confirmed"));
  return {
    products: (products$1 == null ? void 0 : products$1.count) || 0,
    repairs: (repairs == null ? void 0 : repairs.count) || 0,
    clients: (clients == null ? void 0 : clients.count) || 0,
    orders: (orders == null ? void 0 : orders.count) || 0
  };
});

export { stats_get as default };
//# sourceMappingURL=stats.get.mjs.map
