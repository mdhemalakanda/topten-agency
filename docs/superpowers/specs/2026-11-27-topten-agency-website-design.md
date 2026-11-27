# TopTen Agency Website — Design Spec

Date: 2026-11-27 · Status: approved-to-build (user pre-authorized full workflow in the original brief)

## 1. Goal

A complete, premium, bilingual (Bangla-default / English) static agency website that converts Bangladeshi business owners: communicates business value in 30–60 seconds, proves quality with real work, explains the process, and drives WhatsApp/email contact.

**Audience:** Bangladeshi SME owners, retailers, manufacturers, service businesses, startups — non-technical readers. Copy is benefit-led, zero jargon.

**Success criteria:** a business owner lands, understands who we are / what we do / what we delivered / how it works, and trusts the agency enough to start a conversation.

## 2. Honest-content policy (hard rules)

- **Never invent:** clients, project counts, years of experience, testimonials, reviews, certifications, awards, office photos, team bios, pricing, results.
- **Portfolio = the two real builds found in this workspace:** Dhaka Piles Care Center (bilingual clinic website) and Design & Decor (product catalogue / e-commerce-style site). Screenshots come from the actual QA captures of those builds. Presented as agency work; no invented results or fake metrics attached.
- Testimonials section: NOT built (no genuine feedback exists). Replaced by evidence-led presentation (real project walkthroughs, process transparency).
- Contact details are **placeholders visibly marked** with `REPLACE-` comments in `site-content.js` and listed in `LAUNCH-CHECKLIST.md`. No fake phone/email/social.
- Structured data: only what is true (Organization name/url placeholder marked; no reviews/ratings/address).

## 3. Brand & positioning

- **Working name:** "TopTen" (from workspace folder `topten-agency`). Treat as replaceable — it lives in ONE place (`site-content.js` → `brand.name`).
- **Positioning:** a dependable digital partner that makes ordinary businesses look world-class online — business understanding first, technology quietly in the background.
- **Message pillars:** (1) Trust — a professional site makes customers take you seriously; (2) Clarity — plain-language process, no jargon; (3) Proof — real projects shown honestly; (4) Partnership — support after launch, WhatsApp-reachable.
- **Hero message direction:** EN ≈ "A professional website that wins your customers' trust." BN ≈ "আপনার ব্যবসার জন্য এমন ওয়েবসাইট — যা কাস্টমারের আস্থা অর্জন করে" (final copy refined during build; must stay benefit-led, natural Bangla).

## 4. Design direction

**Mood:** quiet-luxury editorial — warm ivory canvas, deep green-tinted ink, deep emerald primary, aged-brass accent used sparingly. Dark hero (over video), dark footer, alternating light sections for rhythm. No SaaS-blue/purple, no generic gradients, no card-grid monotony.

### Color tokens (CSS custom properties, `style.css`)

| Token | Value | Use |
|---|---|---|
| `--clr-ink` | `#101613` | dark section bg, headings on light |
| `--clr-ink-2` | `#1A221E` | raised dark surface / cards on dark |
| `--clr-bg` | `#F7F5F0` | page background (warm ivory) |
| `--clr-surface` | `#FFFFFF` | cards / raised light surfaces |
| `--clr-body` | `#4A544E` | body text on light |
| `--clr-body-dark` | `#C9CFC9` | body text on dark |
| `--clr-primary` | `#0E5A43` | buttons, links, key accents (deep emerald) |
| `--clr-primary-deep` | `#0A4634` | hover state |
| `--clr-primary-soft` | `#E4EEE9` | soft tint fills |
| `--clr-accent` | `#C89E45` | aged brass — small details, one highlighted word, rules. Never body-size text on ivory (contrast) |
| `--clr-border` / `--clr-border-dark` | `rgba(16,22,19,.12)` / `rgba(247,245,240,.14)` | hairlines |

White text on `--clr-primary` ≥ 4.5:1. `--clr-accent` on `--clr-ink` ≥ 4.5:1 for text use.

### Typography

- **EN display:** Space Grotesk 600/700 (self-hosted woff2). **EN body:** Manrope 400–800 (self-hosted). **Bangla (all roles):** Hind Siliguri 300–700 (self-hosted). `font-display: swap`.
- `html[lang="en"]`: display = "Space Grotesk", body = "Manrope", fallback Hind Siliguri. `html[lang="bn"]`: everything Hind Siliguri first. Bangla never gets negative letter-spacing, small-caps, or tight line-height; BN line-height ≥ 1.65 for body, headings ≥ 1.25.
- Fluid scale via `clamp()`; h1 ≈ clamp(2.55rem, 6vw, 4.4rem); section titles clamp(1.85rem, 3.4vw, 2.9rem); measured line lengths (~62ch max prose).

### Layout & imagery

- 1200px container, generous section padding (clamp(72px, 12vw, 130px) vertical), editorial/asymmetric compositions (alternating 7/5 splits, oversized numerals, full-bleed breaks), no repeated identical 3-card grids.
- Project screenshots framed in CSS browser-chrome device mockups; large imagery; hover zoom ≤ 1.04 scale.
- Icons: inline SVG (stroke, 1.5px, consistent 24px grid) — no icon font.

### Motion (one coherent language)

- Scroll reveals: fade + 24px rise, 0.7s `cubic-bezier(0.22,1,0.36,1)`, 80ms stagger via IntersectionObserver, once.
- Hero: staggered headline line entrance + CTA fade; subtle video poster Ken-burns-free (video itself moves).
- Hovers: project image zoom, button fill/arrow slide, nav underline grow.
- Chrome: sticky header solidify on scroll, scroll-progress hairline, back-to-top after 600px.
- **Forbidden:** scroll-jacking, custom cursors, bounce, parallax stacks, counters with invented numbers.
- **Reduced motion:** `prefers-reduced-motion` → all reveals visible instantly, video replaced by poster, smooth-scroll off. **No-JS:** Bangla content fully readable; desktop nav works; noscript notice on JS-rendered areas.

