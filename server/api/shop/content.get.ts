import { eq } from 'drizzle-orm';
import { resolveStorageConfig, rewriteMediaUrl } from '../../utils/storage';

/** Admin-managed landing content: partner logos, testimonials, deals promo. */
export default defineEventHandler(async () => {
  const db = useDB();
  const [row, storage] = await Promise.all([
    db.query.settings.findFirst({ where: eq(tables.settings.id, 1) }),
    resolveStorageConfig(),
  ]);

  const partners = Array.isArray(row?.partners)
    ? (row!.partners as Array<{ name?: string; imageUrl?: string }>)
        .filter((p) => p?.imageUrl)
        .map((p) => ({
          name: p.name || '',
          imageUrl: rewriteMediaUrl(p.imageUrl!, storage.publicUrl ?? null),
        }))
    : [];

  const testimonials = Array.isArray(row?.testimonials)
    ? (row!.testimonials as Array<{ name?: string; text?: string; rating?: number }>)
        .filter((tm) => tm?.name && tm?.text)
        .map((tm) => ({
          name: tm.name!,
          text: String(tm.text).slice(0, 280),
          rating: Math.min(5, Math.max(1, Number(tm.rating) || 5)),
        }))
    : [];

  return {
    partners,
    testimonials,
    deals: row?.dealsEnabled
      ? {
          title: row.dealsTitle || null,
          text: row.dealsText || null,
          url: row.dealsUrl || '/shop',
        }
      : null,
  };
});
