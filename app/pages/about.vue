<script setup lang="ts">
useHead({
  title: 'About ToolCom - Free, Private Online Tools',
  meta: [
    { name: 'description', content: 'ToolCom builds free online tools that run entirely in your browser — no sign-up, no uploads, no watermarks. Learn who we are, how our tools work and how we choose what to build next.' },
    { property: 'og:title', content: 'About ToolCom - Free, Private Online Tools' },
    { property: 'og:description', content: 'Free online tools that run entirely in your browser. Learn who we are and how we work.' },
    { property: 'og:url', content: 'https://toolcom.org/about' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About ToolCom',
        url: 'https://toolcom.org/about',
        description: 'The story and principles behind ToolCom, a collection of free browser-based tools.',
        publisher: {
          '@type': 'Organization',
          name: 'ToolCom',
          url: 'https://toolcom.org',
          logo: 'https://toolcom.org/android-chrome-512x512.png'
        }
      })
    }
  ]
})

const values = [
  { emoji: '🔒', title: 'Your files stay on your device', desc: 'Every ToolCom tool does its work inside your browser using JavaScript and the Canvas API. The text, images and passwords you enter are not uploaded to us, so there is nothing for us to store, leak or sell.' },
  { emoji: '⚡', title: 'Results as you type', desc: 'Because nothing has to travel to a server and back, our tools update instantly. Change a colour or a word and the result redraws in the same moment.' },
  { emoji: '🆓', title: 'Free, without catches', desc: 'No account, no trial that ends after 14 days, no watermark on downloads and no QR codes that stop working unless you pay. The site is supported by a small number of ads.' },
  { emoji: '📚', title: 'Tools that teach', desc: 'Each tool comes with a practical guide written by us: what the output is for, the settings that matter, and the mistakes we have seen people make.' },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 bg-slate-950">
      <div class="absolute -top-40 -right-40 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full -z-10"></div>
      <div class="container mx-auto px-6 max-w-4xl text-center space-y-6">
        <div class="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest">
          About ToolCom
        </div>
        <h1 class="text-5xl md:text-7xl font-black tracking-tighter text-white leading-none">
          Simple tools,<br />
          <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">done properly</span>
        </h1>
        <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          ToolCom is a growing collection of free online tools for everyday digital jobs — making a QR code, creating a favicon, and more to come. Every tool runs in your browser, works on any device and asks nothing from you.
        </p>
      </div>
    </section>

    <!-- Story -->
    <section class="py-20">
      <div class="container mx-auto px-6 max-w-3xl space-y-6 text-slate-400 leading-relaxed text-lg">
        <h2 class="text-3xl md:text-4xl font-black text-white">Why ToolCom exists</h2>
        <p>
          ToolCom started as a single QR code generator. We were tired of "free" generators that asked for an email address, added a watermark, or quietly created a redirect link that stopped working when the trial ended — leaving printed menus and business cards pointing at an error page.
        </p>
        <p>
          So we built our own: a generator that writes your link directly into the QR code, so it works forever and does not depend on us. While building websites we kept needing other small utilities too — a proper favicon pack was the next one — so the project grew into ToolCom, a home for small, focused tools that each do one job well.
        </p>
        <p>
          ToolCom is designed, built and maintained by the developers at <a href="https://glitchhead.in/" target="_blank" rel="noopener" class="text-indigo-400 hover:text-indigo-300">GlitchHead</a>. We use these tools in our own client work, which is how most new features get added: we run into a problem, fix it, and ship the fix to everyone.
        </p>
      </div>
    </section>

    <!-- Values -->
    <section class="py-20 bg-slate-900/30 border-y border-white/5">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-3xl md:text-4xl font-black text-white mb-12 text-center">What we stand for</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="v in values" :key="v.title" class="bg-slate-900/60 border border-white/5 rounded-3xl p-8">
            <div class="text-4xl mb-4">{{ v.emoji }}</div>
            <h3 class="text-xl font-bold text-white mb-3">{{ v.title }}</h3>
            <p class="text-slate-400 leading-relaxed">{{ v.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Tools -->
    <section class="py-20">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-3xl md:text-4xl font-black text-white mb-4 text-center">Our tools today</h2>
        <p class="text-slate-400 text-center max-w-2xl mx-auto mb-12">We would rather ship a few tools that are genuinely useful than a hundred that are half-finished.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <NuxtLink v-for="tool in tools" :key="tool.slug" :to="tool.path" class="group bg-slate-900/60 border border-white/5 hover:border-indigo-500/40 rounded-3xl p-8 transition-all">
            <div class="text-4xl mb-4">{{ tool.emoji }}</div>
            <h3 class="text-xl font-bold text-white mb-2 group-hover:text-indigo-400">{{ tool.name }}</h3>
            <p class="text-slate-400">{{ tool.short }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Editorial -->
    <section class="py-20 bg-slate-900/30 border-y border-white/5">
      <div class="container mx-auto px-6 max-w-3xl space-y-6 text-slate-400 leading-relaxed">
        <h2 class="text-3xl font-black text-white">How we write our guides</h2>
        <p>Our blog and tool guides are written by people who build websites and print materials for a living. Before publishing, we test the advice ourselves — for example, scanning QR codes at different sizes and distances, or checking favicons in Chrome, Safari, Firefox, Android and iOS.</p>
        <p>When something changes — a browser drops support for a format, or Google updates how it displays favicons — we update the article and its date. If you spot a mistake, please <NuxtLink to="/contact" class="text-indigo-400 hover:text-indigo-300">tell us</NuxtLink> and we will fix it.</p>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 text-center">
      <div class="container mx-auto px-6 max-w-2xl">
        <h2 class="text-3xl font-black text-white mb-4">Have an idea for a tool?</h2>
        <p class="text-slate-400 mb-8">Most of our roadmap comes from user suggestions. Tell us what you need and we will consider building it.</p>
        <div class="flex flex-wrap justify-center gap-4">
          <NuxtLink to="/contact" class="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold">Suggest a tool</NuxtLink>
          <NuxtLink to="/tools" class="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-2xl font-bold">Browse tools</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
