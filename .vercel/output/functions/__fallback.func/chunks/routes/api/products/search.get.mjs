import { d as defineEventHandler, b as useDB, g as getQuery, i as products, p as productVariants } from '../../../nitro/nitro.mjs';
import { eq, desc, or, like } from 'drizzle-orm';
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

const search_get = defineEventHandler(async (event) => {
  const db = useDB();
  const query = getQuery(event);
  const searchTerm = query.q || "";
  const barcode = query.barcode;
  const limit = parseInt(query.limit) || 20;
  if (barcode) {
    const product = await db.query.products.findFirst({
      where: eq(products.barcode, barcode),
      with: {
        category: true,
        supplier: true,
        tax: true,
        variants: true
      }
    });
    if (product) {
      return [product];
    }
    const variant = await db.query.productVariants.findFirst({
      where: eq(productVariants.barcode, barcode),
      with: {
        product: {
          with: {
            category: true,
            supplier: true,
            tax: true
          }
        },
        supplier: true,
        tax: true
      }
    });
    if (variant) {
      return [{
        ...variant.product,
        matchedVariant: variant,
        variants: [variant]
      }];
    }
    return [];
  }
  if (!searchTerm || searchTerm.length < 2) {
    const products2 = await db.query.products.findMany({
      limit,
      orderBy: [desc(products.updatedAt)],
      with: {
        category: true,
        supplier: true,
        tax: true,
        variants: true
      }
    });
    return products2;
  }
  const searchPattern = `%${searchTerm}%`;
  const products$1 = await db.query.products.findMany({
    where: or(
      like(products.name, searchPattern),
      like(products.sku, searchPattern),
      like(products.barcode, searchPattern)
    ),
    limit,
    orderBy: [desc(products.updatedAt)],
    with: {
      category: true,
      supplier: true,
      tax: true,
      variants: true
    }
  });
  const variants = await db.query.productVariants.findMany({
    where: or(
      like(productVariants.name, searchPattern),
      like(productVariants.sku, searchPattern),
      like(productVariants.barcode, searchPattern)
    ),
    limit,
    with: {
      product: {
        with: {
          category: true,
          supplier: true,
          tax: true
        }
      }
    }
  });
  const productIds = new Set(products$1.map((p) => p.id));
  for (const variant of variants) {
    if (variant.product && !productIds.has(variant.product.id)) {
      products$1.push({
        ...variant.product,
        matchedVariant: variant,
        variants: [variant]
      });
      productIds.add(variant.product.id);
    }
  }
  return products$1.slice(0, limit);
});

export { search_get as default };
//# sourceMappingURL=search.get.mjs.map
