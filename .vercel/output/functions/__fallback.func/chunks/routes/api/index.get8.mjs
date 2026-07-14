import { d as defineEventHandler, b as useDB, i as products } from '../../nitro/nitro.mjs';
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
  const products$1 = await db.query.products.findMany({
    orderBy: [desc(products.createdAt)],
    with: {
      category: true,
      supplier: true,
      tax: true,
      media: {
        orderBy: (media, { asc }) => [asc(media.sortOrder)]
      },
      variants: {
        with: {
          supplier: true,
          tax: true
        }
      }
    }
  });
  return products$1;
});

export { index_get as default };
//# sourceMappingURL=index.get8.mjs.map
