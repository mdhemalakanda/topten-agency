/* TOPTEN renderers — services, process, FAQ, projects, work grid, case study.
 * Everything renders from window.TOPTEN and re-renders on 'langchange'.
 * Uses jQuery. Public: TOPTENPortfolio.init(root?) — scans [data-render] blocks.
 */
(function ($) {
  "use strict";

  var L = function (obj) { return window.TOPTENLang.L(obj); };
  var tr = function (key) { return window.TOPTEN.i18n[window.TOPTENLang.get()][key] || ""; };

  /* Bengali digits for numbered UI when the current language is Bangla */
  var BN_DIGITS = { "0": "০", "1": "১", "2": "২", "3": "৩", "4": "৪", "5": "৫", "6": "৬", "7": "৭", "8": "৮", "9": "৯" };
  var num = function (n) {
    var s = String(n);
    return window.TOPTENLang.get() === "bn" ? s.replace(/[0-9]/g, function (d) { return BN_DIGITS[d]; }) : s;
  };
  var pad2 = function (n) { return num(String(n).padStart(2, "0")); };

  /* Cover type: screenshot (real site capture), typographic (designed cover),
   * photo (product photos, e.g. Glassy). Static data carries coverType; the
   * slug fallback keeps Strapi-overwritten projects honest too. */
  var TYPOGRAPHIC = ["signora-shop", "khanafa-restaurant", "whitemind-education",
    "hddl-website", "boi-bazar-uttara", "ehat-bazar-bd", "akta-live-insights"];
  var coverType = function (p) {
    if (p.coverType) return p.coverType;
    if (p.slug === "glassy-international") return "photo";
    if (TYPOGRAPHIC.indexOf(p.slug) !== -1) return "typographic";
    return "screenshot";
  };
  var coverCaptionKey = function (p) {
    var t = coverType(p);
    return t === "typographic" ? "cp.coverTypo" : t === "photo" ? "cp.coverPhoto" : "cp.coverShot";
  };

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

  /* Cover media: real screenshots get the browser chrome; typographic covers
   * and product photos are shown plain — never dressed up as a screenshot. */
  function coverMedia(p, alt) {
    var src = mediaSrc(p.images.cover);
    if (coverType(p) === "screenshot") {
      return '<div class="browser-mock"><div class="mock-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '<span class="url">' + esc(p.liveUrl || p.slug + ".demo") + "</span></div>" +
        '<div class="mock-body"><img src="' + src + '" alt="' + esc(alt) + '" width="1600" height="1000" loading="lazy"></div></div>';
    }
    return '<div class="cover-plain"><img src="' + src + '" alt="' + esc(alt) + '" width="1600" height="1000" loading="lazy"></div>';
  }

  /* ── renderers ─────────────────────────────────────────────── */

  /* Homepage services: numbered rows (০১–০৭) that expand on tap/hover. */
  function renderServiceList(el) {
    var T = window.TOPTEN;
    el.innerHTML = '<div class="service-list">' + T.services.map(function (s, i) {
      return '<div class="svc-row" data-reveal data-reveal-delay="' + i * 70 + '">' +
        '<button class="svc-row-btn" type="button" aria-expanded="false" aria-controls="svc-panel-' + s.id + '">' +
        '<span class="idx" aria-hidden="true">' + pad2(i + 1) + "</span>" +
        '<span class="svc-row-text"><span class="svc-row-title">' + esc(L(s.title)) + '</span>' +
        '<span class="svc-row-tag">' + esc(L(s.tagline)) + "</span></span>" +
        '<span class="svc-row-plus" aria-hidden="true"></span></button>' +
        '<div class="svc-row-panel" id="svc-panel-' + s.id + '"><div class="svc-row-panel-in">' +
        '<ul class="includes">' + L(s.includes).map(function (x) {
          return '<li><span class="tick">' + ICONS.tick + "</span>" + esc(x) + "</li>";
        }).join("") + "</ul>" +
        '<p class="svc-row-outcome">' + esc(L(s.outcome)) + "</p>" +
        '<p><a class="text-link text-link--pill" href="services.html#svc-' + s.id + '">' + esc(tr("svc.viewDetail")) + " " + ICONS.arrow + "</a></p>" +
        "</div></div></div>";
    }).join("") + "</div>";
    refreshReveals(el);
  }

  function renderServiceDetails(el) {
    var T = window.TOPTEN;
    el.innerHTML = T.services.map(function (s, i) {
      return '<article class="service-detail" id="svc-' + s.id + '">' +
        '<div class="sticky"><span class="idx-badge">' + pad2(i + 1) + " / " + pad2(T.services.length) + "</span>" +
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
        '<p style="margin-top:1.5rem"><a class="text-link text-link--pill" href="contact.html">' + esc(tr("sp.detailCta")) + " " + ICONS.arrow + "</a></p>" +
        "</div></article>";
    }).join("");
    refreshReveals(el);
  }

  /* Horizontal numbered timeline (CSS lays .steps out in a row on desktop). */
  function renderProcess(el) {
    var T = window.TOPTEN;
    el.innerHTML = '<ol class="steps" role="list">' + T.process.map(function (p, i) {
      return '<li class="step" data-reveal data-reveal-delay="' + i * 60 + '">' +
        '<span class="marker" aria-hidden="true">' + pad2(i + 1) + "</span>" +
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

  /* Hero trust row — real numbers from the content file, never invented. */
  function renderHeroTrust(el) {
    var T = window.TOPTEN;
    el.innerHTML =
      '<span class="hero-trust-item"><strong>' + num(T.projects.length) + "</strong> " + esc(tr("hero.trustProjects")) + "</span>" +
      '<span class="hero-trust-item"><strong>' + num(T.services.length) + "</strong> " + esc(tr("hero.trustServices")) + "</span>" +
      '<span class="hero-trust-item"><span class="dot" aria-hidden="true"></span>' + esc(tr("hero.trustBilingual")) + "</span>";
  }

  /* Marquee strip: service keywords, duplicated for the infinite loop. */
  function renderMarquee(el) {
    var T = window.TOPTEN;
    var items = T.services.map(function (s) { return esc(L(s.title)); });
    items.push(esc(tr("hero.trustBilingual")));
    var once = items.map(function (x) {
      return '<span class="marquee-item">' + x + '</span><span class="marquee-dot" aria-hidden="true"></span>';
    }).join("");
    el.innerHTML = '<span class="marquee-chunk">' + once + '</span><span class="marquee-chunk" aria-hidden="true">' + once + "</span>";
  }

  /* Tech stack groups from TOPTEN.techStack. */
  function renderTechStack(el) {
    var T = window.TOPTEN;
    if (!T.techStack) { el.innerHTML = ""; return; }
    el.innerHTML = '<div class="stack-grid">' + T.techStack.map(function (g, i) {
      return '<div class="stack-group" data-reveal data-reveal-delay="' + i * 70 + '">' +
        '<h3>' + esc(L(g.label)) + "</h3>" +
        '<ul class="stack-chips" role="list">' + g.items.map(function (x) {
          return '<li class="stack-chip">' + esc(x) + "</li>";
        }).join("") + "</ul></div>";
    }).join("") + "</div>";
    refreshReveals(el);
  }

  function catLabel(id) {
    var c = window.TOPTEN.categories.filter(function (x) { return x.id === id; })[0];
    return c ? L(c.label) : id;
  }

  function chipsHtml(p) {
    return '<div class="chips">' + p.categories.map(function (c) { return '<span class="chip">' + esc(catLabel(c)) + "</span>"; }).join("") + "</div>";
  }

  /* Compact card used on the work page (3-col grid).
   * Card media + title go to the LIVE project site (new tab); only the
   * "কেস স্টাডি দেখুন" pill opens the case study. No liveUrl → the
   * card falls back to the case-study page, never a dead link. */
  function workCard(p) {
    var url = "case-study.html?p=" + p.slug;
    var cardUrl = p.liveUrl || url;
    var cardAttrs = p.liveUrl ? ' target="_blank" rel="noopener"' : "";
    var hay = [p.client, L(p.title), L(p.industry)].concat(p.categories.map(catLabel)).join(" ").toLowerCase();
    return '<article class="work-card" data-categories="' + p.categories.join(" ") + '" data-search="' + esc(hay) + '" data-reveal>' +
      '<a class="work-media" href="' + esc(cardUrl) + '"' + cardAttrs + ' aria-label="' + esc(L(p.title)) + '">' +
      coverMedia(p, L(p.title) + " — " + p.client) +
      '<span class="work-arrow" aria-hidden="true">' + ICONS.arrow + "</span></a>" +
      '<div class="work-body"><p class="work-client">' + esc(p.client) + ' · <span class="year">' + esc(p.year) + "</span></p>" +
      '<h3><a href="' + esc(cardUrl) + '"' + cardAttrs + '>' + esc(L(p.title)) + "</a></h3>" +
      chipsHtml(p) +
      '<p class="work-link"><a class="text-link text-link--pill" href="' + url + '">' + esc(tr("wf.viewCaseShort")) + " " + ICONS.arrow + "</a></p>" +
      "</div></article>";
  }

  /* Featured work: editorial grid, 2 large + 4 small. */
  function renderFeatured(el) {
    var T = window.TOPTEN;
    var order = T.featuredOrder || [];
    var list = order.length
      ? order.map(function (slug) {
          return T.projects.filter(function (p) { return p.slug === slug; })[0];
        }).filter(Boolean)
      : T.projects;
    list = list.slice(0, 6);
    el.innerHTML = '<div class="feat-grid">' + list.map(function (p, i) {
      var url = "case-study.html?p=" + p.slug;
      var cardUrl = p.liveUrl || url;
      var cardAttrs = p.liveUrl ? ' target="_blank" rel="noopener"' : "";
      var big = i < 2;
      return '<article class="feat-card' + (big ? " feat--large" : " feat--small") + '" data-reveal data-reveal-delay="' + (i % 2) * 90 + '">' +
        '<a class="feat-media" href="' + esc(cardUrl) + '"' + cardAttrs + ' aria-label="' + esc(L(p.title)) + '">' +
        coverMedia(p, L(p.title) + " — " + p.client) +
        '<span class="feat-arrow" aria-hidden="true">' + ICONS.arrow + "</span></a>" +
        '<div class="feat-body"><p class="feat-client">' + esc(p.client) + ' · <span class="year">' + esc(p.year) + "</span></p>" +
        '<h3><a href="' + esc(cardUrl) + '"' + cardAttrs + '>' + esc(L(p.title)) + "</a></h3>" +
        chipsHtml(p) +
        '<p class="feat-link"><a class="text-link text-link--pill" href="' + url + '">' + esc(tr("wf.viewCaseShort")) + " " + ICONS.arrow + "</a></p>" +
        "</div></article>";
    }).join("") + "</div>";
    window.TOPTENReveal && refreshReveals(el);
  }

  /* Work page: filter pills + live text search + progressive reveal (9 first). */
  function renderWork(el) {
    var T = window.TOPTEN;
    var present = T.categories.filter(function (c) {
      return T.projects.some(function (p) { return p.categories.indexOf(c.id) !== -1; });
    });
    var bar = '<div class="work-tools">' +
      '<div class="work-search"><label class="visually-hidden" for="work-search">' + esc(tr("wp.searchLabel")) + "</label>" +
      '<input type="search" id="work-search" placeholder="' + esc(tr("wp.searchPh")) + '" autocomplete="off"></div>' +
      '<div class="filter-bar" role="group" aria-label="' + esc(tr("wp.filterGroup")) + '">' +
      '<button type="button" class="is-active" data-filter="*">' + esc(tr("wp.filterAll")) + ' <span class="count">(' + T.projects.length + ")</span></button>" +
      present.map(function (c) {
        var n = T.projects.filter(function (p) { return p.categories.indexOf(c.id) !== -1; }).length;
        return '<button type="button" data-filter="' + c.id + '">' + esc(L(c.label)) + " <span class='count'>(" + n + ")</span></button>";
      }).join("") + "</div></div>";
    var grid = T.projects.map(function (p) { return workCard(p); }).join("");
    el.innerHTML = bar +
      '<div class="work-grid">' + grid + "</div>" +
      '<p class="work-empty" hidden>' + esc(tr("wp.noResults")) + "</p>" +
      '<p class="work-more-wrap"><button type="button" class="btn btn--solid work-more">' + esc(tr("wp.showMore")) + "</button></p>";
    initWork(el);
    window.TOPTENReveal && refreshReveals(el);
  }

  function initWork(scope) {
    var state = { filter: "*", query: "", expanded: false };
    var PAGE = 9;
    var $scope = $(scope);
    function apply() {
      var visible = 0, shown = 0;
      $scope.find(".work-grid .work-card").each(function () {
        var $c = $(this);
        var okFilter = state.filter === "*" || ($c.attr("data-categories") || "").split(" ").indexOf(state.filter) !== -1;
        var okQuery = !state.query || ($c.attr("data-search") || "").indexOf(state.query) !== -1;
        var match = okFilter && okQuery;
        if (match) visible++;
        var show = match && (state.expanded || shown < PAGE);
        if (show) shown++;
        $c.toggle(show);
      });
      scope.querySelector(".work-empty").hidden = visible !== 0;
      var more = scope.querySelector(".work-more");
      more.hidden = visible <= PAGE;
      more.textContent = state.expanded ? tr("wp.showLess") : tr("wp.showMore");
    }
    $scope.off("click", ".filter-bar button").on("click", ".filter-bar button", function () {
      var $btn = $(this);
      scope.querySelectorAll(".filter-bar button").forEach(function (b) { b.classList.toggle("is-active", b === $btn[0]); });
      state.filter = $btn.attr("data-filter");
      state.expanded = false;
      apply();
    });
    $scope.off("input", "#work-search").on("input", "#work-search", function () {
      state.query = (this.value || "").trim().toLowerCase();
      state.expanded = false;
      apply();
    });
    $scope.off("click", ".work-more").on("click", ".work-more", function () {
      state.expanded = !state.expanded;
      apply();
      if (!state.expanded) scope.querySelector(".work-grid").scrollIntoView({ block: "start" });
    });
    apply();
  }

  /* Legacy big card (case-study "next/previous" blocks reuse the compact look
   * via workCard; projectCard kept for any other consumer). */
  function projectCard(p, i, flip) {
    return workCard(p);
  }

  function renderCaseStudy(root) {
    var T = window.TOPTEN;
    var slug = new URLSearchParams(location.search).get("p");
    var idx = T.projects.findIndex(function (x) { return x.slug === slug; });
    if (idx < 0) idx = 0;
    var p = T.projects[idx];
    var prev = idx > 0 ? T.projects[idx - 1] : null;
    var next = idx < T.projects.length - 1 ? T.projects[idx + 1] : null;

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

    var isShot = coverType(p) === "screenshot";
    var gallery = "";
    gallery += '<h2 class="display-2 case-subhead">' + esc(tr("cp.shotsT")) + "</h2>" +
      '<div class="case-shots">' +
      p.images.desktop.map(function (img, i) {
        var cap = esc(tr(coverCaptionKey(p)));
        if (isShot) {
          return '<figure data-reveal="zoom"><div class="browser-mock"><div class="mock-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
            '<span class="url">' + esc(p.liveUrl || p.slug + ".demo") + "</span></div>" +
            '<div class="mock-body"><a href="' + mediaSrc(img) + '" data-lightbox="case" title="' + esc(tr("cp.viewFull")) + '">' +
            '<img src="' + mediaSrc(img) + '" alt="' + esc(L(p.title)) + " — " + esc(tr("cp.shotsT")) + " " + (i + 1) + '" width="1600" loading="lazy"></a></div></div>' +
            '<figcaption class="case-cap">' + cap + "</figcaption></figure>";
        }
        return '<figure data-reveal="zoom"><div class="cover-plain"><img src="' + mediaSrc(img) + '" alt="' + esc(L(p.title)) + " — " + cap + '" width="1600" loading="lazy"></div>' +
          '<figcaption class="case-cap">' + cap + "</figcaption></figure>";
      }).join("") + "</div>";

    gallery += '<h2 class="display-2 case-subhead">' + esc(tr("cp.mobileT")) + "</h2>" +
      '<div class="case-mobile-pair">' +
      p.images.mobile.map(function (img) {
        if (isShot) {
          return '<div class="phone-mock" data-reveal="zoom"><a href="' + mediaSrc(img) + '" data-lightbox="case-mobile" title="' + esc(tr("cp.viewFull")) + '">' +
            '<img src="' + mediaSrc(img) + '" alt="' + esc(p.client) + " — " + esc(tr("cp.mobileT")) + '" width="720" loading="lazy"></a></div>';
        }
        return '<div class="cover-plain cover-plain--mobile" data-reveal="zoom"><img src="' + mediaSrc(img) + '" alt="' + esc(p.client) + " — " + esc(tr("cp.coverTypo")) + '" width="720" loading="lazy"></div>';
      }).join("") + "</div>";

    var nav = '<nav class="case-nav" aria-label="' + esc(tr("cp.back")) + '">';
    if (prev) {
      nav += '<a class="case-nav-link case-nav--prev" href="case-study.html?p=' + prev.slug + '"><span class="case-nav-dir">' + esc(tr("cp.prev")) + '</span><span class="case-nav-name">' + esc(prev.client) + "</span></a>";
    } else { nav += '<span></span>'; }
    nav += '<a class="text-link text-link--pill case-nav-all" href="work.html">' + esc(tr("cp.back")) + " " + ICONS.arrow + "</a>";
    if (next) {
      nav += '<a class="case-nav-link case-nav--next" href="case-study.html?p=' + next.slug + '"><span class="case-nav-dir">' + esc(tr("cp.next")) + '</span><span class="case-nav-name">' + esc(next.client) + "</span></a>";
    } else { nav += '<span></span>'; }
    nav += "</nav>";

    root.innerHTML =
      '<figure class="case-cover" data-reveal="zoom">' + coverMedia(p, L(p.title) + " — " + p.client) +
      '<figcaption class="case-cap">' + esc(tr(coverCaptionKey(p))) + "</figcaption></figure>" +
      '<div class="case-body">' +
      '<p class="case-lead">' + esc(L(p.summary)) + "</p>" +
      '<section class="case-section"><h2>' + esc(tr("cp.challenge")) + "</h2><p>" + esc(L(p.challenge)) + "</p></section>" +
      '<section class="case-section"><h2>' + esc(tr("cp.approach")) + "</h2><p>" + esc(L(p.approach)) + "</p></section>" +
      '<section class="case-section"><h2>' + esc(tr("cp.deliverables")) + '</h2><ul class="includes" style="grid-template-columns:1fr">' +
      L(p.deliverables).map(function (x) { return '<li><span class="tick">' + ICONS.tick + "</span>" + esc(x) + "</li>"; }).join("") +
      "</ul></section></div>" +
      gallery +
      '<section class="case-stack"><h2 class="display-2 case-subhead">' + esc(tr("cp.stack")) + "</h2>" +
      '<div class="chips">' + L(p.services).map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") + "</div></section>" +
      '<div class="case-note" data-reveal><strong>' + esc(tr("cp.note")) + ":</strong> " + esc(L(p.note)) +
      (p.liveUrl ? ' <a class="text-link" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener">' + esc(p.liveUrl) + "</a>" : "") + "</div>" +
      nav;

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
    "case-study": renderCaseStudy,
    "hero-trust": renderHeroTrust,
    marquee: renderMarquee,
    "tech-stack": renderTechStack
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
        /* One failing renderer must never blank the rest of the page. */
        try { RENDERERS[name](el); }
        catch (e) { if (window.console && console.error) console.error("[TOPTEN] render failed: " + name, e); }
      });
    });
  }

  window.TOPTENPortfolio = { init: init, ICONS: ICONS, renderCaseStudy: renderCaseStudy, renderAll: renderAll, projectCard: projectCard };
})(jQuery);
