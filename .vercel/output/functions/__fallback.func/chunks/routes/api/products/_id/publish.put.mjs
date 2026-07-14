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

const publish_put = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  const published = !!(body == null ? void 0 : body.published);
  const db = useDB();
  const product = await db.query.products.findFirst({
    where: eq(products.id, id),
    columns: { id: true, name: true, slug: true, published: true }
  });
  if (!product) {
    throw createError({ statusCode: 404, message: "Product not found" });
  }
  const slug = product.slug || await uniqueProductSlug(product.name, id);
  await db.update(products).set({
    published,
    slug,
    publishedAt: published && !product.published ? /* @__PURE__ */ new Date() : void 0,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(products.id, id));
  return { success: true, published, slug };
});

export { publish_put as default };
//# sourceMappingURL=publish.put.mjs.map
