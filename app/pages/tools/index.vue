<script setup lang="ts">
useHead({
  title: 'All Tools',
  meta: [
    { name: 'description', content: 'Browse every free ToolCom tool: QR code generator, favicon generator and more. All tools run in your browser with no sign-up and no uploads.' },
    { property: 'og:title', content: 'All Free Tools | ToolCom' },
    { property: 'og:url', content: 'https://toolcom.org/tools' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'ToolCom tools',
        itemListElement: tools.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `https://toolcom.org${t.path}`,
          name: t.name
        }))
      })
    }
  ]
})
</script>

<template>
  <div>
    <section class="pt-20 pb-12 md:pt-28 text-center">
      <div class="container mx-auto px-6 max-w-3xl space-y-6">
        <h1 class="text-5xl md:text-6xl font-black tracking-tighter text-white">All tools</h1>
        <p class="text-xl text-slate-400 leading-relaxed">
          Every ToolCom tool is free, works on any device and processes your data locally in your browser. Pick one to get started.
        </p>
      </div>
    </section>

    <section class="pb-20">
      <div class="container mx-auto px-6 max-w-5xl space-y-8">
        <NuxtLink v-for="tool in tools" :key="tool.slug" :to="tool.path" class="group block bg-slate-900/50 border border-white/5 hover:border-indigo-500/40 rounded-3xl p-8 md:p-10 transition-all">
          <div class="flex flex-col md:flex-row gap-8">
            <div class="text-7xl">{{ tool.emoji }}</div>
            <div class="flex-1">
              <span class="text-xs font-bold uppercase tracking-widest text-indigo-400">{{ tool.category }}</span>
              <h2 class="text-3xl font-black text-white group-hover:text-indigo-400 mb-3">{{ tool.name }}</h2>
              <p class="text-slate-400 leading-relaxed mb-4">{{ tool.description }}</p>
              <ul class="flex flex-wrap gap-2">
                <li v-for="f in tool.features" :key="f" class="text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1 rounded-full">{{ f }}</li>
              </ul>
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>

    <section class="py-16 bg-slate-900/30 border-t border-white/5 text-center">
      <div class="container mx-auto px-6 max-w-2xl">
        <h2 class="text-2xl font-black text-white mb-3">More tools are on the way</h2>
        <p class="text-slate-400 mb-6">We add new tools based on what our users ask for. Is there a small job you do often that a simple tool could make easier?</p>
        <NuxtLink to="/contact" class="inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold">Suggest a tool</NuxtLink>
      </div>
    </section>
  </div>
</template>
