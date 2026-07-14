import { d as defineEventHandler, b as useDB, ai as zakatSettings, i as products } from '../../../nitro/nitro.mjs';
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

const calculate_post = defineEventHandler(async () => {
  const db = useDB();
  let settings = await db.query.zakatSettings.findFirst({
    where: eq(zakatSettings.id, 1)
  });
  if (!settings) {
    await db.insert(zakatSettings).values({
      id: 1,
      nisabGoldGrams: 85,
      goldPricePerGram: 0,
      nisabValue: 0,
      currency: "DZD",
      zakatRate: 2.5,
      cashBalance: 0,
      receivables: 0,
      otherAssets: 0,
      shortTermLiabilities: 0
    });
    settings = await db.query.zakatSettings.findFirst({
      where: eq(zakatSettings.id, 1)
    });
  }
  const products$1 = await db.query.products.findMany({
    where: eq(products.isActive, true)
  });
  let inventoryValue = 0;
  let productCount = 0;
  for (const product of products$1) {
    const stockQty = product.stockQuantity || 0;
    const sellingPrice = product.sellingPrice || 0;
    if (stockQty > 0) {
      inventoryValue += stockQty * sellingPrice;
      productCount++;
    }
  }
  const variants = await db.query.productVariants.findMany();
  for (const variant of variants) {
    const stockQty = variant.stockQuantity || 0;
    const price = variant.price || 0;
    if (stockQty > 0) {
      inventoryValue += stockQty * price;
    }
  }
  const cashBalance = (settings == null ? void 0 : settings.cashBalance) || 0;
  const receivables = (settings == null ? void 0 : settings.receivables) || 0;
  const otherAssets = (settings == null ? void 0 : settings.otherAssets) || 0;
  const shortTermLiabilities = (settings == null ? void 0 : settings.shortTermLiabilities) || 0;
  const totalAssets = inventoryValue + cashBalance + receivables + otherAssets;
  const netZakatableAssets = totalAssets - shortTermLiabilities;
  const nisabGoldGrams = (settings == null ? void 0 : settings.nisabGoldGrams) || 85;
  const goldPricePerGram = (settings == null ? void 0 : settings.goldPricePerGram) || 0;
  const nisabValue = nisabGoldGrams * goldPricePerGram;
  const meetsNisab = nisabValue > 0 && netZakatableAssets >= nisabValue;
  const zakatRate = (settings == null ? void 0 : settings.zakatRate) || 2.5;
  const zakatAmount = meetsNisab ? netZakatableAssets * zakatRate / 100 : 0;
  await db.update(zakatSettings).set({ lastCalculatedAt: /* @__PURE__ */ new Date(), updatedAt: /* @__PURE__ */ new Date() }).where(eq(zakatSettings.id, 1));
  return {
    inventoryValue,
    cashBalance,
    receivables,
    otherAssets,
    totalAssets,
    shortTermLiabilities,
    netZakatableAssets,
    nisabValue,
    nisabGoldGrams,
    goldPricePerGram,
    meetsNisab,
    zakatRate,
    zakatAmount,
    currency: (settings == null ? void 0 : settings.currency) || "DZD",
    productCount
  };
});

export { calculate_post as default };
//# sourceMappingURL=calculate.post.mjs.map
