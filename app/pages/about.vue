<script setup lang="ts">
useHead({
  title: 'About Us - The QR Gen Mission',
  meta: [
    { name: 'description', content: 'We redefine the digital bridge with aesthetic, high-performance QR codes. Learn about our mission to make every scan beautiful.' },
    { name: 'keywords', content: 'QR code generator about, QR code mission, best QR code tool, aesthetic QR codes' },
    // Open Graph
    { property: 'og:title', content: 'About QR Gen - Redefining the Code' },
    { property: 'og:description', content: 'Technology should be beautiful. Discover how we are changing the way the world scans.' },
    { property: 'og:url', content: 'https://qr-gen.com/about' },
    // Twitter
    { name: 'twitter:title', content: 'About QR Gen' },
    { name: 'twitter:description', content: 'We make QR codes that people actually want to scan.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "QR Gen",
        "url": "https://qr-gen.com",
        "logo": "https://qr-gen.com/logo.png",
        "sameAs": [
          "https://twitter.com/qrgen",
          "https://facebook.com/qrgen"
        ]
      })
    }
  ]
})
</script>

<template>
  <div class="container mx-auto px-6 py-20">
    <div class="max-w-4xl mx-auto space-y-20">
      <div class="text-center md:text-left space-y-6 animate-fade-in">
        <h1 class="text-5xl md:text-7xl font-black text-white">REDEFINING <br /> THE <span class="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">CODE</span>.</h1>
        <p class="text-2xl text-slate-400 leading-relaxed max-w-2xl font-light">
          We believe technology should be as beautiful as it is functional. QR GEN was born from a desire to make the physical-to-digital bridge a premium experience.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-slate-900/50 border border-white/5 p-10 rounded-[2.5rem] space-y-4 hover:border-indigo-500/30 transition-all">
          <div class="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center text-xl">🎨</div>
          <h3 class="text-xl font-bold text-white">Branded for You</h3>
          <p class="text-slate-400">Custom colors, logos, and frame shapes designed to fit your unique brand identity perfectly.</p>
        </div>
        
        <div class="bg-slate-900/50 border border-white/5 p-10 rounded-[2.5rem] space-y-4 hover:border-indigo-500/30 transition-all">
          <div class="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-xl">🚀</div>
          <h3 class="text-xl font-bold text-white">Global Velocity</h3>
          <p class="text-slate-400">Our infrastructure ensures your dynamic QR codes resolve instantly, no matter where your audience is.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 1s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
