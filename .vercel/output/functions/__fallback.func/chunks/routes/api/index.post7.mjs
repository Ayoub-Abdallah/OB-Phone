import { d as defineEventHandler, b as useDB, x as readBody, r as generateId, i as products, R as uniqueProductSlug, p as productVariants, O as syncProductStockFromVariants } from '../../nitro/nitro.mjs';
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

const index_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const db = useDB();
  const body = await readBody(event);
  const id = generateId("prod");
  const hasVariants = body.variants && Array.isArray(body.variants) && body.variants.length > 0;
  await db.insert(products).values({
    id,
    name: body.name,
    sku: body.sku || null,
    barcode: body.barcode || null,
    description: body.description || null,
    slug: await uniqueProductSlug(body.name),
    brand: body.brand || null,
    specs: (_a = body.specs) != null ? _a : null,
    relatedProducts: (_b = body.relatedProducts) != null ? _b : null,
    published: (_c = body.published) != null ? _c : false,
    publishedAt: body.published ? /* @__PURE__ */ new Date() : null,
    categoryId: body.categoryId || null,
    costPrice: (_d = body.costPrice) != null ? _d : 0,
    sellingPrice: (_e = body.sellingPrice) != null ? _e : 0,
    marginPercent: (_f = body.marginPercent) != null ? _f : 30,
    taxId: body.taxId || null,
    // If has variants, set initial stock to 0 (will be synced from variants)
    stockQuantity: hasVariants ? 0 : (_g = body.stockQuantity) != null ? _g : 0,
    stockMin: (_h = body.stockMin) != null ? _h : 0,
    stockMax: body.stockMax || null,
    unit: body.unit || "unit",
    supplierId: body.supplierId || null,
    isActive: true,
    options: body.options || null
  });
  if (hasVariants) {
    const variantsToInsert = body.variants.map((v) => {
      var _a2, _b2, _c2, _d2, _e2;
      return {
        id: generateId("var"),
        productId: id,
        name: v.name,
        sku: v.sku || null,
        barcode: v.barcode || null,
        costPrice: (_a2 = v.costPrice) != null ? _a2 : 0,
        marginPercent: (_b2 = v.marginPercent) != null ? _b2 : 30,
        price: (_c2 = v.price) != null ? _c2 : 0,
        taxId: v.taxId || null,
        stockQuantity: (_d2 = v.stockQuantity) != null ? _d2 : 0,
        stockMin: (_e2 = v.stockMin) != null ? _e2 : 0,
        stockMax: v.stockMax || null,
        supplierId: v.supplierId || null
      };
    });
    await db.insert(productVariants).values(variantsToInsert);
    await syncProductStockFromVariants(db, id);
  }
  return { id };
});

export { index_post as default };
//# sourceMappingURL=index.post7.mjs.map
