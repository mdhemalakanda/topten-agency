'use strict';
const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::lead.lead', ({ strapi }) => ({
  digitsOnly(value) {
    const map = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
    return String(value == null ? '' : value).replace(/./g, (ch) => map[ch] || (/\d/.test(ch) ? ch : ''));
  },
  validate(p) {
    const errors = [];
    const name = String(p.name || '').trim();
    if (name.length < 2 || name.length > 80) errors.push('name');
    const email = String(p.email || '').trim();
    if (!email || email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push('email');
    const phone = String(p.phone || '').trim();
    const digits = (phone.match(/\d/g) || []).length;
    if (digits < 7 || digits > 15 || !/^[+()\d\s.\-]+$/.test(phone)) errors.push('phone');
    const service = String(p.service || '').trim();
    if (!service || service.length > 80) errors.push('service');
    const message = String(p.projectDescription || '').trim();
    if (message.length < 10 || message.length > 3000) errors.push('message');
    if (String(p.budgetSelection || '') === 'Custom Budget') {
      const cb = this.digitsOnly(p.customBudget);
      if (!cb || cb.length < 3 || cb.length > 12) errors.push('customBudget');
    } else if (String(p.customBudget || '').trim() !== '') {
      errors.push('customBudget');
    }
    return errors;
  },
  clean(value, maxLen) {
    let s = String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, maxLen || 500);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // spreadsheet formula-injection guard
    return s;
  },
  makeLeadId() {
    return 'TT-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  },
  prepare(p) {
    const errors = this.validate(p);
    if (errors.length) return { errors };
    const data = {
      leadId: 'TT-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(),
      submittedAt: new Date(),
      name: this.clean(p.name, 80),
      company: this.clean(p.company, 120),
      email: this.clean(p.email, 120),
      phone: this.clean(p.phone, 24),
      service: this.clean(p.service, 80),
      budgetSelection: this.clean(p.budgetSelection, 40),
      customBudget: this.digitsOnly(p.customBudget).slice(0, 12),
      projectDescription: this.clean(p.projectDescription, 3000),
      pageUrl: this.clean(p.pageUrl, 500),
      referrer: this.clean(p.referrer, 500),
      utmSource: this.clean(p.utmSource, 120),
      utmMedium: this.clean(p.utmMedium, 120),
      utmCampaign: this.clean(p.utmCampaign, 120),
      leadStatus: 'New'
    };
    return { data, errors };
  }
}));
