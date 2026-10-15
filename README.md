# AvyaNova Web

Production frontend for **AvyaNova LLC — Ideas to Impact**.

## Stack
- Next.js 16
- React 19
- TypeScript
- Tailwind available; current brand implementation uses global CSS tokens
- Lucide icons
- Planned backend: Java 21 + Spring Boot + PostgreSQL

## Current status
Phase 1 brand/homepage implementation is runnable. It includes the approved navy/orange identity, mountain hero, responsive navigation, Montserrat-style `Ideas to Impact.` headline, on-image impact metrics, service cards, delivery section and project CTA.

## Run locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Documentation
- [Project Overview](docs/00-PROJECT-OVERVIEW.md)
- [Architecture](docs/01-ARCHITECTURE.md)
- [Local Setup](docs/02-LOCAL-SETUP.md)
- [Design System](docs/03-DESIGN-SYSTEM.md)
- [Public Website](docs/04-PUBLIC-WEBSITE.md)
- [Brand & Hero Implementation](docs/05-BRAND-HERO-IMPLEMENTATION.md)
- [Roadmap](docs/ROADMAP.md)

## Planned application flow
`Visitor → Start a Project → Project Intake → Spring Boot API → Proposal → Client Portal → Delivery`

## Figma workflow
Use Figma as the design source of truth for component geometry, spacing and responsive frames. Keep business logic and production accessibility in code. Export finalized logo/icon assets as SVG; use raster/WebP only for photography.

## Offline browser preview
No Node.js or internet connection is required for the static preview.

1. Extract the project ZIP.
2. Keep `offline.html` and the `public/` folder together.
3. Double-click `offline.html` to open it in Chrome, Edge, Safari, or Firefox.

The offline preview uses only local HTML/CSS/JavaScript and bundled image assets. The Next.js application remains the production development version.
