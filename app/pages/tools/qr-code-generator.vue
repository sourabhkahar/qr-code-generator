<script setup>
useHead({
  title: 'Free QR Code Generator - Create Custom Logo QR Codes',
  meta: [
    { name: 'description', content: 'Create permanent, high-quality QR codes for free. Customize colors, add your logo, and download as SVG or PNG. No sign-up required.' },
    { name: 'keywords', content: 'QR code generator, free QR code, custom QR code, QR code with logo, SVG QR code' },
    { property: 'og:title', content: 'Free QR Code Generator - Create Custom Logo QR Codes' },
    { property: 'og:description', content: 'Create permanent, high-quality QR codes for free. Customize colors, add your logo, and download as SVG or PNG.' },
    { property: 'og:url', content: 'https://toolcom.org/tools/qr-code-generator' },
    { name: 'twitter:title', content: 'Free QR Code Generator - Custom & High Quality' },
    { name: 'twitter:description', content: 'Generate custom QR codes instantly. No sign-up needed.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        'name': 'ToolCom QR Code Generator',
        'applicationCategory': 'UtilitiesApplication',
        'operatingSystem': 'Web',
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD' },
        'featureList': 'QR codes for URL, Text, Phone, SMS, vCard, Wi-Fi and Email; custom colours; logo; SVG and PNG download'
      })
    }
  ]
})

const steps = [
  { n: '01', icon: '🎯', title: 'Choose a Type', desc: 'Select the kind of QR code you need: URL, Text, Wi-Fi, vCard, Email, or SMS. Each type is optimized for its specific data format.' },
  { n: '02', icon: '✏️', title: 'Enter Your Data', desc: 'Fill in the fields for your chosen type. For URLs, paste your link. For Wi-Fi, enter your network name and password. For vCard, fill in contact details.' },
  { n: '03', icon: '🎨', title: 'Customize (Optional)', desc: 'Change the foreground and background colors to match your brand. Choose your error correction level. High (H) is recommended when embedding logos.' },
  { n: '04', icon: '⬇️', title: 'Download & Use', desc: 'Your code updates live as you type — download it as SVG for print (infinitely scalable) or PNG for digital use. Both formats are free, with no watermark.' },
]

const qrTypes = [
  {
    emoji: '🔗',
    label: 'URL QR Code',
    summary: 'Link any website, landing page, or social profile.',
    detail: "A URL QR code encodes a web address (starting with https://) directly into the code. When scanned, the user's default browser opens the link immediately. This is the most versatile type — use it for websites, product pages, Google Maps locations, YouTube videos, LinkedIn profiles, or any online resource. Always use the full URL including https:// to ensure compatibility. If your link may change in the future, consider creating a short link via a redirect service so you can update the destination without regenerating the QR code."
  },
  {
    emoji: '📝',
    label: 'Text QR Code',
    summary: 'Encode a plain message, instructions, or notes.',
    detail: 'A text QR code stores raw text — no URL, no app required. When scanned, the user simply sees the text on their screen. This is ideal for short messages, instructions in a physical location, or any information you want to share without requiring internet access. Keep messages under 300 characters for best results.'
  },
  {
    emoji: '📶',
    label: 'Wi-Fi QR Code',
    summary: 'Let guests join your network without typing a password.',
    detail: "A Wi-Fi QR code encodes your network name (SSID), password, and security type (WPA2, WPA, WEP, or open) into a special format that modern smartphones recognize natively. On iOS 11+ and Android 10+, scanning this code prompts the user to join the network instantly — no typing required. Perfect for cafes, hotels, offices, Airbnbs, and events."
  },
  {
    emoji: '👤',
    label: 'vCard QR Code',
    summary: 'Share your full contact information in a single scan.',
    detail: "A vCard QR code encodes your contact information in the standard vCard format. When scanned, the user's phone prompts them to add a new contact with all your details pre-filled: name, phone numbers, email addresses, website, company, and physical address. The most powerful replacement for a traditional business card."
  },
  {
    emoji: '✉️',
    label: 'Email QR Code',
    summary: 'Pre-compose an email with recipient, subject, and body.',
    detail: "An email QR code encodes a mailto: link that pre-populates an email compose window with the recipient address, subject line, and body text you specify. When scanned, the user's default email app opens with these fields already filled — they just tap send. Use this for feedback forms, customer service, event RSVPs, or press inquiries."
  },
  {
    emoji: '💬',
    label: 'SMS QR Code',
    summary: 'Launch a pre-written text message to any phone number.',
    detail: "An SMS QR code encodes a phone number and an optional pre-written message body. When scanned, the user's default SMS app opens with the number and message pre-filled, ready to send with a single tap. Highly effective for customer service touchpoints, appointment reminders, event check-ins, and mobile marketing opt-ins."
  },
]
</script>

