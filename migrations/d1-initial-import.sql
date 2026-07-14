-- OB Phone: full schema + data import for Cloudflare D1 (SQLite)
-- Exact mirror of the development database.
-- Tables are dropped and recreated, so re-running gives a clean copy.
--   npx wrangler d1 execute aquamon --remote --file=migrations/d1-initial-import.sql

-- 1. Reset (children first)
DROP TABLE IF EXISTS "zakat_settings";
DROP TABLE IF EXISTS "zakat_history";
DROP TABLE IF EXISTS "web_order_items";
DROP TABLE IF EXISTS "web_orders";
DROP TABLE IF EXISTS "variant_supplier_exclusions";
DROP TABLE IF EXISTS "supplier_price_history";
DROP TABLE IF EXISTS "supplier_prices";
DROP TABLE IF EXISTS "stock_movements";
DROP TABLE IF EXISTS "settings";
DROP TABLE IF EXISTS "selling_price_history";
DROP TABLE IF EXISTS "sale_return_items";
DROP TABLE IF EXISTS "sale_items";
DROP TABLE IF EXISTS "reparation_items";
DROP TABLE IF EXISTS "refunds";
DROP TABLE IF EXISTS "sale_returns";
DROP TABLE IF EXISTS "payments";
DROP TABLE IF EXISTS "sales";
DROP TABLE IF EXISTS "reparations";
DROP TABLE IF EXISTS "product_variants";
DROP TABLE IF EXISTS "media_assets";
DROP TABLE IF EXISTS "products";
DROP TABLE IF EXISTS "taxes";
DROP TABLE IF EXISTS "suppliers";
DROP TABLE IF EXISTS "expenses";
DROP TABLE IF EXISTS "users";
DROP TABLE IF EXISTS "expense_categories";
DROP TABLE IF EXISTS "customers";
DROP TABLE IF EXISTS "categories";
DROP TABLE IF EXISTS "banner_slides";

-- 2. Schema
CREATE TABLE IF NOT EXISTS banner_slides (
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
    );
CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    parent_id TEXT,
    color TEXT DEFAULT '#6B7280',
    created_at INTEGER,
    updated_at INTEGER, slug TEXT,
    FOREIGN KEY (parent_id) REFERENCES categories(id)
  );
CREATE TABLE IF NOT EXISTS customers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    address TEXT,
    city TEXT,
    notes TEXT,
    credit_limit REAL DEFAULT 0,
    current_balance REAL DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at INTEGER,
    updated_at INTEGER
  );
CREATE TABLE IF NOT EXISTS expense_categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    color TEXT DEFAULT '#6B7280',
    is_active INTEGER DEFAULT 1,
    created_at INTEGER,
    updated_at INTEGER
  );
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'member',
    is_active INTEGER DEFAULT 1,
    created_at INTEGER,
    updated_at INTEGER
  );
CREATE TABLE IF NOT EXISTS expenses (
    id TEXT PRIMARY KEY,
    category_id TEXT,
    description TEXT NOT NULL,
    amount REAL NOT NULL,
    date INTEGER NOT NULL,
    payment_method TEXT DEFAULT 'cash',
    reference TEXT,
    notes TEXT,
    is_recurring INTEGER DEFAULT 0,
    created_by TEXT,
    created_at INTEGER,
    updated_at INTEGER,
    FOREIGN KEY (category_id) REFERENCES expense_categories(id),
    FOREIGN KEY (created_by) REFERENCES users(id)
  );
CREATE TABLE IF NOT EXISTS suppliers (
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
  );
CREATE TABLE IF NOT EXISTS taxes (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    rate REAL NOT NULL,
    is_default INTEGER DEFAULT 0,
    created_at INTEGER,
    updated_at INTEGER
  );
CREATE TABLE IF NOT EXISTS products (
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
    updated_at INTEGER, slug TEXT, brand TEXT, specs TEXT, related_products TEXT, published INTEGER DEFAULT 0, published_at INTEGER,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    FOREIGN KEY (tax_id) REFERENCES taxes(id),
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
  );
CREATE TABLE IF NOT EXISTS media_assets (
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
      created_at INTEGER, thumb_pathname TEXT, thumb_url TEXT,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    );
CREATE TABLE IF NOT EXISTS product_variants (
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
  );
