import { d as defineEventHandler, b as useDB, C as getRouterParam, x as readBody, c as createError, L as expenses } from '../../../nitro/nitro.mjs';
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

const _id__put = defineEventHandler(async (event) => {
  const db = useDB();
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Expense ID is required"
    });
  }
  await db.update(expenses).set({
    categoryId: body.categoryId || null,
    description: body.description,
    amount: body.amount,
    date: body.date ? new Date(body.date) : void 0,
    paymentMethod: body.paymentMethod,
    reference: body.reference || null,
    notes: body.notes || null,
    isRecurring: body.isRecurring,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(expenses.id, id));
  return { success: true };
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
