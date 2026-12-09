/* TOPTEN reveal engine — IntersectionObserver, once, staggered via --rd.
 * Respects prefers-reduced-motion and no-JS (CSS side handles both).
 * Public: TOPTENReveal.init()
 */
(function () {
  "use strict";

  function init() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in-view"); });
      io = null;
      return;
    }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = el.getAttribute("data-reveal-delay");
        if (delay) el.style.setProperty("--rd", delay + "ms");
        el.classList.add("in-view");
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    els.forEach(function (el) { io.observe(el); });
    /* Safety net: an element the observer misses must never stay
     * invisible. On load, on scroll and on a delayed sweep, reveal any
     * [data-reveal] already at or above the viewport bottom. Below-fold
     * elements keep their scroll animation — they are only revealed once
     * they actually enter the viewport. */
    if (!sweepWired) {
      sweepWired = true;
      window.addEventListener("load", sweepReveals);
      var ticking = false;
      window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () { sweepReveals(); ticking = false; });
      }, { passive: true });
      window.setTimeout(sweepReveals, 2500);
    }
    sweepReveals();
  }

  function sweepReveals() {
    var bottom = window.innerHeight || document.documentElement.clientHeight;
    document.querySelectorAll("[data-reveal]:not(.in-view)").forEach(function (el) {
      if (el.getBoundingClientRect().top <= bottom) el.classList.add("in-view");
    });
  }

  window.TOPTENReveal = {
    init: init,
    observe: function (el) {
      if (reduced || !io) { el.classList.add("in-view"); return; }
      io.observe(el);
    }
  };
  var reduced = false, io = null, sweepWired = false;
})();
