import { storeSiteAsset } from '../../utils/media';

/**
 * Store a standalone site asset (partner logo, misc landing image) and
 * return its URL without touching any settings fields.
 */
export default defineEventHandler(async (event) => {
  const form = await readFormData(event);
  const file = form.get('file');
  if (!(file instanceof File) || file.size === 0) {
    throw createError({ statusCode: 400, message: 'No file provided' });
  }
  const stored = await storeSiteAsset({
    scope: 'branding',
    data: file,
    filename: file.name,
    mimeType: file.type,
  });
  return { url: stored.url, pathname: stored.pathname };
});
