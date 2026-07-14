import { d as defineEventHandler, b as useDB, x as readBody, c as createError, p as productVariants, i as products, r as generateId, s as stockMovements, O as syncProductStockFromVariants } from '../../nitro/nitro.mjs';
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

const index_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d;
  const db = useDB();
  const body = await readBody(event);
  if (!body.productId) {
    throw createError({ statusCode: 400, message: "Product ID is required" });
  }
  const variantId = body.variantId || null;
  let currentStock;
  let entityType;
  let unitCost;
  if (variantId) {
    const variant = await db.query.productVariants.findFirst({
      where: eq(productVariants.id, variantId)
    });
    if (!variant) {
      throw createError({ statusCode: 404, message: "Variant not found" });
    }
    if (variant.productId !== body.productId) {
      throw createError({ statusCode: 400, message: "Variant does not belong to this product" });
    }
    currentStock = (_a = variant.stockQuantity) != null ? _a : 0;
    unitCost = (_b = variant.costPrice) != null ? _b : 0;
    entityType = "variant";
  } else {
    const product = await db.query.products.findFirst({
      where: eq(products.id, body.productId),
      with: { variants: true }
    });
    if (!product) {
      throw createError({ statusCode: 404, message: "Product not found" });
    }
    if (product.variants && product.variants.length > 0) {
      throw createError({
        statusCode: 400,
        message: "This product has variants. Please specify a variant ID."
      });
    }
    currentStock = (_c = product.stockQuantity) != null ? _c : 0;
    unitCost = (_d = product.costPrice) != null ? _d : 0;
    entityType = "product";
  }
  let quantity = body.quantity;
  if (body.type === "out") {
    quantity = -Math.abs(quantity);
  } else if (body.type === "adjustment") {
    quantity = body.quantity - currentStock;
  }
  const newStock = currentStock + quantity;
  if (newStock < 0) {
    throw createError({
      statusCode: 400,
      message: `Insufficient stock. Current: ${currentStock}, Requested: ${Math.abs(body.quantity)}`
    });
  }
  const id = generateId("mov");
  await db.insert(stockMovements).values({
    id,
    productId: body.productId,
    variantId,
    type: body.type,
    quantity: body.type === "adjustment" ? quantity : body.quantity * (body.type === "out" ? -1 : 1),
    stockBefore: currentStock,
    stockAfter: newStock,
    unitCost,
    reference: body.reference || null,
    reason: body.reason || null,
    supplierId: body.supplierId || null
  });
  if (entityType === "variant") {
    await db.update(productVariants).set({
      stockQuantity: newStock,
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq(productVariants.id, variantId));
    await syncProductStockFromVariants(db, body.productId);
  } else {
    await db.update(products).set({
      stockQuantity: newStock,
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq(products.id, body.productId));
  }
  return { id, newStock, variantId };
});

export { index_post as default };
//# sourceMappingURL=index.post5.mjs.map
