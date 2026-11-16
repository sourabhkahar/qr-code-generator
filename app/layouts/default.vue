<script setup>
import { ref } from 'vue'

const isMobileMenuOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/tools', label: 'Tools' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]
</script>

<template>
  <div class="min-h-screen flex flex-col bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30">
    <!-- Navbar -->
    <header class="sticky top-0 z-50 bg-slate-950/70 backdrop-blur-xl border-b border-white/5">
      <nav class="container mx-auto px-6 h-20 flex justify-between items-center" aria-label="Main navigation">
        <NuxtLink to="/" class="flex items-center gap-2 group" aria-label="ToolCom home">
          <div class="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:rotate-12 transition-transform duration-300">
            <span class="text-white font-black text-xl">T</span>
          </div>
          <span class="text-2xl font-black tracking-tighter">
            <span class="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Tool</span>Com
          </span>
        </NuxtLink>

        <ul class="hidden md:flex items-center gap-8">
          <li v-for="link in navLinks" :key="link.to">
            <NuxtLink :to="link.to" class="text-slate-400 hover:text-white transition-colors font-medium" exact-active-class="text-indigo-400">{{ link.label }}</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/tools" class="bg-indigo-600 hover:bg-indigo-500 px-6 py-2 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95 text-white">
              Browse Tools
            </NuxtLink>
          </li>
        </ul>

        <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="md:hidden text-slate-400 hover:text-white transition-colors p-2" aria-label="Toggle menu">
          <svg v-if="!isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </nav>

      <!-- Mobile Menu -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="transform -translate-y-4 opacity-0"
        enter-to-class="transform translate-y-0 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="transform translate-y-0 opacity-100"
        leave-to-class="transform -translate-y-4 opacity-0"
      >
        <div v-if="isMobileMenuOpen" class="md:hidden border-t border-white/5 bg-slate-950/95 backdrop-blur-xl absolute top-full left-0 w-full shadow-2xl">
          <ul class="flex flex-col p-6 gap-4">
            <li v-for="link in navLinks" :key="link.to">
              <NuxtLink :to="link.to" @click="isMobileMenuOpen = false" class="block text-slate-400 hover:text-white transition-colors font-medium py-2" exact-active-class="text-indigo-400">{{ link.label }}</NuxtLink>
            </li>
            <li class="pt-2">
              <NuxtLink to="/tools" @click="isMobileMenuOpen = false" class="block w-full bg-indigo-600 hover:bg-indigo-500 px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95 text-white text-center">
                Browse Tools
              </NuxtLink>
            </li>
          </ul>
        </div>
      </Transition>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-slate-900/50 border-t border-white/5 py-12 mt-20">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          <div class="col-span-1 md:col-span-2 space-y-4">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-sm">T</span>
              </div>
              <span class="text-xl font-bold">ToolCom</span>
            </div>
            <p class="text-slate-400 max-w-sm">
              Free, fast online tools that run right in your browser. No sign-up, no uploads to our servers, no watermarks.
            </p>
          </div>
          <div>
            <h4 class="text-white font-bold mb-4 uppercase text-xs tracking-widest">Tools</h4>
            <ul class="space-y-2 text-slate-400 text-sm mb-6">
              <li><NuxtLink to="/tools/qr-code-generator" class="hover:text-indigo-400 transition-colors">QR Code Generator</NuxtLink></li>
              <li><NuxtLink to="/tools/favicon-generator" class="hover:text-indigo-400 transition-colors">Favicon Generator</NuxtLink></li>
              <li><NuxtLink to="/tools" class="hover:text-indigo-400 transition-colors">All Tools</NuxtLink></li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-bold mb-4 uppercase text-xs tracking-widest">Company</h4>
            <ul class="space-y-2 text-slate-400 text-sm">
              <li><NuxtLink to="/about" class="hover:text-indigo-400 transition-colors">About Us</NuxtLink></li>
              <li><NuxtLink to="/contact" class="hover:text-indigo-400 transition-colors">Contact Us</NuxtLink></li>
              <li><NuxtLink to="/blog" class="hover:text-indigo-400 transition-colors">Blog</NuxtLink></li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-bold mb-4 uppercase text-xs tracking-widest">Legal</h4>
            <ul class="space-y-2 text-slate-400 text-sm">
              <li><NuxtLink to="/privacy-policy" class="hover:text-indigo-400 transition-colors">Privacy Policy</NuxtLink></li>
              <li><NuxtLink to="/terms" class="hover:text-indigo-400 transition-colors">Terms & Conditions</NuxtLink></li>
              <li><NuxtLink to="/cookie-policy" class="hover:text-indigo-400 transition-colors">Cookie Policy</NuxtLink></li>
            </ul>
          </div>
        </div>
        <div class="pt-8 border-t border-white/5 text-center text-slate-500 text-xs space-y-1">
          <p>&copy; {{ new Date().getFullYear() }} ToolCom (toolcom.org). All rights reserved.</p>
          <p>Developed by <a href="https://glitchhead.in/" target="_blank" rel="noopener noreferrer" class="text-indigo-400 hover:text-indigo-300 transition-colors font-medium">GlitchHead</a></p>
        </div>
      </div>
    </footer>
  </div>
</template>
