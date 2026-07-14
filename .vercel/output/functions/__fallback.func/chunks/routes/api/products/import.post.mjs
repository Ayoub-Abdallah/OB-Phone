import { d as defineEventHandler, x as readBody, c as createError, b as useDB, i as products, R as uniqueProductSlug, r as generateId, m as slugify, k as categories, T as storeProductMedia } from '../../../nitro/nitro.mjs';
import { eq, sql } from 'drizzle-orm';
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

const MAX_ROWS_PER_REQUEST = 25;
function isUrl(path) {
  return /^https?:\/\//i.test(path);
}
async function importRemoteFile(productId, url) {
  var _a, _b;
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const mime = ((_b = (_a = res.headers.get("content-type")) == null ? void 0 : _a.split(";")[0]) == null ? void 0 : _b.trim()) || "";
  const data = await res.arrayBuffer();
  const filename = decodeURIComponent(
    new URL(url).pathname.split("/").pop() || "file"
  );
  await storeProductMedia({ productId, data, filename, mimeType: mime });
}
const import_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const body = await readBody(event);
  const rows = Array.isArray(body == null ? void 0 : body.rows) ? body.rows : [];
  if (rows.length === 0 || rows.length > MAX_ROWS_PER_REQUEST) {
    throw createError({
      statusCode: 400,
      message: `rows must contain 1 to ${MAX_ROWS_PER_REQUEST} entries`
    });
  }
  const db = useDB();
  const results = [];
  const allCategories = await db.query.categories.findMany();
  const categoryByName = new Map(
    allCategories.map((c) => [c.name.trim().toLowerCase(), c])
  );
  async function resolveCategory(name) {
    const key = name.trim().toLowerCase();
    const existing = categoryByName.get(key);
    if (existing) return existing.id;
    const id = generateId("cat");
    const base = slugify(name);
    const used = new Set(allCategories.map((c) => c.slug));
    let slug = base;
    for (let i = 2; used.has(slug); i++) slug = `${base}-${i}`;
    await db.insert(categories).values({ id, name: name.trim(), slug });
    const created = { id, name: name.trim(), slug };
    allCategories.push(created);
    categoryByName.set(key, created);
    return id;
  }
  for (const row of rows) {
    const result = {
      line: row.line,
      name: row.name || "",
      status: "skipped",
      errors: [],
      mediaUploaded: 0,
      mediaFailed: [],
      pendingLocalFiles: []
    };
    results.push(result);
    const name = (_a = row.name) == null ? void 0 : _a.trim();
    if (!name) result.errors.push("missing_name");
    const price = Number(row.price);
    if (row.price === void 0 || Number.isNaN(price) || price < 0) {
      result.errors.push("invalid_price");
    }
    if (!((_b = row.category) == null ? void 0 : _b.trim())) result.errors.push("missing_category");
    if (result.errors.length > 0) continue;
    try {
      const categoryId = await resolveCategory(row.category);
      let existing = row.sku ? await db.query.products.findFirst({
        where: eq(products.sku, row.sku)
      }) : void 0;
      if (!existing) {
        existing = await db.query.products.findFirst({
          where: sql`lower(${products.name}) = ${name.toLowerCase()}`
        });
      }
      const specs = row.specs && row.specs.length > 0 ? row.specs : void 0;
      const published = (_c = row.published) != null ? _c : false;
      let productId;
      if (existing) {
        productId = existing.id;
        await db.update(products).set({
          name,
          sku: row.sku || existing.sku,
          categoryId,
          brand: ((_d = row.brand) == null ? void 0 : _d.trim()) || existing.brand,
          sellingPrice: price,
          costPrice: (_e = row.costPrice) != null ? _e : existing.costPrice,
          stockQuantity: (_f = row.quantity) != null ? _f : existing.stockQuantity,
          description: (_g = row.description) != null ? _g : existing.description,
          specs: specs != null ? specs : existing.specs,
          published: (_h = row.published) != null ? _h : existing.published,
          publishedAt: published && !existing.published ? /* @__PURE__ */ new Date() : void 0,
          slug: existing.slug || await uniqueProductSlug(name, existing.id),
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(products.id, existing.id));
        result.status = "updated";
      } else {
        productId = generateId("prod");
        await db.insert(products).values({
          id: productId,
          name,
          sku: row.sku || null,
          categoryId,
          brand: ((_i = row.brand) == null ? void 0 : _i.trim()) || null,
          sellingPrice: price,
          costPrice: (_j = row.costPrice) != null ? _j : 0,
          stockQuantity: (_k = row.quantity) != null ? _k : 0,
          description: row.description || null,
          specs: specs != null ? specs : null,
          published,
          publishedAt: published ? /* @__PURE__ */ new Date() : null,
          slug: await uniqueProductSlug(name),
          isActive: true
        });
        result.status = "created";
      }
      result.productId = productId;
      const allPaths = [
        ...row.imagePaths || [],
        ...row.technicalFilePaths || []
      ];
      for (const path of allPaths) {
        const trimmed = path.trim();
        if (!trimmed) continue;
        if (isUrl(trimmed)) {
          try {
            await importRemoteFile(productId, trimmed);
            result.mediaUploaded++;
          } catch (e) {
            result.mediaFailed.push(`${trimmed}: ${(e == null ? void 0 : e.message) || "failed"}`);
          }
        } else {
          result.pendingLocalFiles.push(trimmed);
        }
      }
    } catch (e) {
      result.errors.push((e == null ? void 0 : e.message) || "import_failed");
      result.status = "skipped";
    }
  }
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const result = results[i];
    if (!result.productId || !((_l = row.relatedSkus) == null ? void 0 : _l.length)) continue;
    const relatedIds = [];
    for (const sku of row.relatedSkus) {
      const trimmed = sku.trim();
      if (!trimmed) continue;
      const related = await db.query.products.findFirst({
        where: eq(products.sku, trimmed),
        columns: { id: true }
      });
      if (related && related.id !== result.productId) {
        relatedIds.push(related.id);
      } else if (!related) {
        result.mediaFailed.push(`related_sku_not_found: ${trimmed}`);
      }
    }
    if (relatedIds.length > 0) {
      await db.update(products).set({ relatedProducts: relatedIds, updatedAt: /* @__PURE__ */ new Date() }).where(eq(products.id, result.productId));
    }
  }
  return { results };
});

export { import_post as default };
//# sourceMappingURL=import.post.mjs.map
