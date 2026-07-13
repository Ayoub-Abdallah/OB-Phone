import { eq } from 'drizzle-orm';
import { settings } from '~~/server/database/schema';

/**
 * Settings read. This endpoint is public (the storefront needs language,
 * theme and branding before login), so R2 credentials are never included:
 * anonymous callers get a whitelisted subset, authenticated staff get the
 * full row minus the secret (replaced by a boolean flag).
 */
export default defineEventHandler(async (event) => {
  const db = useDB();

  let [row] = await db.select().from(settings).where(eq(settings.id, 1)).limit(1);

  if (!row) {
    [row] = await db.insert(settings).values({
      id: 1,
      businessName: 'Atlas Inventory',
      currency: 'DZD',
      defaultMargin: 30,
      lowStockAlert: true,
      outOfStockAlert: true,
      emailDailyReport: false,
      language: 'fr',
      theme: 'default',
      invoiceTemplate: null,
    }).returning();
  }

  const session = await getUserSession(event);

  if (!session.user) {
    // Public subset: everything the storefront shell needs, nothing more
    return {
      id: row!.id,
      businessName: row!.businessName,
      currency: row!.currency,
      language: row!.language,
      theme: row!.theme,
      logoUrl: row!.logoUrl,
      faviconUrl: row!.faviconUrl,
      ogImageUrl: row!.ogImageUrl,
      showSiteName: row!.showSiteName,
      siteTitle: row!.siteTitle,
      siteDescription: row!.siteDescription,
      facebookUrl: row!.facebookUrl,
      instagramUrl: row!.instagramUrl,
      tiktokUrl: row!.tiktokUrl,
      mapLat: row!.mapLat,
      mapLng: row!.mapLng,
      siteUrl: row!.siteUrl,
      phoneCountryCode: row!.phoneCountryCode,
      storePhone: row!.storePhone,
      storeAddress: row!.storeAddress,
    };
  }

  // Staff: full settings, secret never echoed; R2 config is admin-only
  const { r2SecretEnc, r2AccountId, r2AccessKeyId, r2Bucket, r2Endpoint, r2PublicUrl, ...rest } = row!;
  if ((session.user as { role?: string }).role === 'admin') {
    return {
      ...rest,
      r2AccountId,
      r2AccessKeyId,
      r2Bucket,
      r2Endpoint,
      r2PublicUrl,
      r2HasSecret: !!r2SecretEnc,
    };
  }
  return rest;
});