CREATE TABLE IF NOT EXISTS reparations (
  id TEXT PRIMARY KEY,
  customer_id TEXT REFERENCES customers(id),
  product_id TEXT REFERENCES products(id),
  variant_id TEXT REFERENCES product_variants(id),
  supplier_id TEXT REFERENCES suppliers(id),
  status TEXT DEFAULT 'received',
  reported_issue TEXT,
  diagnosis TEXT,
  repair_notes TEXT,
  parts_cost REAL DEFAULT 0,
  labor_cost REAL DEFAULT 0,
  total_cost REAL DEFAULT 0,
  deposit_amount REAL DEFAULT 0,
  is_warranty INTEGER DEFAULT 0,
  price REAL DEFAULT 0,
  paid_amount REAL DEFAULT 0,
  payment_status TEXT DEFAULT 'unpaid',
  created_at INTEGER,
  updated_at INTEGER,
  returned_at INTEGER,
  handled_by TEXT REFERENCES users(id),
  closed_at INTEGER
);
CREATE TABLE IF NOT EXISTS sales (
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
    updated_at INTEGER, customer_id TEXT, payment_status TEXT DEFAULT 'paid', paid_amount REAL DEFAULT 0, due_date INTEGER,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
CREATE TABLE IF NOT EXISTS "payments" (
  id TEXT PRIMARY KEY,
  sale_id TEXT REFERENCES sales(id) ON DELETE CASCADE,
  customer_id TEXT REFERENCES customers(id),
  reparation_id TEXT REFERENCES reparations(id),
  amount REAL NOT NULL,
  payment_method TEXT DEFAULT 'cash',
  reference TEXT,
  notes TEXT,
  created_by TEXT REFERENCES users(id),
  created_at INTEGER
);
CREATE TABLE IF NOT EXISTS sale_returns (
  id TEXT PRIMARY KEY,
  sale_id TEXT NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
  user_id TEXT REFERENCES users(id),
  type TEXT DEFAULT 'partial',
  reason TEXT,
  total_amount REAL DEFAULT 0,
  total_cost REAL DEFAULT 0,
  refunded_amount REAL DEFAULT 0,
  restocked INTEGER DEFAULT 1,
  status TEXT DEFAULT 'processed',
  created_at INTEGER,
  processed_at INTEGER
);
CREATE TABLE IF NOT EXISTS refunds (
  id TEXT PRIMARY KEY,
  sale_return_id TEXT REFERENCES sale_returns(id),
  amount REAL NOT NULL,
  payment_method TEXT,
  reference TEXT,
  created_by TEXT REFERENCES users(id),
  created_at INTEGER
);
CREATE TABLE IF NOT EXISTS reparation_items (
  id TEXT PRIMARY KEY,
  reparation_id TEXT NOT NULL REFERENCES reparations(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES products(id),
  variant_id TEXT REFERENCES product_variants(id),
  quantity INTEGER NOT NULL,
  unit_cost REAL,
  line_total REAL,
  created_at INTEGER
);
CREATE TABLE IF NOT EXISTS sale_items (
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
  );
CREATE TABLE IF NOT EXISTS sale_return_items (
  id TEXT PRIMARY KEY,
  return_id TEXT NOT NULL REFERENCES sale_returns(id) ON DELETE CASCADE,
  sale_item_id TEXT REFERENCES sale_items(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  variant_id TEXT REFERENCES product_variants(id),
  quantity INTEGER NOT NULL,
  unit_price REAL,
  unit_cost REAL,
  line_total REAL,
  restocked INTEGER DEFAULT 1,
  created_at INTEGER
);
CREATE TABLE IF NOT EXISTS selling_price_history (
    id TEXT PRIMARY KEY,
    product_id TEXT NOT NULL,
    variant_id TEXT,
    price REAL NOT NULL,
    created_at INTEGER,
    created_by TEXT,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (variant_id) REFERENCES product_variants(id) ON DELETE CASCADE
  );
CREATE TABLE IF NOT EXISTS settings (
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
  , site_url TEXT, phone_country_code TEXT DEFAULT '+213', store_phone TEXT, store_address TEXT, logo_url TEXT, favicon_url TEXT, og_image_url TEXT, show_site_name INTEGER DEFAULT 1, banner_enabled INTEGER DEFAULT 0, banner_mode TEXT DEFAULT 'slideshow', banner_interval INTEGER DEFAULT 6000, banner_overlay_opacity INTEGER DEFAULT 45, partners TEXT, testimonials TEXT, deals_enabled INTEGER DEFAULT 0, deals_title TEXT, deals_text TEXT, deals_url TEXT, r2_account_id TEXT, r2_access_key_id TEXT, r2_secret_enc TEXT, r2_bucket TEXT, r2_endpoint TEXT, r2_public_url TEXT, site_title TEXT, site_description TEXT, facebook_url TEXT, instagram_url TEXT, tiktok_url TEXT, map_lat REAL, map_lng REAL);
CREATE TABLE IF NOT EXISTS stock_movements (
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
  );
CREATE TABLE IF NOT EXISTS supplier_prices (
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
  );
CREATE TABLE IF NOT EXISTS supplier_price_history (
    id TEXT PRIMARY KEY,
    supplier_price_id TEXT NOT NULL,
    price REAL NOT NULL,
    created_at INTEGER,
    created_by TEXT,
    FOREIGN KEY (supplier_price_id) REFERENCES supplier_prices(id) ON DELETE CASCADE
  );
CREATE TABLE IF NOT EXISTS variant_supplier_exclusions (
    id TEXT PRIMARY KEY,
    variant_id TEXT NOT NULL,
    supplier_price_id TEXT NOT NULL,
    created_at INTEGER,
    FOREIGN KEY (variant_id) REFERENCES product_variants(id) ON DELETE CASCADE,
    FOREIGN KEY (supplier_price_id) REFERENCES supplier_prices(id) ON DELETE CASCADE
  );
CREATE TABLE IF NOT EXISTS web_orders (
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
    );
CREATE TABLE IF NOT EXISTS web_order_items (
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
    );
CREATE TABLE IF NOT EXISTS zakat_history (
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
  );
CREATE TABLE IF NOT EXISTS zakat_settings (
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
  );

-- 3. Data (parent tables first)
-- banner_slides (3 rows)
INSERT INTO "banner_slides" ("id", "image_pathname", "image_url", "headline", "subheadline", "text_position", "cta1_label", "cta1_url", "cta2_label", "cta2_url", "cta2_external", "sort_order", "active", "created_at", "updated_at") VALUES ('slide_4c643aca-709b-4d33-87e4-8c0897414a56', 'banner/6d3d5c55-chatgpt-image-jul-13-2026-07-20-47-pm.png', '/media/banner/6d3d5c55-chatgpt-image-jul-13-2026-07-20-47-pm.png', 'Le téléphone qu''il vous faut est déjà en stock', 'Prix réels du magasin, commande en une minute avec votre nom et votre numéro.', 'middle-center', 'Tous les produits', '/shop', 'Explorer plus', '/category/smartphones', 0, 0, 1, 1783889511, 1783967004);
INSERT INTO "banner_slides" ("id", "image_pathname", "image_url", "headline", "subheadline", "text_position", "cta1_label", "cta1_url", "cta2_label", "cta2_url", "cta2_external", "sort_order", "active", "created_at", "updated_at") VALUES ('slide_1d9a4c40-f128-4dde-bce9-6912da42c416', 'banner/a222dcd2-pexels-sharadbhat-4007744.jpg', '/media/banner/a222dcd2-pexels-sharadbhat-4007744.jpg', 'Réparation express, diagnostic gratuit', 'Écran, batterie, logiciel : prix clair avant toute intervention.', 'middle-center', 'Tous les produits', '/shop', 'Nous contacter', 'https://wa.me/213555123456', 1, 1, 1, 1783889512, 1783964131);
INSERT INTO "banner_slides" ("id", "image_pathname", "image_url", "headline", "subheadline", "text_position", "cta1_label", "cta1_url", "cta2_label", "cta2_url", "cta2_external", "sort_order", "active", "created_at", "updated_at") VALUES ('slide_a558f60f-ca5b-4f3e-bf5d-2769c1ccbe8c', 'banner/1fd676b8-pexels-soulful-pizza-2080276-6753219.jpg', '/media/banner/1fd676b8-pexels-soulful-pizza-2080276-6753219.jpg', 'Accessoires et nouveautés chaque semaine', 'Coques, chargeurs, écouteurs : tout pour votre téléphone.', 'middle-center', 'Tous les produits', '/shop', 'Explorer plus', '/category/electronics', 0, 2, 1, 1783889512, 1783964130);

-- categories (8 rows)
INSERT INTO "categories" ("id", "name", "description", "parent_id", "color", "created_at", "updated_at", "slug") VALUES ('cat_f32fdfda-2c90-4c5b-9bba-b5bb17e51234', 'Electronics', 'Electronic devices and accessories', NULL, '#3B82F6', 1767990698, 1767990698, 'electronics');
INSERT INTO "categories" ("id", "name", "description", "parent_id", "color", "created_at", "updated_at", "slug") VALUES ('cat_09ff01e4-67de-434d-8f73-ba9ab7669cf4', 'Smartphones', 'Mobile phones and accessories', 'cat_f32fdfda-2c90-4c5b-9bba-b5bb17e51234', '#6366F1', 1767990698, 1767990698, 'smartphones');
INSERT INTO "categories" ("id", "name", "description", "parent_id", "color", "created_at", "updated_at", "slug") VALUES ('cat_4c318c6a-d2c6-4ec6-b3fe-e2b6d588382e', 'Laptops', 'Portable computers', 'cat_f32fdfda-2c90-4c5b-9bba-b5bb17e51234', '#8B5CF6', 1767990698, 1767990698, 'laptops');
INSERT INTO "categories" ("id", "name", "description", "parent_id", "color", "created_at", "updated_at", "slug") VALUES ('cat_fe8fb0a9-7947-4703-a6a5-f1573878fdc3', 'Clothing', 'Apparel and fashion items', NULL, '#EC4899', 1767990699, 1767990699, 'clothing');
INSERT INTO "categories" ("id", "name", "description", "parent_id", "color", "created_at", "updated_at", "slug") VALUES ('cat_8c9043ff-a725-4bba-8493-d5faff75e7b7', 'T-Shirts', 'Casual wear', 'cat_fe8fb0a9-7947-4703-a6a5-f1573878fdc3', '#F472B6', 1767990699, 1767990699, 't-shirts');
INSERT INTO "categories" ("id", "name", "description", "parent_id", "color", "created_at", "updated_at", "slug") VALUES ('cat_ecf4ad7d-2c03-41ff-b3af-468f965fa7ac', 'Shoes', 'Footwear', 'cat_fe8fb0a9-7947-4703-a6a5-f1573878fdc3', '#FB7185', 1767990699, 1767990699, 'shoes');
INSERT INTO "categories" ("id", "name", "description", "parent_id", "color", "created_at", "updated_at", "slug") VALUES ('cat_496c3f25-b652-418f-9814-6bf7ab98c5d3', 'Food & Beverages', 'Consumable products', NULL, '#22C55E', 1767990699, 1767990699, 'food-beverages');
INSERT INTO "categories" ("id", "name", "description", "parent_id", "color", "created_at", "updated_at", "slug") VALUES ('cat_d7365289-6278-4ba1-9bf9-78b3b09ba82a', 'Organic', 'Organic and bio products', 'cat_496c3f25-b652-418f-9814-6bf7ab98c5d3', '#4ADE80', 1767990699, 1767990699, 'organic');

-- customers (3 rows)
INSERT INTO "customers" ("id", "name", "email", "phone", "address", "city", "notes", "credit_limit", "current_balance", "is_active", "created_at", "updated_at") VALUES ('cust_21273993-934f-49e9-ac93-28a25cf63101', 'Ayoub', NULL, '+213792975400', NULL, NULL, NULL, 0.0, 0.0, 1, 1768564665, 1768564665);
INSERT INTO "customers" ("id", "name", "email", "phone", "address", "city", "notes", "credit_limit", "current_balance", "is_active", "created_at", "updated_at") VALUES ('cust_e64e00db-8312-4704-991d-40faaa6010f2', 'Ahmed', NULL, '+21379867388', NULL, NULL, NULL, 0.0, 0.0, 1, 1768582224, 1768582319);
INSERT INTO "customers" ("id", "name", "email", "phone", "address", "city", "notes", "credit_limit", "current_balance", "is_active", "created_at", "updated_at") VALUES ('cust_b9728380-484c-4a97-8098-8355b5d3cc68', 'Karim Test', NULL, '+213555123456', NULL, NULL, 'Created from web order', 0.0, 2398.0, 1, 1783809670, 1783809671);

-- users (2 rows)
INSERT INTO "users" ("id", "email", "password_hash", "name", "role", "is_active", "created_at", "updated_at") VALUES ('056da83c-7863-44fb-88eb-935086b6959d', 'ayoubabdallah.dev@gmail.com', '$scrypt$n=16384,r=8,p=1$WxyWRzp2ExgNevx2agODFg$iqNOrQAZTG4jrmuZBa0GUoK0CN6ME32MfnfjLhHcvpshsf8IE3Y520K4CCmfkQtUsQvN0hjVFlbcp8LVsczwXA', 'Ayoub Ben Chahla', 'admin', 1, 1767990663, 1767990663);
INSERT INTO "users" ("id", "email", "password_hash", "name", "role", "is_active", "created_at", "updated_at") VALUES ('user_claude_test', 'claude-test@example.com', '$scrypt$n=16384,r=8,p=1$ZHC0tUsebWlQWaMVFT51vg$GKi54Qfw4SCB1idpoOHcdrpU+Ro1sMukRozAZn2jVMznT5z6kmyi4o7VBzMRTOyVSjWzWrVkboZaaho0+d4tcA', 'Claude Test Admin', 'admin', 1, 1783809640, 1783809640);

-- suppliers (5 rows)
INSERT INTO "suppliers" ("id", "name", "email", "phone", "address", "city", "postal_code", "country", "notes", "is_active", "created_at", "updated_at") VALUES ('sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', 'TechDistrib Europe', 'orders@techdistrib.eu', '+33 1 23 45 67 89', '12 Rue de la Tech', 'Paris', '75001', 'France', 'Main electronics supplier, 30 days payment terms', 1, 1767990699, 1767990699);
INSERT INTO "suppliers" ("id", "name", "email", "phone", "address", "city", "postal_code", "country", "notes", "is_active", "created_at", "updated_at") VALUES ('sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', 'FashionWholesale', 'contact@fashionwholesale.com', '+33 4 56 78 90 12', '45 Avenue de la Mode', 'Lyon', '69001', 'France', 'Fast shipping, minimum order 500€', 1, 1767990699, 1767990699);
INSERT INTO "suppliers" ("id", "name", "email", "phone", "address", "city", "postal_code", "country", "notes", "is_active", "created_at", "updated_at") VALUES ('sup_56bd6d15-2f26-4bcd-a2e3-c244913aee99', 'BioFresh SARL', 'commandes@biofresh.fr', '+33 2 34 56 78 90', '8 Chemin des Vignes', 'Bordeaux', '33000', 'France', 'Certified organic supplier', 1, 1767990699, 1767990699);
INSERT INTO "suppliers" ("id", "name", "email", "phone", "address", "city", "postal_code", "country", "notes", "is_active", "created_at", "updated_at") VALUES ('sup_c472eb25-6216-44dc-a18f-609c14ee5cef', 'GlobalTech Asia', 'sales@globaltech.asia', '+86 21 1234 5678', '888 Innovation Road', 'Shenzhen', '518000', 'China', 'Long lead times but competitive prices', 1, 1767990699, 1767990699);
INSERT INTO "suppliers" ("id", "name", "email", "phone", "address", "city", "postal_code", "country", "notes", "is_active", "created_at", "updated_at") VALUES ('sup_e611ed98-7681-44e4-9ad8-7c944a210b78', 'EcoTextile', 'info@ecotextile.de', '+49 30 123 456', '15 Grüne Straße', 'Berlin', '10115', 'Germany', 'Sustainable and ethical manufacturing', 0, 1767990699, 1767990699);

-- taxes (4 rows)
INSERT INTO "taxes" ("id", "name", "rate", "is_default", "created_at", "updated_at") VALUES ('tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 'TVA 20%', 0.2, 1, 1767990698, 1767990698);
INSERT INTO "taxes" ("id", "name", "rate", "is_default", "created_at", "updated_at") VALUES ('tax_821ad9ba-d1e3-4872-ac7f-42cadf194ae6', 'TVA 10%', 0.1, 0, 1767990698, 1767990698);
INSERT INTO "taxes" ("id", "name", "rate", "is_default", "created_at", "updated_at") VALUES ('tax_de950994-03ff-45ba-acbe-dc0eabeaa568', 'TVA 5.5%', 0.055, 0, 1767990698, 1767990698);
INSERT INTO "taxes" ("id", "name", "rate", "is_default", "created_at", "updated_at") VALUES ('tax_7d0d6016-4f08-4aa8-9329-4e4ba92324bb', 'Exempt', 0.0, 0, 1767990698, 1767990698);

-- products (9 rows)
INSERT INTO "products" ("id", "sku", "barcode", "name", "description", "category_id", "cost_price", "selling_price", "margin_percent", "tax_id", "stock_quantity", "stock_min", "stock_max", "unit", "supplier_id", "is_active", "options", "created_at", "updated_at", "slug", "brand", "specs", "related_products", "published", "published_at") VALUES ('prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'IPHONE-15-PRO', '0194253123456', 'iPhone 15 Pro', 'Latest Apple smartphone with A17 Pro chip and titanium design', 'cat_09ff01e4-67de-434d-8f73-ba9ab7669cf4', 899.0, 1199.0, 33.4, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 19, 10, 100, 'unit', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', 1, '"[{\"name\":\"Storage\",\"values\":[\"128GB\",\"256GB\",\"512GB\",\"1TB\"]},{\"name\":\"Color\",\"values\":[\"Natural Titanium\",\"Blue Titanium\",\"White Titanium\"]}]"', 1767990699, 1783963511, 'iphone-15-pro', 'Apple', '[]', '[]', 1, NULL);
INSERT INTO "products" ("id", "sku", "barcode", "name", "description", "category_id", "cost_price", "selling_price", "margin_percent", "tax_id", "stock_quantity", "stock_min", "stock_max", "unit", "supplier_id", "is_active", "options", "created_at", "updated_at", "slug", "brand", "specs", "related_products", "published", "published_at") VALUES ('prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', 'MACBOOK-PRO-14', '0194253789012', 'MacBook Pro 14"', 'Professional laptop with M3 Pro chip', 'cat_4c318c6a-d2c6-4ec6-b3fe-e2b6d588382e', 1599.0, 2199.0, 37.5, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 20, 5, 50, 'unit', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', 1, '"[{\"name\":\"RAM\",\"values\":[\"18GB\",\"36GB\"]},{\"name\":\"Storage\",\"values\":[\"512GB\",\"1TB\",\"2TB\"]}]"', 1767990699, 1783827362, 'macbook-pro-14', 'Apple', NULL, NULL, 1, NULL);
INSERT INTO "products" ("id", "sku", "barcode", "name", "description", "category_id", "cost_price", "selling_price", "margin_percent", "tax_id", "stock_quantity", "stock_min", "stock_max", "unit", "supplier_id", "is_active", "options", "created_at", "updated_at", "slug", "brand", "specs", "related_products", "published", "published_at") VALUES ('prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'TSHIRT-BASIC', '3700123456789', 'T-Shirt Premium Cotton', 'High quality 100% cotton t-shirt, made in Portugal', 'cat_8c9043ff-a725-4bba-8493-d5faff75e7b7', 8.5, 24.99, 66.0, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 122, 50, 500, 'unit', 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', 1, '"[{\"name\":\"Size\",\"values\":[\"XS\",\"S\",\"M\",\"L\",\"XL\",\"XXL\"]},{\"name\":\"Color\",\"values\":[\"White\",\"Black\",\"Navy\",\"Grey\"]}]"', 1767990699, 1771067338, 't-shirt-premium-cotton', NULL, NULL, NULL, 0, NULL);
INSERT INTO "products" ("id", "sku", "barcode", "name", "description", "category_id", "cost_price", "selling_price", "margin_percent", "tax_id", "stock_quantity", "stock_min", "stock_max", "unit", "supplier_id", "is_active", "options", "created_at", "updated_at", "slug", "brand", "specs", "related_products", "published", "published_at") VALUES ('prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', 'SNEAKERS-RUN', '3700987654321', 'Running Sneakers Pro', 'Lightweight running shoes with cushioned sole', 'cat_ecf4ad7d-2c03-41ff-b3af-468f965fa7ac', 45.0, 89.99, 50.0, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 78, 20, 150, 'pair', 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', 1, '"[{\"name\":\"Size\",\"values\":[\"38\",\"39\",\"40\",\"41\",\"42\",\"43\",\"44\",\"45\"]},{\"name\":\"Color\",\"values\":[\"Black/Red\",\"White/Blue\",\"Grey/Green\"]}]"', 1767990699, 1767990699, 'running-sneakers-pro', NULL, NULL, NULL, 0, NULL);
INSERT INTO "products" ("id", "sku", "barcode", "name", "description", "category_id", "cost_price", "selling_price", "margin_percent", "tax_id", "stock_quantity", "stock_min", "stock_max", "unit", "supplier_id", "is_active", "options", "created_at", "updated_at", "slug", "brand", "specs", "related_products", "published", "published_at") VALUES ('prod_75bebc08-46a1-4da5-8963-d132a2e414d3', 'OLIVE-OIL-BIO', '3760012345678', 'Organic Extra Virgin Olive Oil', 'Cold pressed olive oil from Provence, 500ml', 'cat_d7365289-6278-4ba1-9bf9-78b3b09ba82a', 6.5, 14.99, 56.6, 'tax_de950994-03ff-45ba-acbe-dc0eabeaa568', 94, 30, 200, 'bottle', 'sup_56bd6d15-2f26-4bcd-a2e3-c244913aee99', 1, NULL, 1767990699, 1771068099, 'organic-extra-virgin-olive-oil', NULL, NULL, NULL, 0, NULL);
INSERT INTO "products" ("id", "sku", "barcode", "name", "description", "category_id", "cost_price", "selling_price", "margin_percent", "tax_id", "stock_quantity", "stock_min", "stock_max", "unit", "supplier_id", "is_active", "options", "created_at", "updated_at", "slug", "brand", "specs", "related_products", "published", "published_at") VALUES ('prod_b0fbba3d-8ddc-4e12-9425-fdf35c938bcb', 'HONEY-BIO-500', '3760098765432', 'Raw Organic Honey', 'Unfiltered wildflower honey, 500g jar', 'cat_d7365289-6278-4ba1-9bf9-78b3b09ba82a', 8.0, 18.5, 56.8, 'tax_de950994-03ff-45ba-acbe-dc0eabeaa568', 85, 20, 150, 'jar', 'sup_56bd6d15-2f26-4bcd-a2e3-c244913aee99', 1, NULL, 1767990699, 1767990699, 'raw-organic-honey', NULL, NULL, NULL, 0, NULL);
INSERT INTO "products" ("id", "sku", "barcode", "name", "description", "category_id", "cost_price", "selling_price", "margin_percent", "tax_id", "stock_quantity", "stock_min", "stock_max", "unit", "supplier_id", "is_active", "options", "created_at", "updated_at", "slug", "brand", "specs", "related_products", "published", "published_at") VALUES ('prod_fdab9a3b-38c1-45cb-a38e-e4512ab06d4a', 'SAMSUNG-S24', '8806095123456', 'Samsung Galaxy S24 Ultra', 'Premium Android smartphone with S Pen', 'cat_09ff01e4-67de-434d-8f73-ba9ab7669cf4', 750.0, 1099.0, 46.5, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 0, 10, 80, 'unit', 'sup_c472eb25-6216-44dc-a18f-609c14ee5cef', 1, '"[{\"name\":\"Storage\",\"values\":[\"256GB\",\"512GB\",\"1TB\"]},{\"name\":\"Color\",\"values\":[\"Titanium Black\",\"Titanium Gray\",\"Titanium Violet\"]}]"', 1767990699, 1783827362, 'samsung-galaxy-s24-ultra', 'Samsung', NULL, NULL, 1, NULL);
INSERT INTO "products" ("id", "sku", "barcode", "name", "description", "category_id", "cost_price", "selling_price", "margin_percent", "tax_id", "stock_quantity", "stock_min", "stock_max", "unit", "supplier_id", "is_active", "options", "created_at", "updated_at", "slug", "brand", "specs", "related_products", "published", "published_at") VALUES ('prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', 'AIRPODS-PRO2', '0194253456789', 'AirPods Pro 2', 'Wireless earbuds with active noise cancellation', 'cat_f32fdfda-2c90-4c5b-9bba-b5bb17e51234', 180.0, 279.0, 35.5, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 67, 15, 100, 'unit', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', 1, NULL, 1767990699, 1783827362, 'airpods-pro-2', 'Apple', NULL, NULL, 1, NULL);
INSERT INTO "products" ("id", "sku", "barcode", "name", "description", "category_id", "cost_price", "selling_price", "margin_percent", "tax_id", "stock_quantity", "stock_min", "stock_max", "unit", "supplier_id", "is_active", "options", "created_at", "updated_at", "slug", "brand", "specs", "related_products", "published", "published_at") VALUES ('prod_c77f6f86-58a9-462d-bed4-5caba7c3e146', 'iph-123', '12345', 'Iphone 14 Pro Max', NULL, 'cat_09ff01e4-67de-434d-8f73-ba9ab7669cf4', 90000.0, 117000.0, 30.0, 'tax_821ad9ba-d1e3-4872-ac7f-42cadf194ae6', 4, 0, NULL, 'unit', 'sup_56bd6d15-2f26-4bcd-a2e3-c244913aee99', 1, NULL, 1784003036, 1784003070, 'iphone-14-pro-max', NULL, '[]', '[]', 1, 1784003070);

-- media_assets (8 rows)
INSERT INTO "media_assets" ("id", "product_id", "kind", "pathname", "url", "filename", "mime_type", "size", "alt", "sort_order", "created_at", "thumb_pathname", "thumb_url") VALUES ('media_bd75e7ee-2d20-413c-a0a0-e955cc26c47c', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', 'image', 'products/prod_dac6b7e7-ff51-44fe-851e-0be415b15e16/cc3ff7c4-900', '/media/products/prod_dac6b7e7-ff51-44fe-851e-0be415b15e16/cc3ff7c4-900', '900', 'image/jpeg', 60122, NULL, 1, 1783827362, NULL, NULL);
INSERT INTO "media_assets" ("id", "product_id", "kind", "pathname", "url", "filename", "mime_type", "size", "alt", "sort_order", "created_at", "thumb_pathname", "thumb_url") VALUES ('media_434b2197-78b2-4ac8-83c8-7452f318a47f', 'prod_fdab9a3b-38c1-45cb-a38e-e4512ab06d4a', 'image', 'products/prod_fdab9a3b-38c1-45cb-a38e-e4512ab06d4a/3d707597-900', '/media/products/prod_fdab9a3b-38c1-45cb-a38e-e4512ab06d4a/3d707597-900', '900', 'image/jpeg', 23312, NULL, 0, 1783827362, NULL, NULL);
INSERT INTO "media_assets" ("id", "product_id", "kind", "pathname", "url", "filename", "mime_type", "size", "alt", "sort_order", "created_at", "thumb_pathname", "thumb_url") VALUES ('media_88bd0194-b7f8-4486-80ba-d8b138a956e1', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', 'image', 'products/prod_de78e2d4-3d15-47fb-bf49-34330cab5c01/33ec506b-900', '/media/products/prod_de78e2d4-3d15-47fb-bf49-34330cab5c01/33ec506b-900', '900', 'image/jpeg', 105357, NULL, 1, 1783827363, NULL, NULL);
INSERT INTO "media_assets" ("id", "product_id", "kind", "pathname", "url", "filename", "mime_type", "size", "alt", "sort_order", "created_at", "thumb_pathname", "thumb_url") VALUES ('media_c09ea7db-edec-42b9-9418-e8744be241e6', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', 'image', 'products/prod_de78e2d4-3d15-47fb-bf49-34330cab5c01/70593d31-product-1.jpg', '/media/products/prod_de78e2d4-3d15-47fb-bf49-34330cab5c01/70593d31-product-1.jpg', 'product-1.jpg', 'image/jpeg', 61468, 'AirPods Pro 2', 0, 1783889535, NULL, NULL);
INSERT INTO "media_assets" ("id", "product_id", "kind", "pathname", "url", "filename", "mime_type", "size", "alt", "sort_order", "created_at", "thumb_pathname", "thumb_url") VALUES ('media_e898fca2-f59a-4832-b48d-80f77da92b61', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', 'image', 'products/prod_dac6b7e7-ff51-44fe-851e-0be415b15e16/8db4a8ab-product-3.jpg', '/media/products/prod_dac6b7e7-ff51-44fe-851e-0be415b15e16/8db4a8ab-product-3.jpg', 'product-3.jpg', 'image/jpeg', 119852, 'MacBook Pro 14"', 0, 1783889535, NULL, NULL);
INSERT INTO "media_assets" ("id", "product_id", "kind", "pathname", "url", "filename", "mime_type", "size", "alt", "sort_order", "created_at", "thumb_pathname", "thumb_url") VALUES ('media_2f3a1538-a829-4435-8d30-381a9e6cc1bd', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'image', 'products/prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80/2246aef6-images-2.jpeg', '/media/products/prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80/2246aef6-images-2.jpeg', 'images (2).jpeg', 'image/jpeg', 13780, 'iPhone 15 Pro', 0, 1783963461, 'products/prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80/2246aef6-thumb-images-2.jpeg', '/media/products/prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80/2246aef6-thumb-images-2.jpeg');
INSERT INTO "media_assets" ("id", "product_id", "kind", "pathname", "url", "filename", "mime_type", "size", "alt", "sort_order", "created_at", "thumb_pathname", "thumb_url") VALUES ('media_c640c9f1-435c-4b5a-99e9-2335d004b3b6', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'document', 'products/prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80/608e23b7-339721554.pdf', '/media/products/prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80/608e23b7-339721554.pdf', '339721554.pdf', 'application/pdf', 39939, 'iPhone 15 Pro', 1, 1783963504, NULL, NULL);
INSERT INTO "media_assets" ("id", "product_id", "kind", "pathname", "url", "filename", "mime_type", "size", "alt", "sort_order", "created_at", "thumb_pathname", "thumb_url") VALUES ('media_482fa393-6446-4d8a-b88d-fde465a27de6', 'prod_c77f6f86-58a9-462d-bed4-5caba7c3e146', 'image', 'products/prod_c77f6f86-58a9-462d-bed4-5caba7c3e146/773808a9-nn.jpg', '/media/products/prod_c77f6f86-58a9-462d-bed4-5caba7c3e146/773808a9-nn.jpg', 'nn.jpg', 'image/jpeg', 92934, 'Iphone 14 Pro Max', 0, 1784003055, 'products/prod_c77f6f86-58a9-462d-bed4-5caba7c3e146/773808a9-thumb-nn.jpg', '/media/products/prod_c77f6f86-58a9-462d-bed4-5caba7c3e146/773808a9-thumb-nn.jpg');

-- product_variants (8 rows)
INSERT INTO "product_variants" ("id", "product_id", "name", "sku", "barcode", "cost_price", "margin_percent", "price", "tax_id", "stock_quantity", "stock_min", "stock_max", "supplier_id", "created_at", "updated_at") VALUES ('var_f183fac6-368f-409d-bee6-673721169844', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', '128GB - Natural Titanium', 'IPHONE-15-PRO-128-NAT', NULL, 899.0, 33.4, 1199.0, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 0, 3, NULL, 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', 1767990699, 1767995031);
INSERT INTO "product_variants" ("id", "product_id", "name", "sku", "barcode", "cost_price", "margin_percent", "price", "tax_id", "stock_quantity", "stock_min", "stock_max", "supplier_id", "created_at", "updated_at") VALUES ('var_65e52b03-88fb-46a2-8522-951c690b2ef0', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', '256GB - Blue Titanium', 'IPHONE-15-PRO-256-BLU', NULL, 999.0, 30.0, 1299.0, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 13, 5, NULL, 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', 1767990699, 1783858540);
INSERT INTO "product_variants" ("id", "product_id", "name", "sku", "barcode", "cost_price", "margin_percent", "price", "tax_id", "stock_quantity", "stock_min", "stock_max", "supplier_id", "created_at", "updated_at") VALUES ('var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', '512GB - White Titanium', 'IPHONE-15-PRO-512-WHT', NULL, 1149.0, 30.5, 1499.0, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 6, 2, NULL, 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', 1767990699, 1771067338);
INSERT INTO "product_variants" ("id", "product_id", "name", "sku", "barcode", "cost_price", "margin_percent", "price", "tax_id", "stock_quantity", "stock_min", "stock_max", "supplier_id", "created_at", "updated_at") VALUES ('var_860a27a3-cb48-4643-9869-516c8a6d1d78', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'M - White', 'TSHIRT-BASIC-M-WHT', NULL, 8.5, 66.0, 24.99, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 50, 10, NULL, 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', 1767990699, 1767990699);
INSERT INTO "product_variants" ("id", "product_id", "name", "sku", "barcode", "cost_price", "margin_percent", "price", "tax_id", "stock_quantity", "stock_min", "stock_max", "supplier_id", "created_at", "updated_at") VALUES ('var_1bf4d23d-90ee-419c-97c2-f697dde3f8e6', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'L - Black', 'TSHIRT-BASIC-L-BLK', NULL, 8.5, 66.0, 24.99, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 42, 10, NULL, 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', 1767990699, 1771067338);
INSERT INTO "product_variants" ("id", "product_id", "name", "sku", "barcode", "cost_price", "margin_percent", "price", "tax_id", "stock_quantity", "stock_min", "stock_max", "supplier_id", "created_at", "updated_at") VALUES ('var_ca9d4f60-26dd-4ebd-93d3-8efddbed0471', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'XL - Navy', 'TSHIRT-BASIC-XL-NAV', NULL, 8.5, 66.0, 24.99, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 30, 8, NULL, 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', 1767990699, 1767990699);
INSERT INTO "product_variants" ("id", "product_id", "name", "sku", "barcode", "cost_price", "margin_percent", "price", "tax_id", "stock_quantity", "stock_min", "stock_max", "supplier_id", "created_at", "updated_at") VALUES ('var_56ff7201-42eb-4fdd-9a39-12417d206bfe', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', '42 - Black/Red', 'SNEAKERS-42-BLKRED', NULL, 45.0, 50.0, 89.99, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 12, 3, NULL, 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', 1767990699, 1767990699);
INSERT INTO "product_variants" ("id", "product_id", "name", "sku", "barcode", "cost_price", "margin_percent", "price", "tax_id", "stock_quantity", "stock_min", "stock_max", "supplier_id", "created_at", "updated_at") VALUES ('var_ae73ea57-ee28-40f1-968c-827b49370647', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', '43 - White/Blue', 'SNEAKERS-43-WHTBLU', NULL, 45.0, 50.0, 89.99, 'tax_547006e4-9d2f-4aa7-a979-1aea03fdecf9', 8, 3, NULL, 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', 1767990699, 1767990699);

-- reparations (3 rows)
INSERT INTO "reparations" ("id", "customer_id", "product_id", "variant_id", "supplier_id", "status", "reported_issue", "diagnosis", "repair_notes", "parts_cost", "labor_cost", "total_cost", "deposit_amount", "is_warranty", "price", "paid_amount", "payment_status", "created_at", "updated_at", "returned_at", "handled_by", "closed_at") VALUES ('rep_bc46c7b6-7f87-4a05-9c72-f2745935b268', 'cust_21273993-934f-49e9-ac93-28a25cf63101', NULL, NULL, NULL, 'received', 'Just a broken screen', NULL, NULL, 8.5, 341.5, 350.0, 300.0, 0, 300.0, 300.0, 'paid', 1771003586, 1771020633, NULL, NULL, NULL);
INSERT INTO "reparations" ("id", "customer_id", "product_id", "variant_id", "supplier_id", "status", "reported_issue", "diagnosis", "repair_notes", "parts_cost", "labor_cost", "total_cost", "deposit_amount", "is_warranty", "price", "paid_amount", "payment_status", "created_at", "updated_at", "returned_at", "handled_by", "closed_at") VALUES ('rep_ef921b22-7eb1-4c70-bed7-bb655f8e3044', 'cust_e64e00db-8312-4704-991d-40faaa6010f2', NULL, NULL, NULL, 'received', 'battrie faible', NULL, NULL, 1599.0, 101.0, 1700.0, 1700.0, 0, 1700.0, 1700.0, 'paid', 1771023828, 1771064785, NULL, NULL, NULL);
INSERT INTO "reparations" ("id", "customer_id", "product_id", "variant_id", "supplier_id", "status", "reported_issue", "diagnosis", "repair_notes", "parts_cost", "labor_cost", "total_cost", "deposit_amount", "is_warranty", "price", "paid_amount", "payment_status", "created_at", "updated_at", "returned_at", "handled_by", "closed_at") VALUES ('rep_489c4c56-876e-4786-89f7-74481379f8e0', NULL, NULL, NULL, NULL, 'draft', 'Draft', NULL, NULL, 0.0, 0.0, 0.0, 0.0, 0, 0.0, 0.0, 'unpaid', 1771065265, 1771065265, NULL, NULL, NULL);

-- sales (17 rows)
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_f9895ae9-00e3-4473-b2af-785a3de443ee', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 1199.0, 899.0, 2.398, NULL, NULL, NULL, NULL, 1767992441, 1767992441, 1767992441, NULL, 'paid', 0.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_7183d365-8762-4927-9add-17b1450eca97', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 374.75, 162.5, 0.2061125, NULL, NULL, NULL, NULL, 1767992487, 1767992486, 1767992487, NULL, 'paid', 0.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_f7b70708-6dd6-4f7d-9f28-26f9e3df6e1c', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 1199.0, 899.0, 2.398, NULL, NULL, NULL, NULL, 1767992763, 1767992763, 1767992763, NULL, 'paid', 0.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_b6e61505-337e-443b-9d43-a2b71df95e78', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 1199.0, 899.0, 2.398, NULL, NULL, NULL, NULL, 1767994407, 1767994406, 1767994407, NULL, 'paid', 0.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_7157980e-bd00-43bc-afff-661762811e66', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 2598.0, 1998.0, 5.196, NULL, NULL, NULL, NULL, 1767994721, 1767994720, 1767994721, NULL, 'paid', 0.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_ac010208-d1bd-4f8c-b2ca-be603ad4186d', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 17985.0, 13485.0, 35.97, NULL, NULL, NULL, NULL, 1767995031, 1767995030, 1767995031, NULL, 'paid', 0.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_95c58c42-2856-4797-987a-bfec0f14fb7e', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 1299.0, 999.0, 2.598, 'Farouk', NULL, NULL, NULL, 1768056720, 1768056719, 1768056720, NULL, 'paid', 0.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_96174a82-8f18-4d67-8dac-753f0cb42f88', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 3012.99, 2304.5, 6.0042445, NULL, NULL, NULL, NULL, 1768299824, 1768299823, 1768299824, NULL, 'paid', 0.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_91adc9c7-b9d2-4f72-a859-d53660cd31fe', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 49.98, 17.0, 0.09996, NULL, NULL, NULL, NULL, 1768580176, 1768580175, 1768580665, NULL, 'partial', 20.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_97230c6e-60b5-4e93-83c4-4e7e3e5dcfc6', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 1499.0, 1149.0, 2.998, 'Alii', NULL, NULL, NULL, 1768580220, 1768580220, 1768580220, NULL, 'unpaid', 0.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'returned', 1538.98, 1164.0, 3.0562245000000003, 'Ahmed', NULL, NULL, '"{\"originalTotalAmount\":1538.98,\"originalTotalCost\":1164,\"totalReturnedAmount\":1538.98,\"totalReturnedCost\":1164,\"adjustedTotalAmount\":0,\"adjustedTotalCost\":0,\"hasReturns\":true}"', 1768582252, 1768582252, 1768582319, 'cust_e64e00db-8312-4704-991d-40faaa6010f2', 'paid', 1538.98, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_05d204e0-a2fc-4074-afad-6cd14c5ccc5a', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 1499.0, 1149.0, 0.0, NULL, NULL, NULL, NULL, 1768583770, 1768583770, 1768583770, NULL, 'paid', 1499.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_9abcce32-bbab-44b7-bfb3-d28e759f11d5', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'returned', 5050.0, 6.5, 0.0, NULL, NULL, NULL, '"{\"originalTotalAmount\":5050,\"originalTotalCost\":6.5,\"totalReturnedAmount\":5050,\"totalReturnedCost\":6.5,\"adjustedTotalAmount\":0,\"adjustedTotalCost\":0,\"hasReturns\":true}"', 1768583884, 1768583884, 1768583884, NULL, 'paid', 5050.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_6c348a2b-01b1-49e3-ab4c-197e8583a8a1', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 2199.0, 1599.0, 0.0, NULL, NULL, NULL, NULL, 1768589509, 1768589508, 1768589509, NULL, 'paid', 2199.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_707db832-4328-44a4-8712-a47637c0dba3', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 2199.0, 1599.0, 0.0, NULL, NULL, NULL, NULL, 1768589563, 1768589563, 1768589563, NULL, 'paid', 2199.0, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_373d0487-ab88-4dbc-a62f-f7f6430d2826', NULL, NULL, '056da83c-7863-44fb-88eb-935086b6959d', 'confirmed', 1323.99, 1007.5, 0.0, 'Ayoub', NULL, NULL, NULL, 1769446839, 1769446838, 1769446839, 'cust_21273993-934f-49e9-ac93-28a25cf63101', 'paid', 1323.99, NULL);
INSERT INTO "sales" ("id", "invoice_number", "supplier_id", "user_id", "status", "total_amount", "total_cost", "tax_amount", "client_name", "client_info", "notes", "metadata", "confirmed_at", "created_at", "updated_at", "customer_id", "payment_status", "paid_amount", "due_date") VALUES ('sale_97b83096-7f56-4aa4-bf7d-ae3fd6a078eb', NULL, NULL, 'user_claude_test', 'confirmed', 2398.0, 1798.0, 0.0, 'Karim Test', '+213555123456', 'Web order WEB-260711-BC0D: test order', '{"webOrderId":"worder_e37a5bbb-c0eb-408e-8848-e3703fab55e1","webOrderNumber":"WEB-260711-BC0D"}', 1783809670, 1783809670, 1783809670, 'cust_b9728380-484c-4a97-8098-8355b5d3cc68', 'unpaid', 0.0, NULL);

-- payments (8 rows)
INSERT INTO "payments" ("id", "sale_id", "customer_id", "reparation_id", "amount", "payment_method", "reference", "notes", "created_by", "created_at") VALUES ('pay_9369259d-ea08-411a-ac1b-7a71e820d3a9', 'sale_91adc9c7-b9d2-4f72-a859-d53660cd31fe', NULL, NULL, 20.0, 'cash', NULL, NULL, NULL, 1768580665);
INSERT INTO "payments" ("id", "sale_id", "customer_id", "reparation_id", "amount", "payment_method", "reference", "notes", "created_by", "created_at") VALUES ('pay_dc508b00-a692-4b5f-b48a-35cf11c9b6d9', 'sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', 'cust_e64e00db-8312-4704-991d-40faaa6010f2', NULL, 1538.98, 'cash', NULL, NULL, NULL, 1768582319);
INSERT INTO "payments" ("id", "sale_id", "customer_id", "reparation_id", "amount", "payment_method", "reference", "notes", "created_by", "created_at") VALUES ('pay_1f3ccd0a-f5c0-44cc-9142-7acb1dd26d69', 'sale_05d204e0-a2fc-4074-afad-6cd14c5ccc5a', NULL, NULL, 1499.0, 'cash', NULL, 'Full payment at sale', '056da83c-7863-44fb-88eb-935086b6959d', 1768583770);
INSERT INTO "payments" ("id", "sale_id", "customer_id", "reparation_id", "amount", "payment_method", "reference", "notes", "created_by", "created_at") VALUES ('pay_6c0ecee8-7569-42f0-a58e-bd0dba10add8', 'sale_9abcce32-bbab-44b7-bfb3-d28e759f11d5', NULL, NULL, 5050.0, 'cash', NULL, 'Full payment at sale', '056da83c-7863-44fb-88eb-935086b6959d', 1768583884);
INSERT INTO "payments" ("id", "sale_id", "customer_id", "reparation_id", "amount", "payment_method", "reference", "notes", "created_by", "created_at") VALUES ('pay_83249403-485c-4dd1-b848-820c5491b081', 'sale_6c348a2b-01b1-49e3-ab4c-197e8583a8a1', NULL, NULL, 2199.0, 'cash', NULL, 'Full payment at sale', '056da83c-7863-44fb-88eb-935086b6959d', 1768589509);
INSERT INTO "payments" ("id", "sale_id", "customer_id", "reparation_id", "amount", "payment_method", "reference", "notes", "created_by", "created_at") VALUES ('pay_16daf121-870e-4709-ba4b-0354853e50b8', 'sale_707db832-4328-44a4-8712-a47637c0dba3', NULL, NULL, 2199.0, 'cash', NULL, 'Full payment at sale', '056da83c-7863-44fb-88eb-935086b6959d', 1768589563);
INSERT INTO "payments" ("id", "sale_id", "customer_id", "reparation_id", "amount", "payment_method", "reference", "notes", "created_by", "created_at") VALUES ('pay_202aac1c-665a-4d56-8a54-83e414f29c95', NULL, NULL, 'rep_bc46c7b6-7f87-4a05-9c72-f2745935b268', 300.0, 'cash', 'Deposit for rep_bc46c7b6-7f87-4a05-9c72-f2745935b268', NULL, NULL, 1771003586);
INSERT INTO "payments" ("id", "sale_id", "customer_id", "reparation_id", "amount", "payment_method", "reference", "notes", "created_by", "created_at") VALUES ('pay_1938618f-9333-45d8-be09-01fd53df5662', NULL, NULL, 'rep_ef921b22-7eb1-4c70-bed7-bb655f8e3044', 1700.0, 'cash', 'Deposit for rep_ef921b22-7eb1-4c70-bed7-bb655f8e3044', NULL, NULL, 1771064785);

-- sale_returns (2 rows)
INSERT INTO "sale_returns" ("id", "sale_id", "user_id", "type", "reason", "total_amount", "total_cost", "refunded_amount", "restocked", "status", "created_at", "processed_at") VALUES ('ret_73d02591-8353-4bac-bd8e-b262bd4aa7a5', 'sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', NULL, 'partial', 'Customer return', 1538.98, 1164.0, 1538.98, 1, 'processed', 1771067337, 1771067338);
INSERT INTO "sale_returns" ("id", "sale_id", "user_id", "type", "reason", "total_amount", "total_cost", "refunded_amount", "restocked", "status", "created_at", "processed_at") VALUES ('ret_3068e2e5-845e-4ca0-99c0-b0199e22be75', 'sale_9abcce32-bbab-44b7-bfb3-d28e759f11d5', NULL, 'partial', 'Customer return', 5050.0, 6.5, 5050.0, 1, 'processed', 1771068098, 1771068099);

-- refunds (2 rows)
INSERT INTO "refunds" ("id", "sale_return_id", "amount", "payment_method", "reference", "created_by", "created_at") VALUES ('ref_e19a5124-6c05-42df-8ce2-d66e22e5ab0c', 'ret_73d02591-8353-4bac-bd8e-b262bd4aa7a5', 1538.98, 'cash', NULL, NULL, 1771067338);
INSERT INTO "refunds" ("id", "sale_return_id", "amount", "payment_method", "reference", "created_by", "created_at") VALUES ('ref_6c52bb68-bc7d-4917-9309-7671564464e3', 'ret_3068e2e5-845e-4ca0-99c0-b0199e22be75', 5050.0, 'cash', NULL, NULL, 1771068099);

-- reparation_items (2 rows)
INSERT INTO "reparation_items" ("id", "reparation_id", "product_id", "variant_id", "quantity", "unit_cost", "line_total", "created_at") VALUES ('rit_d038eaf1-3d9c-4fd0-8972-39347c703e49', 'rep_bc46c7b6-7f87-4a05-9c72-f2745935b268', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 1, 8.5, 8.5, 1771020633);
INSERT INTO "reparation_items" ("id", "reparation_id", "product_id", "variant_id", "quantity", "unit_cost", "line_total", "created_at") VALUES ('rit_22c911e4-e145-44dc-a40c-db9295ecc0d6', 'rep_ef921b22-7eb1-4c70-bed7-bb655f8e3044', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', NULL, 1, 1599.0, 1599.0, 1771064785);

-- sale_items (21 rows)
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_6990fe1c-234c-4e0a-8c85-e19a077c8c6a', 'sale_f9895ae9-00e3-4473-b2af-785a3de443ee', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 1, 1199.0, 899.0, 0.2, 1199.0, 1767992441);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_87d193e4-1bff-4567-9eec-5f84860e9b7d', 'sale_7183d365-8762-4927-9add-17b1450eca97', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 25, 14.99, 6.5, 0.055, 374.75, 1767992486);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_14b12b46-55ab-4563-bf87-026ef8c42ef0', 'sale_f7b70708-6dd6-4f7d-9f28-26f9e3df6e1c', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 1, 1199.0, 899.0, 0.2, 1199.0, 1767992763);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_e56762c9-2b1a-464e-838b-5af9ab320dd5', 'sale_b6e61505-337e-443b-9d43-a2b71df95e78', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 1, 1199.0, 899.0, 0.2, 1199.0, 1767994406);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_6760a565-2c78-4f85-a399-bda9fb06f7c4', 'sale_7157980e-bd00-43bc-afff-661762811e66', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 2, 1299.0, 999.0, 0.2, 2598.0, 1767994721);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_4edcd44b-cced-463f-b650-6beadbf4ecfc', 'sale_ac010208-d1bd-4f8c-b2ca-be603ad4186d', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_f183fac6-368f-409d-bee6-673721169844', 15, 1199.0, 899.0, 0.2, 17985.0, 1767995031);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_1ea94df3-d6b3-4386-9729-968dc699a280', 'sale_95c58c42-2856-4797-987a-bfec0f14fb7e', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 1, 1299.0, 999.0, 0.2, 1299.0, 1768056719);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_62e03685-a83b-4556-9e0d-d57ae6c85911', 'sale_96174a82-8f18-4d67-8dac-753f0cb42f88', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 2, 1499.0, 1149.0, 0.2, 2998.0, 1768299824);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_8c588dab-b214-4eaa-bb4c-a9bea0adb854', 'sale_96174a82-8f18-4d67-8dac-753f0cb42f88', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 1, 14.99, 6.5, 0.055, 14.99, 1768299824);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_b2004df4-94d0-4395-8e46-0957782679d5', 'sale_91adc9c7-b9d2-4f72-a859-d53660cd31fe', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'var_1bf4d23d-90ee-419c-97c2-f697dde3f8e6', 2, 24.99, 8.5, 0.2, 49.98, 1768580176);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_0bc68089-34d5-475a-9c59-30a94f47b9c5', 'sale_97230c6e-60b5-4e93-83c4-4e7e3e5dcfc6', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 1, 1499.0, 1149.0, 0.2, 1499.0, 1768580220);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_69b7ae64-99fd-4cf8-8637-0e24481bfea6', 'sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 1, 14.99, 6.5, 0.055, 14.99, 1768582252);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_266d177b-a059-4a66-86d8-46374b0402c5', 'sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 1, 1499.0, 1149.0, 0.2, 1499.0, 1768582252);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_f76c2ab6-0b7e-421f-93a8-688e0e72cbdb', 'sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'var_1bf4d23d-90ee-419c-97c2-f697dde3f8e6', 1, 24.99, 8.5, 0.2, 24.99, 1768582252);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_e52556b0-89c7-407d-8baf-d27927564a58', 'sale_05d204e0-a2fc-4074-afad-6cd14c5ccc5a', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 1, 1499.0, 1149.0, 0.0, 1499.0, 1768583770);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_069061c8-32ad-4e66-a122-7de5ae051ef9', 'sale_9abcce32-bbab-44b7-bfb3-d28e759f11d5', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 1, 5050.0, 6.5, 0.0, 5050.0, 1768583884);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_ce0c3ce6-1de5-422a-afb8-f03f538513fa', 'sale_6c348a2b-01b1-49e3-ab4c-197e8583a8a1', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', NULL, 1, 2199.0, 1599.0, 0.0, 2199.0, 1768589509);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_bd99adc0-320b-4e60-9066-d9ca04a5223e', 'sale_707db832-4328-44a4-8712-a47637c0dba3', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', NULL, 1, 2199.0, 1599.0, 0.0, 2199.0, 1768589563);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_cb73a7d8-9ff4-4cc3-9350-a0097b09263f', 'sale_373d0487-ab88-4dbc-a62f-f7f6430d2826', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 1, 1299.0, 999.0, 0.0, 1299.0, 1769446838);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_8735bb3b-fb51-4a32-86fe-134583865582', 'sale_373d0487-ab88-4dbc-a62f-f7f6430d2826', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'var_1bf4d23d-90ee-419c-97c2-f697dde3f8e6', 1, 24.99, 8.5, 0.0, 24.99, 1769446838);
INSERT INTO "sale_items" ("id", "sale_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "tax_rate", "line_total", "created_at") VALUES ('sitem_a837ea18-481a-4d7c-af29-b662848ccd20', 'sale_97b83096-7f56-4aa4-bf7d-ae3fd6a078eb', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 2, 1199.0, 899.0, 0.0, 2398.0, 1783809671);

-- sale_return_items (4 rows)
INSERT INTO "sale_return_items" ("id", "return_id", "sale_item_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "line_total", "restocked", "created_at") VALUES ('sri_7b305225-8bd9-4127-b448-b157acff0de6', 'ret_73d02591-8353-4bac-bd8e-b262bd4aa7a5', 'sitem_69b7ae64-99fd-4cf8-8637-0e24481bfea6', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 1, 14.99, 6.5, 14.99, 1, 1771067337);
INSERT INTO "sale_return_items" ("id", "return_id", "sale_item_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "line_total", "restocked", "created_at") VALUES ('sri_031b25ed-322e-4797-82a9-c31408260e24', 'ret_73d02591-8353-4bac-bd8e-b262bd4aa7a5', 'sitem_266d177b-a059-4a66-86d8-46374b0402c5', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 1, 1499.0, 1149.0, 1499.0, 1, 1771067337);
INSERT INTO "sale_return_items" ("id", "return_id", "sale_item_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "line_total", "restocked", "created_at") VALUES ('sri_605cac93-c578-4d9a-b126-c5acd31de099', 'ret_73d02591-8353-4bac-bd8e-b262bd4aa7a5', 'sitem_f76c2ab6-0b7e-421f-93a8-688e0e72cbdb', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'var_1bf4d23d-90ee-419c-97c2-f697dde3f8e6', 1, 24.99, 8.5, 24.99, 1, 1771067337);
INSERT INTO "sale_return_items" ("id", "return_id", "sale_item_id", "product_id", "variant_id", "quantity", "unit_price", "unit_cost", "line_total", "restocked", "created_at") VALUES ('sri_472bb5ce-e514-4b82-9a92-210f711b7acc', 'ret_3068e2e5-845e-4ca0-99c0-b0199e22be75', 'sitem_069061c8-32ad-4e66-a122-7de5ae051ef9', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 1, 5050.0, 6.5, 5050.0, 1, 1771068098);

-- selling_price_history (20 rows)
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_f815dbfa-d8bd-4351-a791-379eda880ee0', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 1149.0, 1760214699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_ed5f1517-c584-42c6-8345-0ae473227eed', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 1179.0, 1762806699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_2f73defe-2c72-4471-8356-a5271fef5d22', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 1199.0, 1765398699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_4603dbaa-991a-4181-ac6d-7b52bc4bf8af', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', NULL, 2299.0, 1760214699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_3a8df642-d8a5-49e6-a57c-cc663bcfff86', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', NULL, 2249.0, 1762806699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_81eb5392-00e2-4f9f-9f69-ba2c199b96c7', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', NULL, 2199.0, 1765398699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_93a4826d-4c17-4304-8699-2c63df4547f9', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 29.99, 1760214699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_33bef865-8621-40fa-bd0a-6d8e33d6e9eb', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 19.99, 1764361899, 'promo-black-friday');
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_304cb7b1-a85e-4672-b3ec-b2b7d13981f3', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 24.99, 1766781099, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_653cbcfd-4748-44b9-b77c-1f2e7a3ea4ed', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 79.99, 1760214699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_5d12cc0d-6ab9-49af-aa22-f41db0f4f297', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 84.99, 1762806699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_a1417798-75c4-4b05-be51-67fa5aad5cc3', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 89.99, 1765398699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_c60cf635-aa32-4f45-ba25-4381d0850d85', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 12.99, 1760214699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_a049672f-d024-40ff-9b0e-60ced6da1da5', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 13.99, 1762806699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_b53c1f73-411c-4963-9d9e-458dcedd4b6b', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 14.99, 1765398699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_b1050802-1b03-4206-b92b-fd15261db268', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 299.0, 1760214699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_3ec1bed5-d38f-45d8-b5ae-1d844aa2fb2c', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 289.0, 1762806699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_58ad607b-2b8a-4106-9b7f-a5da29d7cdc6', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 279.0, 1765398699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_2022bc17-8b4a-4a2c-b274-c40c2fe98236', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 1249.0, 1762806699, NULL);
INSERT INTO "selling_price_history" ("id", "product_id", "variant_id", "price", "created_at", "created_by") VALUES ('selph_f2a457d3-3e9b-4775-a94b-28b90adf66b7', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 1299.0, 1765398699, NULL);

-- settings (1 rows)
INSERT INTO "settings" ("id", "business_name", "currency", "language", "theme", "default_margin", "low_stock_alert", "out_of_stock_alert", "email_daily_report", "invoice_template", "invoice_prefix", "invoice_next_number", "updated_at", "site_url", "phone_country_code", "store_phone", "store_address", "logo_url", "favicon_url", "og_image_url", "show_site_name", "banner_enabled", "banner_mode", "banner_interval", "banner_overlay_opacity", "partners", "testimonials", "deals_enabled", "deals_title", "deals_text", "deals_url", "r2_account_id", "r2_access_key_id", "r2_secret_enc", "r2_bucket", "r2_endpoint", "r2_public_url", "site_title", "site_description", "facebook_url", "instagram_url", "tiktok_url", "map_lat", "map_lng") VALUES (1, 'OB Phone Bouïra', 'DZD', 'fr', 'default', 30.0, 1, 1, 0, NULL, 'INV-', 1, 1783987350, NULL, '+213', '0555 12 34 56', 'Rue principale, Bouïra', '/media/branding/223044e9-ob-phone-logo.png', '/media/branding/363b295c-favicon.png', '/media/branding/666f4b60-og-image.png', 0, 1, 'slideshow', 6000, 45, NULL, '[{"name":"Sofiane B.","text":"Écran changé en une heure, prix annoncé respecté. Le téléphone est comme neuf.","rating":5},{"name":"Meriem K.","text":"Commandé le soir, appelée le lendemain matin pour confirmer. Retrait en magasin sans attente.","rating":5},{"name":"Walid A.","text":"Bon conseil pour choisir entre deux modèles, et le prix affiché en ligne était le bon.","rating":4}]', 1, 'Pack rentrée : téléphone + coque + verre trempé', 'Remise sur les accessoires pour tout téléphone acheté ce mois-ci, en magasin et en ligne.', '/shop', NULL, NULL, NULL, 'aquamon', 'https://b96c95269f419c7213e597e92db33af5.r2.cloudflarestorage.com', NULL, 'OB Phone Bouïra — Téléphones, accessoires & réparation', 'Téléphones, accessoires et réparations expertes à Bouïra. Commandez en ligne, retirez en magasin.', 'https://facebook.com/obphonebouira', 'https://instagram.com/obphonebouira', 'https://tiktok.com/@obphonebouira', 36.373285, 3.894397);

-- stock_movements (112 rows)
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_e311d633-9079-4d61-9107-7942b70e3930', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'in', 30, 0, 30, 899.0, 'PO-2024-001', 'Initial stock', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', NULL, 1766781099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_28ce7a0d-95db-4cf1-8646-e2ac83720ccd', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -3, 30, 27, 899.0, 'SO-2024-100', 'Customer orders', NULL, NULL, 1766867499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_41e7db5e-448c-454d-afd2-3c150ebfa7d0', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -2, 27, 25, 899.0, 'SO-2024-101', 'Customer orders', NULL, NULL, 1766953899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_56d721fe-de13-4d50-9575-f9f29d5fbd6c', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -4, 25, 21, 899.0, 'SO-2024-102', 'Customer orders', NULL, NULL, 1767040299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_f5e35312-c266-4e01-aeaf-36d6e9a6d111', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -1, 21, 20, 899.0, 'SO-2024-103', 'Customer orders', NULL, NULL, 1767126699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_55b190bd-c524-414c-9cff-77382e41a62e', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'in', 20, 20, 40, 899.0, 'PO-2024-002', 'Restock order', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', NULL, 1767126699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_188fa652-67f2-4ad7-92fd-c375923dc0a5', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -5, 40, 35, 899.0, 'SO-2024-104', 'Customer orders', NULL, NULL, 1767213099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_7f97560d-b1d0-4ed2-9025-9184fc5f633a', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -2, 35, 33, 899.0, 'SO-2024-105', 'Customer orders', NULL, NULL, 1767299499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_aa20df4b-f33b-429e-95ed-fbacafc047f3', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -3, 33, 30, 899.0, 'SO-2024-106', 'Customer orders', NULL, NULL, 1767385899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_d6dc1001-1dcb-4578-9735-1ba15807689b', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -6, 30, 24, 899.0, 'SO-2024-107', 'Customer orders', NULL, NULL, 1767472299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_4826ab62-b2d7-4e22-9dda-8c4808847baf', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -2, 24, 22, 899.0, 'SO-2024-108', 'Customer orders', NULL, NULL, 1767558699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_289089a9-6e30-4017-954b-c0f992a79bff', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'in', 20, 22, 42, 899.0, 'PO-2024-003', 'Restock order', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', NULL, 1767558699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_a63f0c63-8a42-4a03-bc7a-af79353e45a7', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -4, 42, 38, 899.0, 'SO-2024-109', 'Customer orders', NULL, NULL, 1767645099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_d5e66114-0077-46fc-91ad-7ff22ec7fe22', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -3, 38, 35, 899.0, 'SO-2024-110', 'Customer orders', NULL, NULL, 1767731499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_a1b361b2-273f-4598-a944-2193ef590b54', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -2, 35, 33, 899.0, 'SO-2024-111', 'Customer orders', NULL, NULL, 1767817899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_fe839b0d-a42f-4c60-abd8-8f800219def9', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -5, 33, 28, 899.0, 'SO-2024-112', 'Customer orders', NULL, NULL, 1767904299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_489f23a8-30b3-4a34-9ebf-978155009a6a', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -3, 28, 25, 899.0, 'SO-2024-113', 'Customer orders', NULL, NULL, 1767990699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_9f0edf09-4b06-4463-bee5-ce515cad2d75', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'in', 200, 0, 200, 8.5, 'PO-2024-010', 'Seasonal stock', 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', NULL, 1766781099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_dbdb2e3c-2670-4c80-8842-ff0e7e0491d2', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -15, 200, 185, 8.5, 'SO-2024-200', 'Daily sales', NULL, NULL, 1766867499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_247b357f-123e-469c-a120-6440c782eb75', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -12, 185, 173, 8.5, 'SO-2024-201', 'Daily sales', NULL, NULL, 1766953899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_a5897dfd-9a2f-43d4-932b-d38b07a66b57', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -20, 173, 153, 8.5, 'SO-2024-202', 'Daily sales', NULL, NULL, 1767040299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_4fc53307-30b3-47cf-8c99-20fa72cca378', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -8, 153, 145, 8.5, 'SO-2024-203', 'Daily sales', NULL, NULL, 1767126699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_2f997f4b-36f8-4c46-b7aa-c901ada0e216', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -25, 145, 120, 8.5, 'SO-2024-204', 'Daily sales', NULL, NULL, 1767213099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_c483189c-8839-4978-8656-1567b563fc0e', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -18, 120, 102, 8.5, 'SO-2024-205', 'Daily sales', NULL, NULL, 1767299499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_99ed4bbf-5a0d-47a4-8cf8-7b04df45a42d', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -22, 102, 80, 8.5, 'SO-2024-206', 'Daily sales', NULL, NULL, 1767385899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_d9c0ddc5-6ace-41c3-9a99-4a997c50730f', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'in', 200, 80, 280, 8.5, 'PO-2024-011', 'Restock - high demand', 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', NULL, 1767385899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_5115cb23-79b3-4369-9f56-501e5347867b', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -30, 280, 250, 8.5, 'SO-2024-207', 'Daily sales', NULL, NULL, 1767472299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_6ae5866b-60ee-429f-ab8d-ed497a1240b1', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -14, 250, 236, 8.5, 'SO-2024-208', 'Daily sales', NULL, NULL, 1767558699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_7ce631ce-e741-4116-a016-551553886851', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -19, 236, 217, 8.5, 'SO-2024-209', 'Daily sales', NULL, NULL, 1767645099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_f7352de4-9939-4c47-bfb2-8d0cfe7c9e0f', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -16, 217, 201, 8.5, 'SO-2024-210', 'Daily sales', NULL, NULL, 1767731499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_ad8f0bf4-9262-46f1-a400-2d544cc95928', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -21, 201, 180, 8.5, 'SO-2024-211', 'Daily sales', NULL, NULL, 1767817899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_2ab5843e-b9d0-4dcf-a69e-34a565a46aa1', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -28, 180, 152, 8.5, 'SO-2024-212', 'Daily sales', NULL, NULL, 1767904299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_46ea024a-524a-4708-969c-d3bca3b72d01', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'out', -17, 152, 135, 8.5, 'SO-2024-213', 'Daily sales', NULL, NULL, 1767990699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_266ee509-da5c-4203-b5cf-815f892c2fab', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'in', 50, 0, 50, 45.0, 'PO-2024-020', 'Initial stock', 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', NULL, 1766781099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_97f88091-9730-4702-a73c-e84f2567154e', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -2, 50, 48, 45.0, 'SO-2024-300', 'Customer order', NULL, NULL, 1766867499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_d0823c67-7eb6-4c9e-9769-4892a947cf35', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -1, 48, 47, 45.0, 'SO-2024-301', 'Customer order', NULL, NULL, 1766953899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_e4134ff3-174d-4ff1-8723-1db904d99de9', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -3, 47, 44, 45.0, 'SO-2024-302', 'Customer order', NULL, NULL, 1767040299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_f0dcf2b2-dd5a-43a1-a2ca-32b4e0abf4f9', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -4, 44, 40, 45.0, 'SO-2024-304', 'Customer order', NULL, NULL, 1767213099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_2b062354-0f27-40c3-b661-342ccde6a4c8', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -2, 40, 38, 45.0, 'SO-2024-305', 'Customer order', NULL, NULL, 1767299499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_254d0150-7695-4308-a770-71f3425a536b', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -1, 38, 37, 45.0, 'SO-2024-306', 'Customer order', NULL, NULL, 1767385899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_911c9b4c-af71-4760-9a6d-8f370ca53a84', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -5, 37, 32, 45.0, 'SO-2024-307', 'Customer order', NULL, NULL, 1767472299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_5281f678-9da9-4435-8a1c-82ab0cbdb55f', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'in', 40, 32, 72, 45.0, 'PO-2024-021', 'Restock', 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', NULL, 1767472299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_e16c538f-c3a0-41a4-9101-debe68472c83', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -2, 72, 70, 45.0, 'SO-2024-308', 'Customer order', NULL, NULL, 1767558699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_2bf91e32-486c-49e5-a2bb-ceab4addb3f3', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -3, 70, 67, 45.0, 'SO-2024-309', 'Customer order', NULL, NULL, 1767645099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_c8b75723-0fc4-4655-9944-ed969292ed8a', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -1, 67, 66, 45.0, 'SO-2024-310', 'Customer order', NULL, NULL, 1767731499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_90307c8d-fbf0-4a73-be19-a195affd313a', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -2, 66, 64, 45.0, 'SO-2024-311', 'Customer order', NULL, NULL, 1767817899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_0aeed0f0-d313-48ac-9339-d3f873ab4226', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -4, 64, 60, 45.0, 'SO-2024-312', 'Customer order', NULL, NULL, 1767904299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_ebaf2201-5f8f-441e-a361-0cbe188920c7', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', NULL, 'out', -2, 60, 58, 45.0, 'SO-2024-313', 'Customer order', NULL, NULL, 1767990699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_963bfdf1-b9bf-408c-8c0b-1f7aa15142b7', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'in', 100, 0, 100, 6.5, 'PO-2024-030', 'Seasonal stock', 'sup_56bd6d15-2f26-4bcd-a2e3-c244913aee99', NULL, 1766781099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_a912bfe7-0213-46aa-bfb7-44051a8f357e', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -5, 100, 95, 6.5, 'SO-2024-400', 'Daily sales', NULL, NULL, 1766867499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_19cf6d6a-a751-44dc-8309-b4df47a8e010', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -4, 95, 91, 6.5, 'SO-2024-401', 'Daily sales', NULL, NULL, 1766953899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_9efe5523-1f11-412b-aa18-c46d7ee36bf4', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -6, 91, 85, 6.5, 'SO-2024-402', 'Daily sales', NULL, NULL, 1767040299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_fd4e705f-ca73-4ea8-b542-45a6cae0a662', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -3, 85, 82, 6.5, 'SO-2024-403', 'Daily sales', NULL, NULL, 1767126699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_a829a655-bcb8-4063-bc41-0d849fde2354', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -7, 82, 75, 6.5, 'SO-2024-404', 'Daily sales', NULL, NULL, 1767213099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_eadb51bb-0d99-4e9c-80a9-0dc5d955c68c', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -5, 75, 70, 6.5, 'SO-2024-405', 'Daily sales', NULL, NULL, 1767299499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_112cd914-8800-4aad-9d19-7d8babf30767', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -4, 70, 66, 6.5, 'SO-2024-406', 'Daily sales', NULL, NULL, 1767385899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_83bc0881-ebbc-470e-81f0-ed8f938f4aa1', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -8, 66, 58, 6.5, 'SO-2024-407', 'Daily sales', NULL, NULL, 1767472299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_620974c8-1fae-4ee9-9310-8c969b9586d0', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -5, 58, 53, 6.5, 'SO-2024-408', 'Daily sales', NULL, NULL, 1767558699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_18a75e08-41e5-474f-91f0-dfd5d6d1e281', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -6, 53, 47, 6.5, 'SO-2024-409', 'Daily sales', NULL, NULL, 1767645099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_2f998bcf-99a2-4035-9ea7-ebfc5e5ac81c', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -4, 47, 43, 6.5, 'SO-2024-410', 'Daily sales', NULL, NULL, 1767731499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_1ba0a8a3-7164-48be-a4df-38d7bd207027', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -5, 43, 38, 6.5, 'SO-2024-411', 'Daily sales', NULL, NULL, 1767817899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_8a8e60a7-71bf-4405-ad19-3a2251ddcc96', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -7, 38, 31, 6.5, 'SO-2024-412', 'Daily sales', NULL, NULL, 1767904299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_0f883164-be23-4b34-b989-b18bccae9d86', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'out', -6, 31, 25, 6.5, 'SO-2024-413', 'Daily sales', NULL, NULL, 1767990699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_171ebaec-b154-4e90-b24d-a34f4fd158f4', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'in', 50, 25, 75, 6.5, 'PO-2024-031', 'Weekly restock', 'sup_56bd6d15-2f26-4bcd-a2e3-c244913aee99', NULL, 1767990699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_fa30e0ff-c636-490f-9646-ae79d597205d', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'in', 40, 0, 40, 180.0, 'PO-2024-040', 'Initial stock', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', NULL, 1766781099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_9edf2dd7-1b04-4325-855a-6891307355e9', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -2, 40, 38, 180.0, 'SO-2024-500', 'Customer order', NULL, NULL, 1766867499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_b3d7df76-c235-4409-a68a-74ca8523a3d7', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -1, 38, 37, 180.0, 'SO-2024-501', 'Customer order', NULL, NULL, 1766953899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_8a14bb49-ad31-4129-acdd-f155a258aefd', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -3, 37, 34, 180.0, 'SO-2024-502', 'Customer order', NULL, NULL, 1767040299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_cb0f483b-9f17-4294-a0a7-56982651c5a8', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -2, 34, 32, 180.0, 'SO-2024-503', 'Customer order', NULL, NULL, 1767126699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_1dfd2e23-9fa5-469f-8f25-8ed11acdb3d5', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -4, 32, 28, 180.0, 'SO-2024-504', 'Customer order', NULL, NULL, 1767213099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_4f528216-7108-48a6-be29-1c00b41d0189', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -2, 28, 26, 180.0, 'SO-2024-505', 'Customer order', NULL, NULL, 1767299499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_e15e7cff-7b9f-4ff0-a77d-fc071867ca6a', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'in', 30, 26, 56, 180.0, 'PO-2024-041', 'Restock', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', NULL, 1767299499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_59df3463-99b6-47ac-91f4-347e88c9d570', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -3, 56, 53, 180.0, 'SO-2024-506', 'Customer order', NULL, NULL, 1767385899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_d900f281-9406-4c5c-b0a9-5095515313a6', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -5, 53, 48, 180.0, 'SO-2024-507', 'Customer order', NULL, NULL, 1767472299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_a0e0c181-2250-45c8-ac0a-3652bd30fed6', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -2, 48, 46, 180.0, 'SO-2024-508', 'Customer order', NULL, NULL, 1767558699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_0b39aaa8-051e-44d0-9f5e-3e71390bc425', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -3, 46, 43, 180.0, 'SO-2024-509', 'Customer order', NULL, NULL, 1767645099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_332e481c-ec99-4927-832f-99d38e97cda9', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -2, 43, 41, 180.0, 'SO-2024-510', 'Customer order', NULL, NULL, 1767731499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_99df4bf0-e86f-4090-9123-06985aaf980e', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -2, 41, 39, 180.0, 'SO-2024-511', 'Customer order', NULL, NULL, 1767817899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_ebf0843c-81e2-40ec-8573-755b9f1978e5', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -4, 39, 35, 180.0, 'SO-2024-512', 'Customer order', NULL, NULL, 1767904299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_7d99d056-09af-43c8-8961-125957367de1', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'out', -2, 35, 33, 180.0, 'SO-2024-513', 'Customer order', NULL, NULL, 1767990699);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_ec0a25b1-963d-4bd2-9e76-61a7d7ebcebd', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'return', 1, 25, 26, 899.0, 'RMA-2024-001', 'Customer return - defective screen', NULL, NULL, 1767731499);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_094afc2a-846f-4fc9-a3f9-00ff037bf8a9', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', NULL, 'adjustment', -5, 135, 130, 8.5, NULL, 'Inventory count - 5 units damaged', NULL, NULL, 1767817899);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_c02333a5-64c7-4510-82a6-6648b6362908', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', NULL, 'return', 2, 33, 35, 180.0, 'RMA-2024-002', 'Customer returns - unopened', NULL, NULL, 1767904299);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_258c10e9-fed3-4f28-93ba-87c655089f9e', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'sale', -1, 45, 44, 899.0, 'SALE-sale_f9895ae9-00e3-4473-b2af-785a3de443ee', 'Sale confirmed', NULL, 'sale_f9895ae9-00e3-4473-b2af-785a3de443ee', 1767992441);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_3416024b-0959-44d2-bc88-0a38b7f19284', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'sale', -25, 120, 95, 6.5, 'SALE-sale_7183d365-8762-4927-9add-17b1450eca97', 'Sale confirmed', NULL, 'sale_7183d365-8762-4927-9add-17b1450eca97', 1767992486);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_2576d920-638b-4666-961a-9accf0b6ed25', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'in', 15, 44, 59, 899.0, NULL, NULL, 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', NULL, 1767992706);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_e6f028ae-a399-4081-a5cd-545ea2f38fa0', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'sale', -1, 59, 58, 899.0, 'SALE-sale_f7b70708-6dd6-4f7d-9f28-26f9e3df6e1c', 'Sale confirmed', NULL, 'sale_f7b70708-6dd6-4f7d-9f28-26f9e3df6e1c', 1767992763);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_cc5f0f2c-78cc-4af3-810c-119f06db1607', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'sale', -1, 58, 57, 899.0, 'SALE-sale_b6e61505-337e-443b-9d43-a2b71df95e78', 'Sale confirmed', NULL, 'sale_b6e61505-337e-443b-9d43-a2b71df95e78', 1767994407);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_0d30805a-b1a4-4c30-8e8e-f490287f37b5', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 'sale', -2, 20, 18, 999.0, 'SALE-sale_7157980e-bd00-43bc-afff-661762811e66', 'Sale confirmed', NULL, 'sale_7157980e-bd00-43bc-afff-661762811e66', 1767994721);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_e468b51e-0834-4dde-b9b5-e50e40386cf1', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_f183fac6-368f-409d-bee6-673721169844', 'sale', -15, 15, 0, 899.0, 'SALE-sale_ac010208-d1bd-4f8c-b2ca-be603ad4186d', 'Sale confirmed', NULL, 'sale_ac010208-d1bd-4f8c-b2ca-be603ad4186d', 1767995031);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_4ad42381-5602-4736-8124-538627209896', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 'sale', -1, 18, 17, 999.0, 'SALE-sale_95c58c42-2856-4797-987a-bfec0f14fb7e', 'Sale confirmed', NULL, 'sale_95c58c42-2856-4797-987a-bfec0f14fb7e', 1768056719);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_fab4dcb7-09cb-4ade-9d24-8870f69d8d16', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 'sale', -2, 10, 8, 1149.0, 'SALE-sale_96174a82-8f18-4d67-8dac-753f0cb42f88', 'Sale confirmed', NULL, 'sale_96174a82-8f18-4d67-8dac-753f0cb42f88', 1768299824);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_aa85b1b0-0085-49f5-a1b5-91bca65842c0', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'sale', -1, 95, 94, 6.5, 'SALE-sale_96174a82-8f18-4d67-8dac-753f0cb42f88', 'Sale confirmed', NULL, 'sale_96174a82-8f18-4d67-8dac-753f0cb42f88', 1768299824);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_2b494b5b-4dae-47d9-ba4c-3cf5dd490547', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'var_1bf4d23d-90ee-419c-97c2-f697dde3f8e6', 'sale', -2, 45, 43, 8.5, 'SALE-sale_91adc9c7-b9d2-4f72-a859-d53660cd31fe', 'Sale confirmed', NULL, 'sale_91adc9c7-b9d2-4f72-a859-d53660cd31fe', 1768580176);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_e9e6c1c3-b05d-42dd-8ef9-e623ceba992a', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 'sale', -1, 8, 7, 1149.0, 'SALE-sale_97230c6e-60b5-4e93-83c4-4e7e3e5dcfc6', 'Sale confirmed', NULL, 'sale_97230c6e-60b5-4e93-83c4-4e7e3e5dcfc6', 1768580220);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_0f793431-239c-4a53-8ae3-b3c74c4ad500', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'sale', -1, 94, 93, 6.5, 'SALE-sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', 'Sale confirmed', NULL, 'sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', 1768582252);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_86e803b2-e2e2-414f-8a9a-c9ff82d7a211', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 'sale', -1, 7, 6, 1149.0, 'SALE-sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', 'Sale confirmed', NULL, 'sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', 1768582252);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_fb8be029-d0f3-49f2-9c7f-a27ec1ecd7c4', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'var_1bf4d23d-90ee-419c-97c2-f697dde3f8e6', 'sale', -1, 43, 42, 8.5, 'SALE-sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', 'Sale confirmed', NULL, 'sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', 1768582252);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_7419b959-f556-47c1-bc41-1a318ea622f8', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 'sale', -1, 6, 5, 1149.0, 'SALE-sale_05d204e0-a2fc-4074-afad-6cd14c5ccc5a', 'Sale confirmed', NULL, 'sale_05d204e0-a2fc-4074-afad-6cd14c5ccc5a', 1768583770);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_204f4557-103c-46b3-8c71-d7e9f45700b9', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'sale', -1, 93, 92, 6.5, 'SALE-sale_9abcce32-bbab-44b7-bfb3-d28e759f11d5', 'Sale confirmed', NULL, 'sale_9abcce32-bbab-44b7-bfb3-d28e759f11d5', 1768583884);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_d7b98677-4a47-4b13-b3b2-46e8853892fb', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 'out', -1, 17, 16, 999.0, NULL, NULL, NULL, NULL, 1768588978);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_8ab9e110-5e49-482c-861e-b56632017f6b', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 'out', -1, 16, 15, 999.0, NULL, NULL, NULL, NULL, 1768589292);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_9eba17b0-b3d3-4f2f-86e1-70eab3b3564b', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', NULL, 'sale', -1, 22, 21, 1599.0, 'SALE-sale_6c348a2b-01b1-49e3-ab4c-197e8583a8a1', 'Sale confirmed', NULL, 'sale_6c348a2b-01b1-49e3-ab4c-197e8583a8a1', 1768589509);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_f99b3ad8-b1a7-4040-9cc0-0bbe9f029807', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', NULL, 'sale', -1, 21, 20, 1599.0, 'SALE-sale_707db832-4328-44a4-8712-a47637c0dba3', 'Sale confirmed', NULL, 'sale_707db832-4328-44a4-8712-a47637c0dba3', 1768589563);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_2d0aa6e3-a365-49d6-b3c6-7f5ae2467d50', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 'sale', -1, 15, 14, 999.0, 'SALE-sale_373d0487-ab88-4dbc-a62f-f7f6430d2826', 'Sale confirmed', NULL, 'sale_373d0487-ab88-4dbc-a62f-f7f6430d2826', 1769446839);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_bf72c934-21b8-454e-b216-acb3b25c4840', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'var_1bf4d23d-90ee-419c-97c2-f697dde3f8e6', 'sale', -1, 42, 41, 8.5, 'SALE-sale_373d0487-ab88-4dbc-a62f-f7f6430d2826', 'Sale confirmed', NULL, 'sale_373d0487-ab88-4dbc-a62f-f7f6430d2826', 1769446839);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_0da13c57-80d3-4c1f-aff1-6d322ab01a96', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'return', 1, 92, 93, 6.5, 'RETURN-sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', NULL, NULL, NULL, 1771067338);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_af5de8e8-cbe8-42b1-8f56-d2018527458a', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_6aa17e71-2b15-440c-b4ad-46d8b8031211', 'return', 1, 5, 6, 1149.0, 'RETURN-sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', NULL, NULL, NULL, 1771067338);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_a501efb3-42e8-4948-8837-a26378186e8b', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'var_1bf4d23d-90ee-419c-97c2-f697dde3f8e6', 'return', 1, 41, 42, 8.5, 'RETURN-sale_6828fd7e-c56a-424f-b2f0-f9851d1f4638', NULL, NULL, NULL, 1771067338);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_357ea593-db58-4a51-95ed-bdec7703ed99', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', NULL, 'return', 1, 93, 94, 6.5, 'RETURN-sale_9abcce32-bbab-44b7-bfb3-d28e759f11d5', NULL, NULL, NULL, 1771068099);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_c235f653-2edd-47be-a085-14084ac4a495', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'out', -2, 20, 18, NULL, 'WEB-260711-BC0D', 'Web order confirmed', NULL, NULL, 1783809670);
INSERT INTO "stock_movements" ("id", "product_id", "variant_id", "type", "quantity", "stock_before", "stock_after", "unit_cost", "reference", "reason", "supplier_id", "sale_id", "created_at") VALUES ('mov_8714fa12-c6df-4842-9dc8-dc71fe235a14', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 'out', -1, 14, 13, NULL, 'WEB-260712-35QX', 'Web order confirmed', NULL, NULL, 1783858540);

