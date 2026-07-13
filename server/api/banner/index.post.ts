import { asc } from 'drizzle-orm';
import { storeSiteAsset } from '../../utils/media';

/**
 * Create a banner slide. Multipart form:
 *   image (file, optional — single mode allows text-only sets),
 *   headline, subheadline, textPosition, cta1Label, cta1Url,
 *   cta2Label, cta2Url, cta2External
 */
export default defineEventHandler(async (event) => {
  const form = await readFormData(event);
  const db = useDB();

  let imagePathname: string | null = null;
  let imageUrl: string | null = null;
  const image = form.get('image');
  if (image instanceof File && image.size > 0) {
    const stored = await storeSiteAsset({
      scope: 'banner',
      data: image,
      filename: image.name,
      mimeType: image.type,
    });
    imagePathname = stored.pathname;
    imageUrl = stored.url;
  }

  const existing = await db.query.bannerSlides.findMany({
    orderBy: [asc(tables.bannerSlides.sortOrder)],
  });
  const sortOrder = existing.length > 0
    ? Math.max(...existing.map((s) => s.sortOrder ?? 0)) + 1
    : 0;

  const str = (key: string) => {
    const v = form.get(key);
    return typeof v === 'string' && v.trim() ? v.trim().slice(0, 300) : null;
  };
  const VALID_POSITIONS = ['top-start', 'top-center', 'top-end', 'middle-start', 'middle-center', 'middle-end', 'bottom-start', 'bottom-center', 'bottom-end', 'start', 'center', 'end'];
  const position = str('textPosition');

  const id = generateId('slide');
  await db.insert(tables.bannerSlides).values({
    id,
    imagePathname,
    imageUrl,
    headline: str('headline'),
    subheadline: str('subheadline'),
    textPosition: VALID_POSITIONS.includes(position || '') ? position : 'middle-center',
    cta1Label: str('cta1Label'),
    cta1Url: str('cta1Url') || '/shop',
    cta2Label: str('cta2Label'),
    cta2Url: str('cta2Url'),
    cta2External: form.get('cta2External') === 'true',
    sortOrder,
    active: true,
  });

  return db.query.bannerSlides.findFirst({
    where: (slides, { eq }) => eq(slides.id, id),
  });
});
