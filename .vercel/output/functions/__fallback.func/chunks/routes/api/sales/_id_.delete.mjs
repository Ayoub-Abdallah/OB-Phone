import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, H as sales, Q as saleItems } from '../../../nitro/nitro.mjs';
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

const _id__delete = defineEventHandler(async (event) => {
  const db = useDB();
  const saleId = getRouterParam(event, "id");
  if (!saleId) {
    throw createError({
      statusCode: 400,
      message: "Sale ID is required"
    });
  }
  const sale = await db.query.sales.findFirst({
    where: eq(sales.id, saleId)
  });
  if (!sale) {
    throw createError({
      statusCode: 404,
      message: "Sale not found"
    });
  }
  if (sale.status === "confirmed") {
    throw createError({
      statusCode: 400,
      message: "Cannot delete a confirmed sale"
    });
  }
  await db.delete(saleItems).where(eq(saleItems.saleId, saleId));
  await db.delete(sales).where(eq(sales.id, saleId));
  return { success: true, message: "Sale deleted successfully" };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
