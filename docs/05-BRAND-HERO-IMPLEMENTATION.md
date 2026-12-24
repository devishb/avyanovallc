# 05 — Brand and Hero Implementation

## Current direction
The homepage leads with “Ideas to Impact.” over the original mountain photograph. Copy, metrics, calls to action, and navigation are HTML/CSS so they remain editable and responsive. The service cards sit directly after the hero; industries, technology logos, About, project CTA, and footer follow.

## Brand system
- Royal navy: `#082B59`
- Deep navy: `#0B2545` / `#031D3D`
- Nova orange: `#F25A0B` / `#F36A1D`
- Soft ice blue: `#EFF7FF` / `#F4F8FC`
- White surfaces with slate-blue supporting text

## Assets in use
- `public/logo.webp` — optimized brand logo used in the site navigation and footer.
- `public/favicon.ico` and `public/favicon.png` — square AvyaNova brand mark used by browser tabs and bookmarks.
- `public/mountain.webp` — optimized homepage hero photograph.
- `public/industry-*.png` — six industry-card photographs.
- Technology marks are loaded from Devicon SVGs via jsDelivr, except AWS, which uses Devicon’s GitHub-hosted SVG.

Unused mountain experiments were removed from `public/`. Keep the source mountain and industry assets unless their references are intentionally replaced.

## Responsive behavior
The fixed header is 64px on desktop and 60px on mobile. Hero copy stays readable against the photograph; decorative copy and metrics can simplify at narrower widths. Service and industry grids collapse as needed while preserving the content order.

## Design iteration
Use the live page as the source of truth for interactions and responsive behavior. If refining in Figma, capture the current page, update the design system and components, then carry approved changes back to code. Avoid treating a flattened screenshot as the production implementation.
