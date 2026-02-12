<script setup>
useHead({
  title: 'Free QR Code Generator - Create Custom Logo QR Codes',
  meta: [
    { name: 'description', content: 'Create permanent, high-quality QR codes for free. Customize colors, add your logo, and download in SVG/PNG/PDF. No sign-up required.' },
    { name: 'keywords', content: 'QR code generator, free QR code, custom QR code, QR code with logo, SVG QR code' },
    // Open Graph
    { property: 'og:title', content: 'Free QR Code Generator - Create Custom Logo QR Codes' },
    { property: 'og:description', content: 'Create permanent, high-quality QR codes for free. Customize colors, add your logo, and download in SVG/PNG/PDF.' },
    { property: 'og:url', content: 'https://qr-gen.com/qr-generator' },
    // Twitter
    { name: 'twitter:title', content: 'Free QR Code Generator - Custom & High Quality' },
    { name: 'twitter:description', content: 'Generate custom QR codes instantly. No sign-up needed.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "QR Gen - QR Code Generator",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "Web",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "featureList": "Generate QR Codes for URL, Text, WiFi, vCard, Email, SMS"
      })
    }
  ]
})
</script>

<template>
  <div>
    <!-- Hero/Header Section -->
    <section class="relative overflow-hidden pt-20 pb-12 md:pt-32 md:pb-20">
      <!-- Decorative Blur -->
      <div class="absolute -top-40 -right-40 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
      <div class="absolute top-20 left-0 w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full -z-10"></div>

      <div class="container mx-auto px-6 text-center">
        <h1 class="text-5xl md:text-7xl font-black tracking-tighter leading-none text-white mb-6">
          QR CODE <br />
          <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">GENERATOR</span>
        </h1>
        <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Create customized, high-performance QR codes in seconds. Select a type and enter your details.
        </p>
      </div>
    </section>

    <!-- Generator Section -->
    <section id="generator" class="pb-24 relative">
       <div class="container mx-auto px-6">
          <QrGenerator />
       </div>
    </section>
  </div>
</template>
