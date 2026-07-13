import { asc } from 'drizzle-orm';

/** Admin: all banner slides, including inactive ones. */
export default defineEventHandler(async () => {
  const db = useDB();
  return db.query.bannerSlides.findMany({
    orderBy: [asc(tables.bannerSlides.sortOrder), asc(tables.bannerSlides.createdAt)],
  });
});
