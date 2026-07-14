import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, K as reparations, J as payments } from '../../../nitro/nitro.mjs';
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
      message: "Reparation ID is required"
    });
  }
  const reparation = await db.query.reparations.findFirst({
    where: eq(reparations.id, id),
    with: {
      customer: true,
      items: {
        with: {
          product: true,
          variant: true
        }
      },
      handler: {
        columns: {
          id: true,
          name: true,
          email: true
        }
      }
    }
  });
  if (!reparation) {
    throw createError({
      statusCode: 404,
      message: "Reparation not found"
    });
  }
  const payments$1 = await db.query.payments.findMany({
    where: eq(payments.reparationId, id),
    orderBy: (payments2, { desc }) => [desc(payments2.createdAt)]
  });
  return {
    ...reparation,
    payments: payments$1
  };
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
