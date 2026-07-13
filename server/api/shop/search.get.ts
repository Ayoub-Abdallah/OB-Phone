import { and, eq } from 'drizzle-orm';
import { shopProductWith, toShopCard } from '../../utils/shop';

/**
 * Live navbar search over name, SKU, brand, description and category name.
 * The DB is SQLite (D1): LOWER()+LIKE misses accented characters, so the
 * published catalog (small by nature) is matched in JS after NFD diacritic
 * stripping, which also covers French accents consistently.
 */
function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const q = typeof query.q === 'string' ? query.q.trim().slice(0, 80) : '';
  const limit = Math.min(12, Math.max(1, Number(query.limit) || 8));

  if (q.length < 2) {
    return { items: [], total: 0, q };
  }

  const db = useDB();
  const rows = await db.query.products.findMany({
    where: and(
      eq(tables.products.published, true),
      eq(tables.products.isActive, true)
    ),
    with: shopProductWith,
  });

  const terms = normalize(q).split(/\s+/).filter(Boolean);
  const matches = rows.filter((p) => {
    const haystack = normalize(
      [p.name, p.sku, p.brand, p.description, p.category?.name]
        .filter(Boolean)
        .join(' ')
    );
    return terms.every((term) => haystack.includes(term));
  });

  // Name matches surface before description-only matches
  const nq = normalize(q);
  matches.sort((a, b) => {
    const aName = normalize(a.name).includes(nq) ? 0 : 1;
    const bName = normalize(b.name).includes(nq) ? 0 : 1;
    return aName - bName;
  });

  return {
    items: matches.slice(0, limit).map(toShopCard),
    total: matches.length,
    q,
  };
});
