import { d as defineEventHandler, b as useDB, W as getRouterParams, x as readBody, c as createError, N as saleReturns, _ as saleReturnItems, Q as saleItems, p as productVariants, i as products, r as generateId, s as stockMovements, O as syncProductStockFromVariants, Z as refunds, H as sales } from '../../../../nitro/nitro.mjs';
import { eq, sql, and } from 'drizzle-orm';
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

const process_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e, _f;
  const db = useDB();
  const params = getRouterParams(event);
  const body = await readBody(event);
  const id = params.id;
  if (!id) throw createError({ statusCode: 400, message: "Return id required" });
  const saleReturn = await db.query.saleReturns.findFirst({ where: eq(saleReturns.id, id) });
  if (!saleReturn) throw createError({ statusCode: 404, message: "Return not found" });
  if (saleReturn.status === "processed") return { id, status: "already_processed" };
  const items = await db.query.saleReturnItems.findMany({ where: eq(saleReturnItems.returnId, id) });
  const now = /* @__PURE__ */ new Date();
  for (const rit of items) {
    if (rit.saleItemId) {
      const original = await db.query.saleItems.findFirst({ where: eq(saleItems.id, rit.saleItemId) });
      if (!original) throw createError({ statusCode: 400, message: "Original sale item not found" });
      const prevReturned = await db.select({ sum: sql`COALESCE(SUM(${saleReturnItems.quantity}), 0)` }).from(saleReturnItems).where(
        and(
          eq(saleReturnItems.saleItemId, rit.saleItemId),
          sql`${saleReturnItems.returnId} IN (SELECT id FROM sale_returns WHERE status = 'processed' AND id != ${id})`
        )
      );
      const alreadyReturned = ((_a = prevReturned[0]) == null ? void 0 : _a.sum) || 0;
      if ((rit.quantity || 0) + alreadyReturned > (original.quantity || 0)) {
        throw createError({ statusCode: 400, message: "Return quantity exceeds remaining quantity for this sale item" });
      }
    }
  }
  const stockMovementsCreated = [];
  for (const rit of items) {
    let currentStock = 0;
    let entity = "product";
    if (rit.variantId) {
      const variant = await db.query.productVariants.findFirst({ where: eq(productVariants.id, rit.variantId) });
      if (!variant) throw createError({ statusCode: 404, message: "Variant not found" });
      currentStock = (_b = variant.stockQuantity) != null ? _b : 0;
      entity = "variant";
    } else {
      const product = await db.query.products.findFirst({ where: eq(products.id, rit.productId) });
      if (!product) throw createError({ statusCode: 404, message: "Product not found" });
      currentStock = (_c = product.stockQuantity) != null ? _c : 0;
      entity = "product";
    }
    const qty = rit.quantity || 0;
    if (qty <= 0) continue;
    if (rit.restocked) {
      const newStock = currentStock + qty;
      const movId = generateId("mov");
      await db.insert(stockMovements).values({
        id: movId,
        productId: rit.productId,
        variantId: rit.variantId || null,
        type: "return",
        quantity: qty,
        stockBefore: currentStock,
        stockAfter: newStock,
        unitCost: rit.unitCost || null,
        reference: `RETURN-${saleReturn.saleId}`,
        reason: null,
        supplierId: null
      });
      stockMovementsCreated.push(movId);
      if (entity === "variant") {
        await db.update(productVariants).set({ stockQuantity: newStock, updatedAt: /* @__PURE__ */ new Date() }).where(eq(productVariants.id, rit.variantId));
        await syncProductStockFromVariants(db, rit.productId);
      } else {
        await db.update(products).set({ stockQuantity: newStock, updatedAt: /* @__PURE__ */ new Date() }).where(eq(products.id, rit.productId));
      }
    } else {
      const movId = generateId("mov");
      await db.insert(stockMovements).values({
        id: movId,
        productId: rit.productId,
        variantId: rit.variantId || null,
        type: "return",
        quantity: 0,
        stockBefore: currentStock,
        stockAfter: currentStock,
        unitCost: rit.unitCost || null,
        reference: `RETURN-${saleReturn.saleId}`,
        reason: "Not restocked",
        supplierId: null
      });
      stockMovementsCreated.push(movId);
    }
  }
  let refundId = null;
  if (body.refund && body.refund.amount && body.refund.amount > 0) {
    refundId = generateId("ref");
    await db.insert(refunds).values({
      id: refundId,
      saleReturnId: id,
      amount: body.refund.amount,
      paymentMethod: body.refund.method || null,
      reference: body.refund.reference || null,
      createdBy: ((_e = (_d = event.context) == null ? void 0 : _d.user) == null ? void 0 : _e.id) || null,
      createdAt: now
    });
    await db.update(saleReturns).set({ refundedAmount: body.refund.amount }).where(eq(saleReturns.id, id));
  }
  await db.update(saleReturns).set({ status: "processed", processedAt: now }).where(eq(saleReturns.id, id));
  try {
    const sale = await db.query.sales.findFirst({
      where: eq(sales.id, saleReturn.saleId),
      with: { items: true, returns: { with: { items: true } } }
    });
    if (sale) {
      const processedReturns = ((_f = sale.returns) == null ? void 0 : _f.filter((r) => r.status === "processed")) || [];
      const totalReturnedAmount = processedReturns.reduce((sum, r) => sum + (r.totalAmount || 0), 0);
      const totalReturnedCost = processedReturns.reduce((sum, r) => sum + (r.totalCost || 0), 0);
      const originalTotalAmount = sale.items.reduce((sum, item) => sum + (item.lineTotal || 0), 0);
      const originalTotalCost = sale.items.reduce((sum, item) => sum + (item.unitCost || 0) * (item.quantity || 0), 0);
      const adjustedTotalAmount = originalTotalAmount - totalReturnedAmount;
      const adjustedTotalCost = originalTotalCost - totalReturnedCost;
      const saleQty = sale.items.reduce((s, it) => s + (it.quantity || 0), 0);
      const returnedQty = processedReturns.reduce((sum, r) => {
        var _a2;
        return sum + (((_a2 = r.items) == null ? void 0 : _a2.reduce((itemSum, i) => itemSum + (i.quantity || 0), 0)) || 0);
      }, 0);
      const isFullReturn = returnedQty >= saleQty;
      const updates = {
        // Store original values in metadata for audit
        metadata: JSON.stringify({
          originalTotalAmount,
          originalTotalCost,
          totalReturnedAmount,
          totalReturnedCost,
          adjustedTotalAmount,
          adjustedTotalCost,
          hasReturns: true
        })
      };
      if (isFullReturn) {
        updates.status = "returned";
      }
      await db.update(sales).set(updates).where(eq(sales.id, sale.id));
    }
  } catch (e) {
    console.error("Error updating sale financials after return", e);
  }
  return { id, processedAt: now, stockMovementsCreated, refundId };
});

export { process_post as default };
//# sourceMappingURL=process.post.mjs.map
