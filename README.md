# TopTen Agency Website

A complete, bilingual (Bangla-default / English) static agency website built for a Bangladeshi digital agency whose clients are ordinary business owners. HTML + CSS + jQuery only — no frameworks, no backend, no build step.

## Run locally

```bash
cd topten-agency
python3 -m http.server 8080
# open http://localhost:8080
```

Any static file server works (`npx serve`, nginx, cPanel static hosting…). Pages also open directly from `file://` (classic scripts, relative paths).

## Project structure

```
index.html               Home (hero video, services, featured work, why us, process, showcase, FAQ, CTA)
services.html            7 services in business-benefit language, process recap
work.html                Portfolio with working filters (real categories only)
case-study.html          Data-driven case-study template (?p=<slug>; both real projects included)
about.html               Agency profile, philosophy, principles
contact.html             WhatsApp-first contact + inquiry form (validates → wa.me / mailto)
assets/
  css/style.css          Design system: tokens → base → components → sections
  css/animations.css     Reveal engine, hero entrance, reduced-motion handling
  css/responsive.css     Breakpoints 1024/768/560/430/360 + touch targets
  js/site-content.js     ⭐ EVERYTHING editable lives here (see below)
  js/language.js         Language engine (BN default, persisted, swaps text/attrs/title/meta)
  js/navigation.js       Sticky header, mobile drawer, active states
  js/portfolio.js        Renderers: services, process, FAQ, project cards, work grid, case study
  js/animations.js       IntersectionObserver reveals
  js/main.js             Boot, contact fill, scroll progress, back-to-top, accordion, inquiry form
  fonts/fonts.css        Self-hosted Bricolage Grotesque / Anek Bangla / Inter / Noto Sans Bengali (all OFL)
  images/portfolio/      WebP screenshots of the two real builds
  video/                 Hero video loops + poster (Mixkit license, see ASSET-SOURCES.md)
  vendor/                jQuery 3.7.1 + Magnific Popup 1.1.0 (local copies, no CDN)
research/                Reference research + raw notes
qa/verify.mjs            Static integrity test suite (see below)
screenshots/             Browser evidence from the QA passes
```

## ⭐ Editing content — one file

**`assets/js/site-content.js` holds everything**: brand name/tagline, contact details, all 7 services, the 6 process steps, 8 FAQs, both portfolio projects (with full case-study text), and both language dictionaries.

| I want to… | Do this |
|---|---|
| Change the agency name | Edit `brand.name` (`{en, bn}`) — header, footer, and page titles follow. The favicon mark is `assets/icons/favicon.svg` (replace with the final logo, then update the header/footer inline SVGs to match). |
| Update contact info | Edit `contact` (replace the `⚠ REPLACE` placeholders). WhatsApp must be digits-only international format (`8801712345678`). Empty `social` URLs hide their icons automatically. |
| Add a service | Append an object to `services` (all fields bilingual). It appears on the home list, services page, and contact form automatically. |
| Add a project | Append to `projects` with a unique `slug`, real screenshots in `assets/images/portfolio/`, and honest text. It appears on the work grid, home (first 2 shown), and gets a case study at `case-study.html?p=<slug>` automatically. |
| Replace screenshots | Drop WebP files into `assets/images/portfolio/` and point the project's `images` paths at them. Cover: ~1600×1000. Mobile: ~720 wide phone-aspect crop. |
| Change the hero video | Replace `assets/video/hero-*.mp4` + `hero-poster.webp` (keep names, or update the `<video>` sources in `index.html`). License notes go in ASSET-SOURCES.md. |
| Change colors/typography | Tokens at the top of `assets/css/style.css` (`:root`). No hexes are used elsewhere. Fonts live in `assets/fonts/`. |
| Update either language | Edit the same object's `en`/`bn` values — UI strings are in `i18n.en` / `i18n.bn`. The inline Bangla text in HTML is only the no-JS fallback; the dictionaries are the source of truth once JS runs. |

**After editing, run the integrity suite:**

```bash
node qa/verify.mjs all
```

It checks content shape, bilingual coverage (every `{en,bn}` complete), image existence, broken local links, duplicate ids, missing alt texts, CSS/JS integrity, i18n key coverage, and header-markup drift across pages. Exit 1 = something broke.

## How the pages work

- **Language:** Bangla is the default (`<html lang="bn">`, inline Bangla text). English (and Bangla overrides) come from the dictionaries; the choice persists in `localStorage` and re-applies on every page. `<title>` and meta description swap too.
- **Rendered blocks:** services list/details, process, FAQ, project cards, work grid and case studies render from `site-content.js`. Without JavaScript, those areas show a noscript notice; all core marketing copy (hero, why-us, CTA, about, contact info) is static Bangla and fully readable.
- **Contact form:** validates (name/email/phone/service/message + conditional custom budget), then either
  (a) **submits the lead to your Google Sheet** via the Google Apps Script backend — when
  `contact.leadEndpoint` is set (see `google-apps-script/README.md` for the free 5-minute setup),
  or (b) falls back to composing a ready message for `wa.me`/`mailto` while the backend is not
  connected. Nothing is stored server-side in mode (b); the success message only appears in mode (a)
  after the backend confirms the row was saved.
- **Backend (optional, for real lead storage + dynamic form content):** Strapi 5, self-hosted in
  `backend/` — see `docs/backend-strapi-plan.md`. Run with `npm run develop` (admin panel at
  `/admin`): view leads in an inbox with status workflow, edit Services and Budget Options that
  the form dropdowns fetch live (`contact.strapiUrl`), with built-in fallback lists when the
  backend is off. SQLite file database — backup by copying `backend/data/`.
- **Case studies:** one template (`case-study.html`), project chosen by `?p=slug`. Unknown slugs fall back to the first project.

## Quality built in

- Accessibility: skip link, focus-visible rings, aria-expanded/aria-pressed/aria-current, 44px touch targets, reduced-motion support (reveals instant, video → poster), Bangla-safe typography (no letter-spacing/italic games on Bangla).
- Performance: zero third-party requests, self-hosted subset woff2 fonts, WebP images with explicit dimensions, lazy-loading below the fold, hero video 2.3MB desktop / 0.6MB mobile with poster fallback.
- SEO: per-page bilingual titles/descriptions, canonical + OG/Twitter tags (domain is a `REPLACE-DOMAIN` placeholder), sitemap.xml, robots.txt, semantic headings, descriptive alts. JSON-LD contains only true facts.
- Honest content: no invented clients, numbers, testimonials, or credentials. Placeholders are marked `⚠ REPLACE` and listed in `LAUNCH-CHECKLIST.md`.
