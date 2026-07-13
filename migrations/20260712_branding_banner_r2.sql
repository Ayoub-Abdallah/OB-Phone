-- Branding, hero banner system, landing content, in-app R2 credentials.
-- Run once against remote D1; /api/__migrate applies the same idempotently.

ALTER TABLE settings ADD COLUMN logo_url TEXT;
ALTER TABLE settings ADD COLUMN favicon_url TEXT;
ALTER TABLE settings ADD COLUMN og_image_url TEXT;
ALTER TABLE settings ADD COLUMN show_site_name INTEGER DEFAULT 1;
ALTER TABLE settings ADD COLUMN banner_enabled INTEGER DEFAULT 0;
ALTER TABLE settings ADD COLUMN banner_mode TEXT DEFAULT 'slideshow';
ALTER TABLE settings ADD COLUMN banner_interval INTEGER DEFAULT 6000;
ALTER TABLE settings ADD COLUMN banner_overlay_opacity INTEGER DEFAULT 45;
ALTER TABLE settings ADD COLUMN partners TEXT;
ALTER TABLE settings ADD COLUMN testimonials TEXT;
ALTER TABLE settings ADD COLUMN deals_enabled INTEGER DEFAULT 0;
ALTER TABLE settings ADD COLUMN deals_title TEXT;
ALTER TABLE settings ADD COLUMN deals_text TEXT;
ALTER TABLE settings ADD COLUMN deals_url TEXT;
ALTER TABLE settings ADD COLUMN r2_account_id TEXT;
ALTER TABLE settings ADD COLUMN r2_access_key_id TEXT;
ALTER TABLE settings ADD COLUMN r2_secret_enc TEXT;
ALTER TABLE settings ADD COLUMN r2_bucket TEXT;
ALTER TABLE settings ADD COLUMN r2_endpoint TEXT;
ALTER TABLE settings ADD COLUMN r2_public_url TEXT;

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

ALTER TABLE media_assets ADD COLUMN thumb_pathname TEXT;
ALTER TABLE media_assets ADD COLUMN thumb_url TEXT;

ALTER TABLE settings ADD COLUMN site_title TEXT;
ALTER TABLE settings ADD COLUMN site_description TEXT;
ALTER TABLE settings ADD COLUMN facebook_url TEXT;
ALTER TABLE settings ADD COLUMN instagram_url TEXT;
ALTER TABLE settings ADD COLUMN tiktok_url TEXT;
ALTER TABLE settings ADD COLUMN map_lat REAL;
ALTER TABLE settings ADD COLUMN map_lng REAL;
