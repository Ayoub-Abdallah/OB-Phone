import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, i as products, p as productVariants, f as supplierPriceHistory, h as supplierPrices } from '../../../nitro/nitro.mjs';
import { eq, desc } from 'drizzle-orm';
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

const _id__get = defineEventHandler(async (event) => {
  const db = useDB();
  const id = getRouterParam(event, "id");
  if (!id) {
    throw createError({ statusCode: 400, message: "Product ID is required" });
  }
  const product = await db.query.products.findFirst({
    where: eq(products.id, id),
    with: {
      category: true,
      tax: true,
      supplier: true,
      media: {
        orderBy: (media, { asc }) => [asc(media.sortOrder), asc(media.createdAt)]
      }
    }
  });
  if (!product) {
    throw createError({ statusCode: 404, message: "Product not found" });
  }
  const variants = await db.query.productVariants.findMany({
    where: eq(productVariants.productId, id),
    with: {
      supplier: true,
      tax: true
    }
  });
  const productSuppliers = await db.query.supplierPrices.findMany({
    where: eq(supplierPrices.productId, id),
    with: {
      supplier: true,
      priceHistory: {
        orderBy: [desc(supplierPriceHistory.createdAt)]
      },
      variantExclusions: true
    }
  });
  const bestSupplier = productSuppliers.length > 0 ? productSuppliers.reduce(
    (best, current) => current.price < best.price ? current : best
  ) : null;
  const totalVariantStock = variants.reduce(
    (sum, v) => sum + (v.stockQuantity || 0),
    0
  );
  return {
    ...product,
    variants,
    stockQuantity: variants.length > 0 ? totalVariantStock : product.stockQuantity,
    productSuppliers,
    bestSupplierId: (bestSupplier == null ? void 0 : bestSupplier.supplierId) || null,
    bestSupplierPrice: (bestSupplier == null ? void 0 : bestSupplier.price) || null
  };
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
