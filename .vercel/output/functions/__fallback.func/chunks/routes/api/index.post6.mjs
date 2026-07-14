import { d as defineEventHandler, b as useDB, x as readBody, c as createError, H as sales, r as generateId, J as payments, I as customers } from '../../nitro/nitro.mjs';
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
  const db = useDB();
  const body = await readBody(event);
  if (!body.saleId) {
    throw createError({
      statusCode: 400,
      message: "Sale ID is required"
    });
  }
  if (!body.amount || body.amount <= 0) {
    throw createError({
      statusCode: 400,
      message: "Valid payment amount is required"
    });
  }
  const sale = await db.query.sales.findFirst({
    where: eq(sales.id, body.saleId)
  });
  if (!sale) {
    throw createError({
      statusCode: 404,
      message: "Sale not found"
    });
  }
  if (sale.status !== "confirmed") {
    throw createError({
      statusCode: 400,
      message: "Can only add payments to confirmed sales"
    });
  }
  const currentPaid = sale.paidAmount || 0;
  const remaining = sale.totalAmount - currentPaid;
  if (body.amount > remaining + 0.01) {
    throw createError({
      statusCode: 400,
      message: `Payment amount exceeds remaining balance of ${remaining.toFixed(2)}`
    });
  }
  const paymentId = generateId("pay");
  const paymentAmount = Math.min(body.amount, remaining);
  const newPaidAmount = currentPaid + paymentAmount;
  let newPaymentStatus = "partial";
  if (newPaidAmount >= sale.totalAmount - 0.01) {
    newPaymentStatus = "paid";
  } else if (newPaidAmount <= 0) {
    newPaymentStatus = "unpaid";
  }
  await db.insert(payments).values({
    id: paymentId,
    saleId: body.saleId,
    customerId: sale.customerId,
    amount: paymentAmount,
    paymentMethod: body.paymentMethod || "cash",
    reference: body.reference || null,
    notes: body.notes || null,
    createdBy: body.createdBy || null
  });
  await db.update(sales).set({
    paidAmount: newPaidAmount,
    paymentStatus: newPaymentStatus,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(sales.id, body.saleId));
  if (sale.customerId) {
    const customer = await db.query.customers.findFirst({
      where: eq(customers.id, sale.customerId)
    });
    if (customer) {
      const newBalance = (customer.currentBalance || 0) - paymentAmount;
      await db.update(customers).set({
        currentBalance: Math.max(0, newBalance),
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq(customers.id, sale.customerId));
    }
  }
  return {
    id: paymentId,
    amount: paymentAmount,
    newPaidAmount,
    newPaymentStatus,
    remainingBalance: sale.totalAmount - newPaidAmount
  };
});

export { index_post as default };
//# sourceMappingURL=index.post6.mjs.map
