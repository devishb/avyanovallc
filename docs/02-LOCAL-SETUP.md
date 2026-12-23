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

No backend, database, or application environment variables are needed for the current public website. Never add private credentials to `NEXT_PUBLIC_*` variables or other client-side code.
