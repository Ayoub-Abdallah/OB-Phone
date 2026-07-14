import { d as defineEventHandler, b as useDB, i as products, j as suppliers, p as productVariants, K as reparations, H as sales, s as stockMovements } from '../../../nitro/nitro.mjs';
import { sql, eq, and, ne, desc } from 'drizzle-orm';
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

const stats_get = defineEventHandler(async () => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const db = useDB();
  const totalProductsResult = await db.select({ count: sql`count(*)` }).from(products).where(eq(products.isActive, true));
  const totalProducts = (_b = (_a = totalProductsResult[0]) == null ? void 0 : _a.count) != null ? _b : 0;
  const totalSuppliersResult = await db.select({ count: sql`count(*)` }).from(suppliers).where(eq(suppliers.isActive, true));
  const totalSuppliers = (_d = (_c = totalSuppliersResult[0]) == null ? void 0 : _c.count) != null ? _d : 0;
  const lowStockProductsWithoutVariants = await db.select().from(products).where(
    sql`${products.stockQuantity} <= ${products.stockMin} 
          AND ${products.isActive} = 1
          AND ${products.id} NOT IN (
            SELECT DISTINCT product_id FROM product_variants
          )`
  ).limit(5);
  const lowStockVariants = await db.select({
    id: productVariants.id,
    name: productVariants.name,
    stockQuantity: productVariants.stockQuantity,
    stockMin: productVariants.stockMin,
    productId: productVariants.productId,
    productName: products.name
  }).from(productVariants).innerJoin(products, eq(productVariants.productId, products.id)).where(
    sql`${productVariants.stockQuantity} <= ${productVariants.stockMin}
          AND ${products.isActive} = 1`
  ).limit(5);
  const lowStockProducts = [
    ...lowStockProductsWithoutVariants.map((p) => ({
      id: p.id,
      name: p.name,
      stockQuantity: p.stockQuantity,
      stockMin: p.stockMin,
      isVariant: false
    })),
    ...lowStockVariants.map((v) => ({
      id: v.id,
      name: `${v.productName} - ${v.name}`,
      stockQuantity: v.stockQuantity,
      stockMin: v.stockMin,
      isVariant: true,
      productId: v.productId
    }))
  ].slice(0, 5);
  const lowStockCount = lowStockProducts.length;
  const productStockValueResult = await db.select({
    total: sql`COALESCE(SUM(${products.costPrice} * ${products.stockQuantity}), 0)`
  }).from(products).where(
    sql`${products.isActive} = 1
          AND ${products.id} NOT IN (
            SELECT DISTINCT product_id FROM product_variants
          )`
  );
  const productStockValue = (_f = (_e = productStockValueResult[0]) == null ? void 0 : _e.total) != null ? _f : 0;
  const variantStockValueResult = await db.select({
    total: sql`COALESCE(SUM(${productVariants.costPrice} * ${productVariants.stockQuantity}), 0)`
  }).from(productVariants).innerJoin(products, eq(productVariants.productId, products.id)).where(eq(products.isActive, true));
  const variantStockValue = (_h = (_g = variantStockValueResult[0]) == null ? void 0 : _g.total) != null ? _h : 0;
  const totalStockValue = Math.round((productStockValue + variantStockValue) * 100) / 100;
  const activeReparationsResult = await db.select({ count: sql`count(*)` }).from(reparations).where(sql`${reparations.status} IN ('received', 'diagnosed', 'in_progress')`);
  const activeReparations = (_j = (_i = activeReparationsResult[0]) == null ? void 0 : _i.count) != null ? _j : 0;
  const completedReparationsResult = await db.select({ count: sql`count(*)` }).from(reparations).where(sql`${reparations.status} IN ('completed', 'returned')`);
  const completedReparations = (_l = (_k = completedReparationsResult[0]) == null ? void 0 : _k.count) != null ? _l : 0;
  const paidReparations = await db.query.reparations.findMany({
    where: and(
      ne(reparations.status, "draft"),
      ne(reparations.status, "cancelled")
    )
  });
  const paidReparationsCount = paidReparations.filter((r) => r.paymentStatus === "paid").length;
  const reparationRevenue = paidReparations.reduce((sum, r) => sum + (r.price || 0), 0);
  const reparationCost = paidReparations.reduce((sum, r) => sum + (r.totalCost || 0), 0);
  const reparationProfit = reparationRevenue - reparationCost;
  const confirmedSales = await db.query.sales.findMany({
    where: eq(sales.status, "confirmed")
  });
  const salesRevenue = confirmedSales.reduce((sum, s) => sum + (s.totalAmount || 0), 0);
  const salesCost = confirmedSales.reduce((sum, s) => sum + (s.totalCost || 0), 0);
  const salesProfit = salesRevenue - salesCost;
  const totalRevenue = salesRevenue + reparationRevenue;
  const totalProfit = salesProfit + reparationProfit;
  const recentMovements = await db.query.stockMovements.findMany({
    limit: 5,
    orderBy: [desc(stockMovements.createdAt)],
    with: {
      product: true,
      variant: true
    }
  });
  return {
    totalProducts,
    totalSuppliers,
    lowStockCount,
    totalStockValue,
    activeReparations,
    completedReparations,
    paidReparationsCount,
    reparationRevenue: Math.round(reparationRevenue * 100) / 100,
    reparationCost: Math.round(reparationCost * 100) / 100,
    reparationProfit: Math.round(reparationProfit * 100) / 100,
    salesRevenue: Math.round(salesRevenue * 100) / 100,
    salesProfit: Math.round(salesProfit * 100) / 100,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    totalProfit: Math.round(totalProfit * 100) / 100,
    lowStockProducts,
    recentMovements
  };
});

export { stats_get as default };
//# sourceMappingURL=stats.get.mjs.map
