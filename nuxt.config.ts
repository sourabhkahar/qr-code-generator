// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/sitemap'],
  site: {
    url: 'https://toolcom.org',
    name: 'ToolCom'
  },
  nitro: {
    preset: 'static'
  },
  // Old URLs → new /tools/ URLs (Firebase also sends 301s, see firebase.json)
  routeRules: {
    '/qr-generator': { redirect: { to: '/tools/qr-code-generator', statusCode: 301 } },
    '/favicon-generator': { redirect: { to: '/tools/favicon-generator', statusCode: 301 } }
  },
  css: ['@/assets/css/main.css'],
  runtimeConfig: {
    public: {
      siteUrl: 'https://toolcom.org'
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
