import { sql } from 'drizzle-orm';
import { activeDbDriver } from '../../utils/db';

/**
 * Admin-only: which database the app is currently talking to, and whether it
 * is reachable. Never returns the API token.
 */
export default defineEventHandler(async () => {
  const driver = activeDbDriver();

  const status: {
    driver: 'http' | 'binding';
    accountId: string | null;
    databaseId: string | null;
    hasToken: boolean;
    reachable: boolean;
    error: string | null;
    tables: number | null;
    products: number | null;
  } = {
    driver,
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID || null,
    databaseId: process.env.CLOUDFLARE_D1_DATABASE_ID || null,
    hasToken: !!process.env.CLOUDFLARE_API_TOKEN,
    reachable: false,
    error: null,
    tables: null,
    products: null,
  };

  // The binding driver maps rows to objects, the HTTP (proxy) driver returns
  // them positionally — read the single count either way.
  const countOf = (row: unknown): number =>
    Array.isArray(row) ? Number(row[0] ?? 0) : Number((row as { n?: number })?.n ?? 0);

  try {
    const db = useDB();
    const [tables] = await db.all(
      sql`SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf%'`
    );
    const [products] = await db.all(sql`SELECT COUNT(*) AS n FROM products`);
    status.tables = countOf(tables);
    status.products = countOf(products);
    status.reachable = true;
  } catch (e: any) {
    status.error = String(e?.message || e);
  }

  return status;
});
