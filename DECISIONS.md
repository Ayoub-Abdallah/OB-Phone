# DECISIONS.md — Atlas Inventory → Web E-commerce Platform

Assumptions and professional choices made while transforming Atlas Inventory
into a unified public landing + storefront + admin platform. Each entry says
what was decided and why.

## Phase 0 — Skills

- The requested community skills (`taste-skill`, `ui-ux-pro-max`, `impeccable`)
  plus the built-in `frontend-design` skill were **already installed** in the
  working environment, so they were loaded directly instead of re-installed via
  `npx skills add`. `ui-animation` / `css-animations` have no exact package;
  their coverage (motion discipline, reduced-motion, easing guidance) is part
  of the loaded skills and was applied.
- The skills' React/Next examples were translated to Vue/Nuxt idioms (CSS
  keyframe orchestration instead of Framer Motion), since the project is Nuxt 4.

## Phase 1 — Electron removal

- **The repo was already a pure web app** (Nuxt 4 + NuxtHub on Cloudflare
  Pages). No Electron dependency, process file, or IPC call existed; the only
  `electron` matches are the word “Electronics” (a product category name).
  Phase 1 was therefore verification, not migration.

## Phase 2 — Architecture

- All existing admin pages moved from `/` to `/admin/**` (git-mv, history
  preserved). The dashboard is now `/admin`, and the public landing owns `/`.
- Layout selection is route-based in `app.vue`: `/admin/**` → `admin` layout
  (existing sidebar shell), everything else → `default` (storefront shell).
  Auth pages keep `layout: false`.
- **No redirects from the old URLs** (`/products` → `/admin/products`): the app
  was an internal tool, old bookmarks are minor, and silent redirects would
  shadow future public routes.
- Client route guard: public by default; `/admin/**` requires a session;
  `/admin/users` requires the `admin` role. Server middleware unchanged except
  `/api/shop/**` is public (see Phase 6) — viewers stay read-only because the
  role check still applies to all other write endpoints.

## Phase 3 — Media on Cloudflare R2

- **NuxtHub blob is the storage driver** instead of hand-rolled S3 presigned
  URLs. Rationale: the project already deploys through NuxtHub to Cloudflare
  Pages; the `BLOB` R2 binding authenticates the Worker directly (no static
  `R2_*` keys to leak), and the local-disk fallback for development
  (`.data/hub/blob`) comes built in — exactly the fallback the brief required.
- Uploads go through the authenticated API (`POST /api/products/:id/media`,
  multipart) rather than presigned browser→R2 PUTs. At this shop's scale the
  Worker hop is negligible, and it lets the server enforce MIME/size rules
  (images ≤ 8 MB: jpeg/png/webp/gif/avif; documents ≤ 25 MB: PDF only).
- Objects are keyed `products/<productId>/<random>-<safe-name>` and served
  from `/media/*` with `Cache-Control: public, max-age=31536000, immutable`
  (keys contain a random component, so they never need invalidation).
- **Responsive variants**: R2 does not resize images. Instead of shipping a
  broken `/cdn-cgi/image/` integration that 404s on zones without Image
  Resizing, images ship with `loading="lazy"`, `decoding="async"`, fixed
  aspect-ratio containers (no CLS) and long-lived caching. If the production
  zone enables Cloudflare Image Resizing later, a URL-prefix helper is a
  one-file change.

## Phase 4 — Product model

- New columns on `products`: `slug` (unique index), `brand`, `specs` (JSON
  key/value list), `related_products` (JSON id array), `published`,
  `published_at`. Media lives in a new `media_assets` table (ordered gallery +
  PDF documents). Categories also gained a `slug` for `/category/[slug]`.
- Slugs transliterate French accents **and Arabic** so product names in any
  shop language produce shareable URLs. Slugs stay stable on rename (URL
  stability beats cosmetic freshness); they are backfilled by `/api/__migrate`.
- `related_products` is a JSON column, not a join table: the list is small
  (≤ 12), ordered, and only read on the product page.
