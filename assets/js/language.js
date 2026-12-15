/* TOPTEN language engine — Bangla default, persisted, no-JS falls back to inline Bangla.
 * URL parameter wins: ?lang=en loads English, ?lang=bn loads Bangla
 * (e.g. work.html?lang=en from an email link). The choice is then persisted
 * and carried onto internal links so navigation keeps the language.
 * Consumes: window.TOPTEN.i18n ; dispatches 'langchange'.
 * Public:   TOPTENLang.get/set/toggle/apply, TOPTENLang.t() → current lang string.
 */
(function () {
  "use strict";
  var KEY = "tt-lang";

  function t() { return window.TOPTENLang ? TOPTENLang.get() : "bn"; }
  function L(obj) { return obj ? (obj[window.TOPTENLang.get()] != null ? obj[window.TOPTENLang.get()] : obj.en) : ""; }

  function apply(lang) {
    var T = window.TOPTEN;
    if (!T || !T.i18n[lang]) return;
    var dict = T.i18n[lang];

    document.body.classList.add("lang-fading");

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v == null) return;
      if (el.getAttribute("data-i18n-mode") === "html") el.innerHTML = v;
      else el.textContent = v;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var v = dict[parts[1]];
        if (v != null) el.setAttribute(parts[0], v);
      });
    });

    document.querySelectorAll("[data-brand]").forEach(function (el) {
      var field = el.getAttribute("data-brand");
      var v = L(T.brand[field]);
      if (v) el.textContent = v;
    });

    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    var langLabel = dict["misc.lang"];
    if (langLabel) document.querySelectorAll(".lang-switch").forEach(function (g) {
      g.setAttribute("aria-label", langLabel);
    });

    current = lang;
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }
    syncUrl(lang);

    window.setTimeout(function () { document.body.classList.remove("lang-fading"); }, 240);
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  function urlLang() {
    try {
      var p = new URLSearchParams(window.location.search).get("lang");
      return p === "en" || p === "bn" ? p : null;
    } catch (e) { return null; }
  }

  /* Reflect the active language in the address bar (?lang=en|bn) and carry
   * it onto internal page links, so a shared/copied link keeps the language. */
  function syncUrl(lang) {
    try {
      var url = new URL(window.location.href);
      if (url.searchParams.get("lang") !== lang) {
        url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url.toString());
      }
    } catch (e) { /* file:// or old browser */ }
    document.querySelectorAll('a[href$=".html"], a[href*=".html?"], a[href*=".html#"]').forEach(function (a) {
      try {
        var u = new URL(a.getAttribute("href"), window.location.href);
        if (u.origin !== window.location.origin) return;
        u.searchParams.set("lang", lang);
        a.setAttribute("href", u.pathname.split("/").pop() + u.search + u.hash);
      } catch (e) { /* leave link as-is */ }
    });
  }

  var current = null;
  function get() {
    if (current) return current;
    var fromUrl = urlLang();
    if (fromUrl) return fromUrl;
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* private mode */ }
    return saved === "en" ? "en" : "bn";
  }
  function set(lang) { apply(lang === "en" ? "en" : "bn"); }
  function toggle() { set(get() === "bn" ? "en" : "bn"); }

  document.addEventListener("DOMContentLoaded", function () { apply(get()); });

  window.TOPTENLang = { get: get, set: set, toggle: toggle, apply: apply, L: L, t: t };
})();
