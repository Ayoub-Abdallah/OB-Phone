import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, I as customers } from '../../../nitro/nitro.mjs';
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
  const id = getRouterParam(event, "id");
  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Customer ID is required"
    });
  }
  const customer = await db.query.customers.findFirst({
    where: eq(customers.id, id)
  });
  if (!customer) {
    throw createError({
      statusCode: 404,
      message: "Customer not found"
    });
  }
  return customer;
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
