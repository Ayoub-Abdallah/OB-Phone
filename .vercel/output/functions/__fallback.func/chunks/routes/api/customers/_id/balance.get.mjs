import { d as defineEventHandler, b as useDB, C as getRouterParam, c as createError, I as customers, H as sales, J as payments } from '../../../../nitro/nitro.mjs';
import { eq, desc, and, ne } from 'drizzle-orm';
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

const balance_get = defineEventHandler(async (event) => {
  const db = useDB();
  const id = getRouterParam(event, "id");
  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Customer ID is required"
    });
  }
  const customer = await db.query.customers.findFirst({
    where: eq(customers.id, id)
  });
  if (!customer) {
    throw createError({
      statusCode: 404,
      message: "Customer not found"
    });
  }
  const sales$1 = await db.query.sales.findMany({
    where: and(
      eq(sales.customerId, id),
      eq(sales.status, "confirmed"),
      ne(sales.paymentStatus, "paid")
    ),
    orderBy: [desc(sales.createdAt)],
    with: {
      items: {
        with: {
          product: true
        }
      }
    }
  });
  const payments$1 = await db.query.payments.findMany({
    where: eq(payments.customerId, id),
    orderBy: [desc(payments.createdAt)]
  });
  const totalOutstanding = sales$1.reduce(
    (sum, sale) => sum + (sale.totalAmount - (sale.paidAmount || 0)),
    0
  );
  const totalPaid = payments$1.reduce((sum, payment) => sum + payment.amount, 0);
  return {
    customer,
    sales: sales$1,
    payments: payments$1,
    summary: {
      totalOutstanding,
      totalPaid,
      salesCount: sales$1.length
    }
  };
});

export { balance_get as default };
//# sourceMappingURL=balance.get.mjs.map
