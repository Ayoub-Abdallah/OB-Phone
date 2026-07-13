import { eq } from 'drizzle-orm';

/** Public storefront configuration (safe subset of settings). */
export default defineEventHandler(async () => {
  const db = useDB();
  const settings = await db.query.settings.findFirst({
    where: eq(tables.settings.id, 1),
  });

  return {
    businessName: settings?.businessName || 'Atlas',
    currency: settings?.currency || 'DZD',
    storePhone: settings?.storePhone || null,
    storeAddress: settings?.storeAddress || null,
    phoneCountryCode: settings?.phoneCountryCode || '+213',
    siteUrl: settings?.siteUrl || null,
    logoUrl: settings?.logoUrl || null,
    faviconUrl: settings?.faviconUrl || null,
    ogImageUrl: settings?.ogImageUrl || null,
    showSiteName: settings?.showSiteName !== false,
    siteTitle: settings?.siteTitle || null,
    siteDescription: settings?.siteDescription || null,
    facebookUrl: settings?.facebookUrl || null,
    instagramUrl: settings?.instagramUrl || null,
    tiktokUrl: settings?.tiktokUrl || null,
    mapLat: settings?.mapLat ?? null,
    mapLng: settings?.mapLng ?? null,
  };
});
