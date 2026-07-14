import { d as defineEventHandler, b as useDB, a8 as resolveStorageConfig, $ as settings, a9 as rewriteMediaUrl } from '../../../nitro/nitro.mjs';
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

const content_get = defineEventHandler(async () => {
  const db = useDB();
  const [row, storage] = await Promise.all([
    db.query.settings.findFirst({ where: eq(settings.id, 1) }),
    resolveStorageConfig()
  ]);
  const partners = Array.isArray(row == null ? void 0 : row.partners) ? row.partners.filter((p) => p == null ? void 0 : p.imageUrl).map((p) => {
    var _a;
    return {
      name: p.name || "",
      imageUrl: rewriteMediaUrl(p.imageUrl, (_a = storage.publicUrl) != null ? _a : null)
    };
  }) : [];
  const testimonials = Array.isArray(row == null ? void 0 : row.testimonials) ? row.testimonials.filter((tm) => (tm == null ? void 0 : tm.name) && (tm == null ? void 0 : tm.text)).map((tm) => ({
    name: tm.name,
    text: String(tm.text).slice(0, 280),
    rating: Math.min(5, Math.max(1, Number(tm.rating) || 5))
  })) : [];
  return {
    partners,
    testimonials,
    deals: (row == null ? void 0 : row.dealsEnabled) ? {
      title: row.dealsTitle || null,
      text: row.dealsText || null,
      url: row.dealsUrl || "/shop"
    } : null
  };
});

export { content_get as default };
//# sourceMappingURL=content.get.mjs.map
