import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, K as reparations } from '../../../nitro/nitro.mjs';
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
      message: "Reparation ID is required"
    });
  }
  const reparation = await db.query.reparations.findFirst({
    where: eq(reparations.id, id)
  });
  if (!reparation) {
    throw createError({
      statusCode: 404,
      message: "Reparation not found"
    });
  }
  if (reparation.status === "completed" && reparation.closedAt) {
    throw createError({
      statusCode: 400,
      message: "Cannot delete completed reparations. Cancel it instead."
    });
  }
  await db.delete(reparations).where(eq(reparations.id, id));
  return { success: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
