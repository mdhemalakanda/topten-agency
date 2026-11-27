# Asset Sources & Licensing

Every non-original asset in this project, where it came from, and what license allows its use.
Update this file whenever you add or replace assets.

## Hero video

| File | Source | License | Accessed |
|---|---|---|---|
| `assets/video/hero-desktop.mp4` | Mixkit video ID 231 (business category), fetched from `https://mixkit.co/free-stock-video/business/` on 2026-11-27 | [Mixkit Stock Video Free License](https://mixkit.co/license/) — free for commercial and personal use, no attribution required | yes |
| `assets/video/hero-mobile.mp4` | Re-encode (960×540) of the same source | same | — |
| `assets/video/hero-poster.webp` | Frame capture (t≈1.2s) of the same source | same | — |

Post-processing: scaled, audio track stripped, H.264 CRF 26/27, faststart. Original download kept at `_downloads/videos/231.mp4` (not part of the site).

Alternatives considered and rejected (documented for honesty): Wikimedia Commons search results (navy recruitment footage, political addresses — wrong subject/mood), Pexels direct page fetch (403), Mixkit items 144/1781/221/242 (person-on-phone, laptop-typing, code-reflection close-up, handshake — the exact clichés the brief excludes).

## Portfolio screenshots (agency's own work)

| Files | Provenance |
|---|---|
| `assets/images/portfolio/pc-*.webp` | QA captures of **Dhaka Piles Care Center** — a real bilingual clinic website built by this agency (`../piles-care/qa/shots/`). Presented as genuine agency work; no invented results attached. |
| `assets/images/portfolio/{ep,sc,vy,pb,sb,sk,zk}-*.webp` | Desktop + mobile captures of the agencys own live projects, fetched from their public URLs on 2026-11-27 (skincarestylist.com captured from the logged-in view at the owners request — the site is in coming-soon mode; login credentials were used only in the browser session and are not stored anywhere in this project). |
| `assets/images/portfolio/dd-*.webp` | QA captures of **Design & Decor** — a real product-catalogue site built by this agency (`../design-decore/screenshots/`). Same policy. |

Client logos, brand assets and photos belonging to those clients were **not** reused — only screenshots of the sites themselves.

## Fonts (all SIL Open Font License 1.1, self-hosted woff2)

| Family | Role | Source |
|---|---|---|
| Hind Siliguri | Bangla (headings + body) | Google Fonts (`fonts.google.com/specimen/Hind+Siliguri`) |
| Manrope | Latin body text | Google Fonts (`fonts.google.com/specimen/Manrope`) |
| Space Grotesk | Latin display/headings | Google Fonts (`fonts.google.com/specimen/Space+Grotesk`) |

## Original assets (no external source)

- `assets/icons/favicon.svg` — original temporary "T" mark (replace with final logo; see LAUNCH-CHECKLIST.md).
- `assets/images/brand/og-image.jpg` — 1200×630 crop of the licensed hero poster.
- All icons: original inline SVG.
- All written content: original, bilingual (BN/EN).

## Placeholder policy

`REPLACE-` markers in `assets/js/site-content.js` (contact details, domain URLs) and `LAUNCH-CHECKLIST.md` list everything that must be replaced with real business information before launch. Nothing fake is presented as real anywhere on the site.
