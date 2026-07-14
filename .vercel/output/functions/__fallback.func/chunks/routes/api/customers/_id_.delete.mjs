import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, H as sales, I as customers } from '../../../nitro/nitro.mjs';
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

const _id__delete = defineEventHandler(async (event) => {
  const db = useDB();
  const id = getRouterParam(event, "id");
  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Customer ID is required"
    });
  }
  const customerSales = await db.query.sales.findFirst({
    where: eq(sales.customerId, id)
  });
  if (customerSales) {
    throw createError({
      statusCode: 400,
      message: "Cannot delete customer with existing sales. Deactivate instead."
    });
  }
  await db.delete(customers).where(eq(customers.id, id));
  return { success: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
