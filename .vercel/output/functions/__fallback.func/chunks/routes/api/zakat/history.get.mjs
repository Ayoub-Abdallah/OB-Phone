import { d as defineEventHandler, b as useDB, g as getQuery, ah as zakatHistory } from '../../../nitro/nitro.mjs';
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

const history_get = defineEventHandler(async (event) => {
  const db = useDB();
  const query = getQuery(event);
  const limit = query.limit ? parseInt(query.limit) : 50;
  const history = await db.query.zakatHistory.findMany({
    orderBy: [desc(zakatHistory.zakatDate)],
    limit
  });
  return history;
});

export { history_get as default };
//# sourceMappingURL=history.get.mjs.map
