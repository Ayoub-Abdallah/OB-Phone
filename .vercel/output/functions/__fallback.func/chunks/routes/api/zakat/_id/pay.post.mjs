import { d as defineEventHandler, b as useDB, C as getRouterParam, x as readBody, c as createError, ah as zakatHistory } from '../../../../nitro/nitro.mjs';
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

const pay_post = defineEventHandler(async (event) => {
  var _a, _b;
  const db = useDB();
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Zakat record ID is required"
    });
  }
  const record = await db.query.zakatHistory.findFirst({
    where: eq(zakatHistory.id, id)
  });
  if (!record) {
    throw createError({
      statusCode: 404,
      message: "Zakat record not found"
    });
  }
  if (record.isPaid) {
    throw createError({
      statusCode: 400,
      message: "This Zakat record is already marked as paid"
    });
  }
  await db.update(zakatHistory).set({
    isPaid: true,
    paidAt: /* @__PURE__ */ new Date(),
    paidAmount: (_a = body.paidAmount) != null ? _a : record.zakatAmount,
    paymentMethod: body.paymentMethod,
    paymentReference: body.paymentReference,
    notes: (_b = body.notes) != null ? _b : record.notes,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(zakatHistory.id, id));
  const updated = await db.query.zakatHistory.findFirst({
    where: eq(zakatHistory.id, id)
  });
  return updated;
});

export { pay_post as default };
//# sourceMappingURL=pay.post.mjs.map
