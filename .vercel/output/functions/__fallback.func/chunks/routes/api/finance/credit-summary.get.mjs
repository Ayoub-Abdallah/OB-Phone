import { d as defineEventHandler, b as useDB, H as sales, I as customers } from '../../../nitro/nitro.mjs';
import { desc, and, eq, ne, sql } from 'drizzle-orm';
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

const creditSummary_get = defineEventHandler(async (event) => {
  var _a;
  const db = useDB();
  const unpaidSales = await db.query.sales.findMany({
    where: and(
      eq(sales.status, "confirmed"),
      ne(sales.paymentStatus, "paid")
    ),
    orderBy: [desc(sales.createdAt)],
    with: {
      customer: true,
      items: {
        with: {
          product: true
        }
      }
    }
  });
  const customersWithBalance = await db.query.customers.findMany({
    where: sql`${customers.currentBalance} > 0`,
    orderBy: [desc(customers.currentBalance)]
  });
  const totalReceivables = unpaidSales.reduce(
    (sum, sale) => sum + ((sale.totalAmount || 0) - (sale.paidAmount || 0)),
    0
  );
  const totalPartiallyPaid = unpaidSales.filter((s) => s.paymentStatus === "partial").reduce((sum, s) => sum + ((s.totalAmount || 0) - (s.paidAmount || 0)), 0);
  const totalUnpaid = unpaidSales.filter((s) => s.paymentStatus === "unpaid").reduce((sum, s) => sum + (s.totalAmount || 0), 0);
  const salesByCustomer = {};
  for (const sale of unpaidSales) {
    const customerId = sale.customerId || "walk-in";
    const customerName = ((_a = sale.customer) == null ? void 0 : _a.name) || sale.clientName || "Walk-in Customer";
    if (!salesByCustomer[customerId]) {
      salesByCustomer[customerId] = {
        customerId: sale.customerId,
        customerName,
        sales: [],
        totalOutstanding: 0
      };
    }
    salesByCustomer[customerId].sales.push(sale);
    salesByCustomer[customerId].totalOutstanding += (sale.totalAmount || 0) - (sale.paidAmount || 0);
  }
  const groupedByCustomer = Object.values(salesByCustomer).sort((a, b) => b.totalOutstanding - a.totalOutstanding);
  const now = /* @__PURE__ */ new Date();
  const overdueSales = unpaidSales.filter(
    (sale) => sale.dueDate && new Date(sale.dueDate) < now
  );
  const overdueAmount = overdueSales.reduce(
    (sum, sale) => sum + ((sale.totalAmount || 0) - (sale.paidAmount || 0)),
    0
  );
  return {
    summary: {
      totalReceivables,
      totalPartiallyPaid,
      totalUnpaid,
      overdueAmount,
      unpaidSalesCount: unpaidSales.filter((s) => s.paymentStatus === "unpaid").length,
      partialSalesCount: unpaidSales.filter((s) => s.paymentStatus === "partial").length,
      overdueSalesCount: overdueSales.length,
      customersWithDebt: customersWithBalance.length
    },
    groupedByCustomer,
    overdueSales: overdueSales.map((s) => {
      var _a2;
      return {
        id: s.id,
        invoiceNumber: s.invoiceNumber,
        customerName: ((_a2 = s.customer) == null ? void 0 : _a2.name) || s.clientName || "Walk-in",
        totalAmount: s.totalAmount,
        paidAmount: s.paidAmount,
        outstanding: (s.totalAmount || 0) - (s.paidAmount || 0),
        dueDate: s.dueDate,
        createdAt: s.createdAt
      };
    }),
    customersWithBalance
  };
});

export { creditSummary_get as default };
//# sourceMappingURL=credit-summary.get.mjs.map
