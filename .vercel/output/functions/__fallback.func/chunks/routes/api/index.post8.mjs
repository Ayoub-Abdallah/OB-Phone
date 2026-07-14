import { d as defineEventHandler, b as useDB, x as readBody, c as createError, r as generateId, K as reparations, X as reparationItems, J as payments, Y as setResponseStatus } from '../../nitro/nitro.mjs';
import 'aws4fetch';
import 'drizzle-orm';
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

const VALID_PAYMENT_METHODS = ["cash", "card", "bank_transfer", "mobile", "check", "other"];
const index_post = defineEventHandler(async (event) => {
  const db = useDB();
  let body;
  try {
    body = await readBody(event);
  } catch {
    throw createError({ statusCode: 400, message: "Invalid or missing request body" });
  }
  if (!body || typeof body !== "object") {
    throw createError({ statusCode: 400, message: "Request body must be a JSON object" });
  }
  const reportedIssue = (body.reportedIssue || "").toString().trim();
  if (!reportedIssue) {
    throw createError({ statusCode: 400, message: "Reported issue is required" });
  }
  const items = [];
  if (Array.isArray(body.items)) {
    for (const item of body.items) {
      const qty = Number(item.quantity) || 0;
      const cost = Number(item.unitCost) || 0;
      if (qty <= 0) {
        throw createError({ statusCode: 400, message: "Item quantity must be greater than 0" });
      }
      if (cost < 0) {
        throw createError({ statusCode: 400, message: "Item unit cost cannot be negative" });
      }
      items.push({
        productId: item.productId || null,
        variantId: item.variantId || null,
        quantity: qty,
        unitCost: cost
      });
    }
  }
  let paymentMethod = "cash";
  if (body.paymentMethod) {
    const raw = String(body.paymentMethod).toLowerCase().replace(/_money$/, "");
    paymentMethod = VALID_PAYMENT_METHODS.includes(raw) ? raw : "cash";
  }
  const partsCost = items.reduce((sum, i) => sum + i.quantity * i.unitCost, 0);
  const laborCost = Math.max(0, parseFloat(body.laborCost) || 0);
  const totalCost = partsCost + laborCost;
  const depositAmount = Math.max(0, parseFloat(body.depositAmount) || 0);
  const price = Math.max(0, parseFloat(body.price) || 0);
  const paidAmount = depositAmount;
  const isDraft = body.status === "draft";
  let paymentStatus = "unpaid";
  if (!isDraft) {
    if (paidAmount > 0 && paidAmount >= price) paymentStatus = "paid";
    else if (paidAmount > 0) paymentStatus = "partial";
  }
  const id = generateId("rep");
  const now = /* @__PURE__ */ new Date();
  console.log("[reparations/POST] Creating reparation", {
    id,
    reportedIssue,
    partsCost,
    laborCost,
    totalCost,
    depositAmount,
    price,
    paidAmount,
    paymentStatus,
    paymentMethod,
    itemCount: items.length
  });
  try {
    await db.insert(reparations).values({
      id,
      customerId: body.customerId || null,
      productId: body.productId || null,
      variantId: body.variantId || null,
      supplierId: body.supplierId || null,
      status: isDraft ? "draft" : "received",
      reportedIssue,
      diagnosis: (body.diagnosis || "").toString().trim() || null,
      repairNotes: (body.repairNotes || "").toString().trim() || null,
      partsCost,
      laborCost,
      totalCost,
      depositAmount,
      isWarranty: !!body.isWarranty,
      price,
      paidAmount,
      paymentStatus,
      createdAt: now,
      updatedAt: now,
      handledBy: body.handledBy || null
    });
    for (const item of items) {
      await db.insert(reparationItems).values({
        id: generateId("rit"),
        reparationId: id,
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
        unitCost: item.unitCost,
        lineTotal: item.quantity * item.unitCost,
        createdAt: now
      });
    }
    if (depositAmount > 0 && !isDraft) {
      await db.insert(payments).values({
        id: generateId("pay"),
        reparationId: id,
        amount: depositAmount,
        paymentMethod,
        reference: `Deposit for ${id}`,
        createdAt: now
      });
    }
  } catch (err) {
    console.error("[reparations/POST] DB insert failed:", err);
    throw createError({
      statusCode: 500,
      message: `Failed to create reparation: ${(err == null ? void 0 : err.message) || "Unknown database error"}`
    });
  }
  console.log("[reparations/POST] Success \u2014 id:", id);
  setResponseStatus(event, 201);
  return { id };
});

export { index_post as default };
//# sourceMappingURL=index.post8.mjs.map
