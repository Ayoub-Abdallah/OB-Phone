import { d as defineEventHandler, u as useRuntimeConfig, c as createError, g as getQuery, a as getHeader, b as useDB, s as stockMovements, e as sellingPriceHistory, f as supplierPriceHistory, v as variantSupplierExclusions, h as supplierPrices, p as productVariants, i as products, j as suppliers, k as categories, t as taxes } from '../../nitro/nitro.mjs';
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

const __clear_post = defineEventHandler(async (event) => {
  {
    const secretKey = useRuntimeConfig().adminSecretKey;
    if (!secretKey) {
      throw createError({
        statusCode: 403,
        message: "Clear endpoint is not configured for production"
      });
    }
    const query = getQuery(event);
    const headerKey = getHeader(event, "x-admin-secret");
    const providedKey = query.key || headerKey;
    if (providedKey !== secretKey) {
      throw createError({
        statusCode: 403,
        message: "Invalid or missing admin secret key"
      });
    }
  }
  const db = useDB();
  await db.delete(stockMovements);
  await db.delete(sellingPriceHistory);
  await db.delete(supplierPriceHistory);
  await db.delete(variantSupplierExclusions);
  await db.delete(supplierPrices);
  await db.delete(productVariants);
  await db.delete(products);
  await db.delete(suppliers);
  await db.delete(categories);
  await db.delete(taxes);
  return {
    success: true,
    message: "Database cleared successfully (settings preserved)"
  };
});

export { __clear_post as default };
//# sourceMappingURL=__clear.post.mjs.map
