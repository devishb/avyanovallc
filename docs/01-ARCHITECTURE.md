# 01 — Architecture

## Current public website

```text
Browser → Next.js 16 / React 19 / TypeScript → static export (`out/`)
        → POST /api/inquiries → Cloudflare Pages Function → D1
                                                       ↘ Cloudflare Email Service → hello@avyanova.com
```

The site uses Tailwind CSS v4 and lucide-react. `next.config.mjs` enables `output: "export"` and unoptimized images. The inquiry form posts to a Cloudflare Pages Function. That function stores submissions in D1 and can notify `hello@avyanova.com` through Cloudflare Email Service. The email API token stays in a Cloudflare server-side secret and is never sent to the browser.

Technology logos are requested from Devicon through jsDelivr (the AWS logo uses the Devicon GitHub source). Those are public image requests; they are not an application API. Company and policy pages are static route components sharing `InfoPage` and `SiteFooter`.

## Future application architecture

```text
Browser
  ↓ HTTPS
Static Next.js website
  ↓ versioned API requests
Spring Boot / Java service (planned)
  ↓
PostgreSQL (planned)
```

The Spring Boot API and database are roadmap targets, not dependencies of the public website today. If introduced, the API should own business rules, authorization, project intake, proposals, client records, and audit events. The browser must never receive provider secrets, database credentials, or privileged service tokens. A static frontend may contain a public API base URL at build time; that value must not be treated as a secret.

Start with a modular monolith. Add object storage, email delivery, identity, payment, cache, or messaging integrations only when an approved workflow needs them.

## Future AI boundary

AI features are planned possibilities, not current website functionality. Keep model/provider calls behind an authenticated backend boundary. The backend should enforce tenant and user authorization, data minimization, rate and cost controls, input/output validation, and audit requirements. Use a separate Python worker only when a workload needs it; do not add a service just to adopt a technology.

See [Delivery Process and AI Roadmap](06-PROCESS-AND-AI.md) for proposed use cases, rollout gates, and safeguards.
