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
    { property: 'og:url', content: 'https://toolcom.org/tools/favicon-generator' },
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
        "name": "ToolCom Favicon Generator",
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
  { size: 48, name: 'favicon-48x48.png', label: 'Favicon 48x48 (Google Search)' },
  { size: 180, name: 'apple-touch-icon.png', label: 'Apple Touch Icon 180x180' },
  { size: 192, name: 'android-chrome-192x192.png', label: 'Android Chrome 192x192' },
  { size: 512, name: 'android-chrome-512x512.png', label: 'Android Chrome 512x512' }
]

const htmlSnippet = `<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`

const manifestJson = JSON.stringify({
  name: '',
  short_name: '',
  icons: [
    { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
  ],
  theme_color: '#ffffff',
  background_color: '#ffffff',
  display: 'standalone'
}, null, 2)

const snippetCopied = ref(false)
const copySnippet = async () => {
  try {
    await navigator.clipboard.writeText(htmlSnippet)
    snippetCopied.value = true
    setTimeout(() => (snippetCopied.value = false), 2000)
  } catch (e) {
    console.error(e)
  }
}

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

const errorMessage = ref('')

const processFile = (file: File) => {
  errorMessage.value = ''
  if (!file.type.startsWith('image/')) {
    errorMessage.value = 'That file is not an image. Please choose a PNG, JPG, SVG or WEBP file.'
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

// Draws the image centred inside a square canvas (keeps aspect ratio, no stretching)
const renderSize = (img: HTMLImageElement, size: number) => {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  const w = img.naturalWidth || size
  const h = img.naturalHeight || size
  const scale = Math.min(size / w, size / h)
  const dw = w * scale
  const dh = h * scale
  ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh)
  return canvas.toDataURL('image/png')
}

const generateIcons = (imgSrc: string) => {
  const img = new Image()
  img.src = imgSrc
  img.onload = () => {
    generatedIcons.value = sizes.map(spec => ({
      size: spec.size,
      url: renderSize(img, spec.size),
      name: spec.name,
      label: spec.label
    }))
  }
  img.onerror = () => {
    errorMessage.value = 'We could not read that image. Try exporting it again as PNG.'
  }
}

const dataUrlToBytes = (dataUrl: string) => {
  const bin = atob(dataUrl.split(',')[1] || '')
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return bytes
}

// Builds a multi-size favicon.ico (16, 32, 48) using PNG-compressed entries
const buildIco = () => {
  const entries = generatedIcons.value.filter(i => [16, 32, 48].includes(i.size)).map(i => ({ size: i.size, data: dataUrlToBytes(i.url) }))
  const headerSize = 6 + entries.length * 16
  const total = headerSize + entries.reduce((n, e) => n + e.data.length, 0)
  const buf = new Uint8Array(total)
  const view = new DataView(buf.buffer)
  view.setUint16(0, 0, true)
  view.setUint16(2, 1, true)
  view.setUint16(4, entries.length, true)
  let offset = headerSize
  entries.forEach((e, idx) => {
    const p = 6 + idx * 16
    view.setUint8(p, e.size >= 256 ? 0 : e.size)
    view.setUint8(p + 1, e.size >= 256 ? 0 : e.size)
    view.setUint8(p + 2, 0)
    view.setUint8(p + 3, 0)
    view.setUint16(p + 4, 1, true)
    view.setUint16(p + 6, 32, true)
    view.setUint32(p + 8, e.data.length, true)
    view.setUint32(p + 12, offset, true)
    buf.set(e.data, offset)
    offset += e.data.length
  })
  return new Blob([buf], { type: 'image/x-icon' })
}

const saveBlob = (blob: Blob, name: string) => {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const downloadIcon = (url: string, name: string) => {
  const link = document.createElement('a')
  link.download = name
  link.href = url
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const downloadIco = () => saveBlob(buildIco(), 'favicon.ico')

const downloadAll = async () => {
  if (generatedIcons.value.length === 0) return

  const zip = new JSZip()
  generatedIcons.value.forEach(icon => {
    zip.file(icon.name, icon.url.split(',')[1] || '', { base64: true })
  })
  zip.file('favicon.ico', await buildIco().arrayBuffer())
  zip.file('site.webmanifest', manifestJson)
  zip.file('favicon-html-tags.txt', htmlSnippet)

  const content = await zip.generateAsync({ type: 'blob' })
  saveBlob(content, `${fileName.value || 'favicons'}-package.zip`)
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

          <p v-if="errorMessage" class="mb-8 text-center text-red-400 bg-red-500/10 border border-red-500/20 rounded-2xl p-4">{{ errorMessage }}</p>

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
              <button
                @click="downloadIco"
                class="bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-xl font-bold border border-white/10 transition-all active:scale-95 w-full md:w-auto"
              >
                favicon.ico only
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
              <p>Upload a square image (at least 512×512 px) for the sharpest results. Nothing is uploaded — your image stays on your device.</p>
           </div>

        </div>
      </div>
    </section>

    <!-- Guide Section -->
    <section class="py-20 bg-slate-900/20 border-t border-white/5">
      <div class="container mx-auto px-6 max-w-4xl space-y-16">

        <div>
          <h2 class="text-3xl font-bold text-white mb-4">What's inside your favicon pack</h2>
          <p class="text-slate-400 leading-relaxed mb-6">
            Browsers, phones and search engines all look for a different icon file. Our ZIP gives you every file a modern website needs, so your logo looks sharp in browser tabs, bookmarks, Google search results and on phone home screens.
          </p>
          <div class="overflow-x-auto rounded-2xl border border-white/5">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-950 text-slate-300">
                <tr><th class="p-4">File</th><th class="p-4">Size</th><th class="p-4">Where it is used</th></tr>
              </thead>
              <tbody class="text-slate-400 divide-y divide-white/5">
                <tr><td class="p-4 font-mono text-indigo-300">favicon.ico</td><td class="p-4">16, 32, 48 px</td><td class="p-4">Fallback for every browser, older versions of Windows and tools that request /favicon.ico directly</td></tr>
                <tr><td class="p-4 font-mono text-indigo-300">favicon-16x16.png</td><td class="p-4">16 px</td><td class="p-4">Browser tabs on standard screens</td></tr>
                <tr><td class="p-4 font-mono text-indigo-300">favicon-32x32.png</td><td class="p-4">32 px</td><td class="p-4">Browser tabs on high-DPI (Retina) screens, taskbar shortcuts</td></tr>
                <tr><td class="p-4 font-mono text-indigo-300">favicon-48x48.png</td><td class="p-4">48 px</td><td class="p-4">Google Search results (Google asks for a multiple of 48 px)</td></tr>
                <tr><td class="p-4 font-mono text-indigo-300">apple-touch-icon.png</td><td class="p-4">180 px</td><td class="p-4">iPhone and iPad "Add to Home Screen"</td></tr>
                <tr><td class="p-4 font-mono text-indigo-300">android-chrome-192x192.png</td><td class="p-4">192 px</td><td class="p-4">Android home screen shortcut</td></tr>
                <tr><td class="p-4 font-mono text-indigo-300">android-chrome-512x512.png</td><td class="p-4">512 px</td><td class="p-4">Android splash screen and installable web apps (PWA)</td></tr>
                <tr><td class="p-4 font-mono text-indigo-300">site.webmanifest</td><td class="p-4">—</td><td class="p-4">Tells Android and Chrome which icons to use. Fill in your site name.</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 class="text-3xl font-bold text-white mb-4">How to add the favicon to your website</h2>
          <ol class="space-y-6 text-slate-400">
            <li class="bg-slate-950 p-6 rounded-2xl border border-white/5">
              <p class="text-white font-bold mb-2">1. Upload the files to your site's root folder</p>
              <p>Unzip the pack and copy every file into the top-level public folder of your website — the same place your homepage lives. In Nuxt or Vue that is <code class="text-pink-400">public/</code>, in Next.js and React (Vite) it is also <code class="text-pink-400">public/</code>, and on a plain HTML site it is the folder that contains <code class="text-pink-400">index.html</code>.</p>
            </li>
            <li class="bg-slate-950 p-6 rounded-2xl border border-white/5">
              <p class="text-white font-bold mb-2">2. Paste these tags inside your &lt;head&gt;</p>
              <pre class="font-mono text-sm text-slate-300 bg-black/40 p-4 rounded-lg overflow-x-auto">{{ htmlSnippet }}</pre>
              <button @click="copySnippet" class="mt-3 text-sm font-bold text-indigo-300 hover:text-indigo-200">{{ snippetCopied ? 'Copied!' : 'Copy HTML tags' }}</button>
            </li>
            <li class="bg-slate-950 p-6 rounded-2xl border border-white/5">
              <p class="text-white font-bold mb-2">3. Edit site.webmanifest</p>
              <p>Open the manifest file and put your website's name in <code class="text-pink-400">name</code> and <code class="text-pink-400">short_name</code>. You can also change <code class="text-pink-400">theme_color</code> to your brand colour — Android uses it to tint the browser bar.</p>
            </li>
            <li class="bg-slate-950 p-6 rounded-2xl border border-white/5">
              <p class="text-white font-bold mb-2">4. Clear your cache and check</p>
              <p>Browsers cache favicons aggressively. Open your site in a private window, or hard-refresh with Ctrl + F5 (Cmd + Shift + R on Mac). Google Search can take days or weeks to show a new favicon because it only updates when your homepage is re-crawled.</p>
            </li>
          </ol>
        </div>

        <div>
          <h2 class="text-3xl font-bold text-white mb-4">Tips for a favicon that looks good at 16 pixels</h2>
          <ul class="list-disc pl-6 space-y-3 text-slate-400 leading-relaxed">
            <li><strong class="text-slate-200">Simplify.</strong> A full logo with a company name becomes an unreadable smudge at 16×16. Use just the symbol, or the first letter of your brand.</li>
            <li><strong class="text-slate-200">Start square and large.</strong> Upload at least 512×512 px. Non-square images are centred with transparent padding instead of being stretched.</li>
            <li><strong class="text-slate-200">Use strong contrast.</strong> Tabs can be light or dark. A bold shape with a solid background colour stays visible in both themes.</li>
            <li><strong class="text-slate-200">Avoid thin lines.</strong> Strokes thinner than about 1/16 of the width disappear when shrunk. Thicken them before exporting.</li>
            <li><strong class="text-slate-200">Prefer PNG or SVG input.</strong> JPG has no transparency and adds compression noise around edges.</li>
          </ul>
        </div>

        <div>
          <h2 class="text-3xl font-bold text-white mb-6">Frequently asked questions</h2>
          <div class="space-y-4">
            <details class="bg-slate-950 p-6 rounded-2xl border border-white/5">
              <summary class="text-white font-bold cursor-pointer">Is my image uploaded to your server?</summary>
              <p class="text-slate-400 mt-3">No. The resizing is done by your browser using the HTML Canvas API. The image never leaves your device, so it is safe to use for unreleased logos and client work.</p>
            </details>
            <details class="bg-slate-950 p-6 rounded-2xl border border-white/5">
              <summary class="text-white font-bold cursor-pointer">Do I still need favicon.ico in 2026?</summary>
              <p class="text-slate-400 mt-3">Modern browsers prefer the PNG versions, but many tools, RSS readers and crawlers still request <code class="text-pink-400">/favicon.ico</code> by default. Including it avoids 404 errors in your logs and costs only a few kilobytes.</p>
            </details>
            <details class="bg-slate-950 p-6 rounded-2xl border border-white/5">
              <summary class="text-white font-bold cursor-pointer">Why isn't my new favicon showing in Google search results?</summary>
              <p class="text-slate-400 mt-3">Google shows a favicon only after it re-crawls your homepage. Make sure the icon is at least 48×48 px, is linked in the &lt;head&gt; of your homepage, and is not blocked in robots.txt. You can request re-indexing in Google Search Console to speed it up.</p>
            </details>
            <details class="bg-slate-950 p-6 rounded-2xl border border-white/5">
              <summary class="text-white font-bold cursor-pointer">Can I use an SVG as my favicon?</summary>
              <p class="text-slate-400 mt-3">Yes — Chrome, Firefox and Edge support <code class="text-pink-400">&lt;link rel="icon" type="image/svg+xml" href="/favicon.svg"&gt;</code>. Safari and iOS still need PNG icons, so keep the PNG pack as a fallback.</p>
            </details>
          </div>
        </div>

        <div class="text-center">
          <p class="text-slate-400 mb-4">Also need a QR code that links to your new website?</p>
          <NuxtLink to="/tools/qr-code-generator" class="inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold">Open the QR Code Generator →</NuxtLink>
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
