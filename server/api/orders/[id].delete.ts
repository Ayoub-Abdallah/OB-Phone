import { eq } from 'drizzle-orm';
import { syncProductStockFromVariants } from '../../utils/stock';

/**
 * Admin-only: delete a web order.
 *
 * Query params:
 *   restoreStock=true  → reverse stock movements for confirmed/delivered orders
 *
 * A "new" order can always be deleted (no stock was decremented).
 * A confirmed/delivered order can be deleted; pass restoreStock=true to
 * put goods back into inventory.
 * A cancelled order can be deleted freely (stock was already restored at
 * cancellation time).
 */
export default defineEventHandler(async (event) => {
  // Admin-only guard
  const session = await getUserSession(event);
  if (session.user?.role !== 'admin') {
    throw createError({
      statusCode: 403,
      message: 'Administrator access required',
    });
  }

  const id = getRouterParam(event, 'id')!;
  const query = getQuery(event);
  const restoreStock = query.restoreStock === 'true';

  const db = useDB();

  // Load full order with items & product/variant snapshots for stock restore
  const order = await db.query.webOrders.findFirst({
    where: eq(tables.webOrders.id, id),
    with: { items: { with: { product: true, variant: true } } },
  });

  if (!order) {
    throw createError({ statusCode: 404, message: 'Order not found' });
  }

  const productsToSync = new Set<string>();

  // Restore stock if requested and the order had previously decremented it
  if (restoreStock && (order.status === 'confirmed' || order.status === 'delivered')) {
    for (const item of order.items) {
      if (item.variant) {
        const stockBefore = item.variant.stockQuantity || 0;
        const stockAfter = stockBefore + item.quantity;
        await db
          .update(tables.productVariants)
          .set({ stockQuantity: stockAfter, updatedAt: new Date() })
          .where(eq(tables.productVariants.id, item.variant.id));
        productsToSync.add(item.productId);
        await db.insert(tables.stockMovements).values({
          id: generateId('mov'),
          productId: item.productId,
          variantId: item.variant.id,
          type: 'return',
          quantity: item.quantity,
          stockBefore,
          stockAfter,
          reference: order.orderNumber,
          reason: 'Web order deleted by admin (stock restored)',
        });
      } else if (item.product) {
        const stockBefore = item.product.stockQuantity || 0;
        const stockAfter = stockBefore + item.quantity;
        await db
          .update(tables.products)
          .set({ stockQuantity: stockAfter, updatedAt: new Date() })
          .where(eq(tables.products.id, item.productId));
        await db.insert(tables.stockMovements).values({
          id: generateId('mov'),
          productId: item.productId,
          variantId: null,
          type: 'return',
          quantity: item.quantity,
          stockBefore,
          stockAfter,
          reference: order.orderNumber,
          reason: 'Web order deleted by admin (stock restored)',
        });
      }
    }
  }

  // Sync parent product stock totals from variant sums
  for (const productId of productsToSync) {
    await syncProductStockFromVariants(db, productId);
  }

  // Delete order items then the order itself (cascade should handle items,
  // but we're being explicit for clarity)
  await db.delete(tables.webOrderItems).where(eq(tables.webOrderItems.orderId, id));
  await db.delete(tables.webOrders).where(eq(tables.webOrders.id, id));

  return { success: true, message: 'Order deleted successfully' };
});
