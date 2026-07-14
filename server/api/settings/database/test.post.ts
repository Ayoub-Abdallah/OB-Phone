import { d1Query, type D1HttpConfig } from '../../../utils/d1-http';

/**
 * Admin-only: check a set of Cloudflare D1 credentials by actually querying
 * the database. Nothing is stored — D1 credentials live in environment
 * variables (the app must know how to reach the database before it can read
 * any setting out of it), so this endpoint only validates them.
 */
export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const config: D1HttpConfig = {
    accountId: (body.accountId || process.env.CLOUDFLARE_ACCOUNT_ID || '').trim(),
    databaseId: (body.databaseId || process.env.CLOUDFLARE_D1_DATABASE_ID || '').trim(),
    apiToken: (body.apiToken || process.env.CLOUDFLARE_API_TOKEN || '').trim(),
  };

  if (!config.accountId || !config.databaseId || !config.apiToken) {
    return {
      success: false,
      step: 'config',
      error: 'Account ID, database ID and API token are all required.',
    };
  }

  try {
    const { results } = await d1Query(
      config,
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf%' ORDER BY name"
    );
    const tables = results.map((r) => String(r.name));

    let products: number | null = null;
    if (tables.includes('products')) {
      const count = await d1Query(config, 'SELECT COUNT(*) AS n FROM products');
      products = Number(count.results[0]?.n ?? 0);
    }

    return {
      success: true,
      tables: tables.length,
      tableNames: tables.slice(0, 40),
      products,
      empty: tables.length === 0,
    };
  } catch (e: any) {
    return { success: false, step: 'query', error: String(e?.message || e) };
  }
});
