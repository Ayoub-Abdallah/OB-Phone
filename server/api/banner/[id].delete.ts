import { eq } from 'drizzle-orm';
import { storageDelete } from '../../utils/storage';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')!;
  const db = useDB();

  const slide = await db.query.bannerSlides.findFirst({
    where: eq(tables.bannerSlides.id, id),
  });
  if (!slide) {
    throw createError({ statusCode: 404, message: 'Slide not found' });
  }

  await db.delete(tables.bannerSlides).where(eq(tables.bannerSlides.id, id));
  if (slide.imagePathname) {
    try {
      await storageDelete(slide.imagePathname);
    } catch {
      // object already gone
    }
  }

  return { success: true };
});