- Migrations follow the repo's existing two-track convention: idempotent
  `/api/__migrate` endpoint (dev/local) + dated SQL file in `migrations/`
  (remote D1 via wrangler).

## Phase 5 — Excel import

- The `.xlsx` is parsed **in the browser** (SheetJS from the official CDN
  build 0.20.3, since the npm registry copy is stale) so the preview +
  per-row validation is instant and free of server round-trips. Valid rows
  are then sent in batches of 10.
- `image_paths` / `technical_file_paths` entries that are URLs are downloaded
  **server-side** into R2. Entries that are local paths cannot be read by a
  web server (browser sandbox), so the importer lets the admin drop the
  referenced files next to the sheet and matches them **by file name**; the
  match count is shown before import. Unmatched paths are reported per row.
- Rows match existing products by SKU first, then case-insensitive exact
  name; matched rows update, others create. Missing categories are
  auto-created (reported as such). Errors never block valid rows.
- Related products are linked by SKU in a second pass, so rows can reference
  SKUs created later in the same file.

## Phase 6 — Storefront

- Public API namespace `/api/shop/**` returns dedicated DTOs that **never
  include** cost price, margin, supplier data, or internal notes.
- Cart lives in `localStorage` (`atlas-cart-v1`) via a Pinia store; prices are
  always recomputed server-side at checkout, so a stale cart can't order at an
  old price.
- Checkout has no online payment (per brief): name + phone (normalized to
  E.164 with the configurable default country code, default +213) + optional
  note. A honeypot field rejects naive bots. Orders land as `web_orders`
  with status flow `new → confirmed → delivered / cancelled`.
- **Stock is decremented when an admin confirms the order** (not at
  placement, per brief) with full `stock_movements` audit entries; cancelling
  a confirmed order restocks. Confirmation is all-or-nothing with a 409 +
  per-item detail on insufficient stock.
- Best sellers = confirmed-sale quantities; products without sales history
  fall back to newest published so the section is never empty.

## Phase 7 — Landing

- Design tokens: ink `#0E1420` on cool white, **one cobalt accent**
  (`#2340E0` family), six rotating pastel tile tints (deterministic per
  product id), radius scale 20–28 px, Space Grotesk (display) + DM Sans
  (body) + Tajawal (Arabic, both roles), self-hosted via `@nuxt/fonts` with
  metric-adjusted fallbacks.
- The hero is an asymmetric split: copy left, a pastel “stage” right showing a
  real best-selling product with floating name/price/stock chips. The load
  animation is a CSS-only orchestration (copy rises staggered → stage scales
  in → chips pop) fully disabled under `prefers-reduced-motion`.
- All landing sections read live data from `/api/shop/home` (one round trip).
  The repairs section is static copy by design — repair offerings are not
  modeled as storefront data.

## Phase 8 — Admin

- WhatsApp buttons are **pure `wa.me` deep links** built client-side from the
  normalized phone (no webhooks, no API). Invalid numbers render a disabled
  button with an explanatory tooltip. The default country code is configurable
  in Settings → Online store.
- “Copy link” buttons use `navigator.clipboard.writeText` with a success
  toast; they are disabled (with tooltip) for unpublished products since the
  public URL would 404. The base URL is `settings.siteUrl`, falling back to
  the current origin.
- Storefront fields (publish state, gallery, PDFs, brand, specs, related
  picker) live in a dedicated panel on the product page and save through
  `PUT /api/products/:id/storefront`, which touches **only** storefront
  columns — a partial write through the general product PUT would have
  wiped unrelated fields.
- Converting a web order to a sale requires the order to be confirmed first
  (stock already moved), then creates a **confirmed, unpaid** sale linked to a
  customer found-or-created by phone; the open amount goes on the customer
  balance, entering the existing credit/partial-payment flow unchanged.
  Once converted, the order is managed from the sale (its own status buttons
  lock) so stock can never be double-counted.
- Gallery reordering uses explicit move buttons instead of a drag-and-drop
  library: no new dependency, keyboard-accessible, and touch-friendly.
  File *upload* does support drag-and-drop.

## Phase 9 — Quality

