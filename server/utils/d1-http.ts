/**
 * Cloudflare D1 over its HTTP REST API.
 *
 * D1 is SQLite. On Cloudflare Pages/Workers the app reaches it through a
 * platform *binding* (`hubDatabase()`), which only exists inside the
 * Cloudflare runtime. Anywhere else (Vercel, Node, a local script) the same
 * database is reachable over HTTPS with an API token — that is what this
 * module provides.
 *
 * Credentials come from environment variables only. They cannot live in the
 * settings table, because the app must know how to reach the database before
 * it can read any setting from it:
 *
 *   CLOUDFLARE_ACCOUNT_ID
 *   CLOUDFLARE_D1_DATABASE_ID
 *   CLOUDFLARE_API_TOKEN      (needs the "D1 Edit" permission)
 */

export interface D1HttpConfig {
  accountId: string;
  databaseId: string;
  apiToken: string;
}

export interface D1QueryResult {
  results: Record<string, unknown>[];
  meta: Record<string, unknown>;
}

/** Read D1 HTTP credentials from the environment, or null when unset. */
export function d1HttpConfig(): D1HttpConfig | null {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;
  if (!accountId || !databaseId || !apiToken) return null;
  return { accountId, databaseId, apiToken };
}

/** Run one statement against D1 over HTTP. Throws with D1's own error text. */
export async function d1Query(
  config: D1HttpConfig,
  sql: string,
  params: unknown[] = []
): Promise<D1QueryResult> {
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${config.accountId}/d1/database/${config.databaseId}/query`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sql, params }),
    }
  );

  const json = (await res.json()) as {
    success: boolean;
    errors?: { code: number; message: string }[];
    result?: D1QueryResult[];
  };

  if (!res.ok || !json.success) {
    const detail =
      json.errors?.map((e) => `${e.code}: ${e.message}`).join('; ') ||
      `HTTP ${res.status}`;
    throw new Error(`D1 query failed (${detail})`);
  }

  const first = json.result?.[0];
  return { results: first?.results ?? [], meta: first?.meta ?? {} };
}

/**
 * A minimal stand-in for the D1 binding's statement API, so code written
 * against `hubDatabase().prepare(...)` (the migration endpoint) works
 * unchanged over HTTP.
 */
export function d1HttpBinding(config: D1HttpConfig) {
  return {
    prepare(sql: string) {
      let bound: unknown[] = [];
      const statement = {
        bind(...params: unknown[]) {
          bound = params;
          return statement;
        },
        async run() {
          const r = await d1Query(config, sql, bound);
          return { success: true, meta: r.meta, results: r.results };
        },
        async all() {
          const r = await d1Query(config, sql, bound);
          return { success: true, meta: r.meta, results: r.results };
        },
        async first<T = unknown>(): Promise<T | null> {
          const r = await d1Query(config, sql, bound);
          return ((r.results[0] as T) ?? null) as T | null;
        },
      };
      return statement;
    },
  };
}
