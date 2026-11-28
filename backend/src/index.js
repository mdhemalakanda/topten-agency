'use strict';

/* Seeds ALL site content from ./seed-data.js (auto-generated from
 * assets/js/site-content.js by qa/generate-seed.mjs). Idempotent:
 * existing rows are never overwritten — collections seed only when empty,
 * except a one-time migration from the legacy minimal services. */

const SEED = require('./seed-data');

const PUBLIC_ACTIONS = [
  'api::lead.lead.submit',
  'api::service.service.find',
  'api::budget-option.budget-option.find',
  'api::faq.faq.find',
  'api::process-step.process-step.find',
  'api::project.project.find',
  'api::site-text.site-text.find'
];

module.exports = {
  async register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }) {
    /* Site Text single-type: every editable string (BN + EN) */
    const probe = (label, value) => strapi.log.info('seed-probe ' + label + ' → ' + JSON.stringify(value));
    const count = async (uid, limit = 1) => {
      try {
        const rows = await strapi.entityService.findMany(uid, { limit });
        probe(uid, Array.isArray(rows) ? rows.length : rows);
        return Array.isArray(rows) ? rows : [];
      } catch (err) {
        probe(uid, 'ERROR: ' + String(err).slice(0, 120));
        return [];
      }
    };

    const siteTexts = await count('api::site-text.site-text');
    if (!siteTexts.length && SEED.siteText.length) {
      await strapi.entityService.create('api::site-text.site-text', { data: { entries: SEED.siteText } });
      strapi.log.info('seeded site text (' + SEED.siteText.length + ' keys)');
    }

    /* Services — reseed when empty or legacy-minimal; dedupe racing-boot duplicates */
    let svcRows = await count('api::service.service', 200);
    const legacyMinimal = svcRows.length > 0 && svcRows[0].taglineEn === undefined;
    if (legacyMinimal) {
      for (const r of svcRows) await strapi.entityService.delete('api::service.service', r.id);
      svcRows = [];
      for (const s of SEED.services) await strapi.entityService.create('api::service.service', { data: s });
      strapi.log.info('migrated + seeded services (' + SEED.services.length + ')');
    } else {
      // dedupe by bilingual title, keep the lowest id — racing bootstraps can double-seed
      const seen = new Map();
      const dupIds = [];
      for (const r of svcRows) {
        const k = (r.titleEn || '') + '|' + (r.titleBn || '');
        if (seen.has(k)) dupIds.push(r.id);
        else seen.set(k, r.id);
      }
      for (const id of dupIds) await strapi.entityService.delete('api::service.service', id);
      if (dupIds.length) strapi.log.info('deduped services (removed ' + dupIds.length + ')');
    }

    /* FAQs */
    const faqRows = await count('api::faq.faq');
    if (!faqRows.length && SEED.faqs.length) {
      for (const f of SEED.faqs) await strapi.entityService.create('api::faq.faq', { data: f });
      strapi.log.info('seeded faqs (' + SEED.faqs.length + ')');
    }

    /* Process steps */
    const stepRows = await count('api::process-step.process-step');
    if (!stepRows.length && SEED.processSteps.length) {
      for (const s of SEED.processSteps) await strapi.entityService.create('api::process-step.process-step', { data: s });
      strapi.log.info('seeded process steps (' + SEED.processSteps.length + ')');
    }

    /* Projects */
    const projRows = await count('api::project.project');
    if (!projRows.length && SEED.projects.length) {
      for (const p of SEED.projects) await strapi.entityService.create('api::project.project', { data: p });
      strapi.log.info('seeded projects (' + SEED.projects.length + ')');
    }

    /* Budget options */
    const budRows = await count('api::budget-option.budget-option');
    if (!budRows.length && SEED.budgets.length) {
      for (const b of SEED.budgets) await strapi.entityService.create('api::budget-option.budget-option', { data: b });
      strapi.log.info('seeded budget options (' + SEED.budgets.length + ')');
    }

    /* Public permissions (idempotent): submit leads + read dropdown/content collections */
    const publicRole = await strapi.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
    const existing = await strapi.query('plugin::users-permissions.permission').findMany({ where: { role: publicRole.id } });
    const has = (action) => existing.some((p) => p.action === action);
    for (const action of PUBLIC_ACTIONS) {
      if (!has(action)) {
        await strapi.query('plugin::users-permissions.permission').create({ data: { action, role: publicRole.id, properties: {}, conditions: [] } });
        strapi.log.info('public permission added: ' + action);
      }
    }
  }
};
