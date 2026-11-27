# Launch Checklist

Everything that must be completed before this site goes live. Split by who does it:
**[DONE]** = implemented and verified in the build · **[YOU]** = requires your information/assets · **[LATER]** = optional, decided at launch.

## 1. Identity & brand

- [ ] **[YOU]** Official agency name — currently the working name "টপটেন / TopTen" (from the workspace folder). Edit `brand.name` in `assets/js/site-content.js`.
- [ ] **[YOU]** Final logo — currently an original temporary "T" mark (`assets/icons/favicon.svg` + the inline SVG in the header/footer/drawer of every page). Replace all three inline SVGs or swap in an `<img>` logo, and generate PNG favicon sizes (32/180) from the final mark.
- [ ] **[YOU]** Tagline review — `brand.tagline` ("ডিজিটাল এজেন্সি / Digital Agency") is a safe default; confirm you like it.

## 2. Contact & presence — all placeholders, all `⚠ REPLACE` in `assets/js/site-content.js`

- [ ] **[YOU]** WhatsApp number — currently `8801000000000` (display: `+880 1XX-XXXXXXX`). Digits-only international format for `contact.whatsapp`; human-readable form for `contact.whatsappDisplay` (both languages).
- [ ] **[YOU]** Email — currently `hello@topten.example` (`.example` is a reserved placeholder domain, deliberately undeliverable).
- [ ] **[YOU]** Public address — `contact.address` is empty; the footer row auto-hides while empty. Add it only when you want it public.
- [ ] **[YOU]** Social links — all four (`facebook/instagram/linkedin/youtube`) empty; icons auto-hide while empty. Only fill the ones you actually maintain.
- [ ] **[YOU]** Confirm the reply-time promise ("সাধারণত এক কর্মদিবসের মধ্যে উত্তর দিই" / "usually reply within one working day") matches your real practice — it is a service commitment, editable in `i18n` key `ct.reply`.

## 3. Content approvals

- [ ] **[YOU]** Proofread all Bangla copy (`i18n.bn` + the inline HTML fallbacks) — written to read naturally for business owners, but it should carry your voice.
- [ ] **[YOU]** Proofread English copy (`i18n.en`).
- [ ] **[DONE]** Portfolio = only the two real builds (Dhaka Piles Care Center, Design & Decor) — no invented projects, results, or clients anywhere.
- [ ] **[YOU]** If either client objects to being showcased, remove that project from `projects` (the work grid, home showcase, case study, and sitemap entry all derive from that array).
- [ ] **[YOU]** Services list — 7 services are offered based on the workspace evidence; remove/edit any you don't actually deliver.
- [ ] **[LATER]** Pricing — intentionally not shown (no invented figures). If you want transparent pricing later, add a services-page section; write real figures only.

## 4. Assets & licensing

- [ ] **[DONE]** Hero video: Mixkit ID 231 under the Mixkit Stock Video Free License (free, commercial use, no attribution) — documented in `ASSET-SOURCES.md`.
- [ ] **[LATER]** If you prefer Bangladeshi footage (your office, your team, Dhaka b-roll), replace `assets/video/hero-*.mp4` + poster and update `ASSET-SOURCES.md`. Any commissioned footage must come with written usage rights.
- [ ] **[DONE]** Fonts: Hind Siliguri, Manrope, Space Grotesk — all SIL OFL, self-hosted.
- [ ] **[DONE]** Portfolio images: screenshots of the agency's own builds (provenance in `ASSET-SOURCES.md`).

## 5. Technical / SEO

- [ ] **[YOU]** Domain — replace **every** `REPLACE-DOMAIN` occurrence: canonical + OG URLs in all 6 HTML heads, `sitemap.xml`, `robots.txt`. `grep -rn "REPLACE-DOMAIN" .` finds them all.
- [ ] **[DONE]** sitemap.xml + robots.txt exist (with the placeholder domain).
- [ ] **[DONE]** Per-page titles/descriptions in both languages, Open Graph + Twitter cards, JSON-LD Organization (name + placeholder URL only — nothing fabricated).
- [ ] **[YOU]** OG image — currently a hero-video frame crop (`assets/images/brand/og-image.jpg`, 1200×630). Replace with branded artwork when the final logo exists.
- [ ] **[LATER]** After launch: submit the sitemap in Google Search Console; add analytics only if you want them (none are bundled).

## 6. Lead backend (Google Sheets — ৳0/month)

- [x] **[DONE]** Apps Script backend written and unit-tested (`google-apps-script/Code.gs`, 31 assertions incl. Bengali text, formula-injection guard, honeypot, no-overwrite).
- [ ] **[YOU]** Activate it (~5 min, exact steps in `google-apps-script/README.md`): create the Sheet → paste `Code.gs` → set `NOTIFY_EMAIL` → Deploy → paste the Web App URL into `contact.leadEndpoint` in `site-content.js`. A sheet (`1l8h3z76DAzE3iaf8ByBAbarz0tdArowKHkECVQzS-kg`) was already created during development.
- [ ] **[YOU]** The deployed web app needs a **one-time authorization click**: open the Web App URL while logged in → "Authorization needed" → **Review Permissions → Advanced → Go to TopTen Lead Backend (unsafe) → Continue → Allow** (Google shows the "unverified app" warning because this is your own private script). Until this click, visitors' submissions would fail — the site is shipped in fallback mode for exactly this reason.
- [x] **[DONE]** Frontend tested end-to-end against a faithful mock backend (success, custom budget, honeypot, duplicate clicks, error path); backend logic verified with 31 mocked-service assertions.

## 6b. Live chat (Tawk.to)

- [x] **[DONE]** Official widget code installed on all 6 pages (property `6b09bac23166623cfd6868cb`, widget `1k8f032bl`), bottom-right, back-to-top button auto-repositioned to avoid overlap.
- [ ] **[YOU]** In your Tawk.to dashboard: set the widget name ("Live Chat & Support"), the welcome message, and your online/offline schedule. Send yourself one test chat and confirm it reaches your inbox.

## 6c. Backend (Strapi — real lead storage + dynamic form content)

- [x] **[DONE]** Strapi 5 project scaffolded in `backend/` (SQLite file DB, free), content types built: Lead (16 fields incl. Lead ID, status workflow, UTM), Service + Budget Option (dynamic dropdown content), server-side validation, honeypot, formula-injection guard, public create-only permissions (leads stay private), idempotent seeding of the 7 services + 4 budget options.
- [x] **[DONE]** Data-loss proof: leads survive a server restart (append-only DB file at `backend/data/leads.db`; backup = copy that file).
- [ ] **[YOU]** Run it locally: `cd backend && npm run develop` → open `http://localhost:1337/admin` → create your admin account (first visit) → Content Manager → **Lead Collection** = your inbox; **Service** / **Budget Option** = the dropdown content.
- [ ] **[YOU]** For production hosting (a small VPS — GitHub Pages can't host Strapi): see the deployment section at the end of `docs/backend-strapi-plan.md`, then set `contact.strapiUrl` in `site-content.js` to the hosted HTTPS URL and push. Local demo already works with the default `http://localhost:1337`.

## 7. Pre-launch verification

- [ ] **[DONE]** `node qa/verify.mjs all` passes (content shape, bilingual coverage, assets, links, i18n coverage, header drift).
- [ ] **[DONE]** Browser QA evidence in `screenshots/` + the verification report: zero console errors, zero failed requests, both languages, mobile sweep at 360px, reduced-motion, form paths, filters, drawer.
- [ ] **[YOU]** Final content approval — read every page once in both languages on a real phone before going live.
