# Michelle McCann Photography — Claude handoff

Updated: 30 November 2026. This report describes the implemented state and the user's decisions; continue from the current checkout rather than rebuilding.

## Project and deployment

- User: Eric / PixelGambit. Michelle is his sister. The brief is an elegant, beautiful, professional photography website.
- Project: `C:\Users\EricR\PixelGambit\Michelle_McCann_Photography` (a sibling of `Godot`).
- Repository: https://github.com/pixelgambit/michelle-mccann-photography
- Branch: `main`. Clean and synchronized when this handoff was written.
- Live site: https://pixelgambit.github.io/michelle-mccann-photography/
- Latest implementation commit: `e71e465` — Refine photo mosaic, soft lavender surfaces and Monster Bound reveal timing.
- GitHub Pages publishes `main`, `/ (root)`, using branch-based deployment. The latest implementation deployment succeeded and its live asset references were verified.
- The original https://www.michellemccann.co.za/ is unchanged. No DNS or custom-domain migration has been done. The redesign lives at the GitHub Pages URL above.
- This is a buildless HTML/CSS/JavaScript site: no framework, package installation, build command, backend, or API keys required.

## User decisions to preserve

1. Purple is Michelle's brand colour. The first olive design was explicitly corrected. Her original site's purple was `#8D84D8`; she now wants a lighter, softer lavender interpretation. Do not return to olive or dark, heavy purple panels.
2. Use the **actual MM artwork from her original logo**, not newly typeset MM letters or a redesigned approximation. Remove the surrounding circle.
3. A faint lavender MM sits **behind** “Michelle McCann / PHOTOGRAPHY” in the header and footer. Keep the name readable.
4. The same MM replaces the decorative `m.` below the introduction.
5. The browser-tab icon is the original MM **in white**, with transparent surroundings and no circle. This was an explicit correction from a darker favicon.
6. The About sign-off should feel handwritten and match the logo's flowing style. It now uses Allura. It reads **Michelle**, with **no x**.
7. Header stays sticky while scrolling, on desktop and mobile.
8. Social links use recognizable Instagram and Facebook logo glyphs, not plain text. They retain accessible link labels.
9. **All primary CTA buttons share the same styling**: pale lavender, rounded pill shape, consistent type, padding, and hover. The user rejected harsh rectangular buttons twice, including the enquiry submit button.
10. Keep the **mosaic feel** of the gallery, but align the column tops and use consistent gutters. The request to align photos was followed by an explicit instruction to keep the mosaic feel; do not turn it into a uniform thumbnail grid.
11. Photographs have slightly rounded corners and a subtle light-purple shadow.
12. The About section background is light lavender (`#E5DEF6`), with readable dark-purple text.
13. Content should animate into view throughout the page at the **same speed as the Monster Bound website**. Exact reference timing is described below.

## Current implementation

### Main files

- `index.html`: all page content, metadata, contact form, logo placements, footer, and native dialog viewer.
- `styles.css`: original compressed CSS followed by later overrides. **The rules near the end control the current design.** Earlier olive/staggered-gallery/dark-panel rules are superseded. Consolidate carefully if tidying; do not edit only an earlier rule and expect it to win.
- `script.js`: portfolio filters, load more, dialog viewer, keyboard/swipe controls, mobile menu, session selection, mailto/WhatsApp enquiry preparation, and scroll reveals.
- `photos.js`: `window.MICHELLE_PHOTOS`, local image paths, categories, original source URLs, alt text, and JPEG width/height metadata to reserve natural image space.
- `asset-sources.json`: original photograph source URLs. Dimensions are additionally in `photos.js`.
- `assets/`: locally hosted photography, logo artwork, social SVGs, and fonts.
- `serif.css`, `sans.css`: local Cormorant Garamond and Manrope font faces. Allura's font face is in `styles.css`.
- `licenses/`: font OFL licenses and Simple Icons CC0 license.
- `README.md`: project, hosting, content-editing, and form notes.

### Brand assets

- `assets/michelle-original-logo.png`: original 4096×1024 logo from https://www.michellemccann.co.za/wp-content/uploads/2025/02/Logo.4096x1024.png
- `assets/michelle-mm.svg`: wraps the **original raster logo artwork** as embedded PNG data. An SVG alpha-transfer filter removes the translucent disc; a clip excludes the circular rim and the name portion. It does not draw replacement letters. Flood tint is lavender `#A18BC7`.
- `favicon.svg`: same isolated original MM, tinted white (`#FFFFFF`).
- `assets/instagram.svg` and `assets/facebook.svg`: brand glyphs sourced from the Simple Icons repository, **not downloaded from Meta's brand portal**. Meta's portal required login. Facebook uses `#0866FF`; Instagram is monochrome. Do not describe them as assets obtained directly from Meta.

