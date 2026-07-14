import { drizzle as drizzleD1 } from 'drizzle-orm/d1';
import { drizzle as drizzleHttp } from 'drizzle-orm/sqlite-proxy';
import * as schema from '../database/schema';
import { d1Query, d1HttpBinding, d1HttpConfig } from './d1-http';

export { schema as tables };

/**
 * The database is SQLite (Cloudflare D1) in every environment. Two ways to
 * reach it, picked automatically:
 *
 *  1. HTTP  — when CLOUDFLARE_ACCOUNT_ID / CLOUDFLARE_D1_DATABASE_ID /
 *             CLOUDFLARE_API_TOKEN are set. Works anywhere (Vercel, Node),
 *             because it is just HTTPS against D1's REST API.
 *  2. Binding — otherwise. The Cloudflare platform binding via NuxtHub:
 *             remote D1 on Cloudflare Pages, local SQLite file in `nuxt dev`.
 *
 * Setting the env vars therefore switches the whole app onto remote D1
 * without touching any query code.
 */
export function activeDbDriver(): 'http' | 'binding' {
  return d1HttpConfig() ? 'http' : 'binding';
}

/**
 * The Cloudflare D1 binding, or a clear explanation of why there isn't one.
 * `typeof` on an undeclared identifier is safe, so this also covers builds
 * where NuxtHub is not loaded at all (Vercel, plain Node).
 */
function requireBinding() {
  if (typeof hubDatabase !== 'function') {
    throw createError({
      statusCode: 500,
      message:
        'No database available: this host has no Cloudflare D1 binding. Set CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_D1_DATABASE_ID and CLOUDFLARE_API_TOKEN to reach D1 over HTTP.',
    });
  }
  return hubDatabase();
}

export function useDB() {
  const config = d1HttpConfig();
  if (!config) {
    return drizzleD1(requireBinding(), { schema });
  }

  return drizzleHttp(
    async (sql, params, method) => {
      const { results } = await d1Query(config, sql, params);
      // The proxy driver wants positional rows, not objects. JSON preserves
      // column order, so the values line up with the SELECT list.
      const rows = results.map((row) => Object.values(row));

      // "get" must yield undefined when nothing matched. Drizzle only treats a
      // falsy value as "no row" (`if (!row) return undefined`), so an empty
      // array would be mapped into a phantom object with undefined fields and
      // every `findFirst`/`.get()` existence check would wrongly succeed.
      return { rows: method === 'get' ? rows[0] : rows } as { rows: unknown[] };
    },
    { schema }
  ) as unknown as ReturnType<typeof drizzleD1<typeof schema>>;
}

/**
 * Raw statement access (`prepare().bind().run()/all()`), used by the
 * migration endpoint. Mirrors the D1 binding API over whichever driver is
 * active.
 */
export function useRawDB() {
  const config = d1HttpConfig();
  return config ? d1HttpBinding(config) : requireBinding();
}

export const useDrizzle = useDB;
