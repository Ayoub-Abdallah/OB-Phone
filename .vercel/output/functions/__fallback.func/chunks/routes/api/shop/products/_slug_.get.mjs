import { d as defineEventHandler, C as getRouterParam, b as useDB, aa as shopProductWith, i as products, c as createError, ag as toShopDetail, ab as toShopCard } from '../../../../nitro/nitro.mjs';
import { and, eq, inArray, ne } from 'drizzle-orm';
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

const _slug__get = defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug");
  const db = useDB();
  const product = await db.query.products.findFirst({
    where: and(
      eq(products.slug, slug),
      eq(products.published, true),
      eq(products.isActive, true)
    ),
    with: shopProductWith
  });
  if (!product) {
    throw createError({ statusCode: 404, message: "Product not found" });
  }
  const detail = toShopDetail(product);
  const manualIds = Array.isArray(product.relatedProducts) ? product.relatedProducts : [];
  const related = [];
  if (manualIds.length > 0) {
    const manual = await db.query.products.findMany({
      where: and(
        inArray(products.id, manualIds),
        eq(products.published, true),
        eq(products.isActive, true)
      ),
      with: shopProductWith
    });
    manual.sort((a, b) => manualIds.indexOf(a.id) - manualIds.indexOf(b.id));
    related.push(...manual.map(toShopCard));
  }
  if (related.length < 4 && product.categoryId) {
    const sameCategory = await db.query.products.findMany({
      where: and(
        eq(products.categoryId, product.categoryId),
        eq(products.published, true),
        eq(products.isActive, true),
        ne(products.id, product.id)
      ),
      with: shopProductWith
    });
    const seen = new Set(related.map((r) => r.id));
    const fallback = sameCategory.map(toShopCard).filter((c) => !seen.has(c.id)).sort(
      (a, b) => Math.abs(a.price - detail.price) - Math.abs(b.price - detail.price)
    );
    related.push(...fallback.slice(0, 8 - related.length));
  }
  return { product: detail, related: related.slice(0, 8) };
});

export { _slug__get as default };
//# sourceMappingURL=_slug_.get.mjs.map
