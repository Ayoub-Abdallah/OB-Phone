import { d as defineEventHandler, b as useDB, g as getQuery, N as saleReturns } from '../../nitro/nitro.mjs';
import { eq, and, desc } from 'drizzle-orm';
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
  const q = getQuery(event);
  const conditions = [];
  if (q.saleId) {
    conditions.push(eq(saleReturns.saleId, q.saleId));
  }
  if (q.status) {
    conditions.push(eq(saleReturns.status, q.status));
  }
  const whereClause = conditions.length > 0 ? and(...conditions) : void 0;
  const rows = await db.query.saleReturns.findMany({
    where: whereClause,
    with: {
      items: {
        with: {
          product: true,
          variant: true
        }
      },
      sale: true
    },
    orderBy: [desc(saleReturns.createdAt)]
  });
  return rows;
});

export { index_get as default };
//# sourceMappingURL=index.get10.mjs.map
