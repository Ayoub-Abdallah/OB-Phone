import { d as defineEventHandler, b as useDB, s as stockMovements, k as categories, i as products } from '../../../nitro/nitro.mjs';
import { sql, eq, desc } from 'drizzle-orm';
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

const charts_get = defineEventHandler(async () => {
  const db = useDB();
  const thirtyDaysAgo = /* @__PURE__ */ new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const thirtyDaysAgoSec = Math.floor(thirtyDaysAgo.getTime() / 1e3);
  console.log("[dashboard/charts] 30 days ago:", thirtyDaysAgo.toISOString(), "seconds:", thirtyDaysAgoSec);
  const movementsByDay = await db.select({
    // treat createdAt as seconds since epoch in SQL
    date: sql`date(${stockMovements.createdAt}, 'unixepoch')`,
    type: stockMovements.type,
    totalQuantity: sql`SUM(ABS(${stockMovements.quantity}))`
  }).from(stockMovements).where(sql`${stockMovements.createdAt} >= ${thirtyDaysAgoSec}`).groupBy(
    sql`date(${stockMovements.createdAt}, 'unixepoch')`,
    stockMovements.type
  ).orderBy(sql`date(${stockMovements.createdAt}, 'unixepoch')`);
  console.log("[dashboard/charts] movementsByDay:", movementsByDay.length, "rows");
  const movementsChartData = processMovementsByDay(movementsByDay);
  const productsByCategory = await db.select({
    categoryId: products.categoryId,
    categoryName: categories.name,
    categoryColor: categories.color,
    count: sql`count(*)`
  }).from(products).leftJoin(
    categories,
    eq(products.categoryId, categories.id)
  ).where(eq(products.isActive, true)).groupBy(
    products.categoryId,
    categories.name,
    categories.color
  );
  console.log("[dashboard/charts] productsByCategory:", productsByCategory.length, "rows");
  const topProductsByValue = await db.select({
    id: products.id,
    name: products.name,
    stockValue: sql`${products.costPrice} * ${products.stockQuantity}`
  }).from(products).where(eq(products.isActive, true)).orderBy(
    desc(sql`${products.costPrice} * ${products.stockQuantity}`)
  ).limit(10);
  const stockLevelsResult = await db.select({
    stockStatus: sql`
        CASE 
          WHEN ${products.stockQuantity} = 0 THEN 'out_of_stock'
          WHEN ${products.stockQuantity} <= ${products.stockMin} THEN 'low_stock'
          WHEN ${products.stockMax} IS NOT NULL AND ${products.stockQuantity} >= ${products.stockMax} THEN 'overstock'
          ELSE 'normal'
        END
      `,
    count: sql`count(*)`
  }).from(products).where(eq(products.isActive, true)).groupBy(sql`
      CASE 
        WHEN ${products.stockQuantity} = 0 THEN 'out_of_stock'
        WHEN ${products.stockQuantity} <= ${products.stockMin} THEN 'low_stock'
        WHEN ${products.stockMax} IS NOT NULL AND ${products.stockQuantity} >= ${products.stockMax} THEN 'overstock'
        ELSE 'normal'
      END
    `);
  const movementsByType = await db.select({
    type: stockMovements.type,
    count: sql`count(*)`,
    totalQuantity: sql`SUM(ABS(${stockMovements.quantity}))`
  }).from(stockMovements).where(sql`${stockMovements.createdAt} >= ${thirtyDaysAgoSec}`).groupBy(stockMovements.type);
  return {
    movementsChart: movementsChartData,
    productsByCategory,
    topProductsByValue,
    stockLevels: stockLevelsResult,
    movementsByType
  };
});
function processMovementsByDay(movements) {
  const dateMap = /* @__PURE__ */ new Map();
  const dates = [];
  for (let i = 13; i >= 0; i--) {
    const date = /* @__PURE__ */ new Date();
    date.setDate(date.getDate() - i);
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    dates.push(dateStr);
    dateMap.set(dateStr, { in: 0, out: 0 });
  }
  for (const m of movements) {
    if (dateMap.has(m.date)) {
      const existing = dateMap.get(m.date);
      if (m.type === "in" || m.type === "return" || m.type === "adjustment" && m.totalQuantity > 0) {
        existing.in += m.totalQuantity;
      } else if (m.type === "out" || m.type === "sale" || m.type === "adjustment" && m.totalQuantity < 0) {
        existing.out += m.totalQuantity;
      }
    }
  }
  const labels = dates.map((d) => {
    const date = new Date(d);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  });
  const stockIn = dates.map((d) => {
    var _a;
    return ((_a = dateMap.get(d)) == null ? void 0 : _a.in) || 0;
  });
  const stockOut = dates.map((d) => {
    var _a;
    return ((_a = dateMap.get(d)) == null ? void 0 : _a.out) || 0;
  });
  return { labels, stockIn, stockOut };
}

export { charts_get as default };
//# sourceMappingURL=charts.get.mjs.map
