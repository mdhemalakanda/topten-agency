#!/usr/bin/env node
/* Regenerates backend/src/seed-data.js from assets/js/site-content.js so the
 * Strapi backend seeds EXACTLY the same bilingual content the site ships with.
 * Usage: node qa/generate-seed.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(root, 'assets/js/site-content.js'), 'utf8');
const sandbox = { window: {} };
vm.runInContext(src, vm.createContext(sandbox), { filename: 'site-content.js' });
const T = sandbox.window.TOPTEN;
if (!T) { console.error('TOPTEN missing'); process.exit(1); }

const seed = {
  siteText: Object.keys(T.i18n.en).map((k) => ({
    key: k,
    textEn: T.i18n.en[k] != null ? T.i18n.en[k] : '',
    textBn: T.i18n.bn[k] != null ? T.i18n.bn[k] : T.i18n.en[k]
  })),
  services: T.services.map((s, i) => ({
    order: i + 1,
    icon: s.icon || 'globe',
    titleEn: s.title.en,
    titleBn: s.title.bn,
    taglineEn: s.tagline.en,
    taglineBn: s.tagline.bn,
    problemEn: s.problem.en,
    problemBn: s.problem.bn,
    outcomeEn: s.outcome.en,
    outcomeBn: s.outcome.bn,
    includesEn: JSON.stringify(s.includes.en),
    includesBn: JSON.stringify(s.includes.bn)
  })),
  processSteps: T.process.map((p, i) => ({
    order: i + 1,
    titleEn: p.title.en,
    titleBn: p.title.bn,
    descEn: p.desc.en,
    descBn: p.desc.bn
  })),
  faqs: T.faq.map((f, i) => ({
    order: i + 1,
    questionEn: f.q.en,
    questionBn: f.q.bn,
    answerEn: f.a.en,
    answerBn: f.a.bn
  })),
  budgets: [
    { label: '৳৫,০০০', value: '৳৫,০০০', order: 1, active: true },
    { label: '৳১৫,০০০', value: '৳১৫,০০০', order: 2, active: true },
    { label: '৳৩০,০০০', value: '৳৩০,০০০', order: 3, active: true },
    { label: 'Custom Budget', value: 'Custom Budget', order: 4, active: true }
  ],
  projects: T.projects.map((p, i) => ({
    order: i + 1,
    slug: p.slug,
    client: p.client,
    year: p.year || '',
    liveUrl: p.liveUrl || '',
    titleEn: p.title.en,
    titleBn: p.title.bn,
    industryEn: p.industry.en,
    industryBn: p.industry.bn,
    summaryEn: p.summary.en,
    summaryBn: p.summary.bn,
    challengeEn: p.challenge.en,
    challengeBn: p.challenge.bn,
    approachEn: p.approach.en,
    approachBn: p.approach.bn,
    noteEn: p.note.en,
    noteBn: p.note.bn,
    categories: JSON.stringify(p.categories),
    servicesEn: JSON.stringify(p.services.en),
    servicesBn: JSON.stringify(p.services.bn),
    deliverablesEn: JSON.stringify(p.deliverables.en),
    deliverablesBn: JSON.stringify(p.deliverables.bn),
    images: JSON.stringify(p.images)
  }))
};

const out = '/* AUTO-GENERATED from assets/js/site-content.js by qa/generate-seed.mjs — '
  + 'regenerate after editing site content (node qa/generate-seed.mjs). */\n'
  + 'module.exports = ' + JSON.stringify(seed, null, 2).replace(/[\u2028\u2029]/g, ' ') + ';\n';
fs.writeFileSync(path.join(root, 'backend/src/seed-data.js'), out);
console.log('seed-data.js written:', seed.siteText.length, 'text keys,', seed.services.length, 'services,', seed.processSteps.length, 'process steps,', seed.faqs.length, 'faqs,', seed.projects.length, 'projects');
