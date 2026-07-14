import { d as defineEventHandler, C as getRouterParam, c as createError, a7 as storageGet, aj as setHeader } from '../../nitro/nitro.mjs';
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

const ____pathname__get = defineEventHandler(async (event) => {
  const pathname = getRouterParam(event, "pathname");
  if (!pathname || pathname.includes("..")) {
    throw createError({ statusCode: 400, message: "Invalid media path" });
  }
  const object = await storageGet(pathname);
  if (!object) {
    throw createError({ statusCode: 404, message: "File not found" });
  }
  setHeader(event, "Content-Type", object.contentType);
  setHeader(event, "Cache-Control", "public, max-age=31536000, immutable");
  return object.body;
});

export { ____pathname__get as default };
//# sourceMappingURL=_...pathname_.get.mjs.map
