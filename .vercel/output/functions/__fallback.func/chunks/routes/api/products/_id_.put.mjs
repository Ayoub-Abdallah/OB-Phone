import { d as defineEventHandler, b as useDB, C as getRouterParam, x as readBody, c as createError, p as productVariants, i as products, R as uniqueProductSlug, r as generateId, O as syncProductStockFromVariants } from '../../../nitro/nitro.mjs';
import { eq } from 'drizzle-orm';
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

const _id__put = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v;
  const db = useDB();
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  if (!id) {
    throw createError({ statusCode: 400, message: "Product ID is required" });
  }
  const existingVariants = await db.query.productVariants.findMany({
    where: eq(productVariants.productId, id)
  });
  const existingVariantMap = new Map(existingVariants.map((v) => [v.id, v]));
  const hasVariants = body.variants && Array.isArray(body.variants) && body.variants.length > 0;
  const current = await db.query.products.findFirst({
    where: eq(products.id, id),
    columns: { slug: true, published: true }
  });
  const slug = (current == null ? void 0 : current.slug) || await uniqueProductSlug(body.name, id);
  const published = (_b = (_a = body.published) != null ? _a : current == null ? void 0 : current.published) != null ? _b : false;
  await db.update(products).set({
    name: body.name,
    sku: body.sku || null,
    barcode: body.barcode || null,
    description: body.description || null,
    slug,
    brand: body.brand || null,
    specs: (_c = body.specs) != null ? _c : null,
    relatedProducts: (_d = body.relatedProducts) != null ? _d : null,
    published,
    publishedAt: published && !(current == null ? void 0 : current.published) ? /* @__PURE__ */ new Date() : void 0,
    categoryId: body.categoryId || null,
    costPrice: (_e = body.costPrice) != null ? _e : 0,
    sellingPrice: (_f = body.sellingPrice) != null ? _f : 0,
    marginPercent: (_g = body.marginPercent) != null ? _g : 30,
    taxId: body.taxId || null,
    // Only update stockQuantity directly if no variants
    stockQuantity: hasVariants ? void 0 : (_h = body.stockQuantity) != null ? _h : 0,
    stockMin: (_i = body.stockMin) != null ? _i : 0,
    stockMax: body.stockMax || null,
    unit: body.unit || "unit",
    supplierId: body.supplierId || null,
    options: body.options || null,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(products.id, id));
  if (hasVariants) {
    const incomingVariantIds = new Set(body.variants.filter((v) => v.id).map((v) => v.id));
    for (const existingVariant of existingVariants) {
      if (!incomingVariantIds.has(existingVariant.id)) {
        await db.delete(productVariants).where(eq(productVariants.id, existingVariant.id));
      }
    }
    for (const v of body.variants) {
      const existingVariant = v.id ? existingVariantMap.get(v.id) : null;
      if (existingVariant) {
        await db.update(productVariants).set({
          name: v.name,
          sku: v.sku || null,
          barcode: v.barcode || null,
          costPrice: (_k = (_j = v.costPrice) != null ? _j : existingVariant.costPrice) != null ? _k : 0,
          marginPercent: (_m = (_l = v.marginPercent) != null ? _l : existingVariant.marginPercent) != null ? _m : 30,
          price: (_o = (_n = v.price) != null ? _n : existingVariant.price) != null ? _o : 0,
          taxId: v.taxId || null,
          // Preserve existing stock unless explicitly provided
          stockQuantity: v.stockQuantity !== void 0 ? v.stockQuantity : existingVariant.stockQuantity,
          stockMin: (_q = (_p = v.stockMin) != null ? _p : existingVariant.stockMin) != null ? _q : 0,
          stockMax: v.stockMax || existingVariant.stockMax || null,
          supplierId: v.supplierId || null,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(productVariants.id, existingVariant.id));
      } else {
        await db.insert(productVariants).values({
          id: v.id || generateId("var"),
          productId: id,
          name: v.name,
          sku: v.sku || null,
          barcode: v.barcode || null,
          costPrice: (_r = v.costPrice) != null ? _r : 0,
          marginPercent: (_s = v.marginPercent) != null ? _s : 30,
          price: (_t = v.price) != null ? _t : 0,
          taxId: v.taxId || null,
          stockQuantity: (_u = v.stockQuantity) != null ? _u : 0,
          stockMin: (_v = v.stockMin) != null ? _v : 0,
          stockMax: v.stockMax || null,
          supplierId: v.supplierId || null
        });
      }
    }
    await syncProductStockFromVariants(db, id);
  } else {
    await db.delete(productVariants).where(eq(productVariants.productId, id));
  }
  return { success: true };
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
