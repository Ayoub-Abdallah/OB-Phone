import { d as defineEventHandler, b as useDB, g as getQuery, H as sales, K as reparations } from '../../nitro/nitro.mjs';
import { desc, and, ne } from 'drizzle-orm';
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

const index_get = defineEventHandler(async (event) => {
  const db = useDB();
  const query = getQuery(event);
  const startDate = query.startDate;
  const endDate = query.endDate;
  const search = query.search;
  const sourceFilter = query.source;
  const toMsTimestamp = (val) => {
    if (!val) return 0;
    if (val instanceof Date) return val.getTime();
    const n = typeof val === "string" ? Number(val) : val;
    if (Number.isNaN(n)) return 0;
    return n < 1e12 ? n * 1e3 : n;
  };
  let salesList = await db.query.sales.findMany({
    orderBy: [desc(sales.createdAt)],
    with: {
      supplier: true,
      user: true,
      customer: true,
      items: {
        with: {
          product: true,
          variant: true
        }
      }
    }
  });
  let combinedList = salesList.map((sale) => ({
    ...sale,
    sourceType: "product"
  }));
  if (sourceFilter !== "product") {
    const reparationsData = await db.query.reparations.findMany({
      where: and(
        ne(reparations.status, "draft"),
        ne(reparations.status, "cancelled")
      ),
      with: {
        customer: true,
        items: true,
        handler: true
      }
    });
    const reparationRecords = reparationsData.map((rep) => ({
      id: rep.id,
      sourceType: "reparation",
      status: "confirmed",
      // Treat completed reparations as confirmed revenue
      reparationStatus: rep.status,
      createdAt: rep.createdAt,
      updatedAt: rep.updatedAt,
      totalAmount: rep.price || 0,
      totalCost: rep.totalCost || 0,
      taxAmount: 0,
      paidAmount: rep.paidAmount || 0,
      paymentStatus: rep.paymentStatus || "unpaid",
      customerId: rep.customerId,
      customer: rep.customer,
      supplier: null,
      user: rep.handler,
      items: (rep.items || []).map((item) => ({
        ...item,
        product: null,
        variant: null,
        lineTotal: item.lineTotal || (item.unitCost || 0) * (item.quantity || 0)
      })),
      reportedIssue: rep.reportedIssue,
      isWarranty: rep.isWarranty,
      partsCost: rep.partsCost,
      laborCost: rep.laborCost,
      price: rep.price
    }));
    combinedList = [...combinedList, ...reparationRecords];
  }
  if (sourceFilter === "product") {
    combinedList = combinedList.filter((item) => item.sourceType === "product");
  } else if (sourceFilter === "reparation") {
    combinedList = combinedList.filter((item) => item.sourceType === "reparation");
  }
  if (startDate || endDate) {
    const fromMs = startDate ? (/* @__PURE__ */ new Date(startDate + "T00:00:00")).getTime() : 0;
    const toMs = endDate ? (/* @__PURE__ */ new Date(endDate + "T23:59:59.999")).getTime() : Date.now();
    combinedList = combinedList.filter((item) => {
      const ts = toMsTimestamp(item.createdAt);
      return ts >= fromMs && ts <= toMs;
    });
  }
  if (search && search.trim()) {
    const searchLower = search.toLowerCase().trim();
    combinedList = combinedList.filter((item) => {
      var _a, _b, _c, _d, _e, _f;
      if (item.id.toLowerCase().includes(searchLower)) return true;
      if ((_b = (_a = item.supplier) == null ? void 0 : _a.name) == null ? void 0 : _b.toLowerCase().includes(searchLower)) return true;
      if ((_d = (_c = item.customer) == null ? void 0 : _c.name) == null ? void 0 : _d.toLowerCase().includes(searchLower)) return true;
      if (item.sourceType === "reparation") {
        if ((_e = item.reportedIssue) == null ? void 0 : _e.toLowerCase().includes(searchLower)) return true;
      }
      if ((_f = item.items) == null ? void 0 : _f.some(
        (it) => {
          var _a2, _b2, _c2, _d2;
          return ((_b2 = (_a2 = it.product) == null ? void 0 : _a2.name) == null ? void 0 : _b2.toLowerCase().includes(searchLower)) || ((_d2 = (_c2 = it.variant) == null ? void 0 : _c2.name) == null ? void 0 : _d2.toLowerCase().includes(searchLower));
        }
      )) return true;
      return false;
    });
  }
  combinedList.sort((a, b) => {
    const tsA = toMsTimestamp(a.createdAt);
    const tsB = toMsTimestamp(b.createdAt);
    return tsB - tsA;
  });
  return combinedList;
});

export { index_get as default };
//# sourceMappingURL=index.get11.mjs.map
