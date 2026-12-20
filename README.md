# RenewPing — Expiry & Document Renewal Tracker (MVP v1.0.0)

Multi-tenant SaaS built for **Cloudflare Pages + Workers Functions + D1 SQLite**.
Zero paid AI APIs. Zero WhatsApp Meta fees. Zero hosting cost to start.

## What's Included
- **Multi-Tenant Auth & Isolation:** Single website, single D1 database (`company_id` scoped).
- **Free Browser OCR Date Detector:** Runs `Tesseract.js` directly in the user's browser ($0 server cost, $0 AI API cost) and scores dates near keywords (`expiry`, `valid thru`, `renewal`, `due date`).
- **Red / Yellow / Green Dashboard + Cost Forecast:** Shows expired, ≤30-day, safe counts, and next 90-day renewal spend.
- **Zero-Login Magic Upload Links:** Send `?upload=<token>` to any staff/vendor to submit renewed docs from their phone.
- **In-App & PWA Push Alerts:** WhatsApp-style browser/phone notifications + installable PWA (`manifest.json` + `sw.js`).
- **PDF Audit Report & CSV Export:** 1-click print-to-PDF compliance pack + Excel-ready CSV download.
- **Audit Log Trail:** Timestamped log of every create, edit, reminder, and renewal upload.
- **Cron Email Reminders (`/api/cron/reminders`):** Ready for free **Resend** email API (3,000 free emails/mo).

## Quick Local Preview (No Server Needed)
Open `public/index.html` via any local static server (or deploy `public/` to Cloudflare Pages / GitHub Pages). It automatically enters **Instant Demo Workspace** using browser `localStorage` so you can test every feature immediately.

## Deploy Live to Cloudflare Pages + D1 (5 Minutes)
1. Push this folder to a **GitHub** repo.
2. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
   - Build command: *(leave empty)*
   - Build output directory: `public`
3. Go to **Storage & Databases → D1 SQL Database → Create** → name it `renewping-db`.
4. Open the D1 **Console** tab and paste/run `migrations/0001_init.sql`.
5. In your Pages project → **Settings → Bindings → Add → D1 Database**:
   - Variable name: `DB`
   - Database: `renewping-db`
6. Redeploy once — `/api/health` turns green (`Connected: Cloudflare D1`).

## Enable Automated Email Reminders (Optional, $0 Free Tier)
Add these environment secrets in Cloudflare Pages → **Settings → Variables & Secrets**:
- `RESEND_API_KEY` (from resend.com free tier)
- `FROM_EMAIL` (your verified sender address)
- `CRON_SECRET` (any random secret string)

Trigger `POST https://your-site.pages.dev/api/cron/reminders` once daily with header `X-Cron-Secret: YOUR_SECRET` (using a free Cloudflare Cron Worker or cron-job.org).
