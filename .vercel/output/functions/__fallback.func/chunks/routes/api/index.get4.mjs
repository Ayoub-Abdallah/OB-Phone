import { d as defineEventHandler, b as useDB, g as getQuery, L as expenses } from '../../nitro/nitro.mjs';
import { gte, lte, desc, and } from 'drizzle-orm';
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
  const startDate = query.startDate ? new Date(query.startDate) : null;
  const endDate = query.endDate ? new Date(query.endDate) : null;
  const conditions = [];
  if (startDate) {
    conditions.push(gte(expenses.date, startDate));
  }
  if (endDate) {
    conditions.push(lte(expenses.date, endDate));
  }
  const expenses$1 = await db.query.expenses.findMany({
    where: conditions.length > 0 ? and(...conditions) : void 0,
    orderBy: [desc(expenses.date)],
    with: {
      category: true,
      createdByUser: true
    }
  });
  return expenses$1;
});

export { index_get as default };
//# sourceMappingURL=index.get4.mjs.map
