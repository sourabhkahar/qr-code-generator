<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const canonicalUrl = computed(() => `${config.public.siteUrl}${route.path === '/' ? '' : route.path}`)

// Global SEO and Ads Configuration
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} | ToolCom` : 'ToolCom - Free Online Tools That Run in Your Browser';
  },
  htmlAttrs: {
    lang: 'en',
    dir: 'ltr'
  },
  meta: [
    { name: 'description', content: 'ToolCom offers free, fast, privacy-friendly online tools — QR code generator, favicon generator and more. Everything runs instantly in your browser, no sign-up needed.' },
    { name: 'author', content: 'ToolCom' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { charset: 'utf-8' },
    // Open Graph
    { property: 'og:site_name', content: 'ToolCom' },
    { property: 'og:url', content: canonicalUrl },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_US' },
    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
  ],
  link: [
    { rel: 'canonical', href: canonicalUrl },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap' }
  ]
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
/* Nuxt Page transitions */
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
