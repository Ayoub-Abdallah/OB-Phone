import { d as defineEventHandler, b as useDB, C as getRouterParam, x as readBody, c as createError, p as productVariants } from '../../../../../nitro/nitro.mjs';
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

const _variantId__put = defineEventHandler(async (event) => {
  const db = useDB();
  const productId = getRouterParam(event, "id");
  const variantId = getRouterParam(event, "variantId");
  const body = await readBody(event);
  if (!productId || !variantId) {
    throw createError({
      statusCode: 400,
      message: "Product ID and Variant ID are required"
    });
  }
  const existing = await db.query.productVariants.findFirst({
    where: eq(productVariants.id, variantId)
  });
  if (!existing || existing.productId !== productId) {
    throw createError({
      statusCode: 404,
      message: "Variant not found"
    });
  }
  const updated = await db.update(productVariants).set({
    name: body.name,
    sku: body.sku || null,
    barcode: body.barcode || null,
    costPrice: body.costPrice || 0,
    marginPercent: body.marginPercent || 30,
    price: body.price || 0,
    taxId: body.taxId || null,
    stockQuantity: body.stockQuantity || 0,
    stockMin: body.stockMin || 0,
    supplierId: body.supplierId || null,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(productVariants.id, variantId)).returning();
  return updated[0];
});

export { _variantId__put as default };
//# sourceMappingURL=_variantId_.put.mjs.map
