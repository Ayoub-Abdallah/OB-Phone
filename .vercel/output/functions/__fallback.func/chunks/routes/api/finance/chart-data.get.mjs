import { d as defineEventHandler, b as useDB, g as getQuery, H as sales, N as saleReturns, K as reparations } from '../../../nitro/nitro.mjs';
import { eq, and, ne } from 'drizzle-orm';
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

const chartData_get = defineEventHandler(async (event) => {
  var _a, _b, _c;
  const db = useDB();
  const query = getQuery(event);
  query.metric || "revenue";
  const range = query.range || "";
  const sourceFilter = query.source || "";
  const qFrom = query.from || void 0;
  const qTo = query.to || void 0;
  console.log("[chart-data] REQUEST:", { range, qFrom, qTo });
  let fromDate = /* @__PURE__ */ new Date();
  let toDate = /* @__PURE__ */ new Date();
  if (qFrom) {
    fromDate = /* @__PURE__ */ new Date(qFrom + "T00:00:00");
    if (qTo) {
      toDate = /* @__PURE__ */ new Date(qTo + "T23:59:59.999");
    } else {
      toDate = /* @__PURE__ */ new Date();
      toDate.setHours(23, 59, 59, 999);
    }
  } else if (range === "today") {
    fromDate = /* @__PURE__ */ new Date();
    fromDate.setHours(0, 0, 0, 0);
    toDate = /* @__PURE__ */ new Date();
    toDate.setHours(23, 59, 59, 999);
  } else {
    switch (range) {
      case "7d":
        fromDate.setDate(fromDate.getDate() - 7);
        break;
      case "30d":
        fromDate.setDate(fromDate.getDate() - 30);
        break;
      case "90d":
        fromDate.setDate(fromDate.getDate() - 90);
        break;
      case "1y":
        fromDate.setFullYear(fromDate.getFullYear() - 1);
        break;
      default:
        fromDate.setDate(fromDate.getDate() - 30);
    }
    fromDate.setHours(0, 0, 0, 0);
    toDate.setHours(23, 59, 59, 999);
  }
  const salesData = sourceFilter === "reparation" ? [] : await db.query.sales.findMany({
    where: eq(sales.status, "confirmed"),
    with: {
      items: {
        with: {
          product: {
            with: {
              category: true
            }
          }
        }
      },
      supplier: true
    }
  });
  const fromMs = fromDate.getTime();
  const toMs = toDate.getTime();
  const toMsTimestamp = (val) => {
    if (!val) return 0;
    if (val instanceof Date) return val.getTime();
    const n = typeof val === "string" ? Number(val) : val;
    if (Number.isNaN(n)) return 0;
    return n < 1e12 ? n * 1e3 : n;
  };
  console.log("[finance/chart-data] from:", fromDate.toISOString(), "to:", toDate.toISOString(), "rawSales:", salesData.length);
  const filteredSales = salesData.filter((sale) => {
    const ts = toMsTimestamp(sale.createdAt);
    return ts >= fromMs && ts < toMs;
  });
  console.log("[finance/chart-data] sales after date filter:", filteredSales.length);
  const dailyData = {};
  const toLocalDateKey = (d) => {
    const y = d.getFullYear();
    const m = (d.getMonth() + 1).toString().padStart(2, "0");
    const day = d.getDate().toString().padStart(2, "0");
    return `${y}-${m}-${day}`;
  };
  const currentDate = new Date(fromDate);
  const endDateOnly = new Date(toDate);
  const todayEnd = /* @__PURE__ */ new Date();
  todayEnd.setHours(23, 59, 59, 999);
  if (endDateOnly < todayEnd) {
    endDateOnly.setTime(todayEnd.getTime());
  }
  while (currentDate <= endDateOnly) {
    const dateKey = toLocalDateKey(currentDate);
    dailyData[dateKey] = {
      date: dateKey,
      revenue: 0,
      cost: 0,
      profit: 0,
      salesCount: 0
    };
    currentDate.setDate(currentDate.getDate() + 1);
  }
  for (const sale of filteredSales) {
    const ts = toMsTimestamp(sale.createdAt);
    const dateKey = toLocalDateKey(new Date(ts));
    if (dailyData[dateKey]) {
      dailyData[dateKey].revenue += sale.totalAmount || 0;
      dailyData[dateKey].cost += sale.totalCost || 0;
      dailyData[dateKey].profit += (sale.totalAmount || 0) - (sale.totalCost || 0);
      dailyData[dateKey].salesCount += 1;
    }
  }
  const timeseries = Object.values(dailyData).sort(
    (a, b) => a.date.localeCompare(b.date)
  );
  const categoryData = {};
  for (const sale of filteredSales) {
    for (const item of sale.items) {
      const category = (_a = item.product) == null ? void 0 : _a.category;
      if (category) {
        if (!categoryData[category.id]) {
          categoryData[category.id] = {
            id: category.id,
            name: category.name,
            revenue: 0,
            color: category.color || "#6B7280"
          };
        }
        categoryData[category.id].revenue += item.lineTotal;
      }
    }
  }
  const categoryDistribution = Object.values(categoryData).sort((a, b) => b.revenue - a.revenue);
  const supplierData = {};
  for (const sale of filteredSales) {
    if (sale.supplierId && sale.supplier) {
      if (!supplierData[sale.supplierId]) {
        supplierData[sale.supplierId] = {
          id: sale.supplierId,
          name: sale.supplier.name,
          revenue: 0
        };
      }
      supplierData[sale.supplierId].revenue += sale.totalAmount || 0;
    }
  }
  const supplierDistribution = Object.values(supplierData).sort((a, b) => b.revenue - a.revenue);
  if (sourceFilter !== "reparation") {
    try {
      const returns = await db.query.saleReturns.findMany({
        where: eq(saleReturns.status, "processed"),
        with: {
          items: {
            with: {
              product: {
                with: {
                  category: true
                }
              }
            }
          },
          sale: {
            with: {
              supplier: true
            }
          }
        }
      });
      for (const ret of returns) {
        const processedMs = toMsTimestamp(ret.processedAt || ret.createdAt);
        if (processedMs >= fromMs && processedMs < toMs) {
          const dateKey = toLocalDateKey(new Date(processedMs));
          if (dailyData[dateKey]) {
            const amt = ret.totalAmount || (ret.items || []).reduce((s, it) => s + (it.lineTotal || 0), 0);
            const cost = ret.totalCost || (ret.items || []).reduce((s, it) => s + (it.unitCost || 0) * (it.quantity || 0), 0);
            dailyData[dateKey].revenue -= amt;
            dailyData[dateKey].cost -= cost;
            dailyData[dateKey].profit -= amt - cost;
          }
          for (const it of ret.items || []) {
            const category = (_b = it.product) == null ? void 0 : _b.category;
            if (category && categoryData[category.id]) {
              categoryData[category.id].revenue -= it.lineTotal || 0;
            }
          }
          const supId = (_c = ret.sale) == null ? void 0 : _c.supplierId;
          if (supId && supplierData[supId]) {
            supplierData[supId].revenue -= ret.totalAmount || 0;
          }
        }
      }
    } catch (e) {
      console.error("Error processing sale returns for chart data", e);
    }
  }
  if (sourceFilter !== "product") {
    try {
      const reparations$1 = await db.query.reparations.findMany({
        where: and(
          ne(reparations.status, "draft"),
          ne(reparations.status, "cancelled")
        )
      });
      for (const r of reparations$1) {
        const closedMs = toMsTimestamp(r.closedAt || r.updatedAt || r.createdAt);
        if (closedMs >= fromMs && closedMs < toMs) {
          const dateKey = toLocalDateKey(new Date(closedMs));
          if (dailyData[dateKey]) {
            const revenue = r.price || 0;
            const cost = r.totalCost || 0;
            dailyData[dateKey].revenue += revenue;
            dailyData[dateKey].cost += cost;
            dailyData[dateKey].profit += revenue - cost;
            dailyData[dateKey].salesCount += 1;
          }
        }
      }
    } catch (e) {
      console.error("Error including reparations in chart data", e);
    }
  }
  return {
    period: {
      from: fromDate.toISOString(),
      to: toDate.toISOString(),
      range
    },
    timeseries,
    categoryDistribution,
    supplierDistribution
  };
});

export { chartData_get as default };
//# sourceMappingURL=chart-data.get.mjs.map
