import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, H as sales, $ as settings } from '../../../../nitro/nitro.mjs';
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

const invoice_get = defineEventHandler(async (event) => {
  const db = useDB();
  const saleId = getRouterParam(event, "id");
  if (!saleId) {
    throw createError({
      statusCode: 400,
      message: "Sale ID is required"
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
  if (!sale) {
    throw createError({
      statusCode: 404,
      message: "Sale not found"
    });
  }
  const [settings$1] = await db.select().from(settings).where(eq(settings.id, 1)).limit(1);
  const invoiceNumber = sale.invoiceNumber || `INV-${sale.id.slice(-8).toUpperCase()}`;
  const currency = (settings$1 == null ? void 0 : settings$1.currency) || "DZD";
  const currencySymbol = currency === "DZD" ? "DA" : currency === "EUR" ? "\u20AC" : currency === "USD" ? "$" : "\xA3";
  const subtotal = sale.items.reduce((sum, item) => sum + (item.lineTotal || 0), 0);
  const taxAmount = sale.taxAmount || 0;
  const total = sale.totalAmount || subtotal + taxAmount;
  return {
    ...sale,
    invoiceNumber,
    businessName: (settings$1 == null ? void 0 : settings$1.businessName) || "Atlas Inventory",
    currency,
    currencySymbol,
    subtotal,
    taxAmount,
    total,
    formattedDate: sale.createdAt ? new Date(sale.createdAt).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }) : "",
    formattedConfirmedAt: sale.confirmedAt ? new Date(sale.confirmedAt).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }) : null
  };
});

export { invoice_get as default };
//# sourceMappingURL=invoice.get.mjs.map
