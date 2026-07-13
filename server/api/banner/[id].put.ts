import { eq } from 'drizzle-orm';
import { storeSiteAsset } from '../../utils/media';
import { storageDelete } from '../../utils/storage';

/** Update a slide. Multipart form; include an image file to replace it. */
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')!;
  const form = await readFormData(event);
  const db = useDB();

  const slide = await db.query.bannerSlides.findFirst({
    where: eq(tables.bannerSlides.id, id),
  });
  if (!slide) {
    throw createError({ statusCode: 404, message: 'Slide not found' });
  }

  const updates: Record<string, unknown> = { updatedAt: new Date() };

  const image = form.get('image');
  if (image instanceof File && image.size > 0) {
    const stored = await storeSiteAsset({
      scope: 'banner',
      data: image,
      filename: image.name,
      mimeType: image.type,
    });
    updates.imagePathname = stored.pathname;
    updates.imageUrl = stored.url;
    if (slide.imagePathname) {
      try {
        await storageDelete(slide.imagePathname);
      } catch {
        // old object already gone
      }
    }
  }

  for (const key of ['headline', 'subheadline', 'cta1Label', 'cta1Url', 'cta2Label', 'cta2Url'] as const) {
    const v = form.get(key);
    if (typeof v === 'string') updates[key] = v.trim().slice(0, 300) || null;
  }
  const VALID_POSITIONS = ['top-start', 'top-center', 'top-end', 'middle-start', 'middle-center', 'middle-end', 'bottom-start', 'bottom-center', 'bottom-end', 'start', 'center', 'end'];
  const position = form.get('textPosition');
  if (typeof position === 'string' && VALID_POSITIONS.includes(position)) {
    updates.textPosition = position;
  }
  const external = form.get('cta2External');
  if (typeof external === 'string') updates.cta2External = external === 'true';
  const active = form.get('active');
  if (typeof active === 'string') updates.active = active === 'true';

  await db.update(tables.bannerSlides).set(updates).where(eq(tables.bannerSlides.id, id));

  return db.query.bannerSlides.findFirst({ where: eq(tables.bannerSlides.id, id) });
});
