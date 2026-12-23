# 04 — Public Website

## Purpose
Present AvyaNova’s consulting services and provide clear company and contact information through a static, responsive website.

## Current pages
- `/` — mountain hero, services, values, industries, technologies, About summary, project CTA, and footer.
- `/about/` — consulting approach and service scope.
- `/careers/` — searchable/filterable job-board shell and future-interest instructions. There are no open roles today.
- `/locations/` — Fairfax, Virginia; visits are by appointment and no street address is published.
- `/legal/`, `/privacy/`, `/cookies/` — plain-language website terms and current information/cookie practices.

Every page shares the fixed primary navigation and four-column footer. The homepage’s “Our Work” destination currently points to the technology-logo strip. The interactive How We Work component is preserved in `components/HowWeWork.tsx` but is not rendered while the technology strip is in that location.

## Current boundaries
- The project CTA and service links lead to the homepage contact path; there is no intake form or backend submission.
- There are no client accounts, case studies, client logos, testimonials, CMS, analytics integration, or AI feature on the public site.
- Technology logos are static `<img>` references to Devicon SVGs through jsDelivr, with AWS served from Devicon’s GitHub source. The browser makes these third-party image requests.
- `/locations/` identifies Fairfax, Virginia, without claiming a public office address.

## Key implementation files
- `app/page.tsx` — homepage and active-section navigation.
- `app/layout.tsx` — root document and global CSS import.
- `app/globals.css` — shared navigation, footer, page, and section styles.
- `components/InfoPage.tsx` — shared information-page shell.
- `components/SiteFooter.tsx` — shared four-column footer.
- `components/TechnologyStack.tsx` — current technology-logo strip.
- `components/HowWeWork.tsx` and `components/HowWeWork.css` — preserved, currently unmounted future workflow section.

## Verification
Run `npm run build`. Confirm all routes prerender and the static export is written to `out/`. Build verification does not confirm that third-party logo URLs load in every visitor’s browser; review those requests visually when checking the deployed site.
