import { d as defineEventHandler, C as getRouterParam, V as useDrizzle, c as createError, h as supplierPrices } from '../../../../../nitro/nitro.mjs';
import { and, eq } from 'drizzle-orm';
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

const _supplierId__delete = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const supplierId = getRouterParam(event, "supplierId");
  const db = useDrizzle();
  if (!id || !supplierId) {
    throw createError({
      statusCode: 400,
      statusMessage: "Product ID and Supplier ID are required"
    });
  }
  const result = await db.delete(supplierPrices).where(
    and(
      eq(supplierPrices.productId, id),
      eq(supplierPrices.supplierId, supplierId)
    )
  ).returning().get();
  if (!result) {
    throw createError({
      statusCode: 404,
      statusMessage: "Supplier association not found"
    });
  }
  return { success: true };
});

export { _supplierId__delete as default };
//# sourceMappingURL=_supplierId_.delete.mjs.map
