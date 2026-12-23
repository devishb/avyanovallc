# 01 — Architecture

## Current public website

```text
Browser → Next.js 16 / React 19 / TypeScript → static export (`out/`)
        → POST /api/inquiries → Cloudflare Pages Function → D1
                                ↘ validates and stores inquiry
```

The site uses Tailwind CSS v4 and lucide-react. `next.config.mjs` enables `output: "export"` and unoptimized images. Public pages remain statically exported; the root `functions/` directory provides the Cloudflare Pages Function at `/api/inquiries`. The Function validates form input and inserts it using the `DB` D1 binding. The static browser code contains no database credentials.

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

The existing D1 database is limited to public inquiry intake. It is not a client portal, contract store, or project management system. The Spring Boot API and PostgreSQL remain possible future targets for authenticated client workflows. Any such API should own authorization, proposals, client records, contracts, and audit events. The browser must never receive provider secrets, database credentials, or privileged service tokens.

Start with a modular monolith. Add object storage, email delivery, identity, payment, cache, or messaging integrations only when an approved workflow needs them.

## Future AI boundary

AI features are planned possibilities, not current website functionality. Keep model/provider calls behind an authenticated backend boundary. The backend should enforce tenant and user authorization, data minimization, rate and cost controls, input/output validation, and audit requirements. Use a separate Python worker only when a workload needs it; do not add a service just to adopt a technology.

See [Delivery Process and AI Roadmap](06-PROCESS-AND-AI.md) for proposed use cases, rollout gates, and safeguards.
