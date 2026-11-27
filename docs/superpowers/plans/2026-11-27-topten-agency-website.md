# TopTen Agency Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (Native execution chosen: tasks share the same CSS/JS/content files heavily, so parallel subagents would conflict; a single executor keeps the design system coherent).

**Goal:** Build the complete bilingual static agency website defined in `docs/superpowers/specs/2026-11-27-topten-agency-website-design.md`.

**Architecture:** 6 static HTML pages + shared CSS design system + jQuery-driven behaviors; all editable content and both languages centralized in `assets/js/site-content.js`; projects/case studies JS-rendered from that single source; Bangla inline as no-JS default.

**Tech Stack:** HTML5, CSS3 (custom properties, grid/flex), jQuery 3.7.1 (local), Magnific Popup 1.1.0 (local), custom IntersectionObserver reveals, self-hosted Space Grotesk + Manrope + Hind Siliguri woff2.

**Spec:** `docs/superpowers/specs/2026-11-27-topten-agency-website-design.md` (read with this plan).

## Global Constraints

- Static frontend only. No React/Vue/Next/TS/PHP/backend/CDNs. Relative paths.
- Honest content only (spec §2): no invented clients/stats/testimonials; placeholders marked `REPLACE-`.
- Copy is benefit-led business language in both languages; no jargon.
- Colors/typography/motion exactly per spec §4 token tables.
- Accessibility: skip link, focus-visible, aria-expanded, 44px targets, reduced-motion, no-JS readable.
- Performance: local assets only, WebP images, lazy below-fold, video ≤2.3MB desktop / ≤0.6MB mobile.
- Every page: unique Bangla-default title + meta description + canonical placeholder + OG tags.
- Header/footer duplicated between `<!-- ═ HEADER ═ -->` / `<!-- ═ FOOTER ═ -->` marker comments; identical across pages.

## Review Focus

1. **Bangla overflow at 360px** — long Bangla headings must wrap, never clip/overflow: test `scrollWidth <= clientWidth` at 360×780 on all pages, both languages.
2. **Complete language switch** — after toggle, zero mixed-language remnants incl. `<title>`, meta description, aria-labels, placeholders, rendered project cards, case-study content.
3. **JS-rendered areas without JS** — work grid/case study show noscript notice; marketing pages fully readable with JS disabled.
4. **Reduced motion & video off** — reveals instantly visible; poster replaces video; no transform animations run.
5. **Placeholder honesty** — `grep -R "REPLACE-"` finds exactly the intended editable placeholders (contact, domain, org url); nothing fake presented as real.

---

### Task 1: Asset finalization

Files: `assets/icons/favicon.svg`, `assets/images/brand/favicon-32.png`, `assets/images/brand/og-image.jpg`, `ASSET-SOURCES.md`; delete `assets/fonts/files/SpaceGrotesk-vietnamese-*.woff2` and `SpaceGrotesk-undefined-700.woff2`; write filtered `assets/fonts/fonts.css` with @font-face for: Hind Siliguri (bengali+latin+latin-ext; 300–700), Manrope (latin+latin-ext; 400–800), Space Grotesk (latin+latin-ext; 500–700) using the unicode-range copies in `_downloads/space-grotesk-faces.css` pattern; OG image = 1200×630 crop of hero poster.
Verify: `ls assets/fonts/files | wc -l` (only needed subsets remain); ffprobe og-image dimensions; ASSET-SOURCES lists Mixkit license + Pexels-alternative note + screenshot provenance.

### Task 2: Design system CSS — `assets/css/style.css`

Sections in order: tokens (spec §4 table verbatim) → @font-face import note → reset → base typography (`html[lang]` stacks, fluid scale, Bangla rules) → layout primitives (`.container`, `.section`, `.section--dark`, `.section-head`, eyebrow labels, hairlines) → buttons (`.btn`, `--solid/-ghost/-light/-wa`, arrow icon slide) → components: nav header, drawer, language switcher, hero, trust strip, service list rows, project card + browser mockup, process timeline, why-us editorial rows, showcase, FAQ accordion, CTA band, footer, form fields + errors, case-study blocks, back-to-top, progress bar.
Interfaces: class names used by all later tasks — `.container`, `.section`, `.eyebrow`, `.display-1/2`, `.btn[data-variant]`, `.proj-card`, `.browser-mock`, `.steps`, `.acc`, `.field`, `.is-scrolled`, `.drawer.is-open`, `.reveal.in-view`.
Verify: `node --check` n/a (CSS) — verify by serving and loading a stub page in Playwright at end of task 5; grep no `#FFF`/random hex outside tokens.

### Task 3: Content engine — `assets/js/site-content.js`

Define `window.TOPTEN` exactly per spec §6 schema. Content: 7 services (business websites, WordPress, e-commerce catalogue, redesign, maintenance & care, landing pages, bilingual sites), 6 process steps, 8 FAQs, 2 real projects with full case-study data (images: `pc-cover/pc-hero/pc-gallery/pc-doctors/pc-mobile` and `dd-home/dd-shop/dd-product/dd-product-m/dd-shop-m`; liveUrl "" with note "demo available on request"), i18n dictionaries covering every `data-i18n` key used by all pages (write keys page-by-page in tasks 6–11 and backfill here), contact block with `REPLACE-` markers.
Verify: `node -e "global.window={};require('./assets/js/site-content.js');const T=window.TOPTEN;console.log(T.services.length,T.process.length,T.faq.length,T.projects.length);JSON.stringify(T)"` parses and prints 7 6 8 2.

