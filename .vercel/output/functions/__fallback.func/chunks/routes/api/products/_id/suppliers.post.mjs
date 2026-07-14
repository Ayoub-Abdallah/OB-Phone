import { d as defineEventHandler, C as getRouterParam, x as readBody, V as useDrizzle, c as createError, h as supplierPrices, f as supplierPriceHistory } from '../../../../nitro/nitro.mjs';
import { nanoid } from 'nanoid';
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

const suppliers_post = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  const db = useDrizzle();
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Product ID is required"
    });
  }
  const {
    supplierId,
    price,
    minQuantity = 1,
    leadTimeDays,
    supplierSku,
    purchaseUrl,
    isPreferred = false
  } = body;
  if (!supplierId || price === void 0) {
    throw createError({
      statusCode: 400,
      statusMessage: "Supplier ID and Price are required"
    });
  }
  const newSupplierPrice = await db.insert(supplierPrices).values({
    id: nanoid(),
    productId: id,
    supplierId,
    price,
    minQuantity,
    leadTimeDays,
    supplierSku,
    purchaseUrl,
    isPreferred
  }).returning().get();
  await db.insert(supplierPriceHistory).values({
    id: nanoid(),
    supplierPriceId: newSupplierPrice.id,
    price,
    createdAt: /* @__PURE__ */ new Date()
  });
  return newSupplierPrice;
});

export { suppliers_post as default };
//# sourceMappingURL=suppliers.post.mjs.map
