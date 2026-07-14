import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, ah as zakatHistory } from '../../../nitro/nitro.mjs';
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
  await db.delete(zakatHistory).where(eq(zakatHistory.id, id));
  return { success: true, message: "Zakat record deleted" };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
