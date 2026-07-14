import { d as defineEventHandler, x as readBody, c as createError, b as useDB, $ as settings, ac as normalizePhone, i as products, ad as productPrice, ae as productStock, P as webOrders, r as generateId, af as webOrderItems } from '../../../nitro/nitro.mjs';
import { eq, and, inArray } from 'drizzle-orm';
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

const orders_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  if (body == null ? void 0 : body.website) {
    throw createError({ statusCode: 400, message: "Invalid order" });
  }
  const name = typeof (body == null ? void 0 : body.name) === "string" ? body.name.trim() : "";
  if (name.length < 2 || name.length > 80) {
    throw createError({ statusCode: 400, message: "A valid name is required" });
  }
  const db = useDB();
  const settings$1 = await db.query.settings.findFirst({
    where: eq(settings.id, 1)
  });
  const countryCode = (settings$1 == null ? void 0 : settings$1.phoneCountryCode) || "+213";
  const phone = normalizePhone(body == null ? void 0 : body.phone, countryCode);
  if (!phone) {
    throw createError({ statusCode: 400, message: "A valid phone number is required" });
  }
  const note = typeof (body == null ? void 0 : body.note) === "string" ? body.note.trim().slice(0, 500) : null;
  const rawItems = Array.isArray(body == null ? void 0 : body.items) ? body.items : [];
  if (rawItems.length === 0 || rawItems.length > 20) {
    throw createError({ statusCode: 400, message: "Cart must contain 1 to 20 items" });
  }
  for (const item of rawItems) {
    if (!(item == null ? void 0 : item.productId) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) {
      throw createError({ statusCode: 400, message: "Invalid cart item" });
    }
  }
  const productIds = [...new Set(rawItems.map((i) => i.productId))];
  const products$1 = await db.query.products.findMany({
    where: and(
      inArray(products.id, productIds),
      eq(products.published, true),
      eq(products.isActive, true)
    ),
    with: { variants: true }
  });
  const productMap = new Map(products$1.map((p) => [p.id, p]));
  const orderItems = [];
  const unavailable = [];
  for (const item of rawItems) {
    const product = productMap.get(item.productId);
    if (!product) {
      unavailable.push({ productId: item.productId, reason: "not_available" });
      continue;
    }
    let unitPrice;
    let variantName = null;
    let available;
    if (item.variantId) {
      const variant = product.variants.find((v) => v.id === item.variantId);
      if (!variant) {
        unavailable.push({ productId: item.productId, reason: "not_available" });
        continue;
      }
      unitPrice = variant.price;
      variantName = variant.name;
      available = variant.stockQuantity || 0;
    } else {
      unitPrice = productPrice(product).price;
      available = productStock(product);
    }
    if (available < item.quantity) {
      unavailable.push({ productId: item.productId, reason: "insufficient_stock" });
      continue;
    }
    orderItems.push({
      productId: product.id,
      variantId: item.variantId || null,
      productName: product.name,
      variantName,
      unitPrice,
      quantity: item.quantity,
      lineTotal: Math.round(unitPrice * item.quantity * 100) / 100
    });
  }
  if (unavailable.length > 0) {
    throw createError({
      statusCode: 409,
      message: "Some items are no longer available",
      data: { unavailable }
    });
  }
  const totalAmount = Math.round(orderItems.reduce((sum, i) => sum + i.lineTotal, 0) * 100) / 100;
  const now = /* @__PURE__ */ new Date();
  const datePart = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  let orderNumber = "";
  for (let attempt = 0; attempt < 5; attempt++) {
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    const candidate = `WEB-${datePart}-${rand}`;
    const clash = await db.query.webOrders.findFirst({
      where: eq(webOrders.orderNumber, candidate),
      columns: { id: true }
    });
    if (!clash) {
      orderNumber = candidate;
      break;
    }
  }
  if (!orderNumber) {
    throw createError({ statusCode: 500, message: "Could not allocate an order number" });
  }
  const orderId = generateId("worder");
  await db.insert(webOrders).values({
    id: orderId,
    orderNumber,
    customerName: name,
    phone,
    note,
    status: "new",
    totalAmount
  });
  await db.insert(webOrderItems).values(
    orderItems.map((item) => ({
      id: generateId("woitem"),
      orderId,
      ...item
    }))
  );
  return {
    orderNumber,
    totalAmount,
    items: orderItems.map((i) => ({
      productName: i.productName,
      variantName: i.variantName,
      quantity: i.quantity,
      unitPrice: i.unitPrice,
      lineTotal: i.lineTotal
    }))
  };
});

export { orders_post as default };
//# sourceMappingURL=orders.post.mjs.map
