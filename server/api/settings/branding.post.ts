import { eq } from 'drizzle-orm';
import { storeSiteAsset } from '../../utils/media';

/**
 * Branding upload: logo plus favicon and OpenGraph derivatives (generated
 * client-side with canvas, Workers have no image processing). Multipart:
 *   logo (file), favicon (file?), ogImage (file?)
 */
export default defineEventHandler(async (event) => {
  const form = await readFormData(event);
  const db = useDB();
  const updates: Record<string, unknown> = { updatedAt: new Date() };

  const logo = form.get('logo');
  if (logo instanceof File) {
    const stored = await storeSiteAsset({
      scope: 'branding',
      data: logo,
      filename: logo.name,
      mimeType: logo.type,
    });
    updates.logoUrl = stored.url;
  }

  const favicon = form.get('favicon');
  if (favicon instanceof File) {
    const stored = await storeSiteAsset({
      scope: 'branding',
      data: favicon,
      filename: favicon.name || 'favicon.png',
      mimeType: favicon.type || 'image/png',
    });
    updates.faviconUrl = stored.url;
  }

  const ogImage = form.get('ogImage');
  if (ogImage instanceof File) {
    const stored = await storeSiteAsset({
      scope: 'branding',
      data: ogImage,
      filename: ogImage.name || 'og-image.png',
      mimeType: ogImage.type || 'image/png',
    });
    updates.ogImageUrl = stored.url;
  }

  if (Object.keys(updates).length === 1) {
    throw createError({ statusCode: 400, message: 'No branding files provided' });
  }

  await db.update(tables.settings).set(updates).where(eq(tables.settings.id, 1));

  return {
    logoUrl: updates.logoUrl ?? null,
    faviconUrl: updates.faviconUrl ?? null,
    ogImageUrl: updates.ogImageUrl ?? null,
  };
});