- SEO: per-page `useSeoMeta`, OpenGraph with product image + JSON-LD
  `Product`/`Offer` (price, currency, availability) for rich link previews,
  canonical URLs from `settings.siteUrl`, `/sitemap.xml` generated from
  published products/categories, robots.txt excludes admin/auth/cart/checkout.
- i18n: every new surface (storefront, orders module, import, settings) is
  translated in French, English, and Arabic; RTL handled via logical
  utilities (`ltr:`/`rtl:`) and the existing `dir` switching.
- DZD prices render as “12 500 DA” / “دج” rather than `Intl`'s awkward
  DZD output; other currencies use standard `Intl` formatting.

## Test data

- A `claude-test@example.com` admin user (password `AtlasTest123!`) was added
  to the **local dev database only** for automated UI testing — delete it if
  unwanted (`DELETE FROM users WHERE id = 'user_claude_test'`). Four seeded
  products were published with placeholder photos (picsum.photos) to exercise
  the storefront; replace them with real product photography via the media
  manager or the Excel importer.

---

# Follow-up pass — Branding, Banner, Search, R2 Settings (July 2026)

## Database engine

**SQLite** — the app runs on Cloudflare D1, which is SQLite. Proof:
`server/utils/db.ts` (`drizzle-orm/d1`), `server/database/schema.ts`
(`sqliteTable` from `drizzle-orm/sqlite-core`), the `[[d1_databases]]`
binding in `wrangler.toml`, and the local dev file
`.data/hub/d1/miniflare-D1DatabaseObject/*.sqlite` (`SQLite 3.x database`
per `file`). Search therefore uses `LOWER()`/`LIKE` semantics; because
SQLite's `LOWER()` is ASCII-only, diacritic-insensitive matching is done in
JS (NFD normalization) over the published catalog, which is small by nature.

## Brand palette (extracted from `extenal-test-assets/ob phone logo.png`)

Dominant clusters measured with PIL over opaque pixels:
- Royal blues: `#004890` (primary), `#0060A8`, `#003060`, `#003078`, navy `#001848`
- Golds: `#F0C048` (bright), `#F0D860` (light), `#D8A830` (mid), `#A87818` (deep)

Design tokens (Tailwind):
- `cobalt` scale re-pointed to the logo blue (`600 #004890`, `800 #003060`,
  `950 #001848`) — every existing storefront accent re-themed in one move.
- New `gold` scale (`400 #F0C048`, `500 #D8A830`, `700 #A87818`); used for
  brand moments only: banner primary CTA, stats numbers, testimonial stars,
  slide indicator, deals CTA. Blue remains the interactive accent
  (links, hovers, filters) so pages keep one working accent + one brand accent.
- `ink` moved to `#0B1B2E` (blue-leaning near-black), background stays white.
- Pastel tiles retuned to blue/gold-family tints (`tile-blue #E4EEF9`,
  `tile-sand #FAF3DF`, `tile-sky`, `tile-cream`, `tile-mist`, `tile-cloud`).

## Branding

