// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@nuxt/hints'],

  ssr: false,

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    openrouterApiKey: process.env.NUXT_OPENROUTER_API_KEY,
    openrouterModel: process.env.NUXT_OPENROUTER_MODEL || 'moonshotai/kimi-k2.7-code',
    tursoUrl: process.env.NUXT_TURSO_URL,
    tursoToken: process.env.NUXT_TURSO_TOKEN,
    arcjetKey: process.env.NUXT_ARCJET_KEY,
    public: {
      siteUrl: process.env.NUXT_SITE_URL,
      posthogPublicKey: 'phc_kxvBY4N35ABcN10M5mFdT0zjHVKiOQdJVSXQ5JYefot',
      posthogHost: 'https://eu.i.posthog.com',
      posthogDefaults: '2025-11-30'
    }
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
