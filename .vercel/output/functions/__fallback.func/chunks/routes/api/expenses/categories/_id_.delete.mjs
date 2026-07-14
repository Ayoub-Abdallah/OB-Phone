import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, L as expenses, M as expenseCategories } from '../../../../nitro/nitro.mjs';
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
      message: "Category ID is required"
    });
  }
  const categoryExpenses = await db.query.expenses.findFirst({
    where: eq(expenses.categoryId, id)
  });
  if (categoryExpenses) {
    throw createError({
      statusCode: 400,
      message: "Cannot delete category with existing expenses. Deactivate instead."
    });
  }
  await db.delete(expenseCategories).where(eq(expenseCategories.id, id));
  return { success: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
