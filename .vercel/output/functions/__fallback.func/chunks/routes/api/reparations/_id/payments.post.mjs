import { d as defineEventHandler, b as useDB, W as getRouterParams, x as readBody, c as createError, K as reparations, r as generateId, J as payments, I as customers } from '../../../../nitro/nitro.mjs';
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

const payments_post = defineEventHandler(async (event) => {
  const db = useDB();
  const params = getRouterParams(event);
  const id = params.id;
  const body = await readBody(event);
  if (!id) throw createError({ statusCode: 400, message: "Reparation id required" });
  if (!body.amount || body.amount <= 0) throw createError({ statusCode: 400, message: "Valid payment amount is required" });
  const rep = await db.query.reparations.findFirst({ where: eq(reparations.id, id) });
  if (!rep) throw createError({ statusCode: 404, message: "Reparation not found" });
  const paymentId = generateId("pay");
  const now = Math.floor(Date.now() / 1e3);
  await db.insert(payments).values({
    id: paymentId,
    saleId: null,
    customerId: rep.customerId || null,
    amount: body.amount,
    paymentMethod: body.paymentMethod || "cash",
    reference: body.reference || null,
    notes: body.notes || null,
    createdBy: body.createdBy || null,
    createdAt: now,
    reparationId: id
  });
  const newPaid = (rep.paidAmount || 0) + body.amount;
  const price = rep.price || 0;
  const newStatus = newPaid >= price - 0.01 ? "paid" : newPaid > 0 ? "partial" : "unpaid";
  await db.update(reparations).set({ paidAmount: newPaid, paymentStatus: newStatus }).where(eq(reparations.id, id));
  if (rep.customerId) {
    const customer = await db.query.customers.findFirst({ where: eq(customers.id, rep.customerId) });
    if (customer) {
      const newBal = (customer.currentBalance || 0) - body.amount;
      await db.update(customers).set({ currentBalance: Math.max(0, newBal), updatedAt: /* @__PURE__ */ new Date() }).where(eq(customers.id, rep.customerId));
    }
  }
  return { id: paymentId, newPaidAmount: newPaid, newPaymentStatus: newStatus };
});

export { payments_post as default };
//# sourceMappingURL=payments.post.mjs.map
