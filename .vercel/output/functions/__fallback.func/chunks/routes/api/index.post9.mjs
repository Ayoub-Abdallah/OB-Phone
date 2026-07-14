import { d as defineEventHandler, b as useDB, x as readBody, c as createError, H as sales, r as generateId, N as saleReturns, Q as saleItems, _ as saleReturnItems } from '../../nitro/nitro.mjs';
import { eq } from 'drizzle-orm';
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

const index_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e, _f;
  const db = useDB();
  const body = await readBody(event);
  if (!body.saleId) {
    throw createError({ statusCode: 400, message: "saleId is required" });
  }
  const sale = await db.query.sales.findFirst({ where: eq(sales.id, body.saleId), with: { items: true } });
  if (!sale) throw createError({ statusCode: 404, message: "Sale not found" });
  const id = generateId("ret");
  const now = /* @__PURE__ */ new Date();
  await db.insert(saleReturns).values({
    id,
    saleId: body.saleId,
    userId: ((_b = (_a = event.context) == null ? void 0 : _a.user) == null ? void 0 : _b.id) || null,
    type: body.type || "partial",
    reason: body.reason || null,
    totalAmount: 0,
    totalCost: 0,
    refundedAmount: 0,
    restocked: body.restock !== false,
    status: "pending",
    createdAt: now
  });
  let totalAmount = 0;
  let totalCost = 0;
  if (Array.isArray(body.items)) {
    for (const it of body.items) {
      const saleItem = it.saleItemId ? await db.query.saleItems.findFirst({ where: eq(saleItems.id, it.saleItemId) }) : null;
      const unitPrice = (_d = (_c = saleItem == null ? void 0 : saleItem.unitPrice) != null ? _c : it.unitPrice) != null ? _d : 0;
      const unitCost = (_f = (_e = saleItem == null ? void 0 : saleItem.unitCost) != null ? _e : it.unitCost) != null ? _f : 0;
      const lineTotal = (it.quantity || 0) * unitPrice;
      await db.insert(saleReturnItems).values({
        id: generateId("sri"),
        returnId: id,
        saleItemId: it.saleItemId || null,
        productId: it.productId,
        variantId: it.variantId || null,
        quantity: it.quantity,
        unitPrice,
        unitCost,
        lineTotal,
        restocked: it.restock !== false,
        createdAt: now
      });
      totalAmount += lineTotal;
      totalCost += (it.quantity || 0) * unitCost;
    }
  }
  await db.update(saleReturns).set({ totalAmount, totalCost }).where(eq(saleReturns.id, id));
  if (body.processNow) ;
  return { id, totalAmount, totalCost, status: "pending" };
});

export { index_post as default };
//# sourceMappingURL=index.post9.mjs.map
