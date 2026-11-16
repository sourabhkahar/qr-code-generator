<script setup lang="ts">
useHead({
  title: '',
  meta: [
    { name: 'description', content: 'ToolCom: free online tools that run instantly in your browser. Create QR codes for links, Wi-Fi and contact cards, or turn your logo into a complete favicon pack. No sign-up, no uploads, no watermarks.' },
    { property: 'og:title', content: 'ToolCom - Free Online Tools That Run in Your Browser' },
    { property: 'og:description', content: 'QR code generator, favicon generator and more. Free, instant and private — nothing leaves your device.' },
    { property: 'og:url', content: 'https://toolcom.org/' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            name: 'ToolCom',
            url: 'https://toolcom.org/',
            description: 'Free online tools that run in your browser.'
          },
          {
            '@type': 'Organization',
            name: 'ToolCom',
            url: 'https://toolcom.org/',
            logo: 'https://toolcom.org/android-chrome-512x512.png'
          }
        ]
      })
    }
  ]
})

const steps = [
  { n: '1', title: 'Open a tool', desc: 'Pick the tool you need. It loads once, like any web page — there is nothing to install and no account to create.' },
  { n: '2', title: 'Add your content', desc: 'Type a link, paste text or drop in an image. Your browser does all the processing, so the result appears instantly as you work.' },
  { n: '3', title: 'Download and use', desc: 'Save the finished file — PNG, SVG, ICO or ZIP. It is yours to use anywhere, including commercial projects, with no watermark.' },
]

const latest = [
  { slug: 'qr-code-complete-guide', emoji: '📘', title: 'QR Codes Explained: The Complete Guide', excerpt: 'History, how the black-and-white grid actually stores data, error correction levels, static vs dynamic codes and real-world uses.' },
  { slug: 'qr-code-best-practices', emoji: '🎨', title: 'QR Code Design Best Practices', excerpt: 'Colour contrast, quiet zones, minimum print sizes and calls to action that get your codes scanned.' },
  { slug: 'qr-codes-for-restaurants', emoji: '🍽️', title: 'QR Code Menus for Restaurants', excerpt: 'How to set up, design and maintain a contactless menu that customers actually like using.' },
]

