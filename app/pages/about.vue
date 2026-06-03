<script setup lang="ts">
useHead({
  title: 'About QR GEN - Our Mission, Story & Values',
  meta: [
    { name: 'description', content: 'Learn about QR GEN — why we built a free, no-signup QR code generator, our commitment to privacy, and what drives our product decisions. Built for creators, businesses, and makers.' },
    { name: 'keywords', content: 'about qr gen, qr code generator about, free qr code tool, qr gen mission, who made qr gen' },
    { property: 'og:title', content: 'About QR GEN - Our Mission & Story' },
    { property: 'og:description', content: 'Why we built a free, privacy-first QR code generator — and what we believe about tools on the internet.' },
    { property: 'og:url', content: 'https://qr-gen.com/about' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": "About QR GEN",
        "url": "https://qr-gen.com/about",
        "description": "The story and mission behind QR GEN, a free QR code generator.",
        "publisher": {
          "@type": "Organization",
          "name": "QR GEN",
          "url": "https://qr-gen.com",
          "logo": "https://qr-gen.com/logo.png"
        }
      })
    }
  ]
})

const values = [
  { emoji: '🔒', title: 'Privacy First', color: 'indigo', desc: 'Every QR code you generate is processed entirely in your browser. We never see your data, never store your URLs, and never sell anything to anyone. Your information is yours.' },
  { emoji: '⚡', title: 'Zero Friction', color: 'purple', desc: 'No sign-up. No email confirmation. No paywall hidden three steps in. Open the tool, create your code, download it. That\'s the entire experience — as it should be.' },
  { emoji: '🎨', title: 'Quality Over Quantity', color: 'pink', desc: 'We\'d rather do one thing exceptionally well than ten things adequately. QR code generation should produce professional-grade output — SVG files, proper error correction, clean design.' },
  { emoji: '♿', title: 'Accessible to All', color: 'teal', desc: 'The best tools on the internet are free. We believe every business owner, student, artist, or tinkerer deserves access to a great QR code tool regardless of their budget.' },
]

const stats = [
  { value: '6+', label: 'QR code types supported' },
  { value: '100%', label: 'Browser-based, zero data stored' },
  { value: 'SVG', label: 'Infinitely scalable export format' },
  { value: 'Free', label: 'No account, no subscription, ever' },
]

