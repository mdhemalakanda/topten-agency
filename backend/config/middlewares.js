module.exports = [
  'strapi::errors',
  'strapi::security',
  {
    name: 'strapi::cors',
    config: {
      origin: ['http://localhost:8419', 'http://localhost:8000', 'http://127.0.0.1:8419', 'http://127.0.0.1:8000', 'https://mdhemalakanda.github.io'],
      headers: ['Content-Type', 'Authorization']
    }
  },
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public'
];
