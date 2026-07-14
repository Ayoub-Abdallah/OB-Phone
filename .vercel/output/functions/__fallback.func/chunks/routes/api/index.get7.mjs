import { d as defineEventHandler, b as useDB, g as getQuery, J as payments } from '../../nitro/nitro.mjs';
import { desc } from 'drizzle-orm';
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
  getQuery(event);
  const payments$1 = await db.query.payments.findMany({
    orderBy: [desc(payments.createdAt)],
    with: {
      sale: true,
      customer: true,
      createdByUser: true
    }
  });
  return payments$1;
});

export { index_get as default };
//# sourceMappingURL=index.get7.mjs.map
