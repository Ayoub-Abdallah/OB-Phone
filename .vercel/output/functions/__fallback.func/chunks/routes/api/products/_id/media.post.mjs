import { d as defineEventHandler, C as getRouterParam, b as useDB, i as products, c as createError, F as readFormData, T as storeProductMedia } from '../../../../nitro/nitro.mjs';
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

const media_post = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const db = useDB();
  const product = await db.query.products.findFirst({
    where: eq(products.id, id),
    columns: { id: true, name: true }
  });
  if (!product) {
    throw createError({ statusCode: 404, message: "Product not found" });
  }
  const form = await readFormData(event);
  const files = form.getAll("files").filter((f) => f instanceof File);
  const thumbs = form.getAll("thumbs").filter((f) => f instanceof File);
  if (files.length === 0) {
    throw createError({ statusCode: 400, message: "No files provided" });
  }
  const created = [];
  for (let i = 0; i < files.length; i++) {
    created.push(
      await storeProductMedia({
        productId: id,
        data: files[i],
        filename: files[i].name,
        mimeType: files[i].type,
        alt: product.name,
        thumb: thumbs[i]
      })
    );
  }
  return created;
});

export { media_post as default };
//# sourceMappingURL=media.post.mjs.map
