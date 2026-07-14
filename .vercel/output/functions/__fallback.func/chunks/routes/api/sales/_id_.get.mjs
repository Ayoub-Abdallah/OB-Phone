import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, H as sales } from '../../../nitro/nitro.mjs';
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
  const saleId = getRouterParam(event, "id");
  if (!saleId) {
    throw createError({
      statusCode: 400,
      message: "Sale ID is required"
    });
  }
  const sale = await db.query.sales.findFirst({
    where: eq(sales.id, saleId),
    with: {
      supplier: true,
      user: true,
      items: {
        with: {
          product: true,
          variant: true
        }
      }
    }
  });
  if (!sale) {
    throw createError({
      statusCode: 404,
      message: "Sale not found"
    });
  }
  return sale;
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
