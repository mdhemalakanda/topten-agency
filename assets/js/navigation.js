/* TOPTEN navigation — sticky header, mobile drawer, active states, language buttons.
 * Uses jQuery. Public: TOPTENNav.init()
 */
(function ($) {
  "use strict";

  function initSticky() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initDrawer() {
    var toggle = document.querySelector(".nav-toggle");
    var drawer = document.getElementById("drawer");
    if (!toggle || !drawer) return;
    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      drawer.classList.add("is-open");
      drawer.removeAttribute("hidden");
      document.querySelectorAll(".nav-toggle").forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
      document.body.style.overflow = "hidden";
      var first = drawer.querySelector("a, button");
      if (first) first.focus();
    }
    function close() {
      drawer.classList.remove("is-open");
      document.querySelectorAll(".nav-toggle").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    toggle.addEventListener("click", function () {
      drawer.classList.contains("is-open") ? close() : open();
    });
    drawer.addEventListener("click", function (e) {
      if (e.target.closest("[data-drawer-close]") || e.target.closest(".drawer-nav a")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
    });
  }

  function initActivePage() {
    var page = document.body.getAttribute("data-page");
    if (!page) return;
    document.querySelectorAll('[data-nav="' + page + '"]').forEach(function (a) {
      a.classList.add("is-active");
      a.setAttribute("aria-current", "page");
    });
  }

  function initLangButtons() {
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () {
        window.TOPTENLang.set(b.getAttribute("data-lang"));
      });
    });
  }

  /* nav landmark labels follow the current language */
  function initAria() {
    function apply() {
      var t = function (k) { return window.TOPTEN.i18n[window.TOPTENLang.get()][k] || ""; };
      var main = t("aria.mainNav"), mobile = t("aria.mobileNav");
      document.querySelectorAll(".main-nav").forEach(function (n) { n.setAttribute("aria-label", main); });
      document.querySelectorAll(".drawer-nav").forEach(function (n) { n.setAttribute("aria-label", mobile); });
    }
    apply();
    document.addEventListener("langchange", apply);
  }

  window.TOPTENNav = {
    init: function () { initSticky(); initDrawer(); initActivePage(); initLangButtons(); initAria(); }
  };
})(jQuery);
