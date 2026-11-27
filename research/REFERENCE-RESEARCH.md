# Reference Research — TopTen Agency Website

Research date: 2026-11-27. Method: live web access via an automated reader + search, conducted by four parallel research passes (one per platform/market). Every entry below lists whether it was **actually accessed**; failed access attempts are recorded honestly and no details were invented for pages that could not be seen. Raw per-platform notes: `research/notes/*.md`.

**Rule kept throughout:** references informed layout, typography, and motion thinking only. Nothing (layouts, assets, branding, code) was copied.

---

## A. ThemeForest — premium agency templates

Accessed: item pages for **Kalium 3** (47.3K sales), **Pofo** (9.7K), **Wavo** (3.7K), **Arolax** (3.6K, 5.0★), **Manon** (3.4K), **Leverage** (2.4K), plus two best-seller ranking pages ("agency" search by sales; Site Templates → Creative by sales). Partial failures (recorded): two webReader errors on themeforest.net; the strict creative-agency subcategory returned zero items. Listing pages gave text/metadata rather than pixel-level screenshots, so visual claims below are limited to what listings described.

**What makes them effective / patterns worth borrowing:**
1. Split-text / staggered animated hero headline (Wavo, Arolax, Leverage) → we used a staggered multi-part hero entrance.
2. Scroll reveals + smooth scrolling as the baseline "feel" → we built a restrained IntersectionObserver reveal engine.
3. Portfolio-first homepages: full-bleed project imagery right after the hero → our featured-work section sits early with large browser-mock previews.
4. Per-project hover personalities (zoom, caption slide) → image zoom ≤1.04 + arrow-slide CTAs.
5. Transparent header over hero that solidifies on scroll → implemented exactly.
6. Dark/light section rhythm as an identity decision → our dark hero/showcase/CTA/footer bands on ivory.
7. Quiet trust modules (small logo/keyword strips) over loud counters → our trust strip states capabilities + working style.
8. Small typographic accents (topline rules, one accent-colored word) over decoration → brass rule in eyebrows; one accent word per headline.

**Anti-patterns observed (avoided):** demo-count inflation, effect overload, default builder styling, stock-photo identity, counters/countdowns everywhere.

## B. Dribbble — agency website shots

