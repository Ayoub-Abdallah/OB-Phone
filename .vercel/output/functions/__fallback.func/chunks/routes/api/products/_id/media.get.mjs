import { d as defineEventHandler, C as getRouterParam, b as useDB, S as mediaAssets } from '../../../../nitro/nitro.mjs';
import { asc, eq } from 'drizzle-orm';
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

const media_get = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const db = useDB();
  return db.query.mediaAssets.findMany({
    where: eq(mediaAssets.productId, id),
    orderBy: [asc(mediaAssets.sortOrder), asc(mediaAssets.createdAt)]
  });
});

export { media_get as default };
//# sourceMappingURL=media.get.mjs.map
