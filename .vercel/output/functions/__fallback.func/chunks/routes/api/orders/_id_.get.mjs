import { d as defineEventHandler, C as getRouterParam, b as useDB, P as webOrders, c as createError } from '../../../nitro/nitro.mjs';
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
  const id = getRouterParam(event, "id");
  const db = useDB();
  const order = await db.query.webOrders.findFirst({
    where: eq(webOrders.id, id),
    with: {
      items: { with: { product: true, variant: true } },
      customer: true,
      sale: true
    }
  });
  if (!order) {
    throw createError({ statusCode: 404, message: "Order not found" });
  }
  return order;
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
