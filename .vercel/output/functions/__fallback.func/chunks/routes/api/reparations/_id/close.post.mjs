import { d as defineEventHandler, b as useDB, W as getRouterParams, x as readBody, c as createError, K as reparations, X as reparationItems, p as productVariants, i as products, r as generateId, s as stockMovements, O as syncProductStockFromVariants, J as payments, I as customers } from '../../../../nitro/nitro.mjs';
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

const close_post = defineEventHandler(async (event) => {
  var _a, _b;
  const db = useDB();
  const params = getRouterParams(event);
  const body = await readBody(event);
  const id = params.id;
  if (!id) throw createError({ statusCode: 400, message: "Reparation id required" });
  const rep = await db.query.reparations.findFirst({ where: eq(reparations.id, id) });
  if (!rep) throw createError({ statusCode: 404, message: "Reparation not found" });
  const items = await db.query.reparationItems.findMany({ where: eq(reparationItems.reparationId, id) });
  const now = Math.floor(Date.now() / 1e3);
  const stockMovementsCreated = [];
  for (const it of items) {
    const qty = it.quantity || 0;
    if (qty <= 0) continue;
    let currentStock = 0;
    if (it.variantId) {
      const variant = await db.query.productVariants.findFirst({ where: eq(productVariants.id, it.variantId) });
      if (!variant) throw createError({ statusCode: 404, message: "Variant not found" });
      currentStock = (_a = variant.stockQuantity) != null ? _a : 0;
    } else {
      const product = await db.query.products.findFirst({ where: eq(products.id, it.productId) });
      if (!product) throw createError({ statusCode: 404, message: "Product not found" });
      currentStock = (_b = product.stockQuantity) != null ? _b : 0;
    }
    if (currentStock < qty) {
      throw createError({ statusCode: 400, message: `Insufficient stock for product ${it.productId}` });
    }
    const newStock = currentStock - qty;
    const movId = generateId("mov");
    await db.insert(stockMovements).values({
      id: movId,
      productId: it.productId,
      variantId: it.variantId || null,
      type: "out",
      quantity: -qty,
      stockBefore: currentStock,
      stockAfter: newStock,
      unitCost: it.unitCost || null,
      reference: `REPAIR-${id}`,
      reason: "Parts used for reparation",
      supplierId: null
    });
    stockMovementsCreated.push(movId);
    if (it.variantId) {
      await db.update(productVariants).set({ stockQuantity: newStock, updatedAt: /* @__PURE__ */ new Date() }).where(eq(productVariants.id, it.variantId));
      await syncProductStockFromVariants(db, it.productId);
    } else {
      await db.update(products).set({ stockQuantity: newStock, updatedAt: /* @__PURE__ */ new Date() }).where(eq(products.id, it.productId));
    }
  }
  const itemsRow = await db.query.reparationItems.findMany({ where: eq(reparationItems.reparationId, id) });
  const partsCost = itemsRow.reduce((s, it) => s + (it.unitCost || 0) * (it.quantity || 0), 0);
  const labor = (rep == null ? void 0 : rep.laborCost) || 0;
  const totalCost = partsCost + labor;
  const price = body.price || (rep == null ? void 0 : rep.price) || Math.round(totalCost * 1.3 * 100) / 100;
  await db.update(reparations).set({ partsCost, laborCost: labor, totalCost, price, status: "repaired", closedAt: now }).where(eq(reparations.id, id));
  let paymentId = null;
  if (body.payment && body.payment.amount && body.payment.amount > 0) {
    paymentId = generateId("pay");
    await db.insert(payments).values({
      id: paymentId,
      saleId: null,
      customerId: rep.customerId || null,
      amount: body.payment.amount,
      paymentMethod: body.payment.method || "cash",
      reference: body.payment.reference || null,
      notes: body.payment.notes || null,
      createdBy: body.payment.createdBy || null,
      createdAt: now,
      reparationId: id
    });
    const newPaid = (rep.paidAmount || 0) + body.payment.amount;
    const newStatus = newPaid >= price - 0.01 ? "paid" : newPaid > 0 ? "partial" : "unpaid";
    await db.update(reparations).set({ paidAmount: newPaid, paymentStatus: newStatus }).where(eq(reparations.id, id));
    if (rep.customerId) {
      const customer = await db.query.customers.findFirst({ where: eq(customers.id, rep.customerId) });
      if (customer) {
        const newBal = (customer.currentBalance || 0) - body.payment.amount;
        await db.update(customers).set({ currentBalance: Math.max(0, newBal), updatedAt: /* @__PURE__ */ new Date() }).where(eq(customers.id, rep.customerId));
      }
    }
  }
  return { id, closedAt: now, stockMovementsCreated, paymentId };
});

export { close_post as default };
//# sourceMappingURL=close.post.mjs.map
