import { d as defineEventHandler, b as useDB, x as readBody, c as createError, r as generateId, ah as zakatHistory } from '../../../nitro/nitro.mjs';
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

const history_post = defineEventHandler(async (event) => {
  const db = useDB();
  const body = await readBody(event);
  if (body.totalAssets === void 0 || body.zakatAmount === void 0) {
    throw createError({
      statusCode: 400,
      message: "Total assets and zakat amount are required"
    });
  }
  const id = generateId("zakat");
  await db.insert(zakatHistory).values({
    id,
    zakatDate: body.zakatDate ? new Date(body.zakatDate) : /* @__PURE__ */ new Date(),
    inventoryValue: body.inventoryValue || 0,
    cashBalance: body.cashBalance || 0,
    receivables: body.receivables || 0,
    otherAssets: body.otherAssets || 0,
    totalAssets: body.totalAssets,
    shortTermLiabilities: body.shortTermLiabilities || 0,
    netZakatableAssets: body.netZakatableAssets,
    nisabAtTime: body.nisabAtTime,
    meetsNisab: body.meetsNisab,
    zakatAmount: body.zakatAmount,
    zakatRate: body.zakatRate || 2.5,
    isPaid: false,
    notes: body.notes,
    currency: body.currency || "DZD"
  });
  const record = await db.query.zakatHistory.findFirst({
    where: eq(zakatHistory.id, id)
  });
  return record;
});

export { history_post as default };
//# sourceMappingURL=history.post.mjs.map
