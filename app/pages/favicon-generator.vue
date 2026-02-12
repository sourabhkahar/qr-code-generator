<script setup lang="ts">
import { ref, onMounted } from 'vue'
import JSZip from 'jszip'

useHead({
  title: 'Free Favicon Generator - Convert Images to ICO & PNG',
  meta: [
    { name: 'description', content: 'Convert any image (JPG, PNG, SVG) into a perfect favicon package. Generate 16x16, 32x32, and Android Chrome icons instantly. Free and private.' },
    { name: 'keywords', content: 'favicon generator, create favicon, favicon converter, png to ico, website icon generator, app icon generator' },
    // Open Graph
    { property: 'og:title', content: 'Free Favicon Generator - Instant & Secure' },
    { property: 'og:description', content: 'Drag and drop your logo to generate every icon size you need for your website. No upload to server required.' },
    { property: 'og:url', content: 'https://qr-gen.com/favicon-generator' },
    { property: 'og:image', content: 'https://qr-gen.com/og-favicon.jpg' }, // Placeholder for actual OG image
    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Free Favicon Generator' },
    { name: 'twitter:description', content: 'Generate high-quality favicons and app icons in seconds.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "QR Gen Favicon Tool",
        "applicationCategory": "DesignApplication",
        "operatingSystem": "Web",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "featureList": "Convert PNG/JPG to Favicon, Generate Android Chrome Icons, bulk download"
      })
    }
  ]
})

const uploadedImage = ref<string | null>(null)
const fileName = ref<string>('')
const isDragging = ref(false)
const generatedIcons = ref<{ size: number, url: string, name: string, label: string }[]>([])

const sizes = [
  { size: 16, name: 'favicon-16x16.png', label: 'Favicon 16x16' },
  { size: 32, name: 'favicon-32x32.png', label: 'Favicon 32x32' },
  { size: 192, name: 'android-chrome-192x192.png', label: 'Android Chrome 192x192' },
  { size: 512, name: 'android-chrome-512x512.png', label: 'Android Chrome 512x512' }
]

const handleFileSelect = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (input.files && input.files[0]) {
    processFile(input.files[0])
  }
}

const handleDrop = (event: DragEvent) => {
  event.preventDefault()
  isDragging.value = false
  if (event.dataTransfer?.files && event.dataTransfer.files[0]) {
    processFile(event.dataTransfer.files[0])
  }
}

const handleDragOver = (event: DragEvent) => {
  event.preventDefault()
  isDragging.value = true
}

const handleDragLeave = (event: DragEvent) => {
  event.preventDefault()
  isDragging.value = false
}

const processFile = (file: File) => {
  if (!file.type.startsWith('image/')) {
    alert('Please upload an image file.')
    return
  }
  
  fileName.value = file.name.split('.')[0] || 'favicon'
  const reader = new FileReader()
  reader.onload = (e) => {
    uploadedImage.value = e.target?.result as string
    generateIcons(e.target?.result as string)
  }
  reader.readAsDataURL(file)
}

const generateIcons = (imgSrc: string) => {
  const img = new Image()
  img.src = imgSrc
  img.onload = () => {
    generatedIcons.value = sizes.map(sizeSpec => {
      const canvas = document.createElement('canvas')
      canvas.width = sizeSpec.size
      canvas.height = sizeSpec.size
      const ctx = canvas.getContext('2d')
      if (ctx) {
         // High quality scaling
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, sizeSpec.size, sizeSpec.size)
        return {
          size: sizeSpec.size,
          url: canvas.toDataURL('image/png'),
          name: sizeSpec.name,
          label: sizeSpec.label
        }
      }
      return { size: 0, url: '', name: '', label: '' }
    })
  }
}

