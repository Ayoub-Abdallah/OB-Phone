import { d as defineEventHandler, C as getRouterParam, B as getUserSession, b as useDB, P as webOrders, c as createError, I as customers, r as generateId, H as sales, Q as saleItems } from '../../../../nitro/nitro.mjs';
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

const convert_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const id = getRouterParam(event, "id");
  const session = await getUserSession(event);
  const db = useDB();
  const order = await db.query.webOrders.findFirst({
    where: eq(webOrders.id, id),
    with: { items: { with: { product: true, variant: true } } }
  });
  if (!order) {
    throw createError({ statusCode: 404, message: "Order not found" });
  }
  if (order.saleId) {
    throw createError({ statusCode: 400, message: "Order was already converted to a sale" });
  }
  if (order.status !== "confirmed" && order.status !== "delivered") {
    throw createError({
      statusCode: 400,
      message: "Confirm the order before converting it to a sale"
    });
  }
  let customer = await db.query.customers.findFirst({
    where: eq(customers.phone, order.phone)
  });
  if (!customer) {
    const customerId = generateId("cust");
    await db.insert(customers).values({
      id: customerId,
      name: order.customerName,
      phone: order.phone,
      notes: "Created from web order"
    });
    customer = await db.query.customers.findFirst({
      where: eq(customers.id, customerId)
    });
  }
  const saleId = generateId("sale");
  let totalCost = 0;
  for (const item of order.items) {
    const unitCost = (_d = (_c = (_a = item.variant) == null ? void 0 : _a.costPrice) != null ? _c : (_b = item.product) == null ? void 0 : _b.costPrice) != null ? _d : 0;
    totalCost += unitCost * item.quantity;
  }
  await db.insert(sales).values({
    id: saleId,
    userId: ((_e = session.user) == null ? void 0 : _e.id) || null,
    customerId: customer.id,
    status: "confirmed",
    paymentStatus: "unpaid",
    totalAmount: order.totalAmount,
    totalCost,
    paidAmount: 0,
    clientName: order.customerName,
    clientInfo: order.phone,
    notes: order.note ? `Web order ${order.orderNumber}: ${order.note}` : `Web order ${order.orderNumber}`,
    metadata: { webOrderId: order.id, webOrderNumber: order.orderNumber },
    confirmedAt: /* @__PURE__ */ new Date()
  });
  for (const item of order.items) {
    await db.insert(saleItems).values({
      id: generateId("sitem"),
      saleId,
      productId: item.productId,
      variantId: item.variantId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      unitCost: (_i = (_h = (_f = item.variant) == null ? void 0 : _f.costPrice) != null ? _h : (_g = item.product) == null ? void 0 : _g.costPrice) != null ? _i : 0,
      lineTotal: item.lineTotal
    });
  }
  await db.update(customers).set({
    currentBalance: (customer.currentBalance || 0) + order.totalAmount,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(customers.id, customer.id));
  await db.update(webOrders).set({
    saleId,
    customerId: customer.id,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(webOrders.id, id));
  return { success: true, saleId, customerId: customer.id };
});

export { convert_post as default };
//# sourceMappingURL=convert.post.mjs.map