-- supplier_prices (9 rows)
INSERT INTO "supplier_prices" ("id", "product_id", "supplier_id", "price", "min_quantity", "lead_time_days", "supplier_sku", "purchase_url", "is_preferred", "created_at", "updated_at") VALUES ('sp_b96620ef-3f54-449f-9f9c-b745a237ba0f', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', 899.0, 1, 3, 'APPLE-IP15P', 'https://b2b.techdistrib.eu/products/apple-iphone-15-pro', 1, 1767990699, 1767990699);
INSERT INTO "supplier_prices" ("id", "product_id", "supplier_id", "price", "min_quantity", "lead_time_days", "supplier_sku", "purchase_url", "is_preferred", "created_at", "updated_at") VALUES ('sp_38180e3d-1f15-4ca2-b922-2be5445aae4d', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'sup_c472eb25-6216-44dc-a18f-609c14ee5cef', 820.0, 10, 21, 'IP15PRO-BULK', 'https://globaltech.asia/wholesale/iphone-15-pro', 0, 1767990699, 1767990699);
INSERT INTO "supplier_prices" ("id", "product_id", "supplier_id", "price", "min_quantity", "lead_time_days", "supplier_sku", "purchase_url", "is_preferred", "created_at", "updated_at") VALUES ('sp_ac480cf0-fad4-47cc-a619-cfa079d7ce90', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', 1599.0, 1, 5, 'APPLE-MBP14', 'https://b2b.techdistrib.eu/products/macbook-pro-14-m3', 1, 1767990699, 1767990699);
INSERT INTO "supplier_prices" ("id", "product_id", "supplier_id", "price", "min_quantity", "lead_time_days", "supplier_sku", "purchase_url", "is_preferred", "created_at", "updated_at") VALUES ('sp_579c3d1b-6871-4f31-85f9-5f76307f491d', 'prod_03e5fb8d-75bb-465e-b9b5-64ffe117e239', 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', 8.5, 50, 7, 'TEE-PREM-001', 'https://fashionwholesale.com/catalog/tee-premium-cotton', 1, 1767990699, 1767990699);
INSERT INTO "supplier_prices" ("id", "product_id", "supplier_id", "price", "min_quantity", "lead_time_days", "supplier_sku", "purchase_url", "is_preferred", "created_at", "updated_at") VALUES ('sp_dc457455-d0a0-49f8-aaf0-b42fb7130af2', 'prod_8e79af80-9575-4a6d-825d-3d23cf88fe01', 'sup_d1b902a1-dad9-428e-ace3-bfb81d03232c', 45.0, 20, 10, 'SNKR-RUN-PRO', 'https://fashionwholesale.com/catalog/running-sneakers-pro', 1, 1767990699, 1767990699);
INSERT INTO "supplier_prices" ("id", "product_id", "supplier_id", "price", "min_quantity", "lead_time_days", "supplier_sku", "purchase_url", "is_preferred", "created_at", "updated_at") VALUES ('sp_f49065e4-2ddc-441b-8fb0-8841a024e9cf', 'prod_75bebc08-46a1-4da5-8963-d132a2e414d3', 'sup_56bd6d15-2f26-4bcd-a2e3-c244913aee99', 6.5, 24, 4, 'BIO-OLIVE-500', 'https://biofresh.fr/pro/huile-olive-bio-500ml', 1, 1767990699, 1767990699);
INSERT INTO "supplier_prices" ("id", "product_id", "supplier_id", "price", "min_quantity", "lead_time_days", "supplier_sku", "purchase_url", "is_preferred", "created_at", "updated_at") VALUES ('sp_1076fe32-ca55-4fde-96f7-46c2b244b793', 'prod_b0fbba3d-8ddc-4e12-9425-fdf35c938bcb', 'sup_56bd6d15-2f26-4bcd-a2e3-c244913aee99', 8.0, 12, 4, 'BIO-HONEY-500', 'https://biofresh.fr/pro/miel-brut-bio-500g', 1, 1767990699, 1767990699);
INSERT INTO "supplier_prices" ("id", "product_id", "supplier_id", "price", "min_quantity", "lead_time_days", "supplier_sku", "purchase_url", "is_preferred", "created_at", "updated_at") VALUES ('sp_dde230e9-9274-43e6-9fca-a35ee72a22eb', 'prod_fdab9a3b-38c1-45cb-a38e-e4512ab06d4a', 'sup_c472eb25-6216-44dc-a18f-609c14ee5cef', 750.0, 5, 14, 'SAM-S24U-BULK', 'https://globaltech.asia/wholesale/samsung-s24-ultra', 1, 1767990699, 1767990699);
INSERT INTO "supplier_prices" ("id", "product_id", "supplier_id", "price", "min_quantity", "lead_time_days", "supplier_sku", "purchase_url", "is_preferred", "created_at", "updated_at") VALUES ('sp_276a70c4-aa4c-4149-8f71-75ee2f151b9c', 'prod_de78e2d4-3d15-47fb-bf49-34330cab5c01', 'sup_cf8004b3-e29b-46a2-a1d6-196690a548fb', 180.0, 5, 3, 'APPLE-APP2', 'https://b2b.techdistrib.eu/products/airpods-pro-2', 1, 1767990699, 1767990699);

-- supplier_price_history (12 rows)
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_ee8677ca-9715-4f6b-921d-d25be3ef8024', 'sp_b96620ef-3f54-449f-9f9c-b745a237ba0f', 849.0, 1760214699, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_e3d8092c-53da-487c-864d-de37cd1de4f6', 'sp_b96620ef-3f54-449f-9f9c-b745a237ba0f', 869.0, 1762806699, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_1b48dd27-367a-4022-89aa-65feff6fdd87', 'sp_b96620ef-3f54-449f-9f9c-b745a237ba0f', 889.0, 1765398699, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_78556ec3-b66a-4174-9d9a-76bd8486b8d8', 'sp_b96620ef-3f54-449f-9f9c-b745a237ba0f', 899.0, 1767385899, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_f9f1a5a3-c42d-42e4-8721-6bc50a4ef1b9', 'sp_ac480cf0-fad4-47cc-a619-cfa079d7ce90', 1649.0, 1760214699, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_53b5b008-1ab8-47ef-9520-3e47dfed0da6', 'sp_ac480cf0-fad4-47cc-a619-cfa079d7ce90', 1599.0, 1765398699, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_7f608f54-22e5-4376-85fa-2ca49bd38046', 'sp_579c3d1b-6871-4f31-85f9-5f76307f491d', 7.5, 1760214699, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_6e4a4a6f-722f-4e98-a96c-ff6100062945', 'sp_579c3d1b-6871-4f31-85f9-5f76307f491d', 8.0, 1764361899, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_9a23bdfb-47d3-4d81-ac54-90c6e99c4861', 'sp_579c3d1b-6871-4f31-85f9-5f76307f491d', 8.5, 1766781099, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_05576d63-9195-4f59-ae37-268a62f06b78', 'sp_f49065e4-2ddc-441b-8fb0-8841a024e9cf', 5.8, 1760214699, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_5d38263a-ede5-48e9-bea1-dce9734d4add', 'sp_f49065e4-2ddc-441b-8fb0-8841a024e9cf', 6.2, 1762806699, NULL);
INSERT INTO "supplier_price_history" ("id", "supplier_price_id", "price", "created_at", "created_by") VALUES ('sph_6cab7a1c-1d91-4d6f-9f4b-d60d3fbf5e97', 'sp_f49065e4-2ddc-441b-8fb0-8841a024e9cf', 6.5, 1765398699, NULL);

-- web_orders (3 rows)
INSERT INTO "web_orders" ("id", "order_number", "customer_name", "phone", "note", "status", "total_amount", "sale_id", "customer_id", "confirmed_at", "delivered_at", "cancelled_at", "created_at", "updated_at") VALUES ('worder_e37a5bbb-c0eb-408e-8848-e3703fab55e1', 'WEB-260711-BC0D', 'Karim Test', '+213555123456', 'test order', 'confirmed', 2398.0, 'sale_97b83096-7f56-4aa4-bf7d-ae3fd6a078eb', 'cust_b9728380-484c-4a97-8098-8355b5d3cc68', 1783809670, NULL, NULL, 1783807261, 1783809671);
INSERT INTO "web_orders" ("id", "order_number", "customer_name", "phone", "note", "status", "total_amount", "sale_id", "customer_id", "confirmed_at", "delivered_at", "cancelled_at", "created_at", "updated_at") VALUES ('worder_fec00115-4508-4b8d-8f49-d02b77fa88d8', 'WEB-260712-35QX', 'Yasmine Playwright', '+213661223344', 'Test automatisé', 'confirmed', 1299.0, NULL, NULL, 1783858540, NULL, NULL, 1783827061, 1783858540);
INSERT INTO "web_orders" ("id", "order_number", "customer_name", "phone", "note", "status", "total_amount", "sale_id", "customer_id", "confirmed_at", "delivered_at", "cancelled_at", "created_at", "updated_at") VALUES ('worder_967c038a-fceb-426f-b824-455165b8f5c9', 'WEB-260713-LOZV', 'Nassim E2E', '+213770554433', NULL, 'new', 2199.0, NULL, NULL, NULL, NULL, NULL, 1783897375, 1783897375);

-- web_order_items (3 rows)
INSERT INTO "web_order_items" ("id", "order_id", "product_id", "variant_id", "product_name", "variant_name", "unit_price", "quantity", "line_total", "created_at") VALUES ('woitem_7c9d0ee8-d6a7-4adc-b166-84168bae37de', 'worder_e37a5bbb-c0eb-408e-8848-e3703fab55e1', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', NULL, 'iPhone 15 Pro', NULL, 1199.0, 2, 2398.0, 1783807261);
INSERT INTO "web_order_items" ("id", "order_id", "product_id", "variant_id", "product_name", "variant_name", "unit_price", "quantity", "line_total", "created_at") VALUES ('woitem_8d8896eb-ca96-4a53-b342-a358a9aad33c', 'worder_fec00115-4508-4b8d-8f49-d02b77fa88d8', 'prod_9fc88749-8e1b-4835-8ddf-a862d57dbc80', 'var_65e52b03-88fb-46a2-8522-951c690b2ef0', 'iPhone 15 Pro', '256GB - Blue Titanium', 1299.0, 1, 1299.0, 1783827061);
INSERT INTO "web_order_items" ("id", "order_id", "product_id", "variant_id", "product_name", "variant_name", "unit_price", "quantity", "line_total", "created_at") VALUES ('woitem_843a9e50-9e4f-41ed-adfd-8a4dbc35b8dc', 'worder_967c038a-fceb-426f-b824-455165b8f5c9', 'prod_dac6b7e7-ff51-44fe-851e-0be415b15e16', NULL, 'MacBook Pro 14"', NULL, 2199.0, 1, 2199.0, 1783897375);

-- zakat_settings (1 rows)
INSERT INTO "zakat_settings" ("id", "nisab_gold_grams", "gold_price_per_gram", "nisab_value", "currency", "zakat_rate", "cash_balance", "receivables", "other_assets", "short_term_liabilities", "hawl_start_date", "last_calculated_at", "updated_at") VALUES (1, 85.0, 31500.0, 2677500.0, 'DZD', 2.5, 0.0, 0.0, 0.0, 0.0, 1767916800, 1783965477, 1783965477);

-- 4. Indexes
CREATE INDEX IF NOT EXISTS idx_customers_name ON customers(name);
CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone);
CREATE INDEX IF NOT EXISTS idx_expenses_category_id ON expenses(category_id);
CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
CREATE INDEX IF NOT EXISTS idx_sales_customer_id ON sales(customer_id);
CREATE INDEX IF NOT EXISTS idx_sales_payment_status ON sales(payment_status);
CREATE UNIQUE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_media_assets_product ON media_assets(product_id);
CREATE INDEX IF NOT EXISTS idx_web_order_items_order ON web_order_items(order_id);

-- 5. Remove the throwaway automated-test admin (never ship it live).
UPDATE sales        SET user_id    = NULL WHERE user_id    = 'user_claude_test';
UPDATE payments     SET created_by = NULL WHERE created_by = 'user_claude_test';
UPDATE expenses     SET created_by = NULL WHERE created_by = 'user_claude_test';
UPDATE sale_returns SET user_id    = NULL WHERE user_id    = 'user_claude_test';
DELETE FROM users WHERE id = 'user_claude_test';

