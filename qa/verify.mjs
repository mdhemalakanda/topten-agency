#!/usr/bin/env node
/* Static integrity test suite for the TopTen agency site.
 * Commands: node qa/verify.mjs [content|css|site|all]
 * Exits 1 on any failure. Run after every content/page change.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
const fail = (m) => { failures++; console.log('  FAIL ' + m); };
const ok = (m) => console.log('  ok   ' + m);

function loadContent() {
  const file = path.join(root, 'assets/js/site-content.js');
  if (!fs.existsSync(file)) { fail('assets/js/site-content.js missing'); return null; }
  const src = fs.readFileSync(file, 'utf8');
  const win = {};
  try { new Function('window', src)(win); } catch (e) { fail('site-content.js throws: ' + e.message); return null; }
  if (!win.TOPTEN) { fail('window.TOPTEN missing'); return null; }
  return win.TOPTEN;
}

function checkContent() {
  const T = loadContent();
  if (!T) return;
  for (const k of ['brand', 'contact', 'i18n', 'services', 'process', 'faq', 'projects'])
    if (!(k in T)) fail('TOPTEN.' + k + ' missing');
  if (T.services?.length !== 7) fail('services length=' + T.services?.length + ' expected 7');
  if (T.process?.length !== 6) fail('process length=' + T.process?.length + ' expected 6');
  if (T.faq?.length !== 8) fail('faq length=' + T.faq?.length + ' expected 8');
  if (!Array.isArray(T.projects) || T.projects.length < 2) fail('projects must contain the 2 real builds');
  for (const p of T.projects || []) {
    if (!p.slug) fail('project missing slug');
    for (const k of ['title', 'industry', 'summary', 'challenge', 'approach', 'deliverables', 'images', 'categories'])
      if (!(k in p)) fail('project ' + (p.slug || '?') + ' missing ' + k);
    for (const k of ['cover', 'desktop', 'mobile'])
      if (!p.images?.[k]?.length) fail('project ' + (p.slug || '?') + ' images.' + k + ' missing');
    const imgs = [p.images?.cover, ...(p.images?.desktop || []), ...(p.images?.mobile || [])].filter(Boolean);
    for (const img of imgs) {
      const f = path.join(root, 'assets/images/portfolio', img);
      if (!fs.existsSync(f)) fail('missing portfolio image ' + img);
    }
  }
  const walk = (o, where) => {
    if (!o || typeof o !== 'object') return;
    if ('en' in o || 'bn' in o) {
      if (!('en' in o)) fail(where + ': missing en');
      if (!('bn' in o)) fail(where + ': missing bn');
      return;
    }
    for (const [k, v] of Object.entries(o)) walk(v, where + '.' + k);
  };
  for (const arr of ['services', 'process', 'faq', 'projects'])
    (T[arr] || []).forEach((item, i) => walk(item, arr + '[' + i + ']'));
  for (const l of ['en', 'bn']) if (!T.i18n?.[l] || !Object.keys(T.i18n[l]).length) fail('i18n.' + l + ' dictionary empty');
  if (!failures) ok('content shape, bilingual coverage, image files');
}

function checkCss() {
  const files = ['assets/css/style.css', 'assets/css/animations.css', 'assets/css/responsive.css', 'assets/fonts/fonts.css'];
  for (const f of files) {
    const p = path.join(root, f);
    if (!fs.existsSync(p)) { fail(f + ' missing'); continue; }
    const css = fs.readFileSync(p, 'utf8');
    const open = (css.match(/{/g) || []).length, close = (css.match(/}/g) || []).length;
    if (open !== close) fail(f + ' unbalanced braces ' + open + '/' + close);
    for (const m of css.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) {
      const u = m[2];
      if (u.startsWith('data:')) continue;
      if (!fs.existsSync(path.resolve(path.dirname(p), u))) fail(f + ' url target missing: ' + u);
    }
  }
  // font-face sanity: Manrope weight W must load the -W file; Space Grotesk must cover basic Latin
  const fontsCss = fs.readFileSync(path.join(root, 'assets/fonts/fonts.css'), 'utf8');
  const sgLatin = {};
  for (const m of fontsCss.matchAll(/@font-face\s*{([^}]+)}/g)) {
    const block = m[1];
    const family = (block.match(/font-family:\s*"([^"]+)"/) || [])[1];
    const weight = (block.match(/font-weight:\s*(\d+)/) || [])[1];
    const src = (block.match(/url\(([^)]+)\)/) || [])[1] || '';
    if (family === 'Manrope' && weight && !src.includes('-' + weight + '.woff2'))
      fail('fonts.css: Manrope ' + weight + ' face loads wrong file: ' + src.trim());
    if (family === 'Space Grotesk' && weight) {
      sgLatin[weight] = sgLatin[weight] || /U\+0000-00FF/.test(block);
    }
  }
  if (!fontsCss.includes('U+0000-00FF')) fail('fonts.css: no basic-Latin unicode-range anywhere');
  for (const [w, hasLatin] of Object.entries(sgLatin))
    if (!hasLatin) fail('fonts.css: Space Grotesk ' + w + ' has no face covering basic Latin (U+0000-00FF)');
  if (!failures) ok('css integrity');
}

function checkSite() {
  const T = loadContent();
  if (!T) return;
  const htmls = fs.readdirSync(root).filter((f) => f.endsWith('.html'));
  if (!htmls.length) { fail('no html pages found'); return; }
  const keysets = {
    en: new Set(Object.keys(T.i18n?.en || {})),
    bn: new Set(Object.keys(T.i18n?.bn || {})),
  };
  const headers = new Map();
  for (const f of htmls) {
    const html = fs.readFileSync(path.join(root, f), 'utf8');
    for (const m of html.matchAll(/data-i18n="([^"]+)"/g))
      for (const l of ['en', 'bn']) if (!keysets[l].has(m[1])) fail(f + ': i18n key missing in ' + l + ': ' + m[1]);
    for (const m of html.matchAll(/data-i18n-attr="[^:]+:([^"]+)"/g))
      for (const l of ['en', 'bn']) if (!keysets[l].has(m[1])) fail(f + ': i18n-attr key missing in ' + l + ': ' + m[1]);
    for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      const u = m[1];
      if (/^(https?:|mailto:|tel:|\/\/)/.test(u) || u.startsWith('data:')) continue;
      const clean = u.split('?')[0];
      if (clean.endsWith('.html') || clean === '') continue;
      if (!fs.existsSync(path.join(root, clean))) fail(f + ': broken local ref ' + u);
    }
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((x) => x[1]);
    const dup = [...new Set(ids.filter((v, i) => ids.indexOf(v) !== i))];
    if (dup.length) fail(f + ': duplicate ids: ' + dup.join(', '));
    const h = html.match(/<!-- ═ HEADER ═ -->([\s\S]*?)<!-- ═ \/HEADER ═ -->/);
    if (h) headers.set(f, h[1].replace(/\s+/g, ' ').trim());
    for (const m of html.matchAll(/<img\b[^>]*>/g))
      if (!/alt="[^"]+"/.test(m[0])) fail(f + ': <img> without alt: ' + m[0].slice(0, 80));
  }
  if (new Set(headers.values()).size > 1) fail('header markup drift across pages');
  // lightbox script must actually be loaded on the case-study page
  const cs = htmls.includes('case-study.html') ? fs.readFileSync(path.join(root, 'case-study.html'), 'utf8') : '';
  if (cs && !cs.includes('jquery.magnific-popup.min.js')) fail('case-study.html: magnific-popup JS not loaded (lightbox dead)');
  // contact contract: real contact details must be present — no placeholders.
  // (Before launch the placeholders were required to carry REPLACE-CONTACT markers;
  // now that real details are live, the check below enforces the real values instead.)
  const sc = fs.readFileSync(path.join(root, 'assets/js/site-content.js'), 'utf8');
  if (/8801000000000|hello@topten\.example|1XX-XXXXXXX/.test(sc)) fail('site-content.js: contact placeholder still present');
  if (!/whatsapp: "880\d{10}"/.test(sc)) fail('site-content.js: whatsapp is not a real digits-only international number');
  if (!/email: "[^"]+@[^"]+\.[^"]+"/.test(sc) || /email: "[^"]*\.example"/.test(sc)) fail('site-content.js: email is not a real address');
  // sitemap must not list ?p= query URLs (canonical is the bare template URL)
  const sm = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  if (sm.includes('?p=')) fail('sitemap.xml: lists ?p= URLs that the canonical collapses');
  if (!failures) ok('site integrity (' + htmls.length + ' pages, ' + keysets.en.size + ' i18n keys)');
}

const cmd = process.argv[2] || 'all';
console.log('verify: ' + cmd);
if (cmd === 'content' || cmd === 'all') checkContent();
if (cmd === 'css' || cmd === 'all') checkCss();
if (cmd === 'site' || cmd === 'all') checkSite();
if (failures) { console.log('FAILED: ' + failures + ' problem(s)'); process.exit(1); }
console.log('PASS');
