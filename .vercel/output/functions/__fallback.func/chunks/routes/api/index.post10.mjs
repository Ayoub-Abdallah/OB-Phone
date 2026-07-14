import { d as defineEventHandler, b as useDB, x as readBody, B as getUserSession, c as createError, r as generateId, H as sales, Q as saleItems } from '../../nitro/nitro.mjs';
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

const index_post = defineEventHandler(async (event) => {
  var _a;
  const db = useDB();
  const body = await readBody(event);
  const session = await getUserSession(event);
  if (!body.items || body.items.length === 0) {
    throw createError({
      statusCode: 400,
      message: "At least one item is required"
    });
  }
  let totalAmount = 0;
  let totalCost = 0;
  let taxAmount = 0;
  const itemsToInsert = [];
  for (const item of body.items) {
    if (!item.productId || !item.quantity || item.quantity <= 0) {
      throw createError({
        statusCode: 400,
        message: "Invalid item: productId and positive quantity required"
      });
    }
    const lineTotal = item.unitPrice * item.quantity;
    const lineCost = (item.unitCost || 0) * item.quantity;
    const lineTax = lineTotal * ((item.taxRate || 0) / 100);
    totalAmount += lineTotal;
    totalCost += lineCost;
    taxAmount += lineTax;
    itemsToInsert.push({
      id: generateId("sitem"),
      productId: item.productId,
      variantId: item.variantId || null,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      unitCost: item.unitCost || 0,
      taxRate: item.taxRate || 0,
      lineTotal
    });
  }
  const saleId = generateId("sale");
  await db.insert(sales).values({
    id: saleId,
    supplierId: body.supplierId || null,
    userId: ((_a = session.user) == null ? void 0 : _a.id) || null,
    status: "draft",
    totalAmount,
    totalCost,
    taxAmount,
    notes: body.notes || null,
    metadata: body.metadata || null
  });
  for (const item of itemsToInsert) {
    await db.insert(saleItems).values({
      ...item,
      saleId
    });
  }
  const sale = await db.query.sales.findFirst({
    where: eq(sales.id, saleId),
    with: {
      supplier: true,
      user: true,
      items: {
        with: {
          product: true,
          variant: true
        }
      }
    }
  });
  return sale;
});

export { index_post as default };
//# sourceMappingURL=index.post10.mjs.map
