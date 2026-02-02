<script setup lang="ts">
useHead({
  title: 'Home - Premium QR Generator',
  meta: [
    { name: 'description', content: 'Create high-end, customizable QR codes instantly.' }
  ],
  script: [
    {
      async: true,
      src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5313705719496946',
      crossorigin: 'anonymous'
    }
  ]
})

onMounted(() => {
  try {
    // @ts-ignore
    (adsbygoogle = window.adsbygoogle || []).push({});
  } catch (e) {
    console.error('Ads error:', e);
  }
})
const scrollToGenerator = () => {
  const el = document.getElementById('generator')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden pt-20 pb-20 md:pt-32 md:pb-32">
      <!-- Decorative Blur -->
      <div class="absolute -top-40 -right-40 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
      <div class="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full -z-10"></div>

      <div class="container mx-auto px-6 text-center">
        <div class="max-w-4xl mx-auto space-y-8">
          <div class="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest mx-auto">
             <span class="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></span>
             New Generation QR
          </div>
          
          <h1 class="text-6xl md:text-8xl font-black tracking-tighter leading-none text-white">
            DESIGN FOR <br />
            <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">HUMANS</span>, <br />
            SCANNED BY AI
          </h1>
          
          <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            The world's first aesthetic-first QR generator. Elevate your brand's physical-to-digital journey with high-performance, beautiful codes.
          </p>
          
          <div class="flex flex-wrap justify-center gap-6 pt-4">
            <button 
              @click="scrollToGenerator"
              class="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-indigo-500/20 active:scale-95"
            >
              Create My QR
            </button>
            <button class="bg-white/5 hover:bg-white/10 border border-white/10 px-10 py-5 rounded-2xl font-black text-lg transition-all backdrop-blur-md">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Generator Section -->
    <section id="generator" class="py-12 relative">
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-600/5 to-transparent -z-10"></div>
      <div class="container mx-auto px-6 mb-12 text-center">
          <h2 class="text-4xl md:text-5xl font-black text-white mb-4">Generate Your QR</h2>
          <p class="text-slate-400">Select a type and enter your details. Your QR updates instantly.</p>
      </div>
      <QrGenerator />
    </section>

    <!-- Features -->
    <section class="py-20 bg-slate-900/40">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-slate-900/50 border border-white/5 p-10 rounded-[2.5rem] hover:border-indigo-500/30 transition-all group">
            <div class="text-4xl mb-6 group-hover:scale-125 transition-transform duration-300 inline-block">🚀</div>
            <h3 class="text-2xl font-bold mb-4">Instant Export</h3>
            <p class="text-slate-400 leading-relaxed">High-resolution SVG, PNG and PDF exports ready for print or digital use.</p>
          </div>
          
          <div class="bg-slate-900/50 border border-white/5 p-10 rounded-[2.5rem] hover:border-indigo-500/30 transition-all group">
            <div class="text-4xl mb-6 group-hover:scale-125 transition-transform duration-300 inline-block">🛡️</div>
            <h3 class="text-2xl font-bold mb-4">Enterprise Grade</h3>
            <p class="text-slate-400 leading-relaxed">Encrypted data points and secure dynamic redirection for your peace of mind.</p>
          </div>

          <div class="bg-slate-900/50 border border-white/5 p-10 rounded-[2.5rem] hover:border-indigo-500/30 transition-all group">
            <div class="text-4xl mb-6 group-hover:scale-125 transition-transform duration-300 inline-block">📊</div>
            <h3 class="text-2xl font-bold mb-4">Real Analytics</h3>
            <p class="text-slate-400 leading-relaxed">Track scans in real-time with geographic and device insights globally.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Ad Unit -->
    <section class="py-20 text-center">
       <div class="container mx-auto px-6">
         <div class="max-w-4xl mx-auto bg-slate-900/50 border border-white/5 p-8 rounded-3xl">
            <ins class="adsbygoogle"
                 style="display:block"
                 data-ad-client="ca-pub-XXXXXXXXXXXXXXX"
                 data-ad-slot="XXXXXXXXXX"
                 data-ad-format="auto"
                 data-full-width-responsive="true"></ins>
            <p class="text-[10px] text-slate-600 mt-4 tracking-widest uppercase">Sponsored Content</p>
         </div>
       </div>
    </section>
  </div>
</template>
