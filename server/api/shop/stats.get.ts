import { and, eq, sql } from 'drizzle-orm';

/** Real counters for the landing stats band. */
export default defineEventHandler(async () => {
  const db = useDB();

  const [products] = await db
    .select({ count: sql<number>`count(*)` })
    .from(tables.products)
    .where(and(eq(tables.products.published, true), eq(tables.products.isActive, true)));

  const [repairs] = await db
    .select({ count: sql<number>`count(*)` })
    .from(tables.reparations);

  const [clients] = await db
    .select({ count: sql<number>`count(*)` })
    .from(tables.customers)
    .where(eq(tables.customers.isActive, true));

  const [orders] = await db
    .select({ count: sql<number>`count(*)` })
    .from(tables.sales)
    .where(eq(tables.sales.status, 'confirmed'));

  return {
    products: products?.count || 0,
    repairs: repairs?.count || 0,
    clients: clients?.count || 0,
    orders: orders?.count || 0,
  };
});
