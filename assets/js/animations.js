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
  }

  window.TOPTENReveal = {
    init: init,
    observe: function (el) {
      if (reduced || !io) { el.classList.add("in-view"); return; }
      io.observe(el);
    }
  };
  var reduced = false, io = null;
})();