- Favicon and 1200×630 OpenGraph image are generated **client-side with
  canvas** at upload time (Workers can't run sharp); the seed used PIL to
  produce identical derivatives and pushed them through the same endpoint.
- The public settings endpoint returns a whitelisted subset; staff get the
  full row; **R2 fields are admin-only and the secret is never echoed**
  (a `r2HasSecret` boolean stands in for it).

## Hero banner

- One `banner_slides` table serves both modes: in *slideshow* each slide is
  image + its own text; in *single* the first slide's image is fixed and all
  text sets rotate over it (satisfies "alternating text on a fixed image").
- Text position is stored as logical `start/center/end` and rendered with
  flex logical alignment, so RTL mirrors automatically (verified: a
  `start` slide renders right-aligned under `dir=rtl`). The legibility
  scrim's gradient direction also flips via a CSS custom property.
- Autoplay pauses on hover/focus; swipe on touch respects reading
  direction; parallax and Ken Burns are disabled under
  `prefers-reduced-motion` (crossfade remains, opacity-only).
- The admin live preview renders the real `StoreHeroBanner` component fed
  with unsaved draft state.

## Cloudflare R2 settings

- Secret access key is **write-only**: AES-GCM-encrypted at rest with a key
  derived (PBKDF2) from `NUXT_STORAGE_SECRET` or `NUXT_SESSION_PASSWORD`;
  no endpoint ever returns it. Blank input keeps the stored secret.
- Storage driver order: in-app R2 credentials (S3 API via `aws4fetch`,
  Workers-compatible SigV4) → `R2_*` env vars → NuxtHub blob (local disk in
  dev, platform R2 binding in production). All uploads (products, banner,
  logo, PDFs) go through this single driver.
- The provided endpoint `https://<account>.r2.cloudflarestorage.com/aquamon`
  is bucket-style; the driver normalizes it by stripping the trailing
  bucket segment. Location hint WEUR is displayed as documentation.
- "Test connection" runs a real putObject/getObject/deleteObject round trip
  and reports the exact failing step + R2's error body (verified against
  the real endpoint: invalid key produces
  `Credential access key has length 9, should be 32`).
- When a public base URL is configured, public DTOs rewrite `/media/*` URLs
  to the CDN base; `/media/*` remains as the fallback server route.

## Landing sections

- Stats band uses real counters (published products, repairs, active
  customers, confirmed sales) with an IntersectionObserver count-up.
- Partners, testimonials and the deals band are admin-managed (banner
  settings page) and stored as JSON in settings; empty lists hide their
  sections. "Tech Talk" blog cards are omitted: no blog content model
  exists, and the brief says to hide the section in that case.
- Scroll reveals use a shared IntersectionObserver directive (`v-reveal`,
  transform/opacity only, no scroll listeners); it is a no-op under
  `prefers-reduced-motion` and during SSR.

## Fixes worth noting

- `@nuxt/icon`'s `/api/_nuxt_icon/*` endpoint was being blocked by the API
  auth middleware, causing 401s and hydration mismatches on public pages —
  now whitelisted.
- Layout components (header/footer) render before non-awaited fetches
  resolve during SSR, and Vue hydration does not correct stale attributes
  (`img src`). Branding fetches are now awaited in `app.vue`'s root
  Suspense so the logo renders server-side.
- Raw `ArrayBuffer` returned from an h3 handler is JSON-serialized to `{}`;
  the media route now streams a web `ReadableStream` from both drivers.

## Performance & stability (final pass)

- **Card thumbnails**: `media_assets` gained `thumb_url`; admin uploads
  generate a 480px variant client-side (canvas) next to the capped 1600px
  main image, and shop card DTOs prefer it. URL-imports (server-side, no
  image processing on Workers) leave it null and fall back to the full image.
- First catalog row renders eager + `fetchpriority=high` (a lazy-loaded LCP
  image costs ~3s on throttled mobile); everything below the fold stays lazy.
- Banner slides mount one at a time (stacked in-viewport images ignore
  `loading=lazy`), the first slide is `<link rel=preload>`-ed, and the next
  slide warms shortly before the switch. Parallax uses geometric overscan
  (112% height) with a capped translate instead of a scaled raster layer.
- chart.js now registers lazily on the first `/admin` navigation; it was
  adding ~105 KB of parse work to every storefront visit.
- **Auth boundary navigations are full document loads** (login → /admin,
  logout → /auth/login): crossing between `layout: false` and the admin
  layout via SPA navigation wedged the root Suspense (introduced by the
  awaited branding fetches in app.vue), and a document load also guarantees
  fresh session state.
- Lighthouse (mobile, production build under `wrangler pages dev`, local):
  landing **91**/96/96/92, shop **93**/98/96/92. Local TTFB (~300-500ms
  workerd) is included; real Cloudflare edge deploys score higher.
- Note: `wrangler pages dev`'s local proxy drops multipart POST bodies
  (curl and scripts hang; JSON passes; browsers against real deploys are
  unaffected). Upload pipelines were therefore verified on the dev server
  and against the real R2 endpoint; the Lighthouse preview was seeded with
  static assets + SQL.

