import { slugify } from '../utils/slug';

// Migration endpoint to create database tables
export default defineEventHandler(async () => {
  // Works against the Cloudflare binding or remote D1 over HTTP
  const db = useRawDB();
  
  // Create all tables
  const migrations = [
    // Taxes
    `CREATE TABLE IF NOT EXISTS taxes (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      rate REAL NOT NULL,
      is_default INTEGER DEFAULT 0,
      created_at INTEGER,
      updated_at INTEGER
    )`,
    
    // Categories
    `CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      parent_id TEXT,
      color TEXT DEFAULT '#6B7280',
      created_at INTEGER,
      updated_at INTEGER,
      FOREIGN KEY (parent_id) REFERENCES categories(id)
    )`,
    
    // Suppliers
    `CREATE TABLE IF NOT EXISTS suppliers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      address TEXT,
      city TEXT,
      postal_code TEXT,
      country TEXT DEFAULT 'France',
      notes TEXT,
      is_active INTEGER DEFAULT 1,
      created_at INTEGER,
      updated_at INTEGER
    )`,
    
    // Users
    `CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'member',
      is_active INTEGER DEFAULT 1,
      created_at INTEGER,
      updated_at INTEGER
    )`,
    
    // Products
    `CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      sku TEXT UNIQUE,
      barcode TEXT,
      name TEXT NOT NULL,
      description TEXT,
      category_id TEXT,
      cost_price REAL DEFAULT 0,
      selling_price REAL DEFAULT 0,
      margin_percent REAL DEFAULT 30,
      tax_id TEXT,
      stock_quantity INTEGER DEFAULT 0,
      stock_min INTEGER DEFAULT 0,
      stock_max INTEGER,
      unit TEXT DEFAULT 'unit',
      supplier_id TEXT,
      is_active INTEGER DEFAULT 1,
      options TEXT,
      created_at INTEGER,
      updated_at INTEGER,
      FOREIGN KEY (category_id) REFERENCES categories(id),
      FOREIGN KEY (tax_id) REFERENCES taxes(id),
      FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
    )`,
    
    // Product Variants
    `CREATE TABLE IF NOT EXISTS product_variants (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      name TEXT NOT NULL,
      sku TEXT,
      barcode TEXT,
      cost_price REAL DEFAULT 0 NOT NULL,
      margin_percent REAL DEFAULT 30,
      price REAL DEFAULT 0 NOT NULL,
      tax_id TEXT,
      stock_quantity INTEGER DEFAULT 0,
      stock_min INTEGER DEFAULT 0,
      stock_max INTEGER,
      supplier_id TEXT,
      created_at INTEGER,
      updated_at INTEGER,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
      FOREIGN KEY (tax_id) REFERENCES taxes(id),
      FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
    )`,
    
    // Supplier Prices
    `CREATE TABLE IF NOT EXISTS supplier_prices (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      supplier_id TEXT NOT NULL,
      price REAL NOT NULL,
      min_quantity INTEGER DEFAULT 1,
      lead_time_days INTEGER,
      supplier_sku TEXT,
      purchase_url TEXT,
      is_preferred INTEGER DEFAULT 0,
      created_at INTEGER,
      updated_at INTEGER,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
      FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE CASCADE
    )`,
    
    // Supplier Price History
    `CREATE TABLE IF NOT EXISTS supplier_price_history (
      id TEXT PRIMARY KEY,
      supplier_price_id TEXT NOT NULL,
      price REAL NOT NULL,
      created_at INTEGER,
      created_by TEXT,
      FOREIGN KEY (supplier_price_id) REFERENCES supplier_prices(id) ON DELETE CASCADE
    )`,
    
    // Variant Supplier Exclusions
    `CREATE TABLE IF NOT EXISTS variant_supplier_exclusions (
      id TEXT PRIMARY KEY,
      variant_id TEXT NOT NULL,
      supplier_price_id TEXT NOT NULL,
      created_at INTEGER,
      FOREIGN KEY (variant_id) REFERENCES product_variants(id) ON DELETE CASCADE,
      FOREIGN KEY (supplier_price_id) REFERENCES supplier_prices(id) ON DELETE CASCADE
    )`,
    
    // Selling Price History
    `CREATE TABLE IF NOT EXISTS selling_price_history (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      variant_id TEXT,
      price REAL NOT NULL,
      created_at INTEGER,
      created_by TEXT,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
      FOREIGN KEY (variant_id) REFERENCES product_variants(id) ON DELETE CASCADE
    )`,
    
    // Stock Movements
    `CREATE TABLE IF NOT EXISTS stock_movements (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      variant_id TEXT,
      type TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      stock_before INTEGER NOT NULL,
      stock_after INTEGER NOT NULL,
      unit_cost REAL,
      reference TEXT,
      reason TEXT,
      supplier_id TEXT,
      sale_id TEXT,
      created_at INTEGER,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
      FOREIGN KEY (variant_id) REFERENCES product_variants(id),
      FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
    )`,
    
    // Sales
    `CREATE TABLE IF NOT EXISTS sales (
      id TEXT PRIMARY KEY,
      invoice_number TEXT,
      supplier_id TEXT,
      user_id TEXT,
      status TEXT NOT NULL DEFAULT 'draft',
      total_amount REAL NOT NULL DEFAULT 0,
      total_cost REAL DEFAULT 0,
      tax_amount REAL DEFAULT 0,
      client_name TEXT,
      client_info TEXT,
      notes TEXT,
      metadata TEXT,
      confirmed_at INTEGER,
      created_at INTEGER,
      updated_at INTEGER,
      FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
      FOREIGN KEY (user_id) REFERENCES users(id)
    )`,
    
    // Sale Items
    `CREATE TABLE IF NOT EXISTS sale_items (
      id TEXT PRIMARY KEY,
      sale_id TEXT NOT NULL,
      product_id TEXT NOT NULL,
      variant_id TEXT,
      quantity INTEGER NOT NULL,
      unit_price REAL NOT NULL,
      unit_cost REAL DEFAULT 0,
      tax_rate REAL DEFAULT 0,
      line_total REAL NOT NULL,
      created_at INTEGER,
      FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE CASCADE,
      FOREIGN KEY (product_id) REFERENCES products(id),
      FOREIGN KEY (variant_id) REFERENCES product_variants(id)
    )`,
    
    // Settings
    `CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY,
      business_name TEXT DEFAULT 'Atlas Inventory',
      currency TEXT DEFAULT 'EUR',
      language TEXT DEFAULT 'fr',
      theme TEXT DEFAULT 'default',
      default_margin REAL DEFAULT 30,
      low_stock_alert INTEGER DEFAULT 1,
      out_of_stock_alert INTEGER DEFAULT 1,
      email_daily_report INTEGER DEFAULT 0,
      invoice_template TEXT,
      invoice_prefix TEXT DEFAULT 'INV-',
      invoice_next_number INTEGER DEFAULT 1,
      updated_at INTEGER
    )`,
    
    // Zakat Settings
    `CREATE TABLE IF NOT EXISTS zakat_settings (
      id INTEGER PRIMARY KEY,
      nisab_gold_grams REAL DEFAULT 85,
      gold_price_per_gram REAL DEFAULT 0,
      nisab_value REAL DEFAULT 0,
      currency TEXT DEFAULT 'DZD',
      zakat_rate REAL DEFAULT 2.5,
      cash_balance REAL DEFAULT 0,
      receivables REAL DEFAULT 0,
      other_assets REAL DEFAULT 0,
      short_term_liabilities REAL DEFAULT 0,
      hawl_start_date INTEGER,
      last_calculated_at INTEGER,
      updated_at INTEGER
    )`,
    
    // Zakat History
    `CREATE TABLE IF NOT EXISTS zakat_history (
      id TEXT PRIMARY KEY,
      zakat_date INTEGER NOT NULL,
      inventory_value REAL DEFAULT 0,
      cash_balance REAL DEFAULT 0,
      receivables REAL DEFAULT 0,
      other_assets REAL DEFAULT 0,
      total_assets REAL NOT NULL,
      short_term_liabilities REAL DEFAULT 0,
      net_zakatable_assets REAL NOT NULL,
      nisab_at_time REAL NOT NULL,
      meets_nisab INTEGER DEFAULT 0,
      zakat_amount REAL NOT NULL,
      zakat_rate REAL DEFAULT 2.5,
      is_paid INTEGER DEFAULT 0,
      paid_at INTEGER,
      paid_amount REAL,
      payment_method TEXT,
      payment_reference TEXT,
      notes TEXT,
      currency TEXT DEFAULT 'DZD',
      created_at INTEGER,
      updated_at INTEGER
    )`,
  ];
  
  // Storefront tables (media assets, web orders)
  migrations.push(
    `CREATE TABLE IF NOT EXISTS media_assets (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      kind TEXT NOT NULL DEFAULT 'image',
      pathname TEXT NOT NULL,
      url TEXT NOT NULL,
      filename TEXT NOT NULL,
      mime_type TEXT,
      size INTEGER,
      alt TEXT,
      sort_order INTEGER DEFAULT 0,
      created_at INTEGER,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    )`,

    `CREATE TABLE IF NOT EXISTS web_orders (
      id TEXT PRIMARY KEY,
      order_number TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      note TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      total_amount REAL NOT NULL DEFAULT 0,
      sale_id TEXT,
      customer_id TEXT,
      confirmed_at INTEGER,
      delivered_at INTEGER,
      cancelled_at INTEGER,
      created_at INTEGER,
      updated_at INTEGER,
      FOREIGN KEY (sale_id) REFERENCES sales(id),
      FOREIGN KEY (customer_id) REFERENCES customers(id)
    )`,

    `CREATE TABLE IF NOT EXISTS banner_slides (
      id TEXT PRIMARY KEY,
      image_pathname TEXT,
      image_url TEXT,
      headline TEXT,
      subheadline TEXT,
      text_position TEXT DEFAULT 'start',
      cta1_label TEXT,
      cta1_url TEXT DEFAULT '/shop',
      cta2_label TEXT,
      cta2_url TEXT,
      cta2_external INTEGER DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      active INTEGER DEFAULT 1,
      created_at INTEGER,
      updated_at INTEGER
    )`,

    `CREATE TABLE IF NOT EXISTS web_order_items (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      product_id TEXT NOT NULL,
      variant_id TEXT,
      product_name TEXT NOT NULL,
      variant_name TEXT,
      unit_price REAL NOT NULL,
      quantity INTEGER NOT NULL,
      line_total REAL NOT NULL,
      created_at INTEGER,
      FOREIGN KEY (order_id) REFERENCES web_orders(id) ON DELETE CASCADE,
      FOREIGN KEY (product_id) REFERENCES products(id),
      FOREIGN KEY (variant_id) REFERENCES product_variants(id)
    )`
  );

  // Run each migration
  for (const sql of migrations) {
    await db.prepare(sql).run();
  }

  // Column additions on existing tables (SQLite has no ADD COLUMN IF NOT
  // EXISTS, so check pragma first)
  const addColumns: Array<{ table: string; column: string; ddl: string }> = [
    { table: 'categories', column: 'slug', ddl: 'slug TEXT' },
    { table: 'products', column: 'slug', ddl: 'slug TEXT' },
    { table: 'products', column: 'brand', ddl: 'brand TEXT' },
    { table: 'products', column: 'specs', ddl: 'specs TEXT' },
    { table: 'products', column: 'related_products', ddl: 'related_products TEXT' },
    { table: 'products', column: 'published', ddl: 'published INTEGER DEFAULT 0' },
    { table: 'products', column: 'published_at', ddl: 'published_at INTEGER' },
    { table: 'media_assets', column: 'thumb_pathname', ddl: 'thumb_pathname TEXT' },
    { table: 'media_assets', column: 'thumb_url', ddl: 'thumb_url TEXT' },
    { table: 'settings', column: 'site_url', ddl: 'site_url TEXT' },
    { table: 'settings', column: 'phone_country_code', ddl: "phone_country_code TEXT DEFAULT '+213'" },
    { table: 'settings', column: 'store_phone', ddl: 'store_phone TEXT' },
    { table: 'settings', column: 'store_address', ddl: 'store_address TEXT' },
    // Branding
    { table: 'settings', column: 'logo_url', ddl: 'logo_url TEXT' },
    { table: 'settings', column: 'site_title', ddl: 'site_title TEXT' },
    { table: 'settings', column: 'site_description', ddl: 'site_description TEXT' },
    { table: 'settings', column: 'facebook_url', ddl: 'facebook_url TEXT' },
    { table: 'settings', column: 'instagram_url', ddl: 'instagram_url TEXT' },
    { table: 'settings', column: 'tiktok_url', ddl: 'tiktok_url TEXT' },
    { table: 'settings', column: 'map_lat', ddl: 'map_lat REAL' },
    { table: 'settings', column: 'map_lng', ddl: 'map_lng REAL' },
    { table: 'settings', column: 'favicon_url', ddl: 'favicon_url TEXT' },
    { table: 'settings', column: 'og_image_url', ddl: 'og_image_url TEXT' },
    { table: 'settings', column: 'show_site_name', ddl: 'show_site_name INTEGER DEFAULT 1' },
    // Banner
    { table: 'settings', column: 'banner_enabled', ddl: 'banner_enabled INTEGER DEFAULT 0' },
    { table: 'settings', column: 'banner_mode', ddl: "banner_mode TEXT DEFAULT 'slideshow'" },
    { table: 'settings', column: 'banner_interval', ddl: 'banner_interval INTEGER DEFAULT 6000' },
    { table: 'settings', column: 'banner_overlay_opacity', ddl: 'banner_overlay_opacity INTEGER DEFAULT 45' },
    // Landing content
    { table: 'settings', column: 'partners', ddl: 'partners TEXT' },
    { table: 'settings', column: 'testimonials', ddl: 'testimonials TEXT' },
    { table: 'settings', column: 'deals_enabled', ddl: 'deals_enabled INTEGER DEFAULT 0' },
    { table: 'settings', column: 'deals_title', ddl: 'deals_title TEXT' },
    { table: 'settings', column: 'deals_text', ddl: 'deals_text TEXT' },
    { table: 'settings', column: 'deals_url', ddl: 'deals_url TEXT' },
    // Cloudflare R2 credentials
    { table: 'settings', column: 'r2_account_id', ddl: 'r2_account_id TEXT' },
    { table: 'settings', column: 'r2_access_key_id', ddl: 'r2_access_key_id TEXT' },
    { table: 'settings', column: 'r2_secret_enc', ddl: 'r2_secret_enc TEXT' },
    { table: 'settings', column: 'r2_bucket', ddl: 'r2_bucket TEXT' },
    { table: 'settings', column: 'r2_endpoint', ddl: 'r2_endpoint TEXT' },
    { table: 'settings', column: 'r2_public_url', ddl: 'r2_public_url TEXT' },
  ];

  for (const { table, column, ddl } of addColumns) {
    const info = await db.prepare(`PRAGMA table_info(${table})`).all();
    const cols = (info.results as Array<{ name: string }>).map((c) => c.name);
    if (!cols.includes(column)) {
      await db.prepare(`ALTER TABLE ${table} ADD COLUMN ${ddl}`).run();
    }
  }

  await db
    .prepare(
      `CREATE UNIQUE INDEX IF NOT EXISTS idx_products_slug ON products(slug)`
    )
    .run();
  await db
    .prepare(
      `CREATE INDEX IF NOT EXISTS idx_media_assets_product ON media_assets(product_id)`
    )
    .run();
  await db
    .prepare(
      `CREATE INDEX IF NOT EXISTS idx_web_order_items_order ON web_order_items(order_id)`
    )
    .run();

  // Backfill slugs for products/categories created before the storefront
  let backfilled = 0;
  for (const table of ['products', 'categories']) {
    const missing = await db
      .prepare(`SELECT id, name FROM ${table} WHERE slug IS NULL OR slug = ''`)
      .all();
    const rows = missing.results as Array<{ id: string; name: string }>;
    if (rows.length === 0) continue;

    const existing = await db
      .prepare(`SELECT slug FROM ${table} WHERE slug IS NOT NULL`)
      .all();
    const used = new Set(
      (existing.results as Array<{ slug: string }>).map((r) => r.slug)
    );
    for (const row of rows) {
      let slug = slugify(row.name);
      if (used.has(slug)) {
        let i = 2;
        while (used.has(`${slug}-${i}`)) i++;
        slug = `${slug}-${i}`;
      }
      used.add(slug);
      await db
        .prepare(`UPDATE ${table} SET slug = ? WHERE id = ?`)
        .bind(slug, row.id)
        .run();
      backfilled++;
    }
  }

  // Insert default settings
  await db.prepare(`INSERT OR IGNORE INTO settings (id) VALUES (1)`).run();
  await db.prepare(`INSERT OR IGNORE INTO zakat_settings (id) VALUES (1)`).run();

  // Create/refresh the owner account defined in the environment
  await ensureOwnerUser();

  return {
    success: true,
    message: 'Database migrations completed successfully',
    tables: migrations.length,
    slugsBackfilled: backfilled,
  };
});
