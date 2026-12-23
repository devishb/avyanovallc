# AvyaNova Web Roadmap

## Phase 1 — Public website foundation · Current
- Responsive homepage and shared navigation/footer.
- Static About, Careers, Locations, Legal, Privacy, and Cookie Management pages.
- Public service and industry overview plus technology-logo strip.
- Static export build for Cloudflare Pages.

## Phase 2 — Credible delivery proof · Planned
- Restore and refine the preserved How We Work section when ready to publish the delivery process.
- Add case studies or testimonials only after the work, permissions, and claims are verified.
- Keep the technology list aligned with real delivery capabilities and project fit.

## Phase 3 — Project intake · Planned
- Replace the email-only path with a clear, accessible intake flow.
- Collect only information needed to qualify a request; define upload, retention, and privacy handling before enabling file submissions.
- Provide a confirmation and a reliable follow-up path.

## Phase 4 — API and data foundation · Planned
- Define the domain and threat model before implementation.
- Build a Java 21 / Spring Boot API and PostgreSQL data layer if the intake and client workflows require them.
- Add validation, migrations, authorization boundaries, and consistent API errors.

## Phase 5 — Identity and client access · Planned
- Add an established OIDC/OAuth2 identity provider, organization membership, and role-based permissions.
- Do not expose protected project or document data through the static public site.

## Phase 6 — AI-assisted capabilities · Research before build
- Validate use cases, data rights, accuracy requirements, and human review needs.
- Prototype with non-sensitive or approved data and measurable acceptance criteria.
- Integrate through a secured backend boundary only after the prototype proves useful.
- See [Delivery Process and AI Roadmap](06-PROCESS-AND-AI.md).

## Phase 7 — Client delivery workspace · Planned
- Consider milestones, approvals, documents, status, and communications after identity and access controls are established.

## Phase 8 — Operations and commercial integrations · Planned
- Add proposals, invoicing/payment, email, object storage, monitoring, and other integrations only as validated workflows require them.
- Establish deployment, backup, incident, security, and operational ownership requirements before launch.
