import { d as defineEventHandler, C as getRouterParam, x as readBody, b as useDB, i as products, c as createError, R as uniqueProductSlug } from '../../../../nitro/nitro.mjs';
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

const storefront_put = defineEventHandler(async (event) => {
  var _a;
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  const db = useDB();
  const product = await db.query.products.findFirst({
    where: eq(products.id, id),
    columns: { id: true, name: true, slug: true, published: true }
  });
  if (!product) {
    throw createError({ statusCode: 404, message: "Product not found" });
  }
  let specs;
  if (body.specs !== void 0) {
    if (body.specs === null) {
      specs = null;
    } else if (Array.isArray(body.specs)) {
      specs = body.specs.filter((s) => s && typeof s.key === "string" && s.key.trim()).map((s) => {
        var _a2;
        return {
          key: String(s.key).trim().slice(0, 80),
          value: String((_a2 = s.value) != null ? _a2 : "").trim().slice(0, 500)
        };
      });
    } else {
      throw createError({ statusCode: 400, message: "specs must be a list of key/value pairs" });
    }
  }
  let relatedProducts;
  if (body.relatedProducts !== void 0) {
    relatedProducts = Array.isArray(body.relatedProducts) ? body.relatedProducts.filter((r) => typeof r === "string" && r !== id).slice(0, 12) : null;
  }
  const published = body.published !== void 0 ? !!body.published : void 0;
  const slug = product.slug || await uniqueProductSlug(product.name, id);
  await db.update(products).set({
    slug,
    brand: body.brand !== void 0 ? ((_a = body.brand) == null ? void 0 : _a.trim()) || null : void 0,
    description: body.description !== void 0 ? body.description || null : void 0,
    specs,
    relatedProducts,
    published,
    publishedAt: published && !product.published ? /* @__PURE__ */ new Date() : void 0,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(products.id, id));
  return { success: true, slug };
});

export { storefront_put as default };
//# sourceMappingURL=storefront.put.mjs.map
