# AvyaNova Web — Project Overview

## Product
AvyaNova Web is the public website for AvyaNova LLC. The current build introduces the consultancy, explains its services and industries, and provides company, careers, location, legal, privacy, and cookie information.

## Current visitor journey
Homepage → services / industries / technology overview → Contact or Start a Project dialog → Cloudflare Pages Function → D1 inquiry record.

The public site is statically exported. Contact and Start a Project open an inquiry form; a Pages Function validates submissions and stores them in Cloudflare D1. The site does not provide client accounts, contract signing, or a CMS.

## Current principles
1. Present the company and its scope clearly without inventing client results or credentials.
2. Keep the main conversion path easy to find.
3. Share one navigation and footer across public pages.
4. Keep mobile layouts usable and the static export deployable to Cloudflare Pages.
5. Describe technologies as representative options; select an actual project stack from its requirements.
6. Add services incrementally and make future capabilities distinguishable from shipped behavior.

## Planned product direction
The site may grow into a project intake and client delivery platform. Any future backend, identity, AI, or third-party integration must be designed and reviewed before the public website claims that it is available.

See [Architecture](01-ARCHITECTURE.md), [Delivery Process and AI Roadmap](06-PROCESS-AND-AI.md), and [Roadmap](ROADMAP.md).
