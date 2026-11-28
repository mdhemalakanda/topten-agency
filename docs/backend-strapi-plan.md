# Strapi Backend Plan — TopTen Agency Website

Date: 2026-11-28 · Status: approved-to-build (user requested: "create a complete plan for backend by strapi and create complete backend")

## 1. Goal & Constraints

- A real, self-hosted **Strapi** headless CMS backend for the agency site: stores every inquiry
  lead permanently, makes form content dynamic, zero monthly cost.
- **No data loss**: SQLite file database (append-only leads), unique Lead IDs, leads are never
  overwritten or deleted by the API, database file survives restarts (verified by test).
- **Dynamic forms**: the inquiry form's Service and Budget dropdowns are fetched from the backend
  (editable in the Strapi admin panel), with graceful fallback to the built-in lists when the
  backend is unreachable — the static site never breaks.
- Stack: Strapi 5 (open source), SQLite (file-based), plain frontend continues (no frameworks).
- Backend lives in `backend/` inside this project. The static site stays on GitHub Pages; Strapi
  runs on a Node host (local now, VPS later — deployment guide included).

## 2. Architecture

```
Static site (GitHub Pages)          Strapi 5 backend (Node host)
contact.html ──submit──POST JSON──▶ /api/leads  (public create, validated)
      │                                │ append-only SQLite (leads.db)
      └──GET /api/services,            └─ admin panel /admin (leads inbox,
         /api/budget-options (dynamic     status workflow, add Service/
         dropdown content, cached)        BudgetOption rows)
Fallback chain on submit failure:
  Strapi → Google Apps Script (if configured) → WhatsApp/email compose
```

- **Primary submission**: JSON `fetch` to Strapi. Strapi has proper CORS, so the response is
  readable — success is confirmed by HTTP 201 (stronger than the Sheets iframe trick).
- **Fallback chain** keeps every lead: if Strapi fails → Apps Script endpoint (already deployed)
  → if that fails → WhatsApp/email compose panel. The visitor sees an honest status at each step.
- **Dynamic dropdowns**: `GET /api/services` and `GET /api/budget-options` (public read) return
  bilingual entries; the form merges them over its built-in lists (order field controls order).

## 3. Content types

| Type | Fields |
|---|---|
| **Lead** (collection) | name (req, ≤80), company (≤120), email (req email, ≤120), phone (req, ≤24), service (req text, ≤80), budgetSelection (≤40), customBudget (≤12), projectDescription (req text, ≤3000), pageUrl (≤500), referrer (≤500), utmSource/Medium/Campaign (≤120), leadStatus (enum New/Contacted/Qualified/Won/Lost, default **New**), leadId (unique uid, generated server-side), submittedAt (datetime, server-set) |
| **Service** (collection) | titleEn (req), titleBn (req), order (integer, default 0), active (boolean, default true) |
| **BudgetOption** (collection) | label (req — e.g. ৳৫,০০০), value (req — e.g. Custom Budget), order (integer), active (boolean) |

- **Permissions**: public → `create` on Lead + `find` on Service/BudgetOption ONLY.
  Everything else (read/update/delete leads) requires the admin account — leads are private.
- **Server-side guarantees** (lifecycle `beforeCreate` on Lead): server generates `leadId`
  (`TT-<timestamp36>-<rand>`), sets `submittedAt`, honeypot drop, required-field + length +
  email/phone checks, formula-injection prefix for spreadsheet-safe exports, Bengali digits
  normalised in customBudget. Invalid → request rejected (HTTP 400) — never silently lost
  (the client shows the error and keeps values).

## 4. Bootstrap seeding (no data loss, idempotent)

On server start: if `Service`/`BudgetOption` collections are empty, seed the 7 site services and
the 4 budget options (৳৫,০০০ / ৳১৫,০০০ / ৳৩০,০০০ / Custom Budget) so the dynamic form matches the
site from the first boot. Seeding never touches existing rows. Public permissions for Lead-create
and Service/BudgetOption-find are ensured idempotently.

## 5. Frontend changes (assets/js/main.js, site-content.js, contact.html)

- `contact.strapiUrl` setting (default `http://localhost:1337` for the demo; documented for
  production hosting).
- On contact-page load: fetch services/budget options → replace the dropdown entries (keeping the
  optional blank state); on network failure → built-in lists (unchanged behaviour).
- Submit: if Strapi reachable → JSON POST, 201 = success (exact Bangla message), 400 = server
  validation error shown, network fail → try GAS endpoint → try compose. Duplicate-click and
  honeypot logic unchanged.

## 6. Verification plan (all executed, evidence kept)

1. Backend unit-ish: curl POST valid (201 + leadId), invalid email (400), missing required (400),
   Bengali payload intact, honeypot (201 + not stored), custom-budget-without-selection (400),
   public read of leads (403 — private), admin token read (200).
2. **Data-loss proof**: submit 3 leads → restart Strapi → all 3 still returned.
3. Dynamic content: add a Service row via admin → appears in the form dropdown after reload.
4. Frontend e2e (Playwright): dynamic options rendered, successful submission → success message,
   error path, mobile layout.
5. Admin panel: login, leads inbox screenshot, status change works.
6. Full static-suite (`qa/verify.mjs`) still green; live GitHub Pages redeployed.

## 7. Production deployment (documented, not executed)

VPS (any ৳500–1500/mo VPS or a free container host): Node 20+, `npm run build`, SQLite file
persisted on disk (backup = copy `backend/data/`), `strapi start` behind nginx with HTTPS; set
`url`, CORS origins and the site's `contact.strapiUrl` to the public HTTPS endpoint. Include
backup + restore commands. (GitHub Pages cannot host Strapi — the static site stays there and
only the API URL changes.)

## 8. Full-CMS extension (implemented 2026-11-28)

Beyond leads, the whole site's content is now editable in the Strapi admin:

| Content | Type | Drives |
|---|---|---|
| **Site Text** (single type) | repeatable Text Entries `{key, textBn, textEn}` — every string on the site | all headings, hero, sections, buttons, footer, form labels (via the `data-i18n` key system) |
| **Service** (collection) | full bilingual fields: title, tagline, problem, outcome, includes lists, icon, order | home services list, services page, contact dropdown |
| **Project** (collection) | full case-study schema: slug, client, year, live URL, industry/summary/challenge/approach/note (BN+EN), categories + services + deliverables + images (JSON) | home featured work, work grid + filters, case-study pages |
| **FAQ** (collection) | question + answer (BN+EN), order | FAQ accordion (home + services) |
| **Process Step** (collection) | order, title + description (BN+EN) | process timeline (home + services) |
| **Budget Option** (collection) | label, value, order, active | contact form budget dropdown |
| **Lead** (collection) | as before — public create only, status workflow in admin | lead inbox |

Seeding: `qa/generate-seed.mjs` regenerates `backend/src/seed-data.js` from
`assets/js/site-content.js` (single source of truth). Bootstrap seeds all content
only when a collection is empty (or migrates the legacy minimal services) — admin
edits are never overwritten by restarts. Once live, edit content in the ADMIN,
not in the seed file.

Frontend: `assets/js/backend.js` pulls everything from Strapi at page load and
overlays it on the built-in content — if the backend is unreachable the site
ships its built-in content unchanged (never blank). Lead submissions POST JSON
to `/api/leads/submit` (HTTP 201 confirms storage) with the Apps Script +
compose chain still behind it.
