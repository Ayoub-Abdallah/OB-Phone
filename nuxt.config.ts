// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxthub/core', // Uses local SQLite in development
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxtjs/tailwindcss',
    'nuxt-auth-utils',
    '@pinia/nuxt',
    '@nuxtjs/i18n',
  ],

  // App metadata. Title and favicon are set dynamically in app.vue from the
  // configurable branding (site title + uploaded favicon), so they are not
  // hard-coded here.
  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#004890' },
      ],
      link: [
        { rel: 'apple-touch-icon', href: '/branding/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.json' },
        // Fonts (Tajawal, Space Grotesk, DM Sans) are self-hosted by
        // @nuxt/fonts; no external Google Fonts stylesheet needed
      ],
      // Inline script to set direction immediately based on cookie (prevents flicker)
      script: [
        {
          innerHTML: `(function(){var c=document.cookie.match(/i18n_redirected=([^;]+)/);var l=c?c[1]:'fr';document.documentElement.dir=l==='ar'?'rtl':'ltr';document.documentElement.lang=l;})()`,
          type: 'text/javascript',
        },
      ],
    },
  },

  // NuxtHub uses local SQLite in development mode
  hub: {
    database: true,
    // Product images & technical PDFs: Cloudflare R2 in production,
    // .data/hub/blob on local disk in development
    blob: true,
    // kv: true, // Disabled - not needed
  },

  // Session configuration for network access
  nitro: {
    experimental: {
      openAPI: true,
    },
  },

  // i18n configuration
  i18n: {
    locales: [
      { code: 'fr', name: 'Français', file: 'fr.json', dir: 'ltr' },
      { code: 'en', name: 'English', file: 'en.json', dir: 'ltr' },
      { code: 'ar', name: 'العربية', file: 'ar.json', dir: 'rtl' },
    ],
    defaultLocale: 'fr',
    langDir: 'locales',
    strategy: 'no_prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      alwaysRedirect: false,
      fallbackLocale: 'fr',
    },
  },

  // Runtime config for admin operations
  runtimeConfig: {
    // Server-only (not exposed to client)
    adminSecretKey: '', // Set via NUXT_ADMIN_SECRET_KEY env var
    session: {
      cookie: {
        sameSite: 'lax',
        secure: false, // Set to true in production with HTTPS
      },
    },
  },

  // Pinia configuration
  pinia: {
    storesDirs: ['./app/stores/**'],
  },
});
