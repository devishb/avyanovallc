# 02 — Local Setup

## Requirements
- Node.js 20 or newer
- npm
- Git

## Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Static export verification

```bash
npm run build
```

Next.js compiles, type-checks, and writes the static site to `out/`. Deploy that output through the configured Cloudflare Pages workflow. `next start` is not the production serving path because this project uses static export.

## Inquiry form on Cloudflare Pages

The project inquiry form posts to `functions/api/inquiries.ts`. The function expects a D1 binding named `DB`, with the table described in `migrations/0001_create_inquiries.sql`. Run this SQL in the existing D1 database’s SQL console if the table has not been created yet.

For email notifications, onboard the AvyaNova sender domain in Cloudflare Email Service. Verify `hello@avyanova.com` as a destination address; the free sending plan only sends to verified destinations. Create a Cloudflare API token with Email Sending permission, then in the Pages project settings add `CF_ACCOUNT_ID`, `INQUIRY_FROM_EMAIL` (an onboarded sender address), and the secret `CF_EMAIL_API_TOKEN`. Redeploy the Pages project. Submissions are saved to D1 even if email sending is not configured or a notification fails.

The footer Support link opens `support@avyanova.com`; the footer Contact email and project inquiry notifications use `hello@avyanova.com`. There is no private admin page. Review submissions in the D1 dashboard. Keep all credentials in Cloudflare server-side variables and secrets, never in `NEXT_PUBLIC_*` variables or browser code.
