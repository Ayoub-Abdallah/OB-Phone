import { d as defineEventHandler, b as useDB, g as getQuery, K as reparations } from '../../nitro/nitro.mjs';
import { desc } from 'drizzle-orm';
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
  const status = query.status;
  const search = query.search;
  let reparationsList = await db.query.reparations.findMany({
    orderBy: [desc(reparations.createdAt)],
    with: {
      customer: true,
      items: true
    }
  });
  const toMs = (val) => {
    if (!val) return 0;
    if (val instanceof Date) return val.getTime();
    const n = typeof val === "string" ? Number(val) : val;
    if (Number.isNaN(n)) return 0;
    return n < 1e12 ? n * 1e3 : n;
  };
  if (startDate || endDate) {
    const fromMs = startDate ? (/* @__PURE__ */ new Date(startDate + "T00:00:00")).getTime() : 0;
    const toDate = endDate ? /* @__PURE__ */ new Date(endDate + "T23:59:59.999") : /* @__PURE__ */ new Date();
    const toMsVal = toDate.getTime();
    reparationsList = reparationsList.filter((r) => {
      const ts = toMs(r.createdAt);
      if (startDate && ts < fromMs) return false;
      if (endDate && ts > toMsVal) return false;
      return true;
    });
  }
  if (status && status !== "all") {
    reparationsList = reparationsList.filter((r) => r.status === status);
  }
  if (search) {
    const q = search.toLowerCase();
    reparationsList = reparationsList.filter((r) => {
      var _a, _b;
      return (r.id || "").toLowerCase().includes(q) || (r.reportedIssue || "").toLowerCase().includes(q) || (((_a = r.customer) == null ? void 0 : _a.name) || "").toLowerCase().includes(q) || (((_b = r.customer) == null ? void 0 : _b.phone) || "").toLowerCase().includes(q);
    });
  }
  return reparationsList;
});

export { index_get as default };
//# sourceMappingURL=index.get9.mjs.map
