<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const canonicalUrl = computed(() => `${config.public.siteUrl}${route.path === '/' ? '' : route.path}`)

// Global SEO and Ads Configuration
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} | QR Code Generator` : 'Free QR Code Generator - Create Custom QR Codes';
  },
  htmlAttrs: {
    lang: 'en',
    dir: 'ltr'
  },
  meta: [
    { name: 'description', content: 'Create beautiful, high-quality QR codes for free. Supports URLs, Text, WiFi, vCard, and more. Customize with logos and download in SVG/PNG/PDF.' },
    { name: 'author', content: 'QR Code Generator Team' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { charset: 'utf-8' },
    // Open Graph
    { property: 'og:site_name', content: 'QR Code Generator' },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_US' },
    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@qrgen' },
  ],
  link: [
    { rel: 'canonical', href: canonicalUrl },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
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
