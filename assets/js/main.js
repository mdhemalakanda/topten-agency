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

  /* ── inquiry form: validate → Apps Script backend (or compose fallback) ── */
  function initForm() {
    var form = document.getElementById("inquiry-form");
    if (!form) return;

    buildServiceOptions();
    customBudgetToggle();

    var $form = $(form);
    var submitting = false;

    function fieldError(name, on) {
      var $f = $form.find('[name="' + name + '"]').closest(".field");
      $f.toggleClass("has-error", on);
      $f.find("input, select, textarea").attr("aria-invalid", on ? "true" : "false");
    }

    var RULES = {
      name: function (v) { return v.trim().length >= 2 && v.length <= 80; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
      phone: function (v) {
        var digits = (v.match(/\d/g) || []).length;
        return digits >= 7 && digits <= 15 && /^[+()\d\s.\-]+$/.test(v.trim());
      },
      service: function (v) { return v !== ""; },
      message: function (v) { return v.trim().length >= 10 && v.length <= 3000; },
      customBudget: function (v) {
        if (form.elements.budget.value !== "Custom Budget") return true;
        var d = bdDigits(v).length;
        return d >= 3 && d <= 12 && /^[0-9,.\s০-৯]+$/.test(v.trim());
      }
    };

    function validate() {
      var ok = true, firstBad = null;
      Object.keys(RULES).forEach(function (name) {
        var el = form.elements[name];
        if (!el) return;
        var good = RULES[name](el.value || "");
        fieldError(name, !good);
        if (!good) { ok = false; firstBad = firstBad || el; }
      });
      if (firstBad) firstBad.focus();
      return ok;
    }

    function customBudgetToggle() {
      var wrap = document.getElementById("f-custom-wrap");
      if (!wrap) return;
      var isCustom = form.elements.budget.value === "Custom Budget";
      wrap.hidden = !isCustom;
      if (!isCustom) form.elements.customBudget.value = "";
    }

    /* marketing attribution — hidden fields, never visible in the form */
    function captureAttribution() {
      var q = new URLSearchParams(location.search);
      setOrRemove("pageUrl", location.href);
      setOrRemove("referrer", document.referrer || "");
      setOrRemove("utmSource", q.get("utm_source") || "");
      setOrRemove("utmMedium", q.get("utm_medium") || "");
      setOrRemove("utmCampaign", q.get("utm_campaign") || "");
      function setOrRemove(name, value) {
        var el = form.elements[name];
        if (value) {
          if (!el) { el = document.createElement("input"); el.type = "hidden"; el.name = name; form.appendChild(el); }
          el.value = value;
        } else if (el) { el.remove(); }
      }
    }

    function compose() {
      var lang = window.TOPTENLang.get();
      var f = form.elements;
      var lines = [
        (lang === "en" ? "Name" : "নাম") + ": " + f.name.value.trim(),
        f.company.value.trim() ? (lang === "en" ? "Company" : "প্রতিষ্ঠান") + ": " + f.company.value.trim() : "",
        (lang === "en" ? "Email" : "ইমেইল") + ": " + f.email.value.trim(),
        (lang === "en" ? "Phone" : "ফোন") + ": " + f.phone.value.trim(),
        (lang === "en" ? "Service" : "সার্ভিস") + ": " + f.service.value,
        f.budget.value ? (lang === "en" ? "Budget" : "বাজেট") + ": " + f.budget.value : "",
        f.customBudget && f.customBudget.value ? (lang === "en" ? "Custom budget" : "কাস্টম বাজেট") + ": ৳" + f.customBudget.value : "",
        "",
        (lang === "en" ? "Details" : "বিস্তারিত") + ":",
        f.message.value.trim()
      ].filter(function (x) { return x !== ""; });
      return lines.join("\n");
    }

    function setBusy(on, btn, btnHtml) {
      submitting = on;
      btn.prop("disabled", on);
      btn.html(on ? "<span>" + esc(tr("f.submitting")) + "</span>" : btnHtml);
    }

    function showSuccessBackend() {
      $form.add("#form-head").hide();
      $("#form-error").removeClass("is-visible");
      $("#form-success-backend").addClass("is-visible").attr("tabindex", "-1").focus();
      form.reset();
      buildServiceOptions();
      customBudgetToggle();
    }

    function showError() {
      $("#form-error").addClass("is-visible").attr("tabindex", "-1").focus();
    }

    /* real submission: native form POST into the hidden iframe; the Apps
     * Script confirmation page postMessages the result back — success is
     * claimed ONLY after the backend confirms storage. */
    function submitToBackend(endpoint, btn, btnHtml) {
      var settled = false;
      function onMessage(event) {
        var d = event.data;
        if (!d || d.type !== "topten-lead") return;
        settled = true;
        window.removeEventListener("message", onMessage);
        setBusy(false, btn, btnHtml);
        if (d.ok) showSuccessBackend();
        else showError();
      }
      window.addEventListener("message", onMessage);
      captureAttribution();
      form.target = "gas-target";
      form.action = endpoint;
      form.method = "POST";
      form.enctype = "application/x-www-form-urlencoded";
      form.submit();
      window.setTimeout(function () {
        if (settled) return;
        window.removeEventListener("message", onMessage);
        setBusy(false, btn, btnHtml);
        showError();
      }, 20000);
    }

    /* fallback while leadEndpoint is not configured: compose for WhatsApp/email */
    function composeFallback(btn, btnHtml) {
      captureAttribution();
      var text = compose();
      var subject = encodeURIComponent((window.TOPTENLang.get() === "en" ? "Project inquiry — " : "প্রজেক্ট এনকোয়ারি — ") + form.elements.name.value.trim());
      $("#wa-send").attr("href", "https://wa.me/" + T().contact.whatsapp + "?text=" + encodeURIComponent(text));
      $("#mail-send").attr("href", "mailto:" + T().contact.email + "?subject=" + subject + "&body=" + encodeURIComponent(text));
      $form.add("#form-head").hide();
      $("#form-error").removeClass("is-visible");
      $("#form-success").addClass("is-visible").attr("tabindex", "-1").focus();
      setBusy(false, btn, btnHtml);
    }

    $form.on("submit", function (e) {
      e.preventDefault();
      if (submitting) return;                                   // duplicate-click guard
      if (form.elements.website && form.elements.website.value.trim() !== "") return; // honeypot: bots dropped silently
      if (!validate()) return;
      var btn = $form.find('button[type="submit"]');
      var btnHtml = btn.html();
      setBusy(true, btn, btnHtml);
      var endpoint = (T().contact.leadEndpoint || "").trim();
      if (endpoint) submitToBackend(endpoint, btn, btnHtml);
      else composeFallback(btn, btnHtml);
    });

    $(document).on("click", "[data-form-edit]", function () {
      $("#form-success, #form-success-backend, #form-error").removeClass("is-visible");
      $form.add("#form-head").show();
    });

    /* live re-validate on blur */
    $form.on("blur", "input, select, textarea", function () {
      if (!this.name || !this.value || !RULES[this.name]) return;
      fieldError(this.name, !RULES[this.name](this.value));
    });

    $form.on("change", 'select[name="budget"]', customBudgetToggle);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Bengali digits (০১২৩৪৫৬৭৮৯) count as digits in the custom budget field */
  function bdDigits(s) {
    var map = { "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4", "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9" };
    return String(s == null ? "" : s).replace(/./g, function (ch) { return map[ch] || (/\d/.test(ch) ? ch : ""); });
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
    if (document.querySelector('script[src*="tawk.to"]')) document.body.classList.add("has-tawk");
    document.addEventListener("langchange", function () { fillContact(); buildServiceOptions(); });
  });
})(jQuery);
