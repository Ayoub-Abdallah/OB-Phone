import { eq } from 'drizzle-orm';

/** Body: { orderedIds: string[] } */
export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const orderedIds: string[] = Array.isArray(body?.orderedIds) ? body.orderedIds : [];
  if (orderedIds.length === 0) {
    throw createError({ statusCode: 400, message: 'orderedIds is required' });
  }

  const db = useDB();
  for (let i = 0; i < orderedIds.length; i++) {
    await db
      .update(tables.bannerSlides)
      .set({ sortOrder: i, updatedAt: new Date() })
      .where(eq(tables.bannerSlides.id, orderedIds[i]!));
  }
  return { success: true };
});
