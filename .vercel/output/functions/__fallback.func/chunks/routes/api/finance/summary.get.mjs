import { d as defineEventHandler, b as useDB, g as getQuery, H as sales, K as reparations, N as saleReturns, L as expenses } from '../../../nitro/nitro.mjs';
import { and, eq, gte, lte, ne } from 'drizzle-orm';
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

const summary_get = defineEventHandler(async (event) => {
  var _a, _b;
  const db = useDB();
  const query = getQuery(event);
  const from = query.from;
  const to = query.to;
  const sourceFilter = query.source;
  let fromDate;
  let toDate;
  if (from) {
    fromDate = new Date(from);
  } else {
    fromDate = /* @__PURE__ */ new Date();
    fromDate.setDate(fromDate.getDate() - 30);
  }
  if (to) {
    toDate = new Date(to);
  } else {
    toDate = /* @__PURE__ */ new Date();
  }
  fromDate.setHours(0, 0, 0, 0);
  toDate.setHours(23, 59, 59, 999);
  const salesData = sourceFilter === "reparation" ? [] : await db.query.sales.findMany({
    where: and(
      eq(sales.status, "confirmed"),
      gte(sales.createdAt, fromDate),
      lte(sales.createdAt, toDate)
    ),
    with: {
      items: {
        with: {
          product: true
        }
      },
      supplier: true,
      customer: true
    }
  });
  const reparationsData = sourceFilter === "product" ? [] : await db.query.reparations.findMany({
    where: and(
      ne(reparations.status, "draft"),
      ne(reparations.status, "cancelled"),
      gte(reparations.createdAt, fromDate),
      lte(reparations.createdAt, toDate)
    ),
    with: {
      customer: true,
      items: true
    }
  });
  const returnsData = sourceFilter === "reparation" ? [] : await db.query.saleReturns.findMany({
    where: and(
      eq(saleReturns.status, "processed"),
      gte(saleReturns.createdAt, fromDate),
      lte(saleReturns.createdAt, toDate)
    ),
    with: {
      items: true
    }
  });
  const expensesData = await db.query.expenses.findMany({
    where: and(
      gte(expenses.date, fromDate),
      lte(expenses.date, toDate)
    ),
    with: {
      category: true
    }
  });
  const salesRevenue = salesData.reduce((sum, s) => sum + (s.totalAmount || 0), 0);
  const salesCost = salesData.reduce((sum, s) => sum + (s.totalCost || 0), 0);
  const totalTax = salesData.reduce((sum, s) => sum + (s.taxAmount || 0), 0);
  const reparationsRevenue = reparationsData.reduce((sum, r) => sum + (r.price || 0), 0);
  const reparationsCost = reparationsData.reduce((sum, r) => sum + (r.totalCost || 0), 0);
  const reparationsProfit = reparationsRevenue - reparationsCost;
  const returnsRevenue = returnsData.reduce((sum, r) => sum + (r.totalAmount || 0), 0);
  const returnsCost = returnsData.reduce((sum, r) => sum + (r.totalCost || 0), 0);
  const totalRevenue = salesRevenue + reparationsRevenue - returnsRevenue;
  const totalCost = salesCost + reparationsCost - returnsCost;
  const grossProfit = totalRevenue - totalCost;
  const numberOfSales = salesData.length;
  const numberOfReparations = reparationsData.length;
  const numberOfReturns = returnsData.length;
  const avgOrderValue = numberOfSales > 0 ? salesRevenue / numberOfSales : 0;
  const salesIncome = salesData.reduce((sum, s) => sum + (s.paidAmount || 0), 0);
  const reparationsIncome = reparationsData.reduce((sum, r) => sum + (r.paidAmount || 0), 0);
  const actualIncome = salesIncome + reparationsIncome;
  const salesReceivables = salesData.reduce(
    (sum, s) => sum + ((s.totalAmount || 0) - (s.paidAmount || 0)),
    0
  );
  const reparationsReceivables = reparationsData.reduce(
    (sum, r) => sum + ((r.price || 0) - (r.paidAmount || 0)),
    0
  );
  const pendingReceivables = salesReceivables + reparationsReceivables;
  const totalExpenses = expensesData.reduce((sum, e) => sum + (e.amount || 0), 0);
  const netProfit = actualIncome - totalCost - totalExpenses;
  const expensesByCategory = {};
  for (const expense of expensesData) {
    const catId = expense.categoryId || "uncategorized";
    const catName = ((_a = expense.category) == null ? void 0 : _a.name) || "Uncategorized";
    if (!expensesByCategory[catId]) {
      expensesByCategory[catId] = {
        categoryId: expense.categoryId,
        categoryName: catName,
        total: 0,
        count: 0
      };
    }
    expensesByCategory[catId].total += expense.amount;
    expensesByCategory[catId].count += 1;
  }
  const expenseBreakdown = Object.values(expensesByCategory).sort((a, b) => b.total - a.total);
  const productRevenue = {};
  for (const sale of salesData) {
    for (const item of sale.items) {
      const productId = item.productId;
      const productName = ((_b = item.product) == null ? void 0 : _b.name) || "Unknown";
      if (!productRevenue[productId]) {
        productRevenue[productId] = {
          id: productId,
          name: productName,
          revenue: 0,
          unitsSold: 0,
          avgPrice: 0
        };
      }
      productRevenue[productId].revenue += item.lineTotal;
      productRevenue[productId].unitsSold += item.quantity;
    }
  }
  Object.values(productRevenue).forEach((p) => {
    p.avgPrice = p.unitsSold > 0 ? p.revenue / p.unitsSold : 0;
  });
  const topProducts = Object.values(productRevenue).sort((a, b) => b.revenue - a.revenue).slice(0, 10);
  const supplierRevenue = {};
  for (const sale of salesData) {
    if (sale.supplierId && sale.supplier) {
      if (!supplierRevenue[sale.supplierId]) {
        supplierRevenue[sale.supplierId] = {
          id: sale.supplierId,
          name: sale.supplier.name,
          revenue: 0,
          salesCount: 0
        };
      }
      supplierRevenue[sale.supplierId].revenue += sale.totalAmount || 0;
      supplierRevenue[sale.supplierId].salesCount += 1;
    }
  }
  const topSuppliers = Object.values(supplierRevenue).sort((a, b) => b.revenue - a.revenue).slice(0, 10);
  const recentProductSales = salesData.map((s) => {
    var _a2, _b2;
    return {
      id: s.id,
      sourceType: "product",
      totalAmount: s.totalAmount,
      paidAmount: s.paidAmount,
      paymentStatus: s.paymentStatus,
      taxAmount: s.taxAmount,
      status: s.status,
      createdAt: s.createdAt,
      supplierName: (_a2 = s.supplier) == null ? void 0 : _a2.name,
      customerName: ((_b2 = s.customer) == null ? void 0 : _b2.name) || s.clientName,
      itemCount: s.items.length,
      reportedIssue: null
    };
  });
  const recentReparationSales = reparationsData.map((r) => {
    var _a2;
    return {
      id: r.id,
      sourceType: "reparation",
      totalAmount: r.price || 0,
      paidAmount: r.paidAmount || 0,
      paymentStatus: r.paymentStatus || "unpaid",
      taxAmount: 0,
      status: "confirmed",
      createdAt: r.createdAt,
      supplierName: null,
      customerName: ((_a2 = r.customer) == null ? void 0 : _a2.name) || null,
      itemCount: (r.items || []).length,
      reportedIssue: r.reportedIssue || null
    };
  });
  const recentSales = [...recentProductSales, ...recentReparationSales].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 10);
  const salesByPaymentStatus = {
    paid: salesData.filter((s) => s.paymentStatus === "paid").length + reparationsData.filter((r) => r.paymentStatus === "paid").length,
    partial: salesData.filter((s) => s.paymentStatus === "partial").length + reparationsData.filter((r) => r.paymentStatus === "partial").length,
    unpaid: salesData.filter((s) => s.paymentStatus === "unpaid").length + reparationsData.filter((r) => (r.paymentStatus || "unpaid") === "unpaid").length
  };
  return {
    period: {
      from: fromDate.toISOString(),
      to: toDate.toISOString()
    },
    summary: {
      totalRevenue,
      totalCost,
      grossProfit,
      actualIncome,
      pendingReceivables,
      totalExpenses,
      netProfit,
      taxesCollected: totalTax,
      numberOfSales,
      numberOfReparations,
      numberOfReturns,
      avgOrderValue,
      reparationsRevenue,
      reparationsCost,
      reparationsProfit,
      returnsRevenue,
      returnsCost
    },
    salesByPaymentStatus,
    topProducts,
    topSuppliers,
    expenseBreakdown,
    recentSales
  };
});

export { summary_get as default };
//# sourceMappingURL=summary.get.mjs.map