const faqs = [
  { q: 'Are ToolCom tools really free?', a: 'Yes. Every tool is free to use with no limits, no account and no watermark. The site is supported by a small number of ads, which is why we can keep the tools free.' },
  { q: 'Do you upload or store my files?', a: 'No. Our tools run entirely in your web browser. Images you drop into the favicon generator and text you type into the QR code generator are processed on your own device and never sent to our servers.' },
  { q: 'Do the QR codes expire?', a: 'Never. ToolCom creates static QR codes — your link or text is written directly into the pattern. There is no redirect service in between that could be switched off, so the code keeps working as long as your link does.' },
  { q: 'Can I use the files for commercial projects?', a: 'Yes. Anything you create with ToolCom belongs to you. Use it on packaging, menus, business cards, client websites or apps without attribution.' },
  { q: 'Do the tools work on my phone?', a: 'Yes. Every tool is designed to work on mobile, tablet and desktop browsers, including Chrome, Safari, Firefox and Edge.' },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 bg-slate-950">
      <div class="absolute -top-40 -right-40 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full -z-10"></div>
      <div class="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full -z-10"></div>
      <div class="container mx-auto px-6 text-center max-w-4xl space-y-8">
        <div class="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest">
          <span class="w-2 h-2 bg-indigo-500 rounded-full"></span>
          Free · Instant · Private
        </div>
        <h1 class="text-5xl md:text-7xl font-black tracking-tighter leading-none text-white">
          Free online tools that<br />
          <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">run in your browser</span>
        </h1>
        <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Create QR codes, generate favicons and get everyday digital jobs done in seconds. Everything happens on your device — no sign-up, no uploads, no watermarks.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <NuxtLink to="/tools" class="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-500/20 active:scale-95">Browse all tools</NuxtLink>
          <NuxtLink to="/blog" class="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-10 py-4 rounded-2xl font-black text-lg">Read the guides</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Tools grid -->
    <section class="py-16">
      <div class="container mx-auto px-6 max-w-6xl">
        <h2 class="text-3xl md:text-4xl font-black text-white mb-10 text-center">Popular tools</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <NuxtLink v-for="tool in tools" :key="tool.slug" :to="tool.path" class="group bg-slate-900/50 border border-white/5 hover:border-indigo-500/40 rounded-3xl p-8 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col">
            <div class="flex items-center gap-4 mb-4">
              <div class="text-5xl">{{ tool.emoji }}</div>
              <div>
                <span class="text-xs font-bold uppercase tracking-widest text-indigo-400">{{ tool.category }}</span>
                <h3 class="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors">{{ tool.name }}</h3>
              </div>
            </div>
            <p class="text-slate-400 leading-relaxed mb-6">{{ tool.description }}</p>
            <ul class="grid grid-cols-2 gap-2 text-sm text-slate-300 mb-6">
              <li v-for="f in tool.features" :key="f" class="flex items-start gap-2"><span class="text-indigo-400">✓</span>{{ f }}</li>
            </ul>
            <span class="mt-auto text-indigo-400 font-bold">Open {{ tool.name }} →</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Why browser-based -->
    <section class="py-20 bg-slate-900/30 border-y border-white/5">
      <div class="container mx-auto px-6 max-w-4xl space-y-6">
        <h2 class="text-3xl md:text-4xl font-black text-white">Why "runs in your browser" matters</h2>
        <p class="text-slate-400 text-lg leading-relaxed">
          Most online converters and generators work by uploading your file to their server, processing it there and sending the result back. That is slower, and it means a copy of your logo, your Wi-Fi password or your contact details now sits on someone else's computer.
        </p>
        <p class="text-slate-400 text-lg leading-relaxed">
          ToolCom works differently. When you open a tool, your browser downloads a small program and runs it locally using standard web technology (JavaScript and the HTML Canvas). Your input never leaves your device. You can even disconnect from the internet after the page loads and the tools keep working.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div class="bg-slate-950 border border-white/5 rounded-2xl p-6">
            <h3 class="text-white font-bold mb-2">🔒 Private by design</h3>
            <p class="text-slate-400 text-sm">No uploads means nothing to leak. Safe for client logos and personal data.</p>
          </div>
          <div class="bg-slate-950 border border-white/5 rounded-2xl p-6">
            <h3 class="text-white font-bold mb-2">⚡ Instant results</h3>
            <p class="text-slate-400 text-sm">No waiting for a server. Changes redraw the moment you make them.</p>
          </div>
          <div class="bg-slate-950 border border-white/5 rounded-2xl p-6">
            <h3 class="text-white font-bold mb-2">♾️ No limits</h3>
            <p class="text-slate-400 text-sm">Because you use your own device's power, there are no daily caps or queues.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section class="py-20">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-3xl md:text-4xl font-black text-white mb-12 text-center">How it works</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="s in steps" :key="s.n" class="bg-slate-900/50 border border-white/5 rounded-3xl p-8">
            <div class="w-10 h-10 rounded-full bg-indigo-600 text-white font-black flex items-center justify-center mb-4">{{ s.n }}</div>
            <h3 class="text-xl font-bold text-white mb-2">{{ s.title }}</h3>
            <p class="text-slate-400">{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Latest guides -->
    <section class="py-20 bg-slate-900/30 border-y border-white/5">
      <div class="container mx-auto px-6 max-w-6xl">
        <div class="flex items-end justify-between mb-10 gap-4">
          <h2 class="text-3xl md:text-4xl font-black text-white">Guides &amp; tutorials</h2>
          <NuxtLink to="/blog" class="text-indigo-400 font-bold whitespace-nowrap">All articles →</NuxtLink>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <NuxtLink v-for="a in latest" :key="a.slug" :to="`/blog/${a.slug}`" class="group bg-slate-950/60 border border-white/5 hover:border-indigo-500/30 rounded-3xl p-6 transition-all">
            <div class="text-4xl mb-4">{{ a.emoji }}</div>
            <h3 class="text-lg font-bold text-white group-hover:text-indigo-400 mb-2">{{ a.title }}</h3>
            <p class="text-slate-400 text-sm">{{ a.excerpt }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-20">
      <div class="container mx-auto px-6 max-w-3xl">
        <h2 class="text-3xl md:text-4xl font-black text-white mb-10 text-center">Frequently asked questions</h2>
        <div class="space-y-4">
          <details v-for="f in faqs" :key="f.q" class="bg-slate-900/50 border border-white/5 rounded-2xl p-6">
            <summary class="text-white font-bold cursor-pointer">{{ f.q }}</summary>
            <p class="text-slate-400 mt-3 leading-relaxed">{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>
  </div>
</template>
