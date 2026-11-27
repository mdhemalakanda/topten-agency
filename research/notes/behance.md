# Behance Research — Agency Website Design & Branding Presentations

Date: 2026-11-27. Purpose: design-system-level inspiration research for a premium Bangladeshi digital agency website. Inspiration only — nothing copied.

Access method (honest record): behance.net blocks curl with a JS cookie challenge (453-byte challenge page) and returns HTTP 403 to WebFetch. The `webReader` fetcher renders Behance successfully for the homepage and studio profile pages, but the heavy individual `/gallery/...` project pages repeatedly failed (HTTP 500 from the reader, 2 attempts each). Per the honesty rule, every project below is documented ONLY from pages actually fetched: Behance studio profiles (project titles, categories, stats, studio self-descriptions), the studios' own case-study pages, and detailed third-party design-system breakdowns (Abduzeedo features that enumerate exact fonts, hex values, breakpoints and tooling of these same Behance projects; a Dribbble shot exposing the exact Stay palette).

## Project 1 — Magma Website Design (Cuberto)

- Title: "Magma Website Design"
- Studio: Cuberto (digital product agency, Alexandria, VA, USA; Behance member since 2008)
- URL: https://www.behance.net/gallery/196970763/Magma-Website-Design
- Accessed successfully? PARTIALLY — the gallery page itself failed twice (reader 500). Documented from: Cuberto's Behance profile (fetched OK — title, "UI/UX" ribbon, 537 appreciations / 6,943 views) + Abduzeedo's design-system breakdown of this exact project (fetched OK, 2026-10-23: https://abduzeedo.com/cuberto-unveils-magma-web-design-interactive-3d-ui).
- Client/context: Magma — Web3 real-estate platform (tokenized "digital twin" buildings) for building owners, asset managers, property operators.

Design system observations:
- Color tokens: a single-hue 5-step blue ramp — obsidian #0F0F17, navy #02268E, cobalt #0A3CCE, bright cobalt #0F4BFD, ice blue #ECF2FF. One ramp carries the whole identity instead of scattered accent colors.
- Typography: one family, Jost — razor-thin Light for headlines, italic accents for emphasis, Variable 3+ weight for body. No second family.
- Layout: scales defined at 1920px desktop / 768px tablet / 375px mobile (shown in the presentation itself).
- Motion/tooling: Blender GLB/GLTF exports wired to GSAP + ScrollTrigger + SmoothScroll on their in-house "Bona" framework; Lottie for explanatory micro-animations; custom WordPress panel for the blog behind the scenes.
- Hero: sculpted cylindrical museum 3D model on an electric royal-blue canvas + live token ticker + a single pill CTA ("Experience Real Estate Agility").
- Scroll narrative: "every scroll step rotates or dissects the structure" — wireframes snap into solid volumes; product sections teach tokenization progressively.
- Identity device: refined "M" monogram inside an orbital ring, doubling as 3D corridor and token emblem; one dedicated breakdown card per product concept (e.g. 60% tokenized Frank Lloyd Wright Museum twin).

What makes it effective: extreme restraint in palette + one family; the 3D asset does the storytelling so copy stays short; the scroll is the presentation.

Patterns worth borrowing: single-hue 5-step color ramp; 3 display sizes from one variable font; pill CTA; "object as protagonist" hero; per-scroll-step product explanation; breakpoints shown as part of the design system.

What to avoid: 3D/WebGL heaviness and a live financial ticker — wrong register and maintenance burden for a services agency; Web3 jargon as copy.

## Project 2 — Zelt Website Design (Cuberto)

- Title: "Zelt Website Design"
- Studio: Cuberto
- URL: https://www.behance.net/gallery/176909627/Zelt-Website-Design
- Accessed successfully? PARTIALLY — direct gallery fetch not attempted to completion (gallery pages fail in reader); documented from Cuberto's Behance profile (fetched OK — 2,715 appreciations / 39,694 views, "UI/UX" ribbon) + Abduzeedo deep-dive (fetched OK, 2026-10-06: https://abduzeedo.com/inside-craft-zelt-web-design-cuberto).
- Client/context: Zelt — HR/IT/payroll platform for startups.

Design system observations:
- Color tokens: warm bone-white canvas #F6F3EF against deep charcoal panels #2F2F2F, with amber button accents. Warm neutral base + one warm accent.
- Typography pairing with strict roles: Noi Grotesk Medium for display headlines; Inter Regular for dense interface data; compact letter-spaced micro-metadata for labels.
- Grid: "responsive modular cards," hairline rules separating every data block, strict underlying grid alignment; multi-column collapses cleanly to single column on mobile.
- Depth strategy: dark-mode cards placed beside pale content blocks — instant depth without a full dark theme.
- Nav: floating pill navigation bar.
- Iconography: custom 3D isometric objects (spiral ring binders, brass coins, puzzle blocks, safe vaults) instead of flat stock icons; playful "team badge stickers" for warmth.
- Motion: six accompanying films in the Behance presentation documenting scroll pacing, pill toggles, kinetic badge transitions; spring-loaded toggles, smooth easing.
- Presentation structure on Behance (from article's figure list): hero → typography specimen + swatches → logo construction grid → tactile 3D library → modular card layout in perspective grid → "challenge overview" editorial spread → branding-statement slide → motion title card.

What makes it effective: the presentation itself is structured like a mini brand book — type specimen, logo grid, component library, challenge statement — which is why it earns 39K+ views; business-tool content made tactile and warm.

Patterns worth borrowing: display-vs-data font pairing (grotesque + Inter); bone-white + charcoal + single amber accent; hairline-rule modular cards; floating pill nav; dark cards as rhythm breaks; letter-spaced micro-labels; custom 3D/icon set as brand asset; case study ordered cover → type → color → logo grid → components → responsive → motion.

What to avoid: commissioning a film library per project; over-tactile skeuomorphic objects that age fast.

## Project 3 — Stay Insurance Brand & Website (HALO LAB)

- Title: "Stay - Insurance Brand & Website"
- Studio: HALO LAB ("design-first agency for B2B and tech", Warsaw, Poland; Behance member since 2010)
- URL: https://www.behance.net/gallery/249142927/Stay-Insurance-Brand-Website
- Accessed successfully? PARTIALLY — gallery page failed twice (reader 500, incl. no-cache retry). Documented from: HALO LAB's Behance profile (fetched OK — 522 appreciations / 6,753 views, "UI/UX"), Halo Lab's own full case study (fetched OK: https://www.halo-lab.com/project/stay), and the companion Dribbble "Stay Brand Guidelines Case Study" shot (fetched OK: https://dribbble.com/shots/27452465) which exposes the exact palette.
- Client/context: Stay (formerly MW Expat) — Munich expat insurance brokerage. Promise: "trust-first."

Design system observations:
- Exact palette (from the guidelines shot): ice #F4F7F8, near-black #100E0E, soft lavender #D0B8F8, warm brown-gray #564E4D, acid lime #E9FF62, mid gray #AEABAF, slate #60707F, olive #B2B658 — i.e., calm neutral base + one acid accent + muted support hues.
- Identity device: speech-bubble motif (open dialogue) → the homepage hero is literally a speech bubble framing the visitor's question.
- Color-as-wayfinding: green / yellow / blue each mark a distinct service area across the site.
- Case-study structure on their site (mirrors the Behance presentation): About (with hard stats: 4,000+ clients, 200+ providers, 109+ verified reviews) → Challenge → Process in numbered phases, each phase ending with a "Deliverables" list (01 Research & creative direction → "3 competitors analyzed, conceptual moodboard"; 02 Logo design → "4 logo concepts, logomark & wordmark"; 03 Brand identity → "color & typography systems, brand kit"; 04 Marketing materials; then Web design: sitemap → UI → calculators; Product: portals → design system & handoff) → Results bullets → named testimonial.
- Tools as content: interactive pension/insurance calculators and public-vs-private comparison tables treated as first-class designed components.
- Design system deliverable: single system covering components, states, spacing, interaction rules + annotated specs; sitemap and user-flow diagrams shown before any UI.
- Team transparency: exactly 1 PM, 1 brand designer, 2 UI/UX, 1 illustrator, 1 motion designer.

What makes it effective: trust communicated structurally — process transparency, counted deliverables, verified third-party reviews — not decorative claims; wayfinding via color reduces perceived complexity of a scary domain (insurance).

Patterns worth borrowing: numbered process phases each closing with a deliverables list; one named, role-attributed client quote; verified-review counters instead of invented testimonials; sitemap/flow diagram as a credibility artifact; speech-bubble (conversation) hero for a services agency; accent-coded service areas; case study ending in "design system & dev-ready handoff."

What to avoid: stock-corporate blue insurance look; burying process (showing only polished screens reads as less trustworthy).

## Project 4 — Think Agency: Digital Agency Branding Identity 2026 (ONY Agency)

- Title: "Digital agency branding identity 2026" for Think Agency
- Studio: ONY Agency
- URL: Behance-sourced feature — https://abduzeedo.com/think-agency-digital-agency-branding-identity-2026 (imagery hosted on mir-s3-cdn-cf.behance.net; direct gallery URL not surfaced)
- Accessed successfully? YES (feature page fetched in full, 2026-04-26).
- Context: repositioning Think Agency from mobile-focused shop to full-scale digital player.

Design system observations:
- One metaphor carries the system: liquid. Core mark = a capsule form shown in three states (blue, amber, translucent) — same shape, changing materiality; "contains photography, distorts it, holds it like liquid in a vessel."
- Palette: signature green survived the rebrand but deepened; deployed as acid cut against black-and-white portrait photography — "it does all the heavy lifting."
- Photography as structure, not illustration: motion-blurred rider bleeding behind a white content card; underwater figure reaching through a frame; white cards float over full-bleed imagery.
- Layout attitude: "eight scattered photos at diagonal angles on the cover — no grid, just controlled drift," contrasted with white card layouts carrying oversized sans-serif type (restraint where content lives).
- Type: oversized sans-serif on white cards; nothing decorative.

What makes it effective: a single conceptual metaphor (liquid) ties logo, photography treatment, layout drift and brand narrative together; the tension between "controlled drift" collage and strict white-card content areas feels premium.

Patterns worth borrowing: brand = one metaphor repeated across logo shape, image treatment and motion; one deepened accent color doing all emphasis work over B&W photography; white content cards floating over full-bleed imagery; "controlled drift" diagonal collage for covers/campaign pages while main pages stay strictly gridded.

What to avoid: metaphors that only live in the logo (must extend to UI); letting collage drift leak into reading surfaces.

## Project 5 — Match Agency Rebrand + Web Design (Match Agency self-rebrand)

- Title: "Match Agency's New Branding and Web Design Approach" (2nd-anniversary self-rebrand)
- Studio: Match Agency (matchagency.io)
- URL: https://abduzeedo.com/match-agencys-new-branding-and-web-design-approach (direct Behance gallery not surfaced)
- Accessed successfully? YES (feature fetched in full, 2024-10-07, with 19 presentation artifact images).
- Context: agency rebranding itself — purest example of an agency communicating its own identity.

Design system observations:
- Palette: strict black-and-white monochrome. Rationale stated: stark contrast keeps elements "sharp and distinct" and signals confidence in minimalism.
- Typography: "beautiful, clear fonts" as the central identity element; form follows function; effortless content navigation.
- Grid: an explicit grid system described as "an invisible guide that brings order," tuned per device ("subtle yet impactful... seamless across devices").
- Logo: a self-described "brutalist symbol" — geometrically simple, raw, direct; "geometrically simple symbols communicate trust and professionalism without overwhelming."
- Web: clean lines, generous negative space, functional elements; consistency extended to print collateral (business cards, brochures) so online and offline touchpoints match.

What makes it effective: the agency treats restraint itself as the brand statement; one geometric symbol + monochrome + visible grid = instant credibility with zero decoration.

Patterns worth borrowing: monochrome base as a deliberate trust device; "brutalist" simple geometric mark; grid explicitly designed and then kept invisible; identical design language across print and web touchpoints.

What to avoid: monochrome with no single accent can flatten hierarchy on a long marketing site (Match pairs it with an unusually strong grid; weaker sites just look gray).

## Cross-cutting findings

How premium agencies present trust/credibility without fake testimonials:
- One real, fully attributed quote (name + role + company + photo) instead of many anonymous ones (Halo Lab: Oleksii Didenko, Digital Transformation Lead at Stay).
- Verifiable counters: "109+ verified reviews on ProvenExpert and Google," "4,000+ clients served," "200+ providers."
- Process transparency with counted deliverables ("3 competitors analyzed," "4 logo concepts") — specificity reads as honesty.
- Team composition listed per project (roles + headcount).
- Platform-native proof: Best of Behance ribbon, view/appreciation counts, "Verified on LinkedIn" badge, member-since year (2008/2010), marquee client mentions (Corel & Oppo).
- A philosophy line instead of praise: Cuberto — "We don't do cookie-cutter solutions... no short cuts or simplifications." Halo Lab — "We're Creating Stars in the Digital Universe."
- Explicit availability status + one clear inquiry channel + "Book a call" CTA.

Services presentation (from fetched Behance profiles): short arrow/semicolon lists, max 4 lines — Halo Lab: "→ Logo and Branding; → Web & Mobile Design; → UI/UX Design; → Webflow Development." Both studios put services directly on the profile above the work grid.

Behance presentation skeleton shared by the successful projects (reconstructable from figure sequences): cover → hero shot → typography specimen + swatches → logo construction grid → component/card system → responsive breakpoint strip (1920/768/375) → motion/tech credits. This is the structure that accumulates tens of thousands of views.

Typical homepage composition implied by the case studies: metaphor-object hero + single pill CTA → scroll-driven story of what the agency/product does → modular feature/service cards separated by hairline rules → one dark full-bleed rhythm-break section → interactive tools/calculators or proof numbers → single attributed testimonial → final CTA band ("Ready to discuss your project? ... BOOK A CALL") with related-case tiles adjacent.

## Synthesis — strongest patterns and recommended direction

Strongest patterns (design-system level):
1. Two-font system with strict roles: one expressive grotesque for display, Inter (or similar) for body/data — plus letter-spaced micro-labels.
2. Neutral warm base + one electric accent (bone-white/charcoal + amber; ice + acid lime) — or a strict monochrome with a single deepened green. Never more than one accent doing real work.
3. A 5-step single-hue tonal ramp as the color token system (obsidian → ice), instead of unrelated brand colors.
4. Dark panels as rhythm breaks beside pale blocks — depth without a full dark mode.
5. Hairline rules + modular cards as the structural language; the grid stays invisible but strict.
6. One identity metaphor (liquid capsule / speech bubble / orbital monogram) repeated through logo, shapes, imagery and motion.
7. Editorial numbered services/process list with per-phase deliverables instead of generic icon-card grids.
8. Case-study structure: Challenge → phased Process (each phase ends in named deliverables) → Results bullets → one attributed quote; presentation order: type specimen → color → logo grid → components → responsive strip.
9. Trust via verifiable specifics: verified-review counters, hard stats, real attribution, team roster, availability status.
10. Motion with purpose: scroll-pinned storytelling, spring toggles, custom 3D/icon set as brand assets — documented as part of the design system.
11. Breakpoints (1920/768/375) shown as a design-system artifact.
12. Pill-shaped nav/CTA geometry as a recurring motif tying UI to the logo shape.

Recommended direction for a premium Bangladeshi digital agency site: adopt the HALO LAB trust architecture (numbered process with deliverables, verified counters, one attributed quote, sitemap-as-artifact) inside a Cuberto-grade surface system (warm bone-white base, charcoal rhythm-break sections, one acid accent, grotesque display + Inter body, hairline modular cards, floating pill nav, strict 12-col grid). Pick ONE ownable metaphor rooted in the agency's actual story and let it drive the mark, section motifs and micro-interactions. Present services as an editorial numbered list; present work as challenge→process→results case studies ending in "design system + dev-ready handoff." Skip WebGL/3D-heavy hero and fake testimonial walls entirely — restraint, specificity and verified proof are the premium signals.
