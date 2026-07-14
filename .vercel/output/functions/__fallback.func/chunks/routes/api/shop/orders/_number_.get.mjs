import { d as defineEventHandler, C as getRouterParam, b as useDB, P as webOrders, c as createError } from '../../../../nitro/nitro.mjs';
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

const _number__get = defineEventHandler(async (event) => {
  const number = getRouterParam(event, "number");
  const db = useDB();
  const order = await db.query.webOrders.findFirst({
    where: eq(webOrders.orderNumber, number),
    with: { items: true }
  });
  if (!order) {
    throw createError({ statusCode: 404, message: "Order not found" });
  }
  return {
    orderNumber: order.orderNumber,
    status: order.status,
    customerName: order.customerName,
    totalAmount: order.totalAmount,
    createdAt: order.createdAt,
    items: order.items.map((i) => ({
      productName: i.productName,
      variantName: i.variantName,
      quantity: i.quantity,
      unitPrice: i.unitPrice,
      lineTotal: i.lineTotal
    }))
  };
});

export { _number__get as default };
//# sourceMappingURL=_number_.get.mjs.map
