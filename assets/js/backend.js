/* TOPTEN backend bridge — pulls live content from Strapi and overlays it on
 * the built-in content. Any fetch failure keeps the built-in content: the site
 * never goes blank. Requires: site-content.js, portfolio.js (renderAll).
 * Loaded on every page BEFORE the boot (defer order in HTML). */
(function () {
  "use strict";

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function parseJson(s, fallback) {
    try { return JSON.parse(s); } catch (e) { return fallback; }
  }

  async function apply(base) {
    base = base.replace(/\/+$/, "");
    var out = { changed: false, texts: 0, services: 0, projects: 0, faqs: 0, process: 0, budgets: 0 };
    var T = function () { return window.TOPTEN; };

    /* 1. Site Text — overrides for every editable string, both languages */
    try {
      var r = await fetch(base + "/api/site-text?populate[entries]=true&pagination[pageSize]=1000", { cache: "no-store" });
      if (r.ok) {
        var d = await r.json();
        var entries = ((d.data || {}).entries) || [];
        entries.forEach(function (e) {
          if (!e.key) return;
          if (e.textEn) window.TOPTEN.i18n.en[e.key] = e.textEn;
          if (e.textBn) window.TOPTEN.i18n.bn[e.key] = e.textBn;
          out.texts++;
        });
      }
    } catch (e) { /* keep built-ins */ }

    /* 2. Services — full bilingual content in the built-in shape */
    try {
      var q = new URLSearchParams({ sort: "order:asc", "filters[active][$eq]": "true", "pagination[pageSize]": "50" });
      var r = await fetch(base + "/api/services?" + q.toString(), { cache: "no-store" });
      if (r.ok) {
        var list = ((await r.json()).data || []);
        if (list.length) {
          window.TOPTEN.services = list.map(function (s) {
            return {
              id: s.icon || String(s.id),
              icon: s.icon || "globe",
              title: { en: s.titleEn || "", bn: s.titleBn || "" },
              tagline: { en: s.taglineEn || "", bn: s.taglineBn || "" },
              problem: { en: s.problemEn || "", bn: s.problemBn || "" },
              includes: { en: parseJson(s.includesEn, []), bn: parseJson(s.includesBn, []) },
              outcome: { en: s.outcomeEn || "", bn: s.outcomeBn || "" }
            };
          });
          out.services = window.TOPTEN.services.length;
        }
      }
    } catch (e) { /* keep built-ins */ }

    /* 3. Budget options */
    try {
      var q = new URLSearchParams({ sort: "order:asc", "filters[active][$eq]": "true", "pagination[pageSize]": "50" });
      var r = await fetch(base + "/api/budget-options?" + q.toString(), { cache: "no-store" });
      if (r.ok) {
        var list = ((await r.json()).data || []);
        if (list.length) {
          window.TOPTEN.budgetOptions = list.map(function (b) { return { label: b.label, value: b.value }; });
          out.budgets = list.length;
          var bud = document.getElementById("f-budget");
          if (bud) {
            var keep = bud.selectedIndex || 0;
            bud.innerHTML = '<option value="" data-i18n="f.budgetPick">এখনো ঠিক করিনি</option>' +
              list.map(function (b) {
                return '<option value="' + esc(b.value) + '">' + esc(b.label) + "</option>";
              }).join("");
            if (keep && keep < bud.options.length) bud.selectedIndex = keep;
          }
        }
      }
    } catch (e) { /* keep built-ins */ }

    /* 4. FAQs, process steps — built-in shapes */
    try {
      var q = new URLSearchParams({ sort: "order:asc", "pagination[pageSize]": "50" });
      var r = await fetch(base + "/api/faqs?" + q.toString(), { cache: "no-store" });
      if (r.ok) {
        var list = ((await r.json()).data || []);
        if (list.length) {
          window.TOPTEN.faq = list.map(function (f) {
            return { q: { en: f.questionEn || "", bn: f.questionBn || "" }, a: { en: f.answerEn || "", bn: f.answerBn || "" } };
          });
          out.faqs = window.TOPTEN.faq.length;
        }
      }
    } catch (e) { /* keep built-ins */ }
    try {
      var q = new URLSearchParams({ sort: "order:asc", "pagination[pageSize]": "50" });
      var r = await fetch(base + "/api/process-steps?" + q.toString(), { cache: "no-store" });
      if (r.ok) {
        var list = ((await r.json()).data || []);
        if (list.length) {
          window.TOPTEN.process = list.map(function (p) {
            return { title: { en: p.titleEn || "", bn: p.titleBn || "" }, desc: { en: p.descEn || "", bn: p.descBn || "" } };
          });
          out.process = window.TOPTEN.process.length;
        }
      }
    } catch (e) { /* keep built-ins */ }

    /* 5. Projects — full project nodes (cards link to liveUrl) */
    try {
      var q = new URLSearchParams({ sort: "order:asc", "pagination[pageSize]": "50" });
      var r = await fetch(base + "/api/projects?" + q.toString(), { cache: "no-store" });
      if (r.ok) {
        var list = ((await r.json()).data || []);
        if (list.length) {
          window.TOPTEN.projects = list.map(function (p) {
            var images = parseJson(p.images, {});
            var uploadedCover = p.coverImage && p.coverImage.url ? base + p.coverImage.url : "";
            var uploadedGallery = (p.galleryImages || []).map(function (g) { return g.url ? base + g.url : ""; }).filter(Boolean);
            return {
              slug: p.slug,
              client: p.client || "",
              year: p.year || "",
              liveUrl: p.liveUrl || "",
              categories: parseJson(p.categories, []),
              title: { en: p.titleEn || "", bn: p.titleBn || "" },
              industry: { en: p.industryEn || "", bn: p.industryBn || "" },
              summary: { en: p.summaryEn || "", bn: p.summaryBn || "" },
              challenge: { en: p.challengeEn || "", bn: p.challengeBn || "" },
              approach: { en: p.approachEn || "", bn: p.approachBn || "" },
              note: { en: p.noteEn || "", bn: p.noteBn || "" },
              services: { en: parseJson(p.servicesEn, []), bn: parseJson(p.servicesBn, []) },
              deliverables: { en: parseJson(p.deliverablesEn, []), bn: parseJson(p.deliverablesBn, []) },
              images: {
                cover: uploadedCover || images.cover || "",
                desktop: uploadedGallery.length ? uploadedGallery : (images.desktop || []),
                mobile: uploadedGallery.length && images.mobile ? images.mobile : (images.mobile || [])
              }
            };
          });
          out.projects = window.TOPTEN.projects.length;
        }
      }
    } catch (e) { /* keep built-ins */ }

    /* 6. refresh all rendered views from the updated data */
    if (window.TOPTENPortfolio && window.TOPTENPortfolio.renderAll) window.TOPTENPortfolio.renderAll();
    if (window.TOPTENLang) window.TOPTENLang.apply(window.TOPTENLang.get());
    return out;
  }

  window.TOPTENBackend = { apply: apply };
})();
