import { d as defineEventHandler, b as useDB, C as getRouterParam, x as readBody, c as createError, K as reparations } from '../../../../nitro/nitro.mjs';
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

const status_patch = defineEventHandler(async (event) => {
  const db = useDB();
  const id = getRouterParam(event, "id");
  const body = await readBody(event);
  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Reparation ID is required"
    });
  }
  const reparation = await db.query.reparations.findFirst({
    where: eq(reparations.id, id)
  });
  if (!reparation) {
    throw createError({
      statusCode: 404,
      message: "Reparation not found"
    });
  }
  const validStatuses = ["draft", "received", "diagnosed", "in_progress", "completed", "returned", "cancelled"];
  if (body.status && !validStatuses.includes(body.status)) {
    throw createError({
      statusCode: 400,
      message: "Invalid status value"
    });
  }
  const now = /* @__PURE__ */ new Date();
  const updates = {
    updatedAt: now
  };
  if (body.status) {
    updates.status = body.status;
    if (body.status === "returned" && !reparation.returnedAt) {
      updates.returnedAt = now;
    }
  }
  if (body.diagnosis !== void 0) updates.diagnosis = body.diagnosis;
  if (body.repairNotes !== void 0) updates.repairNotes = body.repairNotes;
  if (body.laborCost !== void 0) {
    updates.laborCost = parseFloat(body.laborCost) || 0;
    updates.totalCost = (reparation.partsCost || 0) + (parseFloat(body.laborCost) || 0);
  }
  if (body.price !== void 0) updates.price = parseFloat(body.price) || 0;
  await db.update(reparations).set(updates).where(eq(reparations.id, id));
  return { success: true };
});

export { status_patch as default };
//# sourceMappingURL=status.patch.mjs.map
