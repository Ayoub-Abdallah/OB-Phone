import { d as defineEventHandler, b as useDB, W as getRouterParams, c as createError, x as readBody, K as reparations, X as reparationItems, r as generateId } from '../../../nitro/nitro.mjs';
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

const _id__put = defineEventHandler(async (event) => {
  const db = useDB();
  const params = getRouterParams(event);
  const id = params.id;
  if (!id) throw createError({ statusCode: 400, message: "Reparation id required" });
  const body = await readBody(event);
  const updates = {};
  if (body.status) updates.status = body.status;
  if (body.diagnosis) updates.diagnosis = body.diagnosis;
  if (body.repairNotes) updates.repairNotes = body.repairNotes;
  if (typeof body.laborCost !== "undefined") updates.laborCost = body.laborCost;
  if (typeof body.partsCost !== "undefined") updates.partsCost = body.partsCost;
  if (typeof body.price !== "undefined") updates.price = body.price;
  updates.updatedAt = /* @__PURE__ */ new Date();
  await db.update(reparations).set(updates).where(eq(reparations.id, id));
  if (Array.isArray(body.items)) {
    const now = Math.floor(Date.now() / 1e3);
    for (const it of body.items) {
      if (it.id) {
        await db.update(reparationItems).set({
          quantity: it.quantity,
          unitCost: it.unitCost,
          lineTotal: (it.unitCost || 0) * (it.quantity || 0)
        }).where(eq(reparationItems.id, it.id));
      } else {
        await db.insert(reparationItems).values({
          id: generateId("rit"),
          reparationId: id,
          productId: it.productId || null,
          variantId: it.variantId || null,
          quantity: it.quantity || 1,
          unitCost: it.unitCost || null,
          lineTotal: (it.unitCost || 0) * (it.quantity || 1),
          createdAt: now
        });
      }
    }
  }
  try {
    const items = await db.query.reparationItems.findMany({ where: eq(reparationItems.reparationId, id) });
    const partsCost = items.reduce((s, it) => s + (it.unitCost || 0) * (it.quantity || 0), 0);
    const rep = await db.query.reparations.findFirst({ where: eq(reparations.id, id) });
    const labor = (rep == null ? void 0 : rep.laborCost) || 0;
    const totalCost = partsCost + labor;
    await db.update(reparations).set({ partsCost, totalCost, updatedAt: /* @__PURE__ */ new Date() }).where(eq(reparations.id, id));
  } catch (e) {
    console.error("Error recomputing reparation totals", e);
  }
  return { id };
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
