import { d as defineEventHandler, b as useDB, H as sales, Q as saleItems } from '../../../nitro/nitro.mjs';
import { eq } from 'drizzle-orm';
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

const __cleanupDrafts_post = defineEventHandler(async (event) => {
  const db = useDB();
  const draftSales = await db.query.sales.findMany({
    where: eq(sales.status, "draft")
  });
  let deletedCount = 0;
  for (const sale of draftSales) {
    await db.delete(saleItems).where(eq(saleItems.saleId, sale.id));
    await db.delete(sales).where(eq(sales.id, sale.id));
    deletedCount++;
  }
  return {
    success: true,
    message: `Deleted ${deletedCount} draft sales`,
    deletedCount
  };
});

export { __cleanupDrafts_post as default };
//# sourceMappingURL=__cleanup-drafts.post.mjs.map
