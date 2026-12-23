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

## Inquiry form backend on Cloudflare Pages

The Contact and Start a Project forms post to the Pages Function at `functions/api/inquiries.ts`. The function expects a D1 binding named `DB` and the table defined in `migrations/0001_create_inquiries.sql`.

1. In Cloudflare Dashboard, open **Workers & Pages → D1 SQL Database** and create a database (for example, `avyanova-inquiries`).
2. Open the new database’s SQL console and run the contents of `migrations/0001_create_inquiries.sql` once.
3. Open **Workers & Pages → your Pages project → Settings → Bindings → Add → D1 database**. Set the variable name to exactly `DB`, select the database, and save. Configure the binding for production and preview environments if you want preview deployments to accept test submissions.
4. Redeploy the Pages project so the Function receives the binding. Keep the existing static export build command and `out` output directory; the `functions/` directory must remain at the repository root.
5. Submit a test inquiry from the deployed site, then check the D1 `inquiries` table in the dashboard. Restrict dashboard access to trusted operators and remove test records.

The inquiry handler validates fields and includes a hidden honeypot, but does not send notification email or provide strong automated abuse protection yet. Before promoting the form broadly, add a Cloudflare Turnstile check and decide how inquiry notifications should be delivered. No D1 credentials or secrets belong in `NEXT_PUBLIC_*` variables or browser code. Local static `npm run build` does not run the Pages Function; use Cloudflare Pages preview or Wrangler Pages development with a local D1 binding to exercise the API.
