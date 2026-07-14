import { d as defineEventHandler, b as useDB, C as getRouterParam, x as readBody, c as createError, H as sales, p as productVariants, s as stockMovements, r as generateId, i as products, O as syncProductStockFromVariants, J as payments, I as customers } from '../../../../nitro/nitro.mjs';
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

const confirm_post = defineEventHandler(async (event) => {
  var _a;
  const db = useDB();
  const saleId = getRouterParam(event, "id");
  const body = await readBody(event);
  const {
    clientName,
    clientInfo,
    customerId,
    paidAmount = 0,
    finalAmount,
    // Optional: for discounted credit sales
    paymentType = "immediate",
    // 'immediate' or 'credit'
    paymentMethod = "cash",
    dueDate
  } = body || {};
  if (!saleId) {
    throw createError({
      statusCode: 400,
      message: "Sale ID is required"
    });
  }
  if (paymentType === "credit" && !customerId) {
    throw createError({
      statusCode: 400,
      message: "Credit sales require a customer to be selected"
    });
  }
  const sale = await db.query.sales.findFirst({
    where: eq(sales.id, saleId),
    with: {
      items: {
        with: {
          product: true,
          variant: true
        }
      }
    }
  });
  if (!sale) {
    throw createError({
      statusCode: 404,
      message: "Sale not found"
    });
  }
  if (sale.status === "confirmed") {
    throw createError({
      statusCode: 400,
      message: "Sale is already confirmed"
    });
  }
  if (sale.status === "cancelled") {
    throw createError({
      statusCode: 400,
      message: "Cannot confirm a cancelled sale"
    });
  }
  const insufficientStock = [];
  for (const item of sale.items) {
    let currentStock;
    let productName;
    if (item.variantId && item.variant) {
      currentStock = item.variant.stockQuantity || 0;
      productName = `${(_a = item.product) == null ? void 0 : _a.name} - ${item.variant.name}`;
    } else if (item.product) {
      currentStock = item.product.stockQuantity || 0;
      productName = item.product.name;
    } else {
      continue;
    }
    if (currentStock < item.quantity) {
      insufficientStock.push({
        productName,
        available: currentStock,
        requested: item.quantity
      });
    }
  }
  if (insufficientStock.length > 0) {
    throw createError({
      statusCode: 409,
      statusMessage: "insufficient_stock",
      message: "Insufficient stock for one or more items",
      data: { items: insufficientStock }
    });
  }
  const productsToSync = /* @__PURE__ */ new Set();
  for (const item of sale.items) {
    if (item.variantId && item.variant) {
      const stockBefore = item.variant.stockQuantity || 0;
      const stockAfter = stockBefore - item.quantity;
      await db.update(productVariants).set({
        stockQuantity: stockAfter,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq(productVariants.id, item.variantId));
      productsToSync.add(item.productId);
      await db.insert(stockMovements).values({
        id: generateId("mov"),
        productId: item.productId,
        variantId: item.variantId,
        type: "sale",
        quantity: -item.quantity,
        stockBefore,
        stockAfter,
        unitCost: item.unitCost,
        reference: `SALE-${saleId}`,
        reason: "Sale confirmed",
        saleId
      });
    } else {
      const product = await db.query.products.findFirst({
        where: eq(products.id, item.productId)
      });
      if (product) {
        const stockBefore = product.stockQuantity || 0;
        const stockAfter = stockBefore - item.quantity;
        await db.update(products).set({
          stockQuantity: stockAfter,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(products.id, item.productId));
        await db.insert(stockMovements).values({
          id: generateId("mov"),
          productId: item.productId,
          variantId: null,
          type: "sale",
          quantity: -item.quantity,
          stockBefore,
          stockAfter,
          unitCost: item.unitCost,
          reference: `SALE-${saleId}`,
          reason: "Sale confirmed",
          saleId
        });
      }
    }
  }
  for (const productId of productsToSync) {
    await syncProductStockFromVariants(db, productId);
  }
  const originalTotalAmount = sale.totalAmount;
  const effectiveTotalAmount = paymentType === "credit" && finalAmount !== void 0 && finalAmount > 0 ? Math.min(finalAmount, originalTotalAmount) : originalTotalAmount;
  const actualPaidAmount = paymentType === "immediate" ? effectiveTotalAmount : Math.min(Math.max(0, paidAmount || 0), effectiveTotalAmount);
  let paymentStatus = "unpaid";
  if (actualPaidAmount >= effectiveTotalAmount - 0.01) {
    paymentStatus = "paid";
  } else if (actualPaidAmount > 0) {
    paymentStatus = "partial";
  }
  await db.update(sales).set({
    status: "confirmed",
    customerId: customerId || null,
    clientName: clientName || null,
    clientInfo: clientInfo || null,
    totalAmount: effectiveTotalAmount,
    // Store the effective amount (after discount)
    paidAmount: actualPaidAmount,
    paymentStatus,
    dueDate: dueDate ? new Date(dueDate) : null,
    confirmedAt: /* @__PURE__ */ new Date(),
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(sales.id, saleId));
  if (actualPaidAmount > 0) {
    await db.insert(payments).values({
      id: generateId("pay"),
      saleId,
      customerId: customerId || null,
      amount: actualPaidAmount,
      paymentMethod: paymentMethod || "cash",
      reference: body.paymentReference || null,
      notes: paymentType === "immediate" ? "Full payment at sale" : "Advance payment at credit sale",
      createdBy: sale.userId
    });
  }
  if (customerId && paymentStatus !== "paid") {
    const outstandingAmount = effectiveTotalAmount - actualPaidAmount;
    const customer = await db.query.customers.findFirst({
      where: eq(customers.id, customerId)
    });
    if (customer) {
      await db.update(customers).set({
        currentBalance: (customer.currentBalance || 0) + outstandingAmount,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq(customers.id, customerId));
    }
  }
  const confirmedSale = await db.query.sales.findFirst({
    where: eq(sales.id, saleId),
    with: {
      supplier: true,
      user: true,
      customer: true,
      items: {
        with: {
          product: true,
          variant: true
        }
      }
    }
  });
  return confirmedSale;
});

export { confirm_post as default };
//# sourceMappingURL=confirm.post.mjs.map
