// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  nitro: {
    preset: 'static'
  },
  css: ['@/assets/css/main.css'],
  runtimeConfig: {
    public: {
      siteUrl: 'https://qr-gen.com'
    }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      script: [
        {
          src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5313705719496946',
          async: true,
          crossorigin: 'anonymous'
        }
      ]
    }
  }
})
