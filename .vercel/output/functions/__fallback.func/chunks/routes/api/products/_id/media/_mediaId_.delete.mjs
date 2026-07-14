import { d as defineEventHandler, C as getRouterParam, b as useDB, S as mediaAssets, c as createError, U as deleteProductMedia } from '../../../../../nitro/nitro.mjs';
import { and, eq } from 'drizzle-orm';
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

const _mediaId__delete = defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");
  const mediaId = getRouterParam(event, "mediaId");
  const db = useDB();
  const asset = await db.query.mediaAssets.findFirst({
    where: and(
      eq(mediaAssets.id, mediaId),
      eq(mediaAssets.productId, id)
    )
  });
  if (!asset) {
    throw createError({ statusCode: 404, message: "Media asset not found" });
  }
  await deleteProductMedia(asset);
  return { success: true };
});

export { _mediaId__delete as default };
//# sourceMappingURL=_mediaId_.delete.mjs.map
