import { d as defineEventHandler, b as useDB, C as getRouterParam, x as readBody, c as createError, K as reparations, X as reparationItems, r as generateId, J as payments } from '../../../nitro/nitro.mjs';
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

const VALID_PAYMENT_METHODS = ["cash", "card", "bank_transfer", "mobile", "check", "other"];
const index_patch = defineEventHandler(async (event) => {
  const db = useDB();
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Reparation ID is required"
    });
  }
  const existing = await db.query.reparations.findFirst({
    where: eq(reparations.id, id)
  });
  if (!existing) {
    throw createError({
      statusCode: 404,
      message: "Reparation not found"
    });
  }
  const items = Array.isArray(body.items) ? body.items : [];
  for (const item of items) {
    if (item.quantity && item.quantity <= 0) {
      throw createError({
        statusCode: 400,
        message: "Item quantity must be greater than 0"
      });
    }
    if (item.unitCost && (isNaN(item.unitCost) || item.unitCost < 0)) {
      throw createError({
        statusCode: 400,
        message: "Item unit cost must be a valid number"
      });
    }
  }
  const now = /* @__PURE__ */ new Date();
  const partsCost = items.reduce((sum, item) => {
    const qty = item.quantity || 0;
    const cost = item.unitCost || 0;
    return sum + qty * cost;
  }, 0);
  const laborCost = parseFloat(body.laborCost) || existing.laborCost || 0;
  const totalCost = partsCost + laborCost;
  const price = parseFloat(body.price) || existing.price || 0;
  const isConfirmingDraft = existing.status === "draft" && body.confirmDraft === true;
  try {
    const updateData = {
      updatedAt: now
    };
    if (body.customerId !== void 0) updateData.customerId = body.customerId;
    if (body.reportedIssue !== void 0) updateData.reportedIssue = body.reportedIssue;
    if (body.diagnosis !== void 0) updateData.diagnosis = body.diagnosis;
    if (body.repairNotes !== void 0) updateData.repairNotes = body.repairNotes;
    if (items.length > 0) {
      updateData.partsCost = partsCost;
      updateData.totalCost = totalCost;
    }
    if (body.laborCost !== void 0) {
      updateData.laborCost = laborCost;
      updateData.totalCost = totalCost;
    }
    if (body.price !== void 0) updateData.price = price;
    if (body.isWarranty !== void 0) updateData.isWarranty = !!body.isWarranty;
    if (isConfirmingDraft) {
      updateData.status = "received";
      const depositAmount = Math.max(0, parseFloat(body.depositAmount) || 0);
      updateData.depositAmount = depositAmount;
      updateData.paidAmount = depositAmount;
      if (depositAmount > 0 && depositAmount >= price) {
        updateData.paymentStatus = "paid";
      } else if (depositAmount > 0) {
        updateData.paymentStatus = "partial";
      } else {
        updateData.paymentStatus = "unpaid";
      }
    }
    await db.update(reparations).set(updateData).where(eq(reparations.id, id));
    if (items.length > 0) {
      await db.delete(reparationItems).where(eq(reparationItems.reparationId, id));
      for (const item of items) {
        const lineTotal = (item.quantity || 0) * (item.unitCost || 0);
        await db.insert(reparationItems).values({
          id: generateId("rit"),
          reparationId: id,
          productId: item.productId || null,
          variantId: item.variantId || null,
          quantity: item.quantity || 1,
          unitCost: item.unitCost || 0,
          lineTotal,
          createdAt: now
        });
      }
    }
    if (isConfirmingDraft) {
      const depositAmount = Math.max(0, parseFloat(body.depositAmount) || 0);
      if (depositAmount > 0) {
        let paymentMethod = "cash";
        if (body.paymentMethod) {
          const raw = String(body.paymentMethod).toLowerCase().replace(/_money$/, "");
          paymentMethod = VALID_PAYMENT_METHODS.includes(raw) ? raw : "cash";
        }
        await db.insert(payments).values({
          id: generateId("pay"),
          reparationId: id,
          amount: depositAmount,
          paymentMethod,
          reference: `Deposit for ${id}`,
          createdAt: now
        });
      }
    }
  } catch (err) {
    console.error("[reparations/PATCH] DB update failed:", err);
    throw createError({
      statusCode: 500,
      message: `Failed to update reparation: ${(err == null ? void 0 : err.message) || "Unknown database error"}`
    });
  }
  return { id, updated: true };
});

export { index_patch as default };
//# sourceMappingURL=index.patch.mjs.map
