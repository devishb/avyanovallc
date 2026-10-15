# 05 — Brand Hero Implementation

## Goal
Implement the approved AvyaNova homepage direction as a responsive Next.js interface rather than a flattened design image.

## Brand system
- Royal navy: `#082B59`
- Deep navy: `#031D3D`
- Nova orange: `#F25A0B`
- Warm off-white: `#FBFAF7`
- Headline style: Montserrat-style geometric sans, 700–800 weight, tight tracking.
- UI/body style: Inter/system sans.

## Hero composition
The mountain photograph is an independent background asset. All navigation, headline, copy, CTAs, metrics and service cards are real HTML/CSS so they remain responsive, accessible and editable.

## Assets
- `public/avyanova-logo.png` — current approved raster logo reference.
- `public/mountain-original.jpeg` — source mountain photo used for this build.

For production, replace the raster logo with a manually refined SVG/vector master and use a licensed/owned high-resolution hero asset.

## Responsive behavior
Desktop keeps the metrics over the mountain and five service cards across the bottom of the hero. Tablet collapses service cards to three columns. Mobile uses a single-column service list and removes nonessential decorative hero elements.

## Figma workflow
1. Run the Next.js app locally.
2. Create/open an AvyaNova Figma design file.
3. Capture the live localhost page into Figma to obtain editable layers.
4. Refine spacing, typography, components and responsive frames in Figma.
5. Share the specific Figma node URL back to ChatGPT; design context can then be read and implemented back into the codebase.

This creates a code → Figma → refined design → code loop instead of treating a generated image as the final source of truth.