## 5. Information architecture

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | 12 sections per brief (nav, hero, trust strip, services, featured work, why us, process, showcase, FAQ, closing CTA, footer; testimonials intentionally omitted) |
| Services | `services.html` | 7 services in detail, process recap, FAQ subset, CTA |
| Our Work | `work.html` | honest portfolio (2 real projects, large editorial cards), working filters limited to real categories |
| Case Study | `case-study.html?p=<slug>` | data-driven template; both real projects have full case studies |
| About | `about.html` | philosophy, approach, how we work, values — no invented team/history |
| Contact | `contact.html` | WhatsApp-first contact + inquiry form (validate → wa.me / mailto; no fake submit) |

Filters (work page) derive from actual project categories only: Business Website, E-commerce Catalogue, Healthcare, Bilingual, WordPress, Landing Page (only those with ≥1 real project render).

## 6. Content & i18n architecture

**Single source:** `assets/js/site-content.js` defines `window.TOPTEN`:

```
TOPTEN = {
  brand:   { name:{en,bn}, tagline:{en,bn}, description:{en,bn} },
  contact: { email, whatsapp, whatsappDisplay, phoneDisplay, address:{en,bn},
             social:{facebook,instagram,linkedin,youtube} },   // "" hides the link
  i18n:    { en:{key:text}, bn:{key:text} },
  services:[{id, icon, title:{en,bn}, tagline:{en,bn}, problem:{en,bn},
             includes:{en:[],bn:[]}, outcome:{en,bn}}],
  process: [{step, title:{en,bn}, desc:{en,bn}}],
  faq:     [{q:{en,bn}, a:{en,bn}}],
  projects:[{slug, title:{en,bn}, client, industry:{en,bn}, year,
             categories:[], services:{en:[],bn:[]}, summary:{en,bn},
             challenge:{en,bn}, approach:{en,bn}, deliverables:{en:[],bn:[]},
             images:{cover, wide?, desktop:[], mobile:[]}, liveUrl, note:{en,bn}}]
}
```

**Mechanism:** marketing copy sits inline in HTML (Bangla default) with `data-i18n="key"`; dictionaries in `site-content.js` provide `en` and (optional) `bn` overrides. Attributes via `data-i18n-attr="placeholder:key"`. `language.js`: reads `localStorage["tt-lang"]` (default `bn`), sets `document.documentElement.lang`, swaps text/attrs/`<title>`/meta description, toggles `[data-lang-active]`. Switching preserves state across pages (same storage key). JS-rendered content reads `TOPTEN[...]` by current lang.

## 7. Technical architecture

- Pure static: HTML5/CSS3/modern JS + **jQuery 3.7.1** (nav, filters, accordion, form) + **Magnific Popup 1.1.0** (case-study gallery lightbox). Local copies, no CDNs. No AOS/slick (custom ~100-line reveal engine instead). No build step, relative paths, works on any static host and `python3 -m http.server`.
- CSS: `style.css` (tokens → base → components → sections), `responsive.css` (breakpoints 1024/768/560/430/360), `animations.css`.
- JS: `site-content.js`, `language.js`, `navigation.js`, `portfolio.js`, `animations.js`, `main.js` (init, form, accordion, back-to-top, progress).
- Header/footer markup duplicated per page between `<!--#header-->` / `<!--#footer-->` marker comments; QA greps for drift.
- Hero video: `assets/video/hero-desktop.mp4` (1920×1080, 20.6s loop, muted/loop/playsinline, poster `hero-poster.webp`) + `hero-mobile.mp4` via `<source media>`; CSS image fallback + poster shown under video; reduced-motion hides video.
- Assets: WebP portfolio images (from real QA captures), inline SVG icons, favicon SVG + PNG fallback, OG image.

## 8. Accessibility & performance

- Skip link, semantic landmarks, one h1/page, logical heading order, visible `:focus-visible` rings, 44px touch targets, aria-expanded on drawer/accordion, ESC-closes drawer, form labels + inline error text + `aria-invalid`.
- Lazy-load below-fold images (`loading="lazy"`, explicit width/height); hero poster eager; fonts subset woff2 + swap; video ~2.3MB desktop / 0.6MB mobile; no third-party requests at all.

## 9. SEO

Unique per-page Bangla-default `<title>` + meta description (swapped with language), canonical placeholders (`https://REPLACE-DOMAIN/...`), Open Graph + Twitter cards, `sitemap.xml`, `robots.txt`, semantic URLs, internal linking. JSON-LD: minimal `Organization` (name + placeholder url, marked) — no fabricated fields.

## 10. Verification approach (claims = evidence)

Playwright-driven: every page loads with zero console errors and zero failed asset requests; both languages switch everywhere; mobile drawer, filters, accordion, form validation + wa.me composition exercised; screenshots at 1920/1440/768/390/360 widths; no horizontal overflow (`scrollWidth <= clientWidth`); reduced-motion + no-JS spot checks. At least one full visual-refinement pass after first screenshots. Results reported honestly in the final report.

## 11. Deliverables

Working static site · `research/REFERENCE-RESEARCH.md` (from actual subagent notes) · `README.md` (run + edit guides) · `LAUNCH-CHECKLIST.md` · `ASSET-SOURCES.md` · `screenshots/` evidence · final verification report in chat.
