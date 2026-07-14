import { d as defineEventHandler, b as useDB, W as getRouterParams, c as createError, N as saleReturns, Z as refunds } from '../../../nitro/nitro.mjs';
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

const _id__get = defineEventHandler(async (event) => {
  const db = useDB();
  const params = getRouterParams(event);
  const id = params.id;
  if (!id) throw createError({ statusCode: 400, message: "Return id required" });
  const ret = await db.query.saleReturns.findFirst({ where: eq(saleReturns.id, id), with: { items: true } });
  if (!ret) throw createError({ statusCode: 404, message: "Return not found" });
  const refunds$1 = await db.query.refunds.findMany({ where: eq(refunds.saleReturnId, id) });
  return { ...ret, refunds: refunds$1 };
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
