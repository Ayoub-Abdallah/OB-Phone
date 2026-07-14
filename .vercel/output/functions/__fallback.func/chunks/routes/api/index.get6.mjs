import { d as defineEventHandler, b as useDB, g as getQuery, P as webOrders } from '../../nitro/nitro.mjs';
import { desc, eq, sql } from 'drizzle-orm';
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

const index_get = defineEventHandler(async (event) => {
  const db = useDB();
  const query = getQuery(event);
  const status = typeof query.status === "string" ? query.status : "";
  const orders = await db.query.webOrders.findMany({
    where: status ? eq(webOrders.status, status) : void 0,
    with: { items: true, customer: true },
    orderBy: [desc(webOrders.createdAt)],
    limit: 200
  });
  const countRows = await db.select({
    status: webOrders.status,
    count: sql`count(*)`.as("count")
  }).from(webOrders).groupBy(webOrders.status);
  const counts = {
    new: 0,
    confirmed: 0,
    delivered: 0,
    cancelled: 0
  };
  for (const row of countRows) counts[row.status] = row.count;
  return { orders, counts };
});

export { index_get as default };
//# sourceMappingURL=index.get6.mjs.map
