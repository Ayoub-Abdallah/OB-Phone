import { d as defineEventHandler, b as useDB, Q as saleItems, H as sales, aa as shopProductWith, i as products, ab as toShopCard } from '../../../nitro/nitro.mjs';
import { sql, eq, desc, and, inArray } from 'drizzle-orm';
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

const home_get = defineEventHandler(async () => {
  const db = useDB();
  const sold = await db.select({
    productId: saleItems.productId,
    totalSold: sql`sum(${saleItems.quantity})`.as("total_sold")
  }).from(saleItems).innerJoin(sales, eq(saleItems.saleId, sales.id)).where(eq(sales.status, "confirmed")).groupBy(saleItems.productId).orderBy(desc(sql`total_sold`)).limit(24);
  const soldIds = sold.map((s) => s.productId);
  const soldRank = new Map(soldIds.map((id, i) => [id, i]));
  let bestSellers = [];
  if (soldIds.length > 0) {
    const rows = await db.query.products.findMany({
      where: and(
        inArray(products.id, soldIds),
        eq(products.published, true),
        eq(products.isActive, true)
      ),
      with: shopProductWith
    });
    bestSellers = rows.sort((a, b) => {
      var _a, _b;
      return ((_a = soldRank.get(a.id)) != null ? _a : 99) - ((_b = soldRank.get(b.id)) != null ? _b : 99);
    }).slice(0, 8).map(toShopCard);
  }
  const newest = await db.query.products.findMany({
    where: and(
      eq(products.published, true),
      eq(products.isActive, true)
    ),
    with: shopProductWith,
    orderBy: [desc(products.createdAt)],
    limit: 12
  });
  const newArrivals = newest.map(toShopCard);
  if (bestSellers.length < 4) {
    const seen = new Set(bestSellers.map((c) => c.id));
    bestSellers.push(
      ...newArrivals.filter((c) => !seen.has(c.id)).slice(0, 8 - bestSellers.length)
    );
  }
  const categories = await $fetch("/api/shop/categories");
  return {
    bestSellers,
    newArrivals: newArrivals.slice(0, 8),
    categories: categories.slice(0, 6)
  };
});

export { home_get as default };
//# sourceMappingURL=home.get.mjs.map
