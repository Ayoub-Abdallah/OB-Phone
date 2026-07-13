import { storageGet } from '../../utils/storage';

/**
 * Public media serving route: /media/<scope>/<file>
 * Streams objects from the active storage driver (in-app R2 credentials or
 * NuxtHub blob) with long-lived cache headers; object keys contain a random
 * component so they are immutable.
 */
export default defineEventHandler(async (event) => {
  const pathname = getRouterParam(event, 'pathname');
  if (!pathname || pathname.includes('..')) {
    throw createError({ statusCode: 400, message: 'Invalid media path' });
  }

  const object = await storageGet(pathname);
  if (!object) {
    throw createError({ statusCode: 404, message: 'File not found' });
  }

  setHeader(event, 'Content-Type', object.contentType);
  setHeader(event, 'Cache-Control', 'public, max-age=31536000, immutable');
  return object.body;
});