const downloadIcon = (url: string, name: string) => {
  const link = document.createElement('a')
  link.download = name
  link.href = url
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const downloadAll = async () => {
  if (generatedIcons.value.length === 0) return

  const zip = new JSZip()
  
  generatedIcons.value.forEach(icon => {
    const base64Data = icon.url.split(',')[1]
    zip.file(icon.name, base64Data, { base64: true })
  })

  const content = await zip.generateAsync({ type: 'blob' })
  const url = URL.createObjectURL(content)
  
  const link = document.createElement('a')
  link.href = url
  link.download = `${fileName.value || 'favicons'}-package.zip`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

const triggerFileInput = () => {
  document.getElementById('fileInput')?.click()
}
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden pt-20 pb-12 md:pt-32 md:pb-20">
      <!-- Decorative Blur -->
      <div class="absolute -top-40 -left-40 w-[500px] h-[500px] bg-pink-600/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
      <div class="absolute top-20 right-0 w-[400px] h-[400px] bg-indigo-600/10 blur-[120px] rounded-full -z-10"></div>

      <div class="container mx-auto px-6 text-center">
        <h1 class="text-5xl md:text-7xl font-black tracking-tighter leading-none text-white mb-6">
          FAVICON <br />
          <span class="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">GENERATOR</span>
        </h1>
        <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Upload your logo and instantly generate pixel-perfect favicons and app icons for your website.
        </p>
      </div>
    </section>

    <!-- Generator Section -->
    <section class="pb-24">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto">
          
          <!-- Upload Area -->
          <div 
            @dragover="handleDragOver" 
            @dragleave="handleDragLeave" 
            @drop="handleDrop"
            @click="triggerFileInput"
            class="relative border-4 border-dashed rounded-[2.5rem] p-12 text-center transition-all cursor-pointer group mb-12"
            :class="[ isDragging ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-700 bg-slate-900/30 hover:border-indigo-500/50 hover:bg-slate-900/50' ]"
          >
            <input 
              type="file" 
              id="fileInput" 
              class="hidden" 
              accept="image/*" 
              @change="handleFileSelect" 
            />
            
            <div class="space-y-4 pointer-events-none">
              <div class="w-20 h-20 mx-auto bg-slate-800 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 class="text-2xl font-bold text-white mb-2">Click to Upload Image</h3>
                <p class="text-slate-400">or drag and drop your logo here</p>
              </div>
              <p class="text-xs text-slate-500 uppercase tracking-widest mt-4">JPG, PNG, SVG or WEBP</p>
            </div>
          </div>

          <!-- Results Grid -->
          <div v-if="generatedIcons.length > 0" class="animate-fade-in-up">
            <div class="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-slate-900/50 p-6 rounded-3xl border border-white/5">
              <div>
                 <h2 class="text-2xl font-bold text-white">Your Icons</h2>
                 <p class="text-slate-400">Ready for deployment</p>
              </div>
              <button 
                @click="downloadAll"
                class="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-95 flex items-center gap-2 w-full md:w-auto justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download All (ZIP)
              </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div v-for="icon in generatedIcons" :key="icon.name" class="bg-slate-900/50 border border-white/5 p-6 rounded-3xl flex items-center gap-6 group hover:border-indigo-500/30 transition-all">
              <div class="bg-slate-950/50 w-24 h-24 rounded-2xl flex items-center justify-center p-2 border border-white/5">
                <img :src="icon.url" :alt="icon.label" class="max-w-full max-h-full object-contain" />
              </div>
              <div class="flex-1 min-w-0">
                <h3 class="text-white font-bold text-lg mb-1 truncate">{{ icon.label }}</h3>
                <p class="text-slate-500 text-sm mb-4">{{ icon.size }}x{{ icon.size }} PNG</p>
                <button 
                  @click="downloadIcon(icon.url, icon.name)"
                  class="bg-white/5 hover:bg-white/10 text-indigo-300 hover:text-indigo-200 text-sm font-bold px-4 py-2 rounded-xl border border-white/10 transition-all flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download
                </button>
              </div>
            </div>
          </div>
          </div>
          
           <!-- Empty State or Instructions when no file is uploaded -->
           <div v-else class="text-center text-slate-500 py-12">
              <p>Upload an image to see the magic happen.</p>
           </div>

        </div>
      </div>
    </section>

    <!-- Guide Section -->
     <section class="py-20 bg-slate-900/20 border-t border-white/5">
      <div class="container mx-auto px-6 max-w-4xl">
        <h2 class="text-3xl font-bold text-white mb-8 text-center">How to use these icons?</h2>
        <div class="space-y-6">
          <div class="bg-slate-950 p-6 rounded-2xl border border-white/5">
            <div class="text-indigo-400 font-bold mb-2 flex items-center gap-2">
              <span class="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs">1</span>
              HTML Header
            </div>
            <code class="block font-mono text-sm text-slate-400 break-all bg-black/30 p-4 rounded-lg">
              &lt;link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"&gt;<br>
              &lt;link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"&gt;
            </code>
          </div>
          <div class="bg-slate-950 p-6 rounded-2xl border border-white/5">
            <div class="text-indigo-400 font-bold mb-2 flex items-center gap-2">
              <span class="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs">2</span>
              Manifest File
            </div>
             <p class="text-slate-400 text-sm mb-2">Use the 192x192 and 512x512 icons in your <code class="text-pink-400">site.webmanifest</code> or <code class="text-pink-400">manifest.json</code> for Android and PWA support.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.5s ease-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
