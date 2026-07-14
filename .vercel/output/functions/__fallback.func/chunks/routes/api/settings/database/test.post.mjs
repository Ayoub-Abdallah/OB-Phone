import { d as defineEventHandler, x as readBody, a1 as d1Query } from '../../../../nitro/nitro.mjs';
import 'aws4fetch';
import 'drizzle-orm';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
import 'node:crypto';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'vue-router';
import 'drizzle-orm/d1';
import 'drizzle-orm/sqlite-proxy';
import 'drizzle-orm/sqlite-core';
import '@iconify/utils';
import 'consola';

const test_post = defineEventHandler(async (event) => {
  var _a, _b;
  const body = await readBody(event);
  const config = {
    accountId: (body.accountId || process.env.CLOUDFLARE_ACCOUNT_ID || "").trim(),
    databaseId: (body.databaseId || process.env.CLOUDFLARE_D1_DATABASE_ID || "").trim(),
    apiToken: (body.apiToken || process.env.CLOUDFLARE_API_TOKEN || "").trim()
  };
  if (!config.accountId || !config.databaseId || !config.apiToken) {
    return {
      success: false,
      step: "config",
      error: "Account ID, database ID and API token are all required."
    };
  }
  try {
    const { results } = await d1Query(
      config,
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf%' ORDER BY name"
    );
    const tables = results.map((r) => String(r.name));
    let products = null;
    if (tables.includes("products")) {
      const count = await d1Query(config, "SELECT COUNT(*) AS n FROM products");
      products = Number((_b = (_a = count.results[0]) == null ? void 0 : _a.n) != null ? _b : 0);
    }
    return {
      success: true,
      tables: tables.length,
      tableNames: tables.slice(0, 40),
      products,
      empty: tables.length === 0
    };
  } catch (e) {
    return { success: false, step: "query", error: String((e == null ? void 0 : e.message) || e) };
  }
});

export { test_post as default };
//# sourceMappingURL=test.post.mjs.map