<template>
  <div>
    <!-- Hero/Header Section -->
    <section class="relative overflow-hidden pt-20 pb-12 md:pt-32 md:pb-20">
      <!-- Decorative Blur -->
      <div class="absolute -top-40 -right-40 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
      <div class="absolute top-20 left-0 w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full -z-10"></div>

      <div class="container mx-auto px-6 text-center">
        <h1 class="text-5xl md:text-7xl font-black tracking-tighter leading-none text-white mb-6">
          QR CODE <br />
          <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">GENERATOR</span>
        </h1>
        <div class="text-slate-400 max-w-3xl mx-auto leading-relaxed text-left prose prose-invert prose-indigo">
          <p>
            Welcome to the ultimate Free QR Code Generator. A Quick Response (QR) code is a two-dimensional barcode that stores information in a machine-readable format. Whether you're a business owner looking to streamline your marketing, a restaurateur wanting to offer contactless digital menus, or just someone looking to quickly share a Wi-Fi password with friends, our tool is designed to provide high-quality, permanent QR codes in seconds.
          </p>
          <p>
            Why use our generator? Many online tools force you to sign up, restrict your downloads, or sneakily create "dynamic" codes that expire after a 14-day trial unless you pay a hefty monthly subscription. We believe in providing robust, static QR codes that are completely free and will never expire. The data is encoded directly into the pattern itself, meaning as long as the destination URL or text remains active, your QR code will work flawlessly for years to come.
          </p>
          <p>
            You can create various types of QR codes tailored to your specific needs. From simple URL links to vCards (virtual contact cards), Email drafts, SMS messages, and even Wi-Fi credentials that connect users automatically without typing a password. Furthermore, our tool allows you to customize the aesthetic of your code. You can modify the foreground and background colors to align with your brand identity and select the error correction level—a vital feature if you plan to embed a logo in the center of your code.
          </p>
          <p>
            Once generated, you can download your QR code in multiple formats. Choose SVG (Scalable Vector Graphics) for infinite scalability perfect for print media like billboards, business cards, and brochures, ensuring absolute crispness at any size. Alternatively, download as a PNG for immediate digital use on websites, social media, and digital displays. Take control of your offline-to-online conversions today with our intuitive, fast, and secure QR code creator.
          </p>
        </div>
      </div>
    </section>

    <!-- Generator Section -->
    <section id="generator" class="pb-24 relative">
       <div class="container mx-auto px-6">
          <QrGenerator />
       </div>
    </section>

    <!-- Benefits Section -->
    <section class="py-20">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-3xl font-black text-white mb-12 text-center">Benefits of Using Our QR Generator</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-slate-900/50 p-8 rounded-3xl border border-white/5">
            <div class="text-3xl mb-4">🚀</div>
            <h3 class="text-xl font-bold text-white mb-2">100% Free & No Expiry</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Our static QR codes are completely free and will never expire. No hidden subscription fees, no trial periods, and no limits on scans.
            </p>
          </div>
          <div class="bg-slate-900/50 p-8 rounded-3xl border border-white/5">
            <div class="text-3xl mb-4">🎨</div>
            <h3 class="text-xl font-bold text-white mb-2">Fully Customizable</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Match your brand perfectly. Change colors, adjust the error correction levels, and prepare your QR codes to integrate with your custom logo.
            </p>
          </div>
          <div class="bg-slate-900/50 p-8 rounded-3xl border border-white/5">
            <div class="text-3xl mb-4">🖨️</div>
            <h3 class="text-xl font-bold text-white mb-2">Print-Ready Formats</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Download your codes as SVG or PNG. Vector formats like SVG guarantee zero quality loss no matter how large you print them.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- How to Use Guide -->
    <section class="py-20 bg-slate-900/30 border-t border-white/5">
      <div class="container mx-auto px-6 max-w-5xl">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-black text-white mb-4">How to Use the QR Generator</h2>
          <p class="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Follow these simple steps to generate a professional, scannable QR code for any purpose.
          </p>
        </div>

        <!-- Steps -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
          <div v-for="step in steps" :key="step.n" class="relative">
            <div class="bg-slate-950/60 border border-white/5 rounded-3xl p-7 h-full hover:border-indigo-500/20 transition-colors">
              <div class="text-4xl mb-4">{{ step.icon }}</div>
              <div class="text-xs font-black text-indigo-400 tracking-widest mb-3">STEP {{ step.n }}</div>
              <h3 class="text-lg font-bold text-white mb-3">{{ step.title }}</h3>
              <p class="text-slate-400 text-sm leading-relaxed">{{ step.desc }}</p>
            </div>
          </div>
        </div>

        <!-- QR Types Guide / Examples -->
        <h2 class="text-2xl md:text-3xl font-black text-white mt-12 mb-8 text-center">Guide & Examples for Each QR Code Type</h2>
        <div class="space-y-5">
          <details v-for="type in qrTypes" :key="type.label" class="group bg-slate-950/40 border border-white/5 rounded-2xl overflow-hidden hover:border-indigo-500/20 transition-colors">
            <summary class="flex items-center gap-4 p-6 cursor-pointer list-none">
              <span class="text-3xl">{{ type.emoji }}</span>
              <div class="flex-1">
                <div class="font-bold text-white">{{ type.label }}</div>
                <div class="text-slate-500 text-sm">{{ type.summary }}</div>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-indigo-400 group-open:rotate-180 transition-transform flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </summary>
            <div class="px-6 pb-6 text-slate-400 leading-relaxed text-sm border-t border-white/5 pt-4 ml-16">
              <p>{{ type.detail }}</p>
              <div class="mt-4 p-4 bg-slate-900/50 rounded-xl border border-white/5">
                <strong class="text-indigo-400 block mb-1">Common Examples:</strong>
                <ul class="list-disc list-inside">
                  <li v-if="type.label === 'URL QR Code'">Restaurant menus, social media profiles, campaign landing pages, YouTube videos.</li>
                  <li v-if="type.label === 'Text QR Code'">Serial numbers, short event instructions, secret discount codes, treasure hunt clues.</li>
                  <li v-if="type.label === 'Wi-Fi QR Code'">Coffee shop guest networks, hotel lobby Wi-Fi, home guest networks.</li>
                  <li v-if="type.label === 'vCard QR Code'">Printed business cards, conference badges, resume headers, email signatures.</li>
                  <li v-if="type.label === 'Email QR Code'">Customer feedback requests, newsletter sign-ups, event RSVPs.</li>
                  <li v-if="type.label === 'SMS QR Code'">Opt-in for text marketing, sending a pre-filled support request, voting via SMS.</li>
                </ul>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- Format Guide -->
    <section class="py-20">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-2xl md:text-3xl font-black text-white mb-4 text-center">Which Download Format Should You Choose?</h2>
        <p class="text-slate-400 text-center max-w-2xl mx-auto mb-12">The format you export in significantly impacts print and display quality.</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-indigo-900/10 border border-indigo-500/20 rounded-3xl p-8">
            <div class="text-4xl font-black text-indigo-400 mb-4">SVG</div>
            <h3 class="text-lg font-bold text-white mb-3">Best for Print</h3>
            <p class="text-slate-400 text-sm leading-relaxed mb-4">
              SVG is a vector format — it scales to any size without any loss of quality. Perfect for business cards, banners, billboards, merchandise, or any print application where sharpness is critical.
            </p>
            <ul class="text-slate-500 text-xs space-y-1">
              <li>✓ Infinitely scalable</li>
              <li>✓ Crisp at any resolution</li>
              <li>✓ Smallest file size</li>
              <li>✓ Editable in Illustrator / Inkscape</li>
            </ul>
          </div>
          <div class="bg-purple-900/10 border border-purple-500/20 rounded-3xl p-8">
            <div class="text-4xl font-black text-purple-400 mb-4">PNG</div>
            <h3 class="text-lg font-bold text-white mb-3">Best for Digital Use</h3>
            <p class="text-slate-400 text-sm leading-relaxed mb-4">
              PNG is a lossless raster format — no compression artifacts. Ideal for web pages, email signatures, social media posts, presentations, and anywhere a fixed-resolution image is acceptable.
            </p>
            <ul class="text-slate-500 text-xs space-y-1">
              <li>✓ Lossless quality</li>
              <li>✓ Transparency support</li>
              <li>✓ Universal compatibility</li>
              <li>✓ Works in all apps</li>
            </ul>
          </div>
          <div class="bg-pink-900/10 border border-pink-500/20 rounded-3xl p-8">
            <div class="text-4xl font-black text-pink-400 mb-4">Tip</div>
            <h3 class="text-lg font-bold text-white mb-3">Need a PDF?</h3>
            <p class="text-slate-400 text-sm leading-relaxed mb-4">
              Printers often ask for PDF. Download the SVG, open it in your browser and choose Print → Save as PDF, or place it in Canva, Word or Illustrator and export. The QR code stays a sharp vector.
            </p>
            <ul class="text-slate-500 text-xs space-y-1">
              <li>✓ Keeps vector quality</li>
              <li>✓ Works on any computer</li>
              <li>✓ No extra software needed</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-20 bg-slate-900/30 border-t border-white/5">
      <div class="container mx-auto px-6 max-w-3xl">
        <h2 class="text-3xl font-bold text-center text-white mb-12">Frequently Asked Questions</h2>
        
        <div class="space-y-4">
          <details class="group bg-slate-950/50 border border-white/5 rounded-2xl overflow-hidden">
            <summary class="flex justify-between items-center p-6 cursor-pointer hover:bg-white/5 transition-colors">
              <h3 class="font-bold text-white">What is a WiFi QR Code?</h3>
              <span class="text-indigo-400 group-open:rotate-180 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
              </span>
            </summary>
            <div class="px-6 pb-6 text-slate-400 leading-relaxed">
              A WiFi QR Code stores your network's SSID (name), password, and security type. When a user scans the code using their smartphone's native camera, they are instantly prompted to connect to the network—no typing required.
            </div>
          </details>

          <details class="group bg-slate-950/50 border border-white/5 rounded-2xl overflow-hidden">
            <summary class="flex justify-between items-center p-6 cursor-pointer hover:bg-white/5 transition-colors">
              <h3 class="font-bold text-white">Is it secure?</h3>
              <span class="text-indigo-400 group-open:rotate-180 transition-transform">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
              </span>
            </summary>
            <div class="px-6 pb-6 text-slate-400 leading-relaxed">
              Yes. The QR codes are generated directly in your browser. We do not store your data, passwords, or links on our servers. Your information remains completely private and secure.
            </div>
          </details>

          <details class="group bg-slate-950/50 border border-white/5 rounded-2xl overflow-hidden">
            <summary class="flex justify-between items-center p-6 cursor-pointer hover:bg-white/5 transition-colors">
              <h3 class="font-bold text-white">Can I edit it later?</h3>
              <span class="text-indigo-400 group-open:rotate-180 transition-transform">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
              </span>
            </summary>
            <div class="px-6 pb-6 text-slate-400 leading-relaxed">
              The QR codes generated here are static, meaning the data is permanently encoded into the image pattern. If you need to change the destination link or text, you will need to generate a new QR code.
            </div>
          </details>

          <details class="group bg-slate-950/50 border border-white/5 rounded-2xl overflow-hidden">
             <summary class="flex justify-between items-center p-6 cursor-pointer hover:bg-white/5 transition-colors">
              <h3 class="font-bold text-white">Does it expire?</h3>
              <span class="text-indigo-400 group-open:rotate-180 transition-transform">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
              </span>
            </summary>
            <div class="px-6 pb-6 text-slate-400 leading-relaxed">
              No, our static QR codes do not expire. They will work indefinitely as long as the information they contain (such as a website URL) remains active and accessible.
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- Related Blog Posts -->
    <section class="py-16 bg-slate-900/30 border-t border-white/5">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-2xl font-black text-white mb-8 text-center">Learn More About QR Codes</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <NuxtLink to="/blog/qr-codes-for-business" class="group bg-slate-950/60 border border-white/5 hover:border-indigo-500/30 rounded-2xl p-6 transition-all">
            <span class="text-3xl mb-3 block">📈</span>
            <div class="text-xs text-indigo-400 font-bold mb-2">Business</div>
            <div class="font-bold text-white text-sm group-hover:text-indigo-400 transition-colors leading-snug">How to Use QR Codes to Grow Your Business →</div>
          </NuxtLink>
          <NuxtLink to="/blog/qr-codes-for-restaurants" class="group bg-slate-950/60 border border-white/5 hover:border-orange-500/30 rounded-2xl p-6 transition-all">
            <span class="text-3xl mb-3 block">🍽️</span>
            <div class="text-xs text-orange-400 font-bold mb-2">Hospitality</div>
            <div class="font-bold text-white text-sm group-hover:text-orange-400 transition-colors leading-snug">Complete Guide to QR Menus for Restaurants →</div>
          </NuxtLink>
          <NuxtLink to="/blog/qr-code-best-practices" class="group bg-slate-950/60 border border-white/5 hover:border-purple-500/30 rounded-2xl p-6 transition-all">
            <span class="text-3xl mb-3 block">🎨</span>
            <div class="text-xs text-purple-400 font-bold mb-2">Design</div>
            <div class="font-bold text-white text-sm group-hover:text-purple-400 transition-colors leading-snug">QR Code Design Best Practices Guide →</div>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
