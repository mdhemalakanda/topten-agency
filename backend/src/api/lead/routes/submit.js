'use strict';

/* Strapi 5: each file in routes/ is treated as a ROUTER object — it must
 * expose a .routes array. A bare single-route object is silently ignored. */
module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/leads/submit',
      handler: 'lead.submit',
      config: { policies: [] }
    }
  ]
};
