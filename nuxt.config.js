export default {
  // Nuxt 2 target: server (SSR)
  target: 'server',
  ssr: true,

  head: {
    title: 'Nuxt 2 CMS Demo',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    ],
  },

  css: ['~/assets/global.css'],

  // Публичные переменные (доступны клиенту)
  publicRuntimeConfig: {
    strapiPublicUrl: process.env.NUXT_PUBLIC_STRAPI_URL || 'https://strapi.claus.nightly-proxy.work',
    directusPublicUrl: process.env.NUXT_PUBLIC_DIRECTUS_URL || 'https://directus.claus.nightly-proxy.work',
    directusViewerToken: process.env.NUXT_PUBLIC_DIRECTUS_VIEWER_TOKEN || 'viewer-public-token-2026',
  },

  // Приватные переменные (только сервер, не утекают клиенту)
  privateRuntimeConfig: {
    strapiUrl: process.env.NUXT_STRAPI_URL || 'http://127.0.0.1:1337',
    directusUrl: process.env.NUXT_DIRECTUS_URL || 'http://127.0.0.1:8055',
    directusToken: process.env.NUXT_DIRECTUS_TOKEN || 'nuxt-demo-static-token-2026',
  },

  // serverMiddleware — аналог Nitro server routes в Nuxt 2
  serverMiddleware: [
    { path: '/api/strapi', handler: '~/server-middleware/strapi.js' },
    { path: '/api/directus', handler: '~/server-middleware/directus.js' },
    { path: '/api/uzum', handler: '~/server-middleware/uzum.js' },
  ],

  build: {},
}
