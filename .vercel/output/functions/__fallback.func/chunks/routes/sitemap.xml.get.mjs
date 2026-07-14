import { d as defineEventHandler, b as useDB, $ as settings, i as products, ak as getRequestURL, aj as setHeader } from '../nitro/nitro.mjs';
import { eq, and } from 'drizzle-orm';
import 'aws4fetch';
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

const sitemap_xml_get = defineEventHandler(async (event) => {
  var _a;
  const db = useDB();
  const [settings$1, products$1, categories] = await Promise.all([
    db.query.settings.findFirst({ where: eq(settings.id, 1) }),
    db.query.products.findMany({
      where: and(
        eq(products.published, true),
        eq(products.isActive, true)
      ),
      columns: { slug: true, updatedAt: true }
    }),
    db.query.categories.findMany({ columns: { slug: true } })
  ]);
  const base = ((_a = settings$1 == null ? void 0 : settings$1.siteUrl) == null ? void 0 : _a.replace(/\/$/, "")) || getRequestURL(event).origin;
  const urls = [
    { loc: `${base}/`, priority: "1.0" },
    { loc: `${base}/shop`, priority: "0.9" }
  ];
  for (const c of categories) {
    if (c.slug) urls.push({ loc: `${base}/category/${c.slug}`, priority: "0.7" });
  }
  for (const p of products$1) {
    if (p.slug) {
      urls.push({
        loc: `${base}/product/${p.slug}`,
        lastmod: p.updatedAt ? new Date(p.updatedAt).toISOString().slice(0, 10) : void 0,
        priority: "0.8"
      });
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(
    (u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}<priority>${u.priority}</priority></url>`
  ).join("\n")}
</urlset>`;
  setHeader(event, "Content-Type", "application/xml");
  setHeader(event, "Cache-Control", "public, max-age=3600");
  return xml;
});

export { sitemap_xml_get as default };
//# sourceMappingURL=sitemap.xml.get.mjs.map
