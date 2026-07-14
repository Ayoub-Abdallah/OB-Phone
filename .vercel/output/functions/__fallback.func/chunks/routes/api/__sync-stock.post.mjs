import { d as defineEventHandler, b as useDB, w as syncAllProductStocks } from '../../nitro/nitro.mjs';
import 'aws4fetch';
import 'drizzle-orm';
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

const __syncStock_post = defineEventHandler(async (event) => {
  const db = useDB();
  const result = await syncAllProductStocks(db);
  return {
    success: true,
    message: `Synced ${result.synced} products`,
    details: result.products
  };
});

export { __syncStock_post as default };
//# sourceMappingURL=__sync-stock.post.mjs.map
