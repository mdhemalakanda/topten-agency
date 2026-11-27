'use strict';
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::lead.lead', ({ strapi }) => ({
  async submit(ctx) {
    let body = ctx.request.body || {};
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
    const p = body.data || body;

    // honeypot: bots fill it — answer success, save nothing
    if (String(p.honeypotWebsite || p.website || '').trim() !== '') {
      return ctx.send({ ok: true, dropped: true });
    }

    const { data, errors } = strapi.service('api::lead.lead').prepare(p);
    if (errors.length) {
      return ctx.badRequest('Validation failed', { errors });
    }

    const entity = await strapi.entityService.create('api::lead.lead', { data });
    return ctx.send({ ok: true, leadId: data.leadId, id: entity.id });
  }
}));
