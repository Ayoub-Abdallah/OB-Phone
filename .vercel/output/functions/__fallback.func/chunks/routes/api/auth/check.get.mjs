import { d as defineEventHandler, b as useDB, n as ensureOwnerUser, q as users, c as createError } from '../../../nitro/nitro.mjs';
import { count } from 'drizzle-orm';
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

const check_get = defineEventHandler(async () => {
  try {
    const db = useDB();
    await ensureOwnerUser();
    const [result] = await db.select({ count: count() }).from(users);
    const hasUsers = result.count > 0;
    return {
      hasUsers,
      needsSetup: !hasUsers
    };
  } catch (error) {
    console.error("[auth/check] Error:", error);
    throw createError({
      statusCode: 500,
      message: error instanceof Error ? error.message : "Database error"
    });
  }
});

export { check_get as default };
//# sourceMappingURL=check.get.mjs.map
