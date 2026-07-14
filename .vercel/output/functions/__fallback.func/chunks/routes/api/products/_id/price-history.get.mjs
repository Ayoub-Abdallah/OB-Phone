import { d as defineEventHandler, C as getRouterParam, V as useDrizzle, c as createError, i as products, e as sellingPriceHistory, f as supplierPriceHistory, h as supplierPrices } from '../../../../nitro/nitro.mjs';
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

const priceHistory_get = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const db = useDrizzle();
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Product ID is required"
    });
  }
  const product = await db.query.products.findFirst({
    where: eq(products.id, id),
    columns: {
      sellingPrice: true,
      costPrice: true
    }
  });
  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: "Product not found"
    });
  }
  const sellingHistory = await db.query.sellingPriceHistory.findMany({
    where: eq(sellingPriceHistory.productId, id),
    orderBy: [desc(sellingPriceHistory.createdAt)],
    limit: 50
  });
  const productSuppliers = await db.query.supplierPrices.findMany({
    where: eq(supplierPrices.productId, id),
    with: {
      supplier: {
        columns: {
          id: true,
          name: true
        }
      },
      priceHistory: {
        orderBy: [desc(supplierPriceHistory.createdAt)],
        limit: 50
      }
    }
  });
  const allDates = /* @__PURE__ */ new Set();
  sellingHistory.forEach((h) => {
    if (h.createdAt) {
      allDates.add(new Date(h.createdAt).toISOString().split("T")[0]);
    }
  });
  productSuppliers.forEach((sp) => {
    var _a;
    (_a = sp.priceHistory) == null ? void 0 : _a.forEach((h) => {
      if (h.createdAt) {
        allDates.add(new Date(h.createdAt).toISOString().split("T")[0]);
      }
    });
  });
  if (allDates.size === 0) {
    allDates.add((/* @__PURE__ */ new Date()).toISOString().split("T")[0]);
  }
  const sortedDates = Array.from(allDates).sort();
  const sellingPriceData = sortedDates.map((date) => {
    const relevantHistory = sellingHistory.filter(
      (h) => h.createdAt && new Date(h.createdAt).toISOString().split("T")[0] <= date
    ).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return relevantHistory.length > 0 ? relevantHistory[0].price : product.sellingPrice || 0;
  });
  const supplierDatasets = productSuppliers.map((sp) => {
    const priceData = sortedDates.map((date) => {
      const relevantHistory = (sp.priceHistory || []).filter(
        (h) => h.createdAt && new Date(h.createdAt).toISOString().split("T")[0] <= date
      ).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      return relevantHistory.length > 0 ? relevantHistory[0].price : sp.price;
    });
    return {
      supplierId: sp.supplierId,
      supplierName: sp.supplier.name,
      currentPrice: sp.price,
      data: priceData
    };
  });
  return {
    labels: sortedDates,
    sellingPrice: {
      current: product.sellingPrice || 0,
      data: sellingPriceData
    },
    suppliers: supplierDatasets
  };
});

export { priceHistory_get as default };
//# sourceMappingURL=price-history.get.mjs.map
