import { d as defineEventHandler, b as useDB, x as readBody, c as createError, r as generateId, L as expenses } from '../../nitro/nitro.mjs';
import 'aws4fetch';
import 'drizzle-orm';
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
  if (!body.description) {
    throw createError({
      statusCode: 400,
      message: "Expense description is required"
    });
  }
  if (!body.amount || body.amount <= 0) {
    throw createError({
      statusCode: 400,
      message: "Valid expense amount is required"
    });
  }
  if (!body.date) {
    throw createError({
      statusCode: 400,
      message: "Expense date is required"
    });
  }
  const id = generateId("exp");
  await db.insert(expenses).values({
    id,
    categoryId: body.categoryId || null,
    description: body.description,
    amount: body.amount,
    date: new Date(body.date),
    paymentMethod: body.paymentMethod || "cash",
    reference: body.reference || null,
    notes: body.notes || null,
    isRecurring: body.isRecurring || false,
    createdBy: body.createdBy || null
  });
  return { id };
});

export { index_post as default };
//# sourceMappingURL=index.post4.mjs.map
