<script setup lang="ts">
useHead({
  title: 'Blog - Guides & Tutorials',
  meta: [
    { name: 'description', content: 'Explore in-depth guides, tutorials, and tips on QR codes. Learn how to use QR codes for business, marketing, restaurants, and more.' },
    { name: 'keywords', content: 'qr code blog, qr code guide, qr code tips, qr code marketing, qr code for business' },
    { property: 'og:title', content: 'ToolCom Blog - Guides & Tutorials' },
    { property: 'og:description', content: 'In-depth articles and how-to guides for QR code technology.' },
    { property: 'og:url', content: 'https://toolcom.org/blog' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "ToolCom Blog",
        "url": "https://toolcom.org/blog",
        "description": "In-depth guides, tutorials, and industry insights on QR code technology.",
        "publisher": {
          "@type": "Organization",
          "name": "ToolCom"
        }
      })
    }
  ]
})

const articles = [
  {
    slug: 'qr-code-complete-guide',
    category: 'Guide',
    categoryColor: 'indigo',
    readTime: '10 min read',
    date: 'Nov 16, 2026',
    emoji: '📘',
    title: 'QR Codes Explained: The Complete Guide',
    excerpt: 'Where QR codes came from, how the pattern actually stores data, what error correction levels mean, static vs dynamic codes, and where QR codes are used today.',
  },
  {
    slug: 'qr-codes-for-business',
    category: 'Business',
    categoryColor: 'indigo',
    readTime: '8 min read',
    date: 'May 28, 2025',
    emoji: '📈',
    title: 'How to Use QR Codes to Grow Your Business in 2025',
    excerpt: 'From storefront signage to digital marketing campaigns, QR codes are one of the most cost-effective tools available to small and medium businesses. Learn proven strategies used by top brands.',
  },
  {
    slug: 'qr-codes-for-restaurants',
    category: 'Hospitality',
    categoryColor: 'orange',
    readTime: '6 min read',
    date: 'May 15, 2025',
    emoji: '🍽️',
    title: 'The Complete Guide to QR Code Menus for Restaurants',
    excerpt: 'Contactless menus went from a pandemic necessity to a permanent upgrade. Discover how to set up, design, and manage a QR code menu that improves your customer experience and cuts printing costs.',
  },
  {
    slug: 'qr-code-best-practices',
    category: 'Design',
    categoryColor: 'purple',
    readTime: '7 min read',
    date: 'May 5, 2025',
    emoji: '🎨',
    title: 'QR Code Design Best Practices: Make Codes People Actually Scan',
    excerpt: 'A QR code that blends into a background or is too small to scan is useless. This guide covers the design rules, color guidelines, and placement strategies that maximize your scan rates.',
  },
]

const colorMap: Record<string, string> = {
  indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  orange: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 bg-slate-950">
      <div class="absolute -top-40 -right-40 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
      <div class="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full -z-10"></div>

      <div class="container mx-auto px-6 text-center">
        <div class="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest mb-8">
          <span class="w-2 h-2 bg-indigo-500 rounded-full"></span>
          Knowledge Base
        </div>
        <h1 class="text-5xl md:text-7xl font-black tracking-tighter text-white leading-none mb-6">
          THE TOOLCOM <br />
          <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">BLOG</span>
        </h1>
        <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          In-depth guides, tutorials, and insights on everything QR — from setup and design to advanced business strategies.
        </p>
      </div>
    </section>

    <!-- Articles Grid -->
    <section class="py-20">
      <div class="container mx-auto px-6 max-w-5xl">
        <div class="grid grid-cols-1 gap-8">
          <article
            v-for="article in articles"
            :key="article.slug"
            class="group bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10"
          >
            <NuxtLink :to="`/blog/${article.slug}`" class="flex flex-col md:flex-row gap-0">
              <!-- Emoji Thumbnail -->
              <div class="md:w-64 flex-shrink-0 flex items-center justify-center bg-slate-950/50 p-12 text-7xl">
                {{ article.emoji }}
              </div>

              <!-- Content -->
              <div class="p-8 flex flex-col justify-center gap-4">
                <div class="flex items-center gap-4">
                  <span :class="['text-xs font-bold px-3 py-1 rounded-full border', colorMap[article.categoryColor]]">
                    {{ article.category }}
                  </span>
                  <span class="text-slate-500 text-xs">{{ article.date }}</span>
                  <span class="text-slate-500 text-xs">· {{ article.readTime }}</span>
                </div>

                <h2 class="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors leading-tight">
                  {{ article.title }}
                </h2>

                <p class="text-slate-400 leading-relaxed">
                  {{ article.excerpt }}
                </p>

                <div class="flex items-center gap-2 text-indigo-400 font-bold text-sm mt-2">
                  Read Article
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 bg-slate-900/30 border-t border-white/5">
      <div class="container mx-auto px-6 text-center max-w-2xl">
        <h2 class="text-3xl font-black text-white mb-4">Ready to create your first QR code?</h2>
        <p class="text-slate-400 mb-8">Apply what you've learned. Our free generator has everything you need.</p>
        <NuxtLink
          to="/tools/qr-code-generator"
          class="inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-indigo-500/20 active:scale-95"
        >
          Go to QR Generator →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
