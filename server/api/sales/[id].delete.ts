import { eq } from 'drizzle-orm';
import { syncProductStockFromVariants } from '../../utils/stock';

/**
 * Delete a sale.
 *
 * For non-admin users: only draft sales can be deleted (legacy behaviour).
 *
 * For admin users, two modes are available via query param:
 *   keepInCalculations=true  → soft-delete: sale is marked cancelled with a
 *                              "deleted_by_admin" metadata flag so it is hidden
 *                              from reports, but NO stock is restored (goods
 *                              already left the warehouse).
 *   keepInCalculations=false (default) → hard-delete: record + items are
 *                              removed and stock IS restored to products.
 */
export default defineEventHandler(async (event) => {
  const db = useDB();
  const saleId = getRouterParam(event, 'id');
  const session = await getUserSession(event);
  const isAdmin = session.user?.role === 'admin';

  if (!saleId) {
    throw createError({ statusCode: 400, message: 'Sale ID is required' });
  }

  const query = getQuery(event);
  const keepInCalculations = query.keepInCalculations === 'true';

  // Load sale with items for stock restoration
  const sale = await db.query.sales.findFirst({
    where: eq(tables.sales.id, saleId),
    with: {
      items: {
        with: { product: true, variant: true },
      },
    },
  });

  if (!sale) {
    throw createError({ statusCode: 404, message: 'Sale not found' });
  }

  // Non-admin: legacy restriction — only drafts
  if (!isAdmin && sale.status === 'confirmed') {
    throw createError({
      statusCode: 403,
      message: 'Only administrators can delete confirmed sales',
    });
  }

  // ── SOFT DELETE (admin, keepInCalculations=true) ────────────────────────────
  // Mark the sale as cancelled and flag it in metadata so it's excluded from
  // calculations without removing the record (audit trail preserved).
  if (isAdmin && sale.status === 'confirmed' && keepInCalculations) {
    const existingMeta = (sale.metadata as Record<string, any>) || {};
    await db
      .update(tables.sales)
      .set({
        status: 'cancelled',
        metadata: {
          ...existingMeta,
          deletedByAdmin: true,
          deletedAt: new Date().toISOString(),
          deletedByUserId: session.user?.id,
        },
        updatedAt: new Date(),
      })
      .where(eq(tables.sales.id, saleId));

    return {
      success: true,
      mode: 'soft',
      message: 'Sale excluded from calculations (soft-deleted)',
    };
  }

  // ── HARD DELETE ─────────────────────────────────────────────────────────────
  // For confirmed sales: restore stock before deleting.
  const productsToSync = new Set<string>();

  if (sale.status === 'confirmed') {
    for (const item of (sale as any).items || []) {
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
          reference: sale.invoiceNumber || saleId,
          reason: 'Sale deleted by admin (stock restored)',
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
          reference: sale.invoiceNumber || saleId,
          reason: 'Sale deleted by admin (stock restored)',
        });
      }
    }
  }

  for (const productId of productsToSync) {
    await syncProductStockFromVariants(db, productId);
  }

  // Delete sale-related data in dependency order
  // 1. Sale return items → sale returns
  const returns = await db.query.saleReturns.findMany({
    where: eq(tables.saleReturns.saleId, saleId),
  });
  for (const ret of returns) {
    await db.delete(tables.saleReturnItems).where(eq(tables.saleReturnItems.returnId, ret.id));
  }
  if (returns.length > 0) {
    await db.delete(tables.saleReturns).where(eq(tables.saleReturns.saleId, saleId));
  }

  // 2. Payments
  await db.delete(tables.payments).where(eq(tables.payments.saleId, saleId));

  // 3. Sale items
  await db.delete(tables.saleItems).where(eq(tables.saleItems.saleId, saleId));

  // 4. The sale itself
  await db.delete(tables.sales).where(eq(tables.sales.id, saleId));

  return {
    success: true,
    mode: 'hard',
    message: 'Sale deleted and stock restored successfully',
  };
});