Accessed (5 full shot pages + CDN imagery): "Futuristic Digital Agency Website Design" — Dannniel / Marcato Studio; "Creative Digital Agency Website Design – MONUMENT" — Phenomenon Studio (including the designer's own rationale); "Art Digital Agency Website" — Sajon; "Art Digital Agency Website" — Orix Creative (full-length page image); "Digital agency website design | portfolio website design" — Nurun Nabi (a Bangladeshi designer). Image-only (page fetch failed twice, recorded): "Samurai-Themed Digital Agency Website" — Nixtio.

**What makes them effective / patterns:**
1. Poster-scale display type as the hero.
2. Two-voice typography: expressive display + quiet sans/mono micro-labels → our Space Grotesk display + letterspaced uppercase eyebrows (EN) and calm Hind Siliguri for Bangla.
3. Two neutrals + one flat accent discipline → ivory + green-ink + emerald, with brass as the small-dose accent.
4. Sections with one job each, and deliberate visual pauses before final actions → every section has one message; the CTA band gets a breathing pause.
5. Alternating/mirrored asymmetric grids → featured project cards flip alignment; why-us rows alternate.
6. Project cards as artifacts (year meta, tag chips, circular arrow) → our card meta row + chips + arrow button.
7. Numbered index lists with counts → numbered services, numbered process, numbered measures.
8. MONUMENT's own description set the bar we adopted: *"structure and rhythm, not decoration… a visual pause creates breathing room before the final action."*

## C. Behance — agency design systems

Accessed: studio profiles for **Cuberto** and **Halo Lab**; Halo Lab's **"Stay"** case study; four **Abduzeedo** design-system breakdowns of Behance-hosted projects (incl. "Magma" palette system and "Stay"); a Dribbble guidelines shot that exposed Stay's exact palette. **Access failures (recorded, honestly):** behance.net blocks curl (JS cookie challenge) and WebFetch (403); individual `/gallery/` project pages (Magma 196970763, Stay 249142927) failed twice via webReader; Behance search URLs rejected. No project details were fabricated — every observation is sourced from pages actually fetched.

**What makes them effective / patterns:**
1. Two-font systems with strict role separation, plus letter-spaced micro-labels.
2. Neutral warm base + one electric accent (bone-white/charcoal + amber) — closest match to our palette decision.
3. Single-hue 5-step color ramps as tokens → our emerald ramp (primary / deep / soft) + ink pair.
4. Dark charcoal panels as rhythm breaks beside pale blocks → our dark bands.
5. Hairline-rule modular cards; a strict but invisible grid.
6. One identity metaphor repeated across logo, shapes, imagery, motion → our brass "T" mark + brass accents recur (favicon, header mark, eyebrows, chips).
7. Editorial numbered process lists with per-phase deliverables instead of icon-card grids → our 6-step numbered timeline with plain-language descriptions.
8. Case-study skeleton: challenge → phased process → deliverables → single role-attributed note → our case-study template structure.
9. **Trust via verifiable specifics, zero fake testimonials** — we followed this exactly: no invented quotes, no fabricated numbers; proof comes from real walkthroughs of real builds.

## D. Bangladesh market — local agencies

Accessed (9): **Analyzen** (analyzen.com), **Brain Station 23**, **WebAble Digital**, **Kaz Software**, **Dohatec**, **Magnito Digital** (magnitodigital.com), **BJIT**, **Creative Tech Park**, **Bizcope**. Failed (recorded): eOrange (network error), magnito.com.bd (DNS/network; the .com worked), Dcastalia (bot-verification block).

**What local agencies communicate poorly (observed, not assumed):**
1. 100% English-only homepages with agency jargon no SME owner sees themselves in.
2. Trust = client-logo walls + award trophy carousels; almost no outcome-based proof.
3. No process explanation (only 2 of 9 show any working process).
4. No pricing transparency (only 1 of 9 gives any starting figure).
5. Zero Bangla webfonts / Bangla copy anywhere — **Bangla typography is an open lane**.
6. Template sameness: WordPress+Elementor/Wix/Bootstrap anatomy everywhere — slider → counters → logos → awards.

**Opportunities we exploited:**
1. Bangla-first headlines with premium Bangla webfonts + English subheads.
2. A visible 6-step process timeline in owner language.
3. WhatsApp-first contact with a composed-message flow and an explicit reply-time promise.
4. Benefit-led service framing ("win customer trust", "get more orders") over tech taxonomy.
5. Honest portfolio presentation: real builds, no invented results; a visible "portfolio grows with every project" slot instead of filler.
6. Performance as proof: local assets only, WebP, self-hosted fonts, ~0.6MB mobile hero video.
7. This site itself is bilingual — the strongest possible demonstration of the bilingual service we sell.

---

## Synthesis — our design direction and differentiation

**Direction (locked in `docs/superpowers/specs/2026-11-27-topten-agency-website-design.md`):** quiet-luxury editorial — warm ivory canvas, green-tinted ink, deep emerald primary, aged-brass accent used sparingly; Space Grotesk (EN display) + Manrope (EN body) + Hind Siliguri (all Bangla); asymmetric editorial layouts with dark rhythm breaks; one coherent motion language (soft rise + fade, 0.7s, 80ms stagger); artifact-style project presentation.

**Differentiation vs local market:** Bangla-first typography nobody else uses, a process owners can actually read, WhatsApp-first conversion, honest proof instead of logo walls, and a site whose own quality demonstrates the service being sold. Differentiation vs ThemeForest templates: no demo inflation, no effect overload, real content density, one accent discipline.
