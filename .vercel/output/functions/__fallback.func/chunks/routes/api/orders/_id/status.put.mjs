import { d as defineEventHandler, C as getRouterParam, x as readBody, c as createError, b as useDB, P as webOrders, p as productVariants, s as stockMovements, r as generateId, i as products, O as syncProductStockFromVariants } from '../../../../nitro/nitro.mjs';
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

const TRANSITIONS = {
  new: ["confirmed", "cancelled"],
  confirmed: ["delivered", "cancelled"],
  delivered: [],
  cancelled: []
};
const status_put = defineEventHandler(async (event) => {
  var _a;
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  const next = body == null ? void 0 : body.status;
  if (!["confirmed", "delivered", "cancelled"].includes(next)) {
    throw createError({ statusCode: 400, message: "Invalid status" });
  }
  const db = useDB();
  const order = await db.query.webOrders.findFirst({
    where: eq(webOrders.id, id),
    with: { items: { with: { product: true, variant: true } } }
  });
  if (!order) {
    throw createError({ statusCode: 404, message: "Order not found" });
  }
  if (order.saleId) {
    throw createError({
      statusCode: 400,
      message: "Order was converted to a sale; manage it from the sale instead"
    });
  }
  if (!TRANSITIONS[order.status].includes(next)) {
    throw createError({
      statusCode: 400,
      message: `Cannot change status from ${order.status} to ${next}`
    });
  }
  const productsToSync = /* @__PURE__ */ new Set();
  if (next === "confirmed") {
    const insufficient = [];
    for (const item of order.items) {
      const available = item.variant ? item.variant.stockQuantity || 0 : ((_a = item.product) == null ? void 0 : _a.stockQuantity) || 0;
      if (available < item.quantity) {
        insufficient.push({
          productName: item.variantName ? `${item.productName} - ${item.variantName}` : item.productName,
          available,
          requested: item.quantity
        });
      }
    }
    if (insufficient.length > 0) {
      throw createError({
        statusCode: 409,
        statusMessage: "insufficient_stock",
        message: "Insufficient stock for one or more items",
        data: { items: insufficient }
      });
    }
    for (const item of order.items) {
      if (item.variant) {
        const stockBefore = item.variant.stockQuantity || 0;
        const stockAfter = stockBefore - item.quantity;
        await db.update(productVariants).set({ stockQuantity: stockAfter, updatedAt: /* @__PURE__ */ new Date() }).where(eq(productVariants.id, item.variant.id));
        productsToSync.add(item.productId);
        await db.insert(stockMovements).values({
          id: generateId("mov"),
          productId: item.productId,
          variantId: item.variant.id,
          type: "out",
          quantity: -item.quantity,
          stockBefore,
          stockAfter,
          reference: order.orderNumber,
          reason: "Web order confirmed"
        });
      } else if (item.product) {
        const stockBefore = item.product.stockQuantity || 0;
        const stockAfter = stockBefore - item.quantity;
        await db.update(products).set({ stockQuantity: stockAfter, updatedAt: /* @__PURE__ */ new Date() }).where(eq(products.id, item.productId));
        await db.insert(stockMovements).values({
          id: generateId("mov"),
          productId: item.productId,
          variantId: null,
          type: "out",
          quantity: -item.quantity,
          stockBefore,
          stockAfter,
          reference: order.orderNumber,
          reason: "Web order confirmed"
        });
      }
    }
  }
  if (next === "cancelled" && order.status === "confirmed") {
    for (const item of order.items) {
      if (item.variant) {
        const stockBefore = item.variant.stockQuantity || 0;
        const stockAfter = stockBefore + item.quantity;
        await db.update(productVariants).set({ stockQuantity: stockAfter, updatedAt: /* @__PURE__ */ new Date() }).where(eq(productVariants.id, item.variant.id));
        productsToSync.add(item.productId);
        await db.insert(stockMovements).values({
          id: generateId("mov"),
          productId: item.productId,
          variantId: item.variant.id,
          type: "return",
          quantity: item.quantity,
          stockBefore,
          stockAfter,
          reference: order.orderNumber,
          reason: "Web order cancelled"
        });
      } else if (item.product) {
        const stockBefore = item.product.stockQuantity || 0;
        const stockAfter = stockBefore + item.quantity;
        await db.update(products).set({ stockQuantity: stockAfter, updatedAt: /* @__PURE__ */ new Date() }).where(eq(products.id, item.productId));
        await db.insert(stockMovements).values({
          id: generateId("mov"),
          productId: item.productId,
          variantId: null,
          type: "return",
          quantity: item.quantity,
          stockBefore,
          stockAfter,
          reference: order.orderNumber,
          reason: "Web order cancelled"
        });
      }
    }
  }
  for (const productId of productsToSync) {
    await syncProductStockFromVariants(db, productId);
  }
  await db.update(webOrders).set({
    status: next,
    confirmedAt: next === "confirmed" ? /* @__PURE__ */ new Date() : order.confirmedAt,
    deliveredAt: next === "delivered" ? /* @__PURE__ */ new Date() : order.deliveredAt,
    cancelledAt: next === "cancelled" ? /* @__PURE__ */ new Date() : order.cancelledAt,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(webOrders.id, id));
  return { success: true, status: next };
});

export { status_put as default };
//# sourceMappingURL=status.put.mjs.map