const qrFeatures = [
  { emoji: '🔗', label: 'URL / Website Link', desc: 'The most common type. Link to any webpage.' },
  { emoji: '📝', label: 'Plain Text', desc: 'Encode any text message directly.' },
  { emoji: '📶', label: 'Wi-Fi Network', desc: 'Share network credentials via scan.' },
  { emoji: '👤', label: 'vCard Contact', desc: 'Full contact card — name, email, phone, address.' },
  { emoji: '✉️', label: 'Email', desc: 'Pre-populate an email with recipient, subject, body.' },
  { emoji: '💬', label: 'SMS Message', desc: 'Launch a pre-written SMS to any number.' },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 bg-slate-950">
      <div class="absolute -top-40 -right-40 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
      <div class="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full -z-10"></div>

      <div class="container mx-auto px-6 max-w-5xl">
        <div class="text-center space-y-6">
          <div class="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest">
            <span class="w-2 h-2 bg-indigo-500 rounded-full"></span>
            Our Story
          </div>
          <h1 class="text-5xl md:text-7xl font-black tracking-tighter text-white leading-none">
            REDEFINING <br />
            <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">THE CODE</span>
          </h1>
          <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            We believe every good tool on the internet should be free, fast, and private. QR GEN is our commitment to that belief — no accounts, no data collection, no nonsense.
          </p>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="py-10 bg-slate-900/40 border-y border-white/5">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div v-for="stat in stats" :key="stat.label" class="space-y-1">
            <div class="text-3xl font-black text-indigo-400">{{ stat.value }}</div>
            <div class="text-slate-500 text-sm">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Origin Story -->
    <section class="py-20">
      <div class="container mx-auto px-6 max-w-4xl">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">Why We Built This</h2>
            <div class="space-y-4 text-slate-400 leading-relaxed">
              <p>
                The internet is full of QR code generators — but most of them are frustrating experiences. They push you to create an account before you can generate a single code. They watermark the output until you upgrade. They hide the basic features behind a subscription. They quietly collect your data.
              </p>
              <p>
                We built QR GEN because we needed a QR code generator that just worked. No friction. No dark patterns. No monthly fee for features that should be free. A professional-grade tool that respects your time and your privacy.
              </p>
              <p>
                The result is a generator that processes everything in your browser — your URLs and data never leave your device. You get clean, high-resolution SVG output that scales perfectly from a business card to a billboard. And you get it in seconds, without handing over your email address.
              </p>
            </div>
          </div>
          <div class="space-y-4">
            <div class="bg-slate-900/60 border border-white/5 rounded-3xl p-8">
              <div class="text-4xl mb-4">🧪</div>
              <h3 class="text-xl font-bold text-white mb-3">Built for the Real World</h3>
              <p class="text-slate-400 text-sm leading-relaxed">
                We designed QR GEN for actual use cases: restaurant menus that need to update weekly, business cards that need vCard QR codes, developers testing deep links, teachers sharing Wi-Fi passwords. Real problems, not demos.
              </p>
            </div>
            <div class="bg-slate-900/60 border border-white/5 rounded-3xl p-8">
              <div class="text-4xl mb-4">🌍</div>
              <h3 class="text-xl font-bold text-white mb-3">Used by People Worldwide</h3>
              <p class="text-slate-400 text-sm leading-relaxed">
                From solo entrepreneurs in São Paulo to event coordinators in Tokyo, our tool is used by people who need reliable, professional QR codes without the enterprise price tag.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="py-20 bg-slate-900/30 border-y border-white/5">
      <div class="container mx-auto px-6 max-w-5xl">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-black text-white">What We Stand For</h2>
          <p class="text-slate-400 mt-4 max-w-xl mx-auto">The principles that guide every product decision we make.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            v-for="value in values"
            :key="value.title"
            class="bg-slate-950/60 border border-white/5 p-8 rounded-3xl hover:border-indigo-500/30 transition-all group"
          >
            <div class="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
              {{ value.emoji }}
            </div>
            <h3 class="text-xl font-bold text-white mb-3">{{ value.title }}</h3>
            <p class="text-slate-400 leading-relaxed">{{ value.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- What We Support -->
    <section class="py-20">
      <div class="container mx-auto px-6 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black text-white mb-6 text-center">What Our Generator Supports</h2>
        <p class="text-slate-400 text-center max-w-2xl mx-auto mb-12 leading-relaxed">
          QR GEN isn't a one-trick tool. We support a comprehensive range of QR code data types to cover every real-world use case.
        </p>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div v-for="item in qrFeatures" :key="item.label"
          class="bg-slate-900/40 border border-white/5 rounded-2xl p-5 hover:border-indigo-500/20 transition-colors">
            <div class="text-2xl mb-3">{{ item.emoji }}</div>
            <div class="font-bold text-white text-sm mb-1">{{ item.label }}</div>
            <div class="text-slate-500 text-xs leading-relaxed">{{ item.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 bg-slate-900/30 border-t border-white/5">
      <div class="container mx-auto px-6 text-center max-w-2xl">
        <h2 class="text-3xl font-black text-white mb-4">Ready to create?</h2>
        <p class="text-slate-400 mb-8">Experience the fastest, most privacy-respecting QR code generator on the internet.</p>
        <div class="flex flex-wrap gap-4 justify-center">
          <NuxtLink
            to="/qr-generator"
            class="inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-indigo-500/20 active:scale-95"
          >
            Generate a QR Code
          </NuxtLink>
          <NuxtLink
            to="/blog"
            class="inline-block bg-white/5 hover:bg-white/10 border border-white/10 text-white px-10 py-4 rounded-2xl font-black text-lg transition-all active:scale-95"
          >
            Read Our Blog
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
