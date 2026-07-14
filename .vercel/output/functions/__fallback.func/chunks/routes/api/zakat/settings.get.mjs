import { d as defineEventHandler, b as useDB, ai as zakatSettings } from '../../../nitro/nitro.mjs';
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

const settings_get = defineEventHandler(async () => {
  const db = useDB();
  let zakatSettings$1 = await db.query.zakatSettings.findFirst({
    where: eq(zakatSettings.id, 1)
  });
  if (!zakatSettings$1) {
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
    zakatSettings$1 = await db.query.zakatSettings.findFirst({
      where: eq(zakatSettings.id, 1)
    });
  }
  return zakatSettings$1;
});

export { settings_get as default };
//# sourceMappingURL=settings.get.mjs.map
