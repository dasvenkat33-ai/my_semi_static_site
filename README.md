# Retaj International Group — Cloudflare Pages Semi-Static Website

Complete starter codebase implementing all 7 workflow steps on **Cloudflare Pages + D1 + R2**.

## Project Structure
- `migrations/0001_schema.sql` — D1 tables (`users`, `site_settings`, `pages`, `page_sections`, `media`, `currency_rates`)
- `migrations/0002_seed.sql` — Extracted Retaj International Group content, offices, portfolio verticals, and initial FX cache
- `functions/api/` — Serverless Pages Functions for Auth, Page/Section CRUD, R2 Media Upload/Delete, and Cached Multi-Currency FX API
- `public/` — Modern multipage site (`index.html`, `about.html`, `divisions.html`, `contact.html`) + WordPress-style Admin (`admin/index.html`)

## Step 6: Deploy to Temporary Cloudflare Domain (`*.pages.dev`)
1. Install Wrangler: `npm i -g wrangler && wrangler login`
2. Create D1 database & R2 bucket:
   ```bash
   wrangler d1 create retaj_cms_db
   wrangler r2 bucket create retaj-site-media
   ```
3. Paste the `database_id` into `wrangler.toml`, then run migrations:
   ```bash
   wrangler d1 execute retaj_cms_db --remote --file=./migrations/0001_schema.sql
   wrangler d1 execute retaj_cms_db --remote --file=./migrations/0002_seed.sql
   ```
4. Set secrets:
   ```bash
   wrangler pages secret put SESSION_SECRET
   wrangler pages secret put ADMIN_BOOTSTRAP_PASSWORD
   wrangler pages secret put FX_API_KEY
   ```
5. Deploy to temporary domain:
   ```bash
   wrangler pages deploy ./public --project-name=retaj-international-group
   ```

## Step 7: Cut Over to Custom Domain (`retajtrading.com`)
1. Open **Cloudflare Dashboard → Workers & Pages → retaj-international-group → Custom domains**.
2. Add `retajtrading.com` and `www.retajtrading.com` (Cloudflare automatically configures DNS & SSL if the domain is on Cloudflare).
3. Attach a custom domain (e.g., `media.retajtrading.com`) to the `retaj-site-media` R2 bucket and verify `PUBLIC_MEDIA_BASE_URL` in `wrangler.toml`.
4. Run a smoke test on public pages, `/admin/index.html` login + CRUD edits, R2 uploads, and live multi-currency conversion.
