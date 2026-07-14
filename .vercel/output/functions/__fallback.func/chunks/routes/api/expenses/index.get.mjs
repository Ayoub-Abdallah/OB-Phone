import { d as defineEventHandler, b as useDB, M as expenseCategories } from '../../../nitro/nitro.mjs';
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

const index_get = defineEventHandler(async () => {
  const db = useDB();
  const categories = await db.query.expenseCategories.findMany({
    orderBy: [desc(expenseCategories.createdAt)]
  });
  return categories;
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
