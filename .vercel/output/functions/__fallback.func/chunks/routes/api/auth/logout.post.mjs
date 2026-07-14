import { d as defineEventHandler, A as clearUserSession } from '../../../nitro/nitro.mjs';
import 'aws4fetch';
import 'drizzle-orm';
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

const logout_post = defineEventHandler(async (event) => {
  await clearUserSession(event);
  return {
    success: true
  };
});

export { logout_post as default };
//# sourceMappingURL=logout.post.mjs.map