## Branding extras, location map, testimonials fix (follow-up)

- **Favicon** is now uploadable directly (Settings → Branding), independent of
  the logo-derived one; any source is normalized to a 128×128 PNG client-side.
  The favicon `<link>` and the browser **tab title** are set dynamically in
  `app.vue` from settings — the hard-coded `title`/`titleTemplate`/icon links
  were removed from `nuxt.config.ts` so they can't shadow the configured
  values (this had been doubling the tab title and pinning `favicon.ico`).
- **Browser tab title** + **default SEO description** are editable in Branding
  (`settings.siteTitle` / `siteDescription`); the title falls back to the
  business name, the description to the i18n default. The landing sets no
  page-level title chunk so the tab shows the site title alone.
- **Location map**: an OpenStreetMap iframe embed (no API key, no cost) pinned
  to `settings.mapLat/mapLng`, mounted lazily via IntersectionObserver, with a
  Google Maps "Get directions" deep link. New landing section (hidden when no
  coordinates are set), plus a footer address link to it. Lat/Lng and the
  Facebook/Instagram/TikTok links are configured in Settings → Online store;
  the socials render as footer icons (hidden when blank).
- **Testimonials editor width bug**: the name/rating inputs inherited a
  `w-full` from a shared class that won the CSS cascade and overflowed the
  row. Fixed with a dedicated no-`w-full` `narrowClass`, `flex-wrap` +
  `min-w-0 flex-1` on the text field; verified no horizontal page overflow
  even with a 160-char testimonial. Same `narrowClass` pattern applied to the
  banner CTA selects.

## Database: Cloudflare D1 (SQLite) and running off Cloudflare

- **The database is SQLite.** Cloudflare D1 *is* SQLite: `drizzle-orm/d1`,
  `sqliteTable` schema, `[[d1_databases]]` binding, and the local dev file
  reports as `SQLite 3.x database`.
- The app now reaches D1 **two ways, picked automatically** (`server/utils/db.ts`):
  1. **HTTP** — when `CLOUDFLARE_ACCOUNT_ID` / `CLOUDFLARE_D1_DATABASE_ID` /
     `CLOUDFLARE_API_TOKEN` are set. Plain HTTPS against D1's REST API via
     drizzle's `sqlite-proxy`, so it runs on **any host including Vercel**.
  2. **Binding** — otherwise. The Cloudflare platform binding: the local
     SQLite file in `nuxt dev`, or the bound D1 database on Cloudflare Pages.
  Setting the env vars switches the whole app onto remote D1 with **no query
  code changes**. The raw `prepare()` calls in `/api/__migrate` go through the
  same abstraction (`useRawDB()`).
- **D1 credentials must be environment variables, not settings rows** — the
  app has to know how to reach the database *before* it can read anything out
  of it. `/admin/settings/database` therefore shows live connection status,
  *tests* credentials against the real D1 API, and hands back a copy-paste env
  block; it deliberately does not persist the token. (R2 credentials *can*
  live in settings, because media is not needed to read settings.)
- Media on a non-Cloudflare host works through the existing R2 S3 driver
  (aws4fetch, no bindings). The blob fallback now fails with an explicit
  message instead of an opaque "hubBlob is not defined".
- `migrations/d1-initial-import.sql` is a full schema + data export of the
  development database (29 tables, 9 indexes, every row), with the automated
  test admin removed and its foreign-key references nulled out first.

## Owner account from the environment

- `OWNER_EMAIL` / `OWNER_PASSWORD` (+ optional `OWNER_NAME`) define an account
  that can **always sign in as admin**: created if missing, re-promoted and
  re-activated if changed, and its password re-hashed whenever the env value
  changes (`server/utils/owner.ts`, called from login, `/api/auth/check` and
  `/api/__migrate`). It is the recovery hatch for a locked-out shop.
- The credentials live only in `.env` (gitignored) and the host's environment
  variables — never in the repository. Anyone holding them owns the admin
  panel, so the password should be long and random.
