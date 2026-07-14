import { d as defineEventHandler, b as useDB, $ as settings, B as getUserSession } from '../../nitro/nitro.mjs';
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

const index_get = defineEventHandler(async (event) => {
  const db = useDB();
  let [row] = await db.select().from(settings).where(eq(settings.id, 1)).limit(1);
  if (!row) {
    [row] = await db.insert(settings).values({
      id: 1,
      businessName: "Atlas Inventory",
      currency: "DZD",
      defaultMargin: 30,
      lowStockAlert: true,
      outOfStockAlert: true,
      emailDailyReport: false,
      language: "fr",
      theme: "default",
      invoiceTemplate: null
    }).returning();
  }
  const session = await getUserSession(event);
  if (!session.user) {
    return {
      id: row.id,
      businessName: row.businessName,
      currency: row.currency,
      language: row.language,
      theme: row.theme,
      logoUrl: row.logoUrl,
      faviconUrl: row.faviconUrl,
      ogImageUrl: row.ogImageUrl,
      showSiteName: row.showSiteName,
      siteTitle: row.siteTitle,
      siteDescription: row.siteDescription,
      facebookUrl: row.facebookUrl,
      instagramUrl: row.instagramUrl,
      tiktokUrl: row.tiktokUrl,
      mapLat: row.mapLat,
      mapLng: row.mapLng,
      siteUrl: row.siteUrl,
      phoneCountryCode: row.phoneCountryCode,
      storePhone: row.storePhone,
      storeAddress: row.storeAddress
    };
  }
  const { r2SecretEnc, r2AccountId, r2AccessKeyId, r2Bucket, r2Endpoint, r2PublicUrl, ...rest } = row;
  if (session.user.role === "admin") {
    return {
      ...rest,
      r2AccountId,
      r2AccessKeyId,
      r2Bucket,
      r2Endpoint,
      r2PublicUrl,
      r2HasSecret: !!r2SecretEnc
    };
  }
  return rest;
});

export { index_get as default };
//# sourceMappingURL=index.get12.mjs.map
