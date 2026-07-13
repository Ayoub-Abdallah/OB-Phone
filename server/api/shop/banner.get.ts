import { and, asc, eq } from 'drizzle-orm';
import { resolveStorageConfig, rewriteMediaUrl } from '../../utils/storage';

/** Public hero banner configuration + active slides for the landing page. */
export default defineEventHandler(async () => {
  const db = useDB();
  const [row, slides, storage] = await Promise.all([
    db.query.settings.findFirst({ where: eq(tables.settings.id, 1) }),
    db.query.bannerSlides.findMany({
      where: eq(tables.bannerSlides.active, true),
      orderBy: [asc(tables.bannerSlides.sortOrder), asc(tables.bannerSlides.createdAt)],
    }),
    resolveStorageConfig(),
  ]);

  return {
    enabled: !!row?.bannerEnabled && slides.length > 0,
    mode: row?.bannerMode || 'slideshow',
    interval: Math.max(2500, row?.bannerInterval || 6000),
    overlayOpacity: Math.min(90, Math.max(0, row?.bannerOverlayOpacity ?? 45)),
    slides: slides.map((s) => ({
      id: s.id,
      imageUrl: rewriteMediaUrl(s.imageUrl, storage.publicUrl ?? null),
      headline: s.headline,
      subheadline: s.subheadline,
      textPosition: s.textPosition || 'middle-center',
      cta1Label: s.cta1Label,
      cta1Url: s.cta1Url || '/shop',
      cta2Label: s.cta2Label,
      cta2Url: s.cta2Url,
      cta2External: !!s.cta2External,
    })),
  };
});