### Gallery and motion

- 45 local photo records: 42 portfolio images (six per category), plus three featured images.
- Categories: Weddings, Couples, Families, Maternity, Matric, Portraits, Pets.
- Initially shows six images, then adds nine per load-more action. All categories can be filtered.
- Mosaic uses CSS columns: three on desktop, two at widths <=800px. Natural aspect ratios, aligned column tops, no manual vertical offsets. CSS columns flow **down each column**, so visual left-to-right order differs from data order and can rebalance when loading more.
- Desktop photo corners: 12px; small-screen corners: 9px. Shadow: `0 8px 28px rgba(141,132,216,.16)`.
- Native `<dialog>` viewer supports next/previous, arrow keys, Escape, touch swipe, and focus restoration.
- Monster Bound reference files: `C:\Users\EricR\PixelGambit\pixelgambit.github.io\monster-bound\mb.js` and `mb.css`.
- Matched entrance duration: **1600ms**, easing **cubic-bezier(.37,0,.63,1)**, **6px** rise, **220ms** neighbouring-item stagger. Heading delay 120ms; paragraph directly after heading 700ms. Observer root margin `0px 0px 32px 0px`.
- Reveals cover headings, text, CTAs, gallery cards, service rows, photo areas, form groups, and footer elements. Newly rendered gallery cards are registered too; already-revealed photos are tracked to avoid needless replay.
- Reduced-motion preferences bypass animation; keyboard focus exposes pending content. Content stays available if scripting or observer setup fails. The reveal uses individual CSS `translate` so the handwritten sign-off's rotated `transform` remains intact.

### Contact behaviour

Verified from Michelle's original website:

- Email: `info@michellemccann.co.za`
- Phone/WhatsApp: `+27 71 686 5328`
- Instagram: https://www.instagram.com/michellemccann.photography/
- Facebook: https://www.facebook.com/michellemccannphotography
- Based in Riebeek West; serving Cape Town and surrounding areas.

The enquiry form **prepares an email in the visitor's email app**. It does not submit to a server. The visitor presses Send in their email app. A prepared WhatsApp alternative is revealed after form submission. Direct email/phone/WhatsApp links also exist. Never claim that the form sent or stored an enquiry. No fabricated testimonials, prices, credentials, or business statistics were added.

The About section photograph is an example family-session image, not a verified portrait of Michelle herself. Its caption and alt text describe the session. A personal portrait could be supplied later if the user wants one.

## Validation and working notes

- JavaScript syntax checked using `node --check script.js`; `git diff --check` run on changes.
- Original photo assets and in-page anchor targets were checked for missing references.
- Browser checks covered gallery filters, load more, next/previous dialog behaviour, session preselection, mobile menu, sticky positioning, anchor offsets, matching CTA computed styles, mosaic columns, photo corners/shadows, and About colours.
- Verified 390×844 mobile layout without horizontal document overflow. Desktop and mobile sticky header top is 0; anchor clearance is 136px desktop / 120px mobile.
- Verified reveal computed duration/easing as `1.6s` / `cubic-bezier(0.37,0,0.63,1)` and no browser console errors in the tested flow.
- No automated test suite is present. No real enquiry was sent during testing. Reduced-motion handling exists in code; it has not been exhaustively tested across browsers.
- No outstanding explicit user request remains at this handoff. Continue with Eric's next design instruction.

## Preview and publishing

- `preview.mjs` exists locally but is ignored by Git. It is a small Node static server at `http://127.0.0.1:4209/`. Run `node preview.mjs` from the project when needed, or use any static server. No dependency installation is necessary.
- Source/download helper scripts used by Codex are outside this repo in `Godot\tmp\michelle-site`; the deployed site does not depend on them.
- The Codex filesystem write root was `Godot`; this project is its sibling, so writes and Git operations needed the runtime's permission escalation. Do not move the project back into Godot.
- Commit and push to `main` to deploy. Wait for the GitHub Pages run to succeed and verify the actual live page before reporting publication.
- Eric previously could not see colour changes because of stale assets. **Bump cache query strings in `index.html` when changing CSS, JS, photo data, or favicon**, and provide the current GitHub Pages link.
- Current asset references: `styles.css?v=mosaic-motion-11`, `script.js?v=mosaic-motion-11`, `photos.js?v=mosaic-motion-11`, `favicon.svg?v=white-mm-8`.
- Current review URL: https://pixelgambit.github.io/michelle-mccann-photography/?v=mosaic-motion-11
- Stop any preview server you start when finished. Do not change DNS or the `.co.za` domain without a new user request.
