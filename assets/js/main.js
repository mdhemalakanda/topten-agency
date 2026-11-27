/* TOPTEN boot — contact fill, footer year, back-to-top, scroll progress,
 * accordion wiring, inquiry form (validate → wa.me / mailto composition).
 * Requires: jQuery, site-content.js, language.js, navigation.js, portfolio.js.
 */
(function ($) {
  "use strict";

  var T = function () { return window.TOPTEN; };
  var tr = function (key) { return window.TOPTEN.i18n[window.TOPTENLang.get()][key] || ""; };

  /* ── contact + brand fill (footer, contact page, hero CTAs) ── */
  function fillContact() {
    var c = T().contact;
    var waHref = "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(defaultWaText());
    document.querySelectorAll("[data-wa-href]").forEach(function (a) { a.href = waHref; });
    document.querySelectorAll("[data-wa-text]").forEach(function (el) { el.textContent = L(c.whatsappDisplay); });
    document.querySelectorAll("[data-mail-href]").forEach(function (a) { a.href = "mailto:" + c.email; });
    document.querySelectorAll("[data-mail-text]").forEach(function (el) { el.textContent = c.email; });
    Object.keys(c.social).forEach(function (key) {
      document.querySelectorAll('[data-social="' + key + '"]').forEach(function (a) {
        if (!c.social[key]) { a.closest("li, a") && a.closest("li, a").remove(); }
        else a.href = c.social[key];
      });
    });
    document.querySelectorAll("[data-address]").forEach(function (el) {
      var addr = window.TOPTENLang.L(c.address);
      if (!addr) { el.closest("li") && el.closest("li").remove(); } else el.textContent = addr;
    });
    document.querySelectorAll('meta[property="og:site_name"]').forEach(function (m) {
      m.setAttribute("content", window.TOPTENLang.L(T().brand.name));
    });
  }
  function L(obj) { return window.TOPTENLang.L(obj); }
  function defaultWaText() {
    var lang = window.TOPTENLang.get();
    var brand = window.TOPTENLang.L(T().brand.name);
    return lang === "en"
      ? "Hello " + brand + ", I want to discuss a website for my business."
      : "হ্যালো " + brand + ", আমার ব্যবসার জন্য একটি ওয়েবসাইট নিয়ে কথা বলতে চাই।";
  }

  /* ── hero video autoplay fallback ──────────────────────────── */
  function initHeroVideo() {
    var v = document.querySelector(".hero-video");
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.removeAttribute("autoplay");
      v.pause();
      return; /* poster shows; nothing downloads or decodes */
    }
    function tryPlay() {
      if (v.paused) {
        var p = v.play();
        if (p && p.catch) p.catch(function () { /* blocked; poster shows */ });
      }
    }
    tryPlay();
    v.addEventListener("loadeddata", tryPlay);
    ["pointerdown", "touchstart", "scroll", "keydown"].forEach(function (ev) {
      window.addEventListener(ev, tryPlay, { once: true, passive: true });
    });
  }

  /* ── scroll chrome ─────────────────────────────────────────── */
  function initScrollChrome() {
    var bar = document.querySelector(".progress-bar");
    var top = document.querySelector(".back-to-top");
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var doc = document.scrollingElement || document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        if (bar && max > 0) bar.style.transform = "scaleX(" + Math.min(doc.scrollTop / max, 1) + ")";
        if (top) top.classList.toggle("is-visible", doc.scrollTop > 600);
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (top) top.addEventListener("click", function () {
      var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* ── accordion (delegated — FAQ renders dynamically) ───────── */
  function initAccordion() {
    $(document).on("click", ".acc-btn", function () {
      var $btn = $(this);
      var open = $btn.attr("aria-expanded") === "true";
      $btn.attr("aria-expanded", String(!open));
      $btn.closest(".acc-item").find(".acc-panel").stop(true, true).slideToggle(240);
    });
  }

  /* ── inquiry form ──────────────────────────────────────────── */
  function initForm() {
    var form = document.getElementById("inquiry-form");
    if (!form) return;

    /* service + budget options come from content file; rebuilt on langchange */
    buildServiceOptions();

    function fieldError(name, on) {
      var $f = $(form).find('[name="' + name + '"]').closest(".field");
      $f.toggleClass("has-error", on);
      $f.find("input, select, textarea").attr("aria-invalid", on ? "true" : "false");
    }

    function validate() {
      var ok = true, firstBad = null;
      var rules = {
        name: function (v) { return v.trim().length >= 2; },
        email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
        phone: function (v) { return /^[+()\d\s-]{9,16}$/.test(v.trim()); },
        service: function (v) { return v !== ""; },
        message: function (v) { return v.trim().length >= 10; }
      };
      Object.keys(rules).forEach(function (name) {
        var val = form.elements[name] ? form.elements[name].value : "";
        var good = rules[name](val || "");
        fieldError(name, !good);
        if (!good) { ok = false; firstBad = firstBad || form.elements[name]; }
      });
      if (firstBad) firstBad.focus();
      return ok;
    }

    function compose() {
      var lang = window.TOPTENLang.get();
      var f = form.elements;
      var svcLabel = f.service.value;
      var lines = [
        (lang === "en" ? "Name" : "নাম") + ": " + f.name.value.trim(),
        f.company.value.trim() ? (lang === "en" ? "Company" : "প্রতিষ্ঠান") + ": " + f.company.value.trim() : "",
        (lang === "en" ? "Email" : "ইমেইল") + ": " + f.email.value.trim(),
        (lang === "en" ? "Phone" : "ফোন") + ": " + f.phone.value.trim(),
        (lang === "en" ? "Service" : "সার্ভিস") + ": " + svcLabel,
        f.budget.value ? (lang === "en" ? "Budget" : "বাজেট") + ": " + f.budget.value : "",
        "",
        (lang === "en" ? "Details" : "বিস্তারিত") + ":",
        f.message.value.trim()
      ].filter(function (x) { return x !== ""; });
      return lines.join("\n");
    }

    $(form).on("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;
      var text = compose();
      var subject = encodeURIComponent((window.TOPTENLang.get() === "en" ? "Project inquiry — " : "প্রজেক্ট এনকোয়ারি — ") + form.elements.name.value.trim());
      $("#wa-send").attr("href", "https://wa.me/" + T().contact.whatsapp + "?text=" + encodeURIComponent(text));
      $("#mail-send").attr("href", "mailto:" + T().contact.email + "?subject=" + subject + "&body=" + encodeURIComponent(text));
      $(form).add("#form-head").hide();
      $("#form-success").addClass("is-visible").attr("tabindex", "-1").focus();
    });

    $(document).on("click", "[data-form-edit]", function () {
      $("#form-success").removeClass("is-visible");
      $(form).add("#form-head").show();
    });

    /* live re-validate on blur */
    $(form).on("blur", "input, select, textarea", function () {
      if (!this.name || !this.value) return;
      var name = this.name;
      var checks = {
        name: function (v) { return v.trim().length >= 2; },
        email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
        phone: function (v) { return /^[+()\d\s-]{9,16}$/.test(v.trim()); },
        message: function (v) { return v.trim().length >= 10; }
      };
      if (checks[name]) fieldError(name, !checks[name](this.value));
    });
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* service <select> options (re-run on langchange; keeps the chosen index) */
  function buildServiceOptions() {
    var sel = document.getElementById("f-service");
    if (!sel) return;
    var keep = sel.selectedIndex || 0;
    sel.innerHTML = '<option value="">' + esc(tr("f.servicePick")) + "</option>" +
      T().services.map(function (s) {
        return '<option value="' + esc(window.TOPTENLang.L(s.title)) + '">' + esc(window.TOPTENLang.L(s.title)) + "</option>";
      }).join("");
    if (keep) sel.selectedIndex = keep;
  }

  /* ── boot ──────────────────────────────────────────────────── */
  document.documentElement.classList.remove("no-js");

  $(function () {
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
    window.TOPTENNav.init();
    window.TOPTENReveal.init();
    window.TOPTENPortfolio.init();
    fillContact();
    initHeroVideo();
    initScrollChrome();
    initAccordion();
    initForm();
    document.addEventListener("langchange", function () { fillContact(); buildServiceOptions(); });
  });
})(jQuery);
