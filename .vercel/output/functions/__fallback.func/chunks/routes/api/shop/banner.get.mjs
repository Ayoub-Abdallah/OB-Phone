import { d as defineEventHandler, b as useDB, a8 as resolveStorageConfig, $ as settings, D as bannerSlides, a9 as rewriteMediaUrl } from '../../../nitro/nitro.mjs';
import { eq, asc } from 'drizzle-orm';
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

const banner_get = defineEventHandler(async () => {
  var _a;
  const db = useDB();
  const [row, slides, storage] = await Promise.all([
    db.query.settings.findFirst({ where: eq(settings.id, 1) }),
    db.query.bannerSlides.findMany({
      where: eq(bannerSlides.active, true),
      orderBy: [asc(bannerSlides.sortOrder), asc(bannerSlides.createdAt)]
    }),
    resolveStorageConfig()
  ]);
  return {
    enabled: !!(row == null ? void 0 : row.bannerEnabled) && slides.length > 0,
    mode: (row == null ? void 0 : row.bannerMode) || "slideshow",
    interval: Math.max(2500, (row == null ? void 0 : row.bannerInterval) || 6e3),
    overlayOpacity: Math.min(90, Math.max(0, (_a = row == null ? void 0 : row.bannerOverlayOpacity) != null ? _a : 45)),
    slides: slides.map((s) => {
      var _a2;
      return {
        id: s.id,
        imageUrl: rewriteMediaUrl(s.imageUrl, (_a2 = storage.publicUrl) != null ? _a2 : null),
        headline: s.headline,
        subheadline: s.subheadline,
        textPosition: s.textPosition || "middle-center",
        cta1Label: s.cta1Label,
        cta1Url: s.cta1Url || "/shop",
        cta2Label: s.cta2Label,
        cta2Url: s.cta2Url,
        cta2External: !!s.cta2External
      };
    })
  };
});

export { banner_get as default };
//# sourceMappingURL=banner.get.mjs.map
