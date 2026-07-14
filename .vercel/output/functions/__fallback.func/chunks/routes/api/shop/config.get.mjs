import { d as defineEventHandler, b as useDB, $ as settings } from '../../../nitro/nitro.mjs';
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

const config_get = defineEventHandler(async () => {
  var _a, _b;
  const db = useDB();
  const settings$1 = await db.query.settings.findFirst({
    where: eq(settings.id, 1)
  });
  return {
    businessName: (settings$1 == null ? void 0 : settings$1.businessName) || "Atlas",
    currency: (settings$1 == null ? void 0 : settings$1.currency) || "DZD",
    storePhone: (settings$1 == null ? void 0 : settings$1.storePhone) || null,
    storeAddress: (settings$1 == null ? void 0 : settings$1.storeAddress) || null,
    phoneCountryCode: (settings$1 == null ? void 0 : settings$1.phoneCountryCode) || "+213",
    siteUrl: (settings$1 == null ? void 0 : settings$1.siteUrl) || null,
    logoUrl: (settings$1 == null ? void 0 : settings$1.logoUrl) || null,
    faviconUrl: (settings$1 == null ? void 0 : settings$1.faviconUrl) || null,
    ogImageUrl: (settings$1 == null ? void 0 : settings$1.ogImageUrl) || null,
    showSiteName: (settings$1 == null ? void 0 : settings$1.showSiteName) !== false,
    siteTitle: (settings$1 == null ? void 0 : settings$1.siteTitle) || null,
    siteDescription: (settings$1 == null ? void 0 : settings$1.siteDescription) || null,
    facebookUrl: (settings$1 == null ? void 0 : settings$1.facebookUrl) || null,
    instagramUrl: (settings$1 == null ? void 0 : settings$1.instagramUrl) || null,
    tiktokUrl: (settings$1 == null ? void 0 : settings$1.tiktokUrl) || null,
    mapLat: (_a = settings$1 == null ? void 0 : settings$1.mapLat) != null ? _a : null,
    mapLng: (_b = settings$1 == null ? void 0 : settings$1.mapLng) != null ? _b : null
  };
});

export { config_get as default };
//# sourceMappingURL=config.get.mjs.map
