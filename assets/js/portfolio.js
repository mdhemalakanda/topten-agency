/* TOPTEN renderers — services, process, FAQ, projects, work grid, case study.
 * Everything renders from window.TOPTEN and re-renders on 'langchange'.
 * Uses jQuery. Public: TOPTENPortfolio.init(root?) — scans [data-render] blocks.
 */
(function ($) {
  "use strict";

  var L = function (obj) { return window.TOPTENLang.L(obj); };
  var tr = function (key) { return window.TOPTEN.i18n[window.TOPTENLang.get()][key] || ""; };

  var ICONS = {
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>',
    layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M3 9.5h18M9.5 9.5V21"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.9-3M4 13a8 8 0 0 0 14.9 3"/><path d="M20 4v4h-4M4 20v-4h4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7.5 3v5.3c0 4.6-3.2 8.2-7.5 9.7-4.3-1.5-7.5-5.1-7.5-9.7V6L12 3Z"/><path d="M9 12l2 2 4-4.5"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15c-2 0-3-1-3-3 0-3.5 1.5-7 3-9 1.5 2 3 5.5 3 9 0 2-1 3-3 3Z"/><path d="M9 12l-3.5 2L7 18l2-.8M15 12l3.5 2L17 18l-2-.8M12 15v3.5"/><circle cx="12" cy="9" r="1.1"/></svg>',
    lang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h10M8 3v2M11 5c-1 4-4 7-7 9M6 8c1.5 3 4 5.5 7 7"/><path d="M13 21l4-9 4 9M14.5 17.5h5"/></svg>',
    tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5L19.5 7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13.5 5.5 20 12l-6.5 6.5"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.2-3.4-.7-2.9-1.2-4.8-4.1-4.9-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.2 1-2.5c.2-.3.5-.4.7-.4h.5c.2 0 .4-.1.6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.8 1.7.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4.1.2.1.8-.3 1.9Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>'
  };

  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* bare filenames resolve into the portfolio folder; absolute or /uploads
   * paths (Strapi media) are used as-is */
  var mediaSrc = function (pathOrUrl) {
    if (!pathOrUrl) return "";
    if (/^(https?:)?\/\//i.test(pathOrUrl) || pathOrUrl.charAt(0) === "/") return pathOrUrl;
    return "assets/images/portfolio/" + pathOrUrl;
  };

  /* ── renderers ─────────────────────────────────────────────── */

  function renderServiceList(el) {
    var T = window.TOPTEN;
    el.innerHTML = T.services.map(function (s, i) {
      return '<a class="service-row" href="services.html#svc-' + s.id + '" data-reveal data-reveal-delay="' + i * 70 + '">' +
        '<span class="idx" aria-hidden="true">' + String(i + 1).padStart(2, "0") + "</span>" +
        "<div><h3>" + esc(L(s.title)) + "</h3><p>" + esc(L(s.tagline)) + "</p></div>" +
        '<span class="go" aria-hidden="true">' + ICONS.arrow + "</span></a>";
    }).join("");
    refreshReveals(el);
  }

  function renderServiceDetails(el) {
    var T = window.TOPTEN;
    el.innerHTML = T.services.map(function (s, i) {
      return '<article class="service-detail" id="svc-' + s.id + '">' +
        '<div class="sticky"><span class="idx-badge">' + String(i + 1).padStart(2, "0") + " / " + String(T.services.length).padStart(2, "0") + "</span>" +
        '<h3 data-reveal="left">' + ICONS[s.icon].replace("<svg ", '<svg class="ico" style="color:var(--clr-accent)" width="26" height="26" ') + " " + esc(L(s.title)) + "</h3>" +
        '<p class="tagline" data-reveal="left" data-reveal-delay="80">' + esc(L(s.tagline)) + "</p></div>" +
        '<div data-reveal="right">' +
        '<h4 style="font-size:0.95rem;margin-bottom:0.8rem">' + esc(tr("sp.problem")) + "</h4>" +
        "<p>" + esc(L(s.problem)) + "</p>" +
        '<h4 style="font-size:0.95rem;margin:1.6rem 0 0.9rem">' + esc(tr("sp.includes")) + "</h4>" +
        '<ul class="includes">' + L(s.includes).map(function (x) {
          return '<li><span class="tick">' + ICONS.tick + "</span>" + esc(x) + "</li>";
        }).join("") + "</ul>" +
        '<div class="service-outcome"><strong>' + esc(tr("sp.outcome")) + ":</strong> " + esc(L(s.outcome)) + "</div>" +
        '<p style="margin-top:1.5rem"><a class="text-link" href="contact.html">' + esc(tr("sp.detailCta")) + " " + ICONS.arrow + "</a></p>" +
        "</div></article>";
    }).join("");
    refreshReveals(el);
  }

  function renderProcess(el) {
    var T = window.TOPTEN;
    el.innerHTML = '<ol class="steps" role="list">' + T.process.map(function (p, i) {
      return '<li class="step" data-reveal data-reveal-delay="' + i * 60 + '">' +
        '<span class="marker" aria-hidden="true">' + (i + 1) + "</span>" +
        "<h3>" + esc(L(p.title)) + "</h3><p>" + esc(L(p.desc)) + "</p></li>";
    }).join("") + "</ol>";
    refreshReveals(el);
  }

  function renderFaq(el) {
    var T = window.TOPTEN;
    el.innerHTML = T.faq.map(function (f, i) {
      return '<div class="acc-item" data-reveal data-reveal-delay="' + Math.min(i * 50, 200) + '">' +
        '<button class="acc-btn" type="button" aria-expanded="false" aria-controls="faq-' + i + '"><span>' + esc(L(f.q)) + '</span><span class="plus" aria-hidden="true"></span></button>' +
        '<div class="acc-panel" id="faq-' + i + '" role="region"><p>' + esc(L(f.a)) + "</p></div></div>";
    }).join("");
    refreshReveals(el);
  }

  function catLabel(id) {
    var c = window.TOPTEN.categories.filter(function (x) { return x.id === id; })[0];
    return c ? L(c.label) : id;
  }

  function projectCard(p, i, flip) {
    var T = window.TOPTEN;
    var url = "case-study.html?p=" + p.slug;
    return '<article class="proj-card' + (flip ? " proj-card--flip" : "") + '" data-categories="' + p.categories.join(" ") + '" data-reveal>' +
      '<div class="proj-media" data-reveal="zoom">' +
      '<div class="browser-mock"><div class="mock-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="url">' + esc(p.liveUrl || p.slug + ".demo") + "</span></div>" +
      '<div class="mock-body"><img src="' + mediaSrc(p.images.cover) + '" alt="' + esc(L(p.title)) + " — " + esc(p.client) + '" width="1600" height="1000" loading="lazy"></div></div></div>' +
      "<div><div class='proj-meta'><span class='year'>" + esc(p.year) + "</span><span>" + esc(p.client) + "</span><span>" + esc(L(p.industry)) + "</span></div>" +
      "<h3>" + esc(L(p.title)) + "</h3>" +
      '<p class="proj-summary">' + esc(L(p.summary)) + "</p>" +
      '<div class="chips">' + p.categories.map(function (c) { return '<span class="chip">' + esc(catLabel(c)) + "</span>"; }).join("") + "</div>" +
      '<div class="proj-actions"><a class="btn btn--solid" href="' + url + '">' + esc(tr("wf.viewCase")) +
      '<span class="btn-icon" aria-hidden="true">' + ICONS.arrow + "</span></a>" +
      (p.liveUrl ? ' <a class="btn btn--ghost" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener" title="' + esc(p.liveUrl) + '">' + esc(tr("wf.viewLive")) +
        '<span class="btn-icon" aria-hidden="true">' + ICONS.external + "</span></a>" : "") +
      "</div></div></article>";
  }

  function renderFeatured(el) {
    var T = window.TOPTEN;
    var order = T.featuredOrder || [];
    var list = order.length
      ? order.map(function (slug) {
          return T.projects.filter(function (p) { return p.slug === slug; })[0];
        }).filter(Boolean)
      : T.projects;
    el.innerHTML = list.slice(0, 4).map(function (p, i) { return projectCard(p, i, i % 2 === 1); }).join("");
    window.TOPTENReveal && refreshReveals(el);
  }

  function renderWork(el) {
    var T = window.TOPTEN;
    var present = T.categories.filter(function (c) {
      return T.projects.some(function (p) { return p.categories.indexOf(c.id) !== -1; });
    });
    var bar = '<div class="filter-bar" role="group" aria-label="' + esc(tr("wp.filterGroup")) + '">' +
      '<button type="button" class="is-active" data-filter="*">' + esc(tr("wp.filterAll")) + ' <span class="count">(' + T.projects.length + ")</span></button>" +
      present.map(function (c) {
        var n = T.projects.filter(function (p) { return p.categories.indexOf(c.id) !== -1; }).length;
        return '<button type="button" data-filter="' + c.id + '">' + esc(L(c.label)) + " <span class='count'>(" + n + ")</span></button>";
      }).join("") + "</div>";
    var grid = T.projects.map(function (p, i) { return projectCard(p, i, i % 2 === 1); }).join("");
    el.innerHTML = bar + '<div class="work-grid">' + grid + "</div>" +
      '<div class="placeholder-slot" data-reveal><h3>' + esc(tr("wp.slotT")) + "</h3><p>" + esc(tr("wp.slotD")) + "</p>" +
      '<p style="margin-top:1.4rem"><a class="btn btn--ghost" href="contact.html">' + esc(tr("wp.slotCta")) +
      ' <span class="btn-icon" aria-hidden="true">' + ICONS.arrow + "</span></a></p></div>";
    initFilters(el);
    window.TOPTENReveal && refreshReveals(el);
  }

  function initFilters(scope) {
    $(scope).off("click", ".filter-bar button").on("click", ".filter-bar button", function () {
      var $btn = $(this);
      scope.querySelectorAll(".filter-bar button").forEach(function (b) { b.classList.toggle("is-active", b === $btn[0]); });
      var f = $btn.attr("data-filter");
      $(scope).find(".work-grid .proj-card").each(function () {
        var show = f === "*" || ($(this).attr("data-categories") || "").split(" ").indexOf(f) !== -1;
        show ? $(this).stop(true, true).fadeIn(280) : $(this).stop(true, true).fadeOut(180);
      });
    });
  }

  function renderCaseStudy(root) {
    var T = window.TOPTEN;
    var slug = new URLSearchParams(location.search).get("p");
    var p = T.projects.filter(function (x) { return x.slug === slug; })[0] || T.projects[0];
    var other = T.projects.filter(function (x) { return x.slug !== p.slug; })[0];

    /* page-hero slots (outside the main root) */
    document.querySelectorAll("[data-case-title]").forEach(function (el) { el.textContent = L(p.title); });
    document.querySelectorAll("[data-case-client]").forEach(function (el) { el.textContent = p.client; });
    document.querySelectorAll("[data-case-industry]").forEach(function (el) { el.textContent = L(p.industry); });
    document.querySelectorAll("[data-case-year]").forEach(function (el) { el.textContent = p.year; });
    document.querySelectorAll("[data-case-services]").forEach(function (el) {
      el.innerHTML = L(p.services).map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join(" ");
    });
    document.querySelectorAll("[data-case-cats]").forEach(function (el) {
      el.innerHTML = p.categories.map(function (c) { return '<span class="chip">' + esc(catLabel(c)) + "</span>"; }).join(" ");
    });
    document.querySelectorAll("[data-case-actions]").forEach(function (el) {
      el.innerHTML = p.liveUrl
        ? '<a class="btn btn--outline-light" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener">' + esc(tr("wf.viewLive")) +
          '<span class="btn-icon" aria-hidden="true">' + ICONS.external + "</span></a>"
        : "";
    });

    var brandName = L(T.brand.name);
    document.title = window.TOPTENLang.get() === "en"
      ? p.client + " Case Study — " + brandName
      : p.client + " — কেস স্টাডি | " + brandName;

    root.innerHTML =
      '<div class="case-body">' +
      '<section class="case-section"><h2>' + esc(tr("cp.overview")) + "</h2><p>" + esc(L(p.summary)) + "</p></section>" +
      '<section class="case-section"><h2>' + esc(tr("cp.challenge")) + "</h2><p>" + esc(L(p.challenge)) + "</p></section>" +
      '<section class="case-section"><h2>' + esc(tr("cp.approach")) + "</h2><p>" + esc(L(p.approach)) + "</p></section>" +
      '<section class="case-section"><h2>' + esc(tr("cp.deliverables")) + '</h2><ul class="includes" style="grid-template-columns:1fr">' +
      L(p.deliverables).map(function (x) { return '<li><span class="tick">' + ICONS.tick + "</span>" + esc(x) + "</li>"; }).join("") +
      "</ul></section></div>" +

      '<h2 class="display-2" style="font-size:var(--fs-h3);margin-top:clamp(3rem,7vw,5rem)">' + esc(tr("cp.shotsT")) + "</h2>" +
      '<div class="case-shots">' +
      p.images.desktop.map(function (img, i) {
        return '<figure data-reveal="zoom"><div class="browser-mock"><div class="mock-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
          '<span class="url">' + esc(p.liveUrl || p.slug + ".demo") + "</span></div>" +
          '<div class="mock-body"><a href="' + mediaSrc(img) + '" data-lightbox="case" title="' + esc(tr("cp.viewFull")) + '">' +
          '<img src="' + mediaSrc(img) + '" alt="' + esc(L(p.title)) + " — " + esc(tr("cp.shotsT")) + " " + (i + 1) + '" width="1600" loading="lazy"></a></div></div>' +
          (i === 0 ? '<figcaption style="margin-top:0.9rem;font-size:var(--fs-small);color:var(--clr-body)">' + esc(tr("sh.show.caption")) + "</figcaption>" : "") +
          "</figure>";
      }).join("") + "</div>" +

      '<h2 class="display-2" style="font-size:var(--fs-h3);margin-top:clamp(3rem,7vw,5rem)">' + esc(tr("cp.mobileT")) + "</h2>" +
      '<div class="case-mobile-pair" style="margin-top:1.8rem">' +
      p.images.mobile.map(function (img) {
        return '<div class="phone-mock" data-reveal="zoom"><a href="' + mediaSrc(img) + '" data-lightbox="case-mobile" title="' + esc(tr("cp.viewFull")) + '">' +
          '<img src="' + mediaSrc(img) + '" alt="' + esc(p.client) + " — " + esc(tr("cp.mobileT")) + '" width="720" loading="lazy"></a></div>';
      }).join("") + "</div>" +

      '<div class="case-note" data-reveal><strong>' + esc(tr("cp.note")) + ":</strong> " + esc(L(p.note)) +
      (p.liveUrl ? ' <a class="text-link" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener">' + esc(p.liveUrl) + "</a>" : "") + "</div>" +

      '<div class="related-wrap">' +
      (other
        ? '<h3 class="h3">' + esc(tr("cp.related")) + '</h3><div style="margin-top:1.6rem">' + projectCard(other, 1, false) + "</div>"
        : "") +
      '<p style="margin-top:1.8rem"><a class="text-link" href="work.html">' + esc(tr("cp.back")) + " " + ICONS.arrow + "</a></p></div>";

    window.TOPTENReveal && refreshReveals(root);
    if ($.fn.magnificPopup) {
      $(root).find('a[data-lightbox]').magnificPopup({ type: "image", gallery: { enabled: true }, closeOnContentClick: true });
    }
  }

  function refreshReveals(scope) {
    scope.querySelectorAll("[data-reveal]:not(.in-view)").forEach(function (el) {
      if (window.TOPTENReveal && window.TOPTENReveal.observe) window.TOPTENReveal.observe(el);
      else el.classList.add("in-view");
    });
  }

  function fillServiceTitles() {
    var T = window.TOPTEN;
    document.querySelectorAll("[data-svc-title]").forEach(function (a) {
      var s = T.services.filter(function (x) { return x.id === a.getAttribute("data-svc-title"); })[0];
      if (s) a.textContent = L(s.title);
    });
  }

  var RENDERERS = {
    "service-list": renderServiceList,
    "service-details": renderServiceDetails,
    process: renderProcess,
    faq: renderFaq,
    "featured-projects": renderFeatured,
    "work-grid": renderWork,
    "case-study": renderCaseStudy
  };

  function init() {
    renderAll();
    fillServiceTitles();
    document.addEventListener("langchange", function () {
      renderAll();
      fillServiceTitles();
    });
  }
  function renderAll() {
    Object.keys(RENDERERS).forEach(function (name) {
      document.querySelectorAll('[data-render="' + name + '"]').forEach(function (el) {
        RENDERERS[name](el);
      });
    });
  }

  window.TOPTENPortfolio = { init: init, ICONS: ICONS, renderCaseStudy: renderCaseStudy, renderAll: renderAll };
})(jQuery);
