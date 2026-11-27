'use strict';

const SERVICES = [
  { titleEn: 'Professional Business Websites', titleBn: 'প্রফেশনাল বিজনেস ওয়েবসাইট', order: 1, active: true },
  { titleEn: 'WordPress Website Design & Development', titleBn: 'ওয়ার্ডপ্রেস ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট', order: 2, active: true },
  { titleEn: 'E-commerce & Online Catalogues', titleBn: 'ই-কমার্স ও অনলাইন ক্যাটালগ', order: 3, active: true },
  { titleEn: 'Website Redesign & Modernization', titleBn: 'ওয়েবসাইট রিডিজাইন ও মডার্নাইজেশন', order: 4, active: true },
  { titleEn: 'Maintenance & Ongoing Care', titleBn: 'মেইনটেন্যান্স ও নিয়মিত যত্ন', order: 5, active: true },
  { titleEn: 'Landing Pages & Campaign Websites', titleBn: 'ল্যান্ডিং পেজ ও ক্যাম্পেইন ওয়েবসাইট', order: 6, active: true },
  { titleEn: 'Bilingual Websites (Bangla ↔ English)', titleBn: 'দ্বিভাষিক ওয়েবসাইট (বাংলা ↔ ইংরেজি)', order: 7, active: true }
];

const BUDGETS = [
  { label: '৳৫,০০০', value: '৳৫,০০০', order: 1, active: true },
  { label: '৳১৫,০০০', value: '৳১৫,০০০', order: 2, active: true },
  { label: '৳৩০,০০০', value: '৳৩০,০০০', order: 3, active: true },
  { label: 'Custom Budget', value: 'Custom Budget', order: 4, active: true }
];

module.exports = {
  async register(/* { strapi }: { strapi: Core.Strapi } */) {},
  async bootstrap({ strapi }) {
    // idempotent seed: services + budget options (never touches existing rows)
    const svc = await strapi.entityService.findMany('api::service.service', { limit: 1 });
    if (!svc.length) for (const s of SERVICES) await strapi.entityService.create('api::service.service', { data: s });
    const bud = await strapi.entityService.findMany('api::budget-option.budget-option', { limit: 1 });
    if (!bud.length) for (const b of BUDGETS) await strapi.entityService.create('api::budget-option.budget-option', { data: b });

    // public permissions: submit leads + read the two dropdown collections (idempotent)
    const publicRole = await strapi.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
    const existing = await strapi.query('plugin::users-permissions.permission').findMany({ where: { role: publicRole.id } });
    const has = (action) => existing.some((p) => p.action === action);
    const wanted = [
      'api::lead.lead.submit',
      'api::service.service.find',
      'api::budget-option.budget-option.find'
    ];
    for (const action of wanted) {
      if (!has(action)) {
        await strapi.query('plugin::users-permissions.permission').create({ data: { action, role: publicRole.id, properties: {}, conditions: [] } });
      }
    }
  }
};