### Task 4: Behavior — `assets/js/{language,navigation,animations,portfolio,main}.js`

- `language.js`: `TOPTENLang.get/set/toggle/apply()`; swaps `[data-i18n]`, `[data-i18n-attr]`, titles, meta description, `html[lang]`, stores `tt-lang`; dispatches `langchange` event so renderers re-render.
- `navigation.js`: sticky header (`is-scrolled` >24px), drawer open/close (aria-expanded, focus trap light, ESC, body scroll lock), active page link state, language buttons.
- `animations.js`: IntersectionObserver reveal engine (`[data-reveal]` → `.in-view`, `data-reveal-delay`), hero entrance on load, disabled when `matchMedia('(prefers-reduced-motion: reduce)')` or `.no-js`.
- `portfolio.js`: `renderProjectCards(el, {limit})`, `renderWorkGrid()`, filter buttons (`[data-filter]` → show/hide by `data-categories`), `renderCaseStudy(slug from ?p=)`, lightbox init (Magnific) on case-study gallery, noscript fallbacks untouched.
- `main.js`: boot on DOMContentLoaded (remove `.no-js`, init all, footer year, back-to-top >600px, scroll progress bar), contact form validation + wa.me/mailto composition.
Interfaces: global objects `TOPTENLang`, `TOPTENNav`, `TOPTENReveal`, `TOPTENPortfolio`, `TOPTENForm.init()`.
Verify: `node --check assets/js/*.js` all pass.

### Task 5: Motion CSS — `assets/css/animations.css` (+ skeleton `responsive.css`)

`.reveal` base (opacity 0, translateY 24px, transition per spec), `.in-view` resolved; `html.no-js .reveal {opacity:1;transform:none}`; `@media (prefers-reduced-motion: reduce)` neutralizer + video display:none/poster shown; hero entrance keyframes; hover transitions; keyframe progress bar; marquee-free.
Verify: included in task-6 smoke test.

### Tasks 6–11: Pages (order: index → services → work → case-study → about → contact)

Each page: full head (lang bn, title/description/canonical `https://REPLACE-DOMAIN/...`, OG, fonts.css + style.css + animations.css + vendor css, `.no-js` on html, deferred scripts), duplicated header/footer, its sections per spec §5, `data-reveal` usage, then cross-page consistency (same header block byte-identical).
- index: hero (video, poster fallback, CTAs) → trust strip → services (editorial list) → featured work (2 large cards) → why us (asymmetric rows) → process timeline → showcase strip (browser mockups) → FAQ → CTA band → footer.
- services: page hero → intro → 7 detailed service blocks alternating layout → process recap → FAQ subset → CTA.
- work: page hero → filter bar (real categories) → JS-rendered large cards (noscript fallback) → placeholder-slot note ("more case studies are published as projects complete") → CTA.
- case-study: JS-rendered from `?p=slug` (hero meta, challenge/approach/deliverables, desktop full-width shots, mobile pair, Magnific gallery, related project, CTA); default = first project when no param; noscript notice.
- about: page hero → philosophy → what we believe makes a good website → how we work → principles/values → CTA.
- contact: intro → WhatsApp-first panel + email card → form (name, company, email, phone/wa, service select, budget optional select, message) with validation → wa.me composition + mailto fallback + explicit "nothing is stored" note.
Verify per page: served via `python3 -m http.server`, Playwright load → zero console errors, zero failed requests, screenshot desktop+390.

### Task 12: Responsive pass — `assets/css/responsive.css`

Breakpoints 1024/768/560/430/360: nav→drawer, hero type/video crop, grids collapse, process timeline vertical, footer stacks, form full-width, tap targets ≥44px, Bangla line-heights.
Verify: Playwright viewport sweep 1920/1440/1280/1024/768/430/390/375/360 on index + work + contact, both languages: `document.scrollingElement.scrollWidth <= innerWidth` all pass; screenshots.

### Task 13: SEO & meta pack

sitemap.xml (6 URLs, REPLACE-DOMAIN), robots.txt, per-page title/description EN+BN pairs in i18n, JSON-LD Organization (name + url placeholder only), favicon links, OG per page.
Verify: grep REPLACE-DOMAIN appears exactly in canonical/sitemap/og URLs; `xmllint --noout sitemap.xml` or node XML sanity check.

### Task 14: Browser QA pass 1 (Playwright MCP)

All 6 pages: console messages, failed requests, both-language switch (spot-check strings), mobile drawer, work filters, FAQ accordion, case-study render both slugs + unknown-slug fallback, form invalid + valid paths (wa.me URL correct), back-to-top, screenshots into `screenshots/`.
Verify: logged evidence for each; fix anything found before proceeding.

### Task 15: Visual refinement pass (creative-director review)

Review all screenshots against spec §4 checklist (premium first impression, hierarchy, spacing consistency, distinctive composition, mobile parity); fix weaknesses (type scale, spacing rhythm, image crops, contrast); re-screenshot changed views.

### Task 16: QA pass 2 + documentation

Re-run task-14 checks; write `research/REFERENCE-RESEARCH.md` (compile from `research/notes/*.md` — accessed-vs-failed honestly), `README.md`, `LAUNCH-CHECKLIST.md`, `ASSET-SOURCES.md` final; final verification report in chat with completed/unverified/needs-your-input/not-done categories.
Verify: all four docs exist; grep for REPLACE markers documented; screenshots folder ≥ 12 files.
