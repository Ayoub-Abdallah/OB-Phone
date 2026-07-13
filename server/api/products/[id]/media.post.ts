import { eq } from 'drizzle-orm';
import { storeProductMedia } from '../../../utils/media';

/**
 * Upload one or more gallery images / technical PDFs for a product.
 * Multipart form: files under the "files" field.
 */
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')!;
  const db = useDB();

  const product = await db.query.products.findFirst({
    where: eq(tables.products.id, id),
    columns: { id: true, name: true },
  });
  if (!product) {
    throw createError({ statusCode: 404, message: 'Product not found' });
  }

  const form = await readFormData(event);
  const files = form.getAll('files').filter((f): f is File => f instanceof File);
  // Optional client-generated small variants, matched to files by index
  const thumbs = form.getAll('thumbs').filter((f): f is File => f instanceof File);
  if (files.length === 0) {
    throw createError({ statusCode: 400, message: 'No files provided' });
  }

  const created = [];
  for (let i = 0; i < files.length; i++) {
    created.push(
      await storeProductMedia({
        productId: id,
        data: files[i]!,
        filename: files[i]!.name,
        mimeType: files[i]!.type,
        alt: product.name,
        thumb: thumbs[i],
      })
    );
  }

  return created;
});
