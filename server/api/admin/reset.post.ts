import { eq, inArray } from 'drizzle-orm';

/**
 * Admin-only bulk reset endpoint.
 *
 * Body: { target: 'sales' | 'orders' | 'all' }
 *
 * - sales:  Deletes all sales, sale items, sale-related payments,
 *           sale returns, and reverses stock movements that came from sales.
 * - orders: Deletes all web orders and web order items.
 * - all:    Runs both of the above.
 *
 * Stock levels are recalculated after a sales reset.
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

  const body = await readBody(event);
  const target = body?.target as string;

  if (!['sales', 'orders', 'all'].includes(target)) {
    throw createError({
      statusCode: 400,
      message: 'Invalid target. Must be one of: sales, orders, all',
    });
  }

  const db = useDB();
  const results: Record<string, number> = {};

  // ────────────────────────────────────────────────────────────────────────────
  // RESET SALES
  // ────────────────────────────────────────────────────────────────────────────
  if (target === 'sales' || target === 'all') {
    // Collect all sale IDs first
    const allSales = await db.select({ id: tables.sales.id }).from(tables.sales);
    const saleIds = allSales.map((s) => s.id);
    results.salesDeleted = allSales.length;

    if (saleIds.length > 0) {
      // Delete sale return items, then returns
      const allReturns = await db
        .select({ id: tables.saleReturns.id })
        .from(tables.saleReturns)
        .where(inArray(tables.saleReturns.saleId, saleIds));
      const returnIds = allReturns.map((r) => r.id);
      if (returnIds.length > 0) {
        await db.delete(tables.saleReturnItems).where(inArray(tables.saleReturnItems.returnId, returnIds));
        await db.delete(tables.saleReturns).where(inArray(tables.saleReturns.id, returnIds));
      }

      // Delete payments linked to sales
      await db.delete(tables.payments).where(inArray(tables.payments.saleId, saleIds));

      // Delete sale items
      await db.delete(tables.saleItems).where(inArray(tables.saleItems.saleId, saleIds));

      // Delete the sales themselves
      await db.delete(tables.sales);
    }

    // Remove stock movements that originated from sales (type 'sale' or 'out'
    // with a saleId reference), then recalculate product stock from scratch.
    // We keep 'in' movements (purchases) so inventory counts stay correct.
    // Strategy: delete all 'out'/'sale'/'return' movements that have a saleId.
    // NOTE: This is intentionally aggressive — a full reset means clean slate.
    await db.delete(tables.stockMovements).where(
      eq(tables.stockMovements.type, 'sale')
    );

    // Reset all product & variant stock to match only 'in'/'adjustment' movements
    // by zero-ing out and reapplying. Simpler: just clear sale-originated movements
    // and let the admin re-confirm if needed. We recalculate by summing 'in' movements.
    // For simplicity, we zero all stock and let the admin do a stock adjustment.
    // Better approach: set stockQuantity to 0 for all, the admin knows it's a full reset.
    // Actually the best approach: recalculate from remaining stock movements.
    const allProducts = await db.select({ id: tables.products.id }).from(tables.products);
    for (const product of allProducts) {
      // Recalculate stock: sum all non-deleted movements
      const movements = await db
        .select({ type: tables.stockMovements.type, quantity: tables.stockMovements.quantity })
        .from(tables.stockMovements)
        .where(eq(tables.stockMovements.productId, product.id));

      let stock = 0;
      for (const mov of movements) {
        stock += mov.quantity; // in/return = positive, out/sale = negative (already stored as negative)
      }

      await db
        .update(tables.products)
        .set({ stockQuantity: Math.max(0, stock), updatedAt: new Date() })
        .where(eq(tables.products.id, product.id));
    }

    // Do the same for variants
    const allVariants = await db
      .select({ id: tables.productVariants.id })
      .from(tables.productVariants);
    for (const variant of allVariants) {
      const movements = await db
        .select({ type: tables.stockMovements.type, quantity: tables.stockMovements.quantity })
        .from(tables.stockMovements)
        .where(eq(tables.stockMovements.variantId, variant.id));

      let stock = 0;
      for (const mov of movements) {
        stock += mov.quantity;
      }

      await db
        .update(tables.productVariants)
        .set({ stockQuantity: Math.max(0, stock), updatedAt: new Date() })
        .where(eq(tables.productVariants.id, variant.id));
    }

    // Also unlink any web orders that were converted to (now-deleted) sales
    await db
      .update(tables.webOrders)
      .set({ saleId: null, updatedAt: new Date() });
  }

  // ────────────────────────────────────────────────────────────────────────────
  // RESET ORDERS
  // ────────────────────────────────────────────────────────────────────────────
  if (target === 'orders' || target === 'all') {
    const allOrders = await db.select({ id: tables.webOrders.id }).from(tables.webOrders);
    results.ordersDeleted = allOrders.length;

    // Delete order items then orders
    await db.delete(tables.webOrderItems);
    await db.delete(tables.webOrders);
  }

  return {
    success: true,
    target,
    results,
    message: `Reset of "${target}" completed successfully`,
  };
});
