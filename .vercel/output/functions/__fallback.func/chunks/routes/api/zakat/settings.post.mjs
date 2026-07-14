import { d as defineEventHandler, b as useDB, x as readBody, ai as zakatSettings } from '../../../nitro/nitro.mjs';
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

const settings_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  const db = useDB();
  const body = await readBody(event);
  const nisabGoldGrams = (_a = body.nisabGoldGrams) != null ? _a : 85;
  const goldPricePerGram = (_b = body.goldPricePerGram) != null ? _b : 0;
  const nisabValue = nisabGoldGrams * goldPricePerGram;
  const existing = await db.query.zakatSettings.findFirst({
    where: eq(zakatSettings.id, 1)
  });
  if (!existing) {
    await db.insert(zakatSettings).values({
      id: 1,
      nisabGoldGrams,
      goldPricePerGram,
      nisabValue,
      currency: body.currency || "DZD",
      zakatRate: (_c = body.zakatRate) != null ? _c : 2.5,
      cashBalance: (_d = body.cashBalance) != null ? _d : 0,
      receivables: (_e = body.receivables) != null ? _e : 0,
      otherAssets: (_f = body.otherAssets) != null ? _f : 0,
      shortTermLiabilities: (_g = body.shortTermLiabilities) != null ? _g : 0,
      hawlStartDate: body.hawlStartDate ? new Date(body.hawlStartDate) : null
    });
  } else {
    await db.update(zakatSettings).set({
      nisabGoldGrams: (_h = body.nisabGoldGrams) != null ? _h : existing.nisabGoldGrams,
      goldPricePerGram: (_i = body.goldPricePerGram) != null ? _i : existing.goldPricePerGram,
      nisabValue,
      currency: (_j = body.currency) != null ? _j : existing.currency,
      zakatRate: (_k = body.zakatRate) != null ? _k : existing.zakatRate,
      cashBalance: (_l = body.cashBalance) != null ? _l : existing.cashBalance,
      receivables: (_m = body.receivables) != null ? _m : existing.receivables,
      otherAssets: (_n = body.otherAssets) != null ? _n : existing.otherAssets,
      shortTermLiabilities: (_o = body.shortTermLiabilities) != null ? _o : existing.shortTermLiabilities,
      hawlStartDate: body.hawlStartDate ? new Date(body.hawlStartDate) : existing.hawlStartDate,
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq(zakatSettings.id, 1));
  }
  const updated = await db.query.zakatSettings.findFirst({
    where: eq(zakatSettings.id, 1)
  });
  return updated;
});

export { settings_post as default };
//# sourceMappingURL=settings.post.mjs.map
