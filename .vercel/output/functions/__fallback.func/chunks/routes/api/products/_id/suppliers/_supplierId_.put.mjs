import { d as defineEventHandler, C as getRouterParam, x as readBody, V as useDrizzle, c as createError, h as supplierPrices, f as supplierPriceHistory } from '../../../../../nitro/nitro.mjs';
import { and, eq } from 'drizzle-orm';
import { nanoid } from 'nanoid';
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

const _supplierId__put = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const supplierId = getRouterParam(event, "supplierId");
  const body = await readBody(event);
  const db = useDrizzle();
  if (!id || !supplierId) {
    throw createError({
      statusCode: 400,
      statusMessage: "Product ID and Supplier ID are required"
    });
  }
  const existingPrice = await db.query.supplierPrices.findFirst({
    where: and(
      eq(supplierPrices.productId, id),
      eq(supplierPrices.supplierId, supplierId)
    )
  });
  if (!existingPrice) {
    throw createError({
      statusCode: 404,
      statusMessage: "Supplier not associated with this product"
    });
  }
  const {
    price,
    minQuantity,
    leadTimeDays,
    supplierSku,
    purchaseUrl,
    isPreferred
  } = body;
  const updateData = {};
  if (price !== void 0) updateData.price = price;
  if (minQuantity !== void 0) updateData.minQuantity = minQuantity;
  if (leadTimeDays !== void 0) updateData.leadTimeDays = leadTimeDays;
  if (supplierSku !== void 0) updateData.supplierSku = supplierSku;
  if (purchaseUrl !== void 0) updateData.purchaseUrl = purchaseUrl;
  if (isPreferred !== void 0) updateData.isPreferred = isPreferred;
  updateData.updatedAt = /* @__PURE__ */ new Date();
  const updatedSupplierPrice = await db.update(supplierPrices).set(updateData).where(eq(supplierPrices.id, existingPrice.id)).returning().get();
  if (price !== void 0 && price !== existingPrice.price) {
    await db.insert(supplierPriceHistory).values({
      id: nanoid(),
      supplierPriceId: existingPrice.id,
      price,
      createdAt: /* @__PURE__ */ new Date()
    });
  }
  return updatedSupplierPrice;
});

export { _supplierId__put as default };
//# sourceMappingURL=_supplierId_.put.mjs.map
