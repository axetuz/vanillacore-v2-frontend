// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
        backendUrl: process.env.BACKEND_URL || 'http://localhost:3001',
    },
  },

  css: [
    '~/assets/css/tailwind.css'
  ],

  devtools: {
    enabled: false,
    vscode: {},
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
      devtools: {
        enabled: true,
      },
    },
  },

  compatibilityDate: '2024-11-13',

  modules: [
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxt/fonts',
    '@nuxtjs/google-fonts',
    '@nuxtjs/tailwindcss',
    '@nuxt/content',
  ]})