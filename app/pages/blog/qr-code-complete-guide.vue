<script setup lang="ts">
const { public: { siteUrl } } = useRuntimeConfig()

useHead({
  title: 'QR Codes Explained: The Complete Guide',
  meta: [
    { name: 'description', content: 'Complete guide to QR codes: history, how they store data, error correction, static vs dynamic codes, real-world use cases and best practices.' },
    { name: 'keywords', content: 'what is a qr code, qr code history, how qr codes work, static vs dynamic qr code, qr code types, qr code use cases' },
    // Open Graph
    { property: 'og:title', content: 'Master the Matrix: The Ultimate QR Code Guide' },
    { property: 'og:description', content: 'Everything you need to know about QR technology. Use cases, technical details, and free tools.' },
    { property: 'og:url', content: 'https://toolcom.org/blog/qr-code-complete-guide' },
    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Master the Matrix: The Ultimate QR Code Guide' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is a QR Code?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A QR Code (Quick Response Code) is a two-dimensional barcode capable of storing significantly more data than standard barcodes. Invented by Denso Wave in 1994, it can handle numeric, alphanumeric, and byte data."
            }
          },
          {
            "@type": "Question",
            "name": "How do QR Codes work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "QR codes use a grid of black and white squares to encode data. They include finder patterns for orientation, alignment patterns for distortion correction, and error correction data to ensuring readability even if damaged."
            }
          },
          {
            "@type": "Question",
            "name": "Do QR Codes expire?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Static QR codes never expire as the data is directly encoded into the pattern. Dynamic QR codes, which point to a redirection URL, can be deactivated or changed by the service provider."
            }
          },
          {
            "@type": "Question",
            "name": "What is the difference between Static and Dynamic QR codes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Static QR codes store the data directly in the graphic, making them permanent and uneditable. Dynamic QR codes store a short URL that redirects to the final destination, allowing you to change the target content without reprinting the code."
            }
          }
        ]
      })
    }
  ]
})


</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden pt-20 pb-20 md:pt-32 md:pb-32 bg-slate-950">
      <!-- Decorative Blur -->
      <div class="absolute -top-40 -right-40 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
      <div class="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full -z-10"></div>

      <div class="container mx-auto px-6 text-center">
        <div class="max-w-4xl mx-auto space-y-8">
          <div class="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest mx-auto">
             <span class="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></span>
             Complete Guide
          </div>
          
          <h1 class="text-6xl md:text-8xl font-black tracking-tighter leading-none text-white">
            QR CODES <br />
            <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">EXPLAINED</span>
          </h1>
          
          <p class="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            The ultimate resource for understanding Quick Response technology. Learn how it works, why it matters, and generate your own assets instantly.
          </p>
          
          <div class="flex flex-wrap justify-center gap-6 pt-4">
            <NuxtLink 
              to="/tools/qr-code-generator"
              class="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-indigo-500/20 active:scale-95 flex items-center gap-3"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4h2v-4zM5 11v-1m0 5h1m-1 0h-1m1 0h1m2 0H5m0-1h1m0 0H5m0 0V9m0-1h1m-1 0H4" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h18v18H3z" />
              </svg>
              Go to QR Generator
            </NuxtLink>
            <NuxtLink 
              to="/tools/favicon-generator"
              class="bg-purple-600 hover:bg-purple-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-purple-500/20 active:scale-95 flex items-center gap-3"
            >
               <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Go to Favicon Tool
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Review (Brief) -->
    <section class="py-12 bg-slate-900/40 border-y border-white/5">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
           <div class="p-6">
              <h3 class="text-white font-bold text-lg">Instant Creation</h3>
              <p class="text-slate-500 text-sm mt-2">Generate codes specifically designed for high-scan environments.</p>
           </div>
           <div class="p-6 border-l border-r border-white/5">
              <h3 class="text-white font-bold text-lg">Technical Mastery</h3>
              <p class="text-slate-500 text-sm mt-2">Understand the error correction and masking levels deep inside.</p>
           </div>
           <div class="p-6">
              <h3 class="text-white font-bold text-lg">Global Standard</h3>
              <p class="text-slate-500 text-sm mt-2">ISO/IEC 18004 compliant structure for universal compatibility.</p>
           </div>
        </div>
      </div>
    </section>

    <!-- Content Sections -->
    <article class="max-w-4xl mx-auto px-6 py-20 space-y-24">
      
      <!-- Section 1: What is a QR Code -->
      <section class="space-y-6">
        <h2 class="text-4xl md:text-5xl font-black text-white leading-tight">
          <span class="text-indigo-400">01.</span> What is a QR Code?
        </h2>
        <div class="prose prose-lg prose-invert text-slate-400">
          <p class="leading-relaxed">
            A <strong>QR Code</strong> (Quick Response Code) is a type of matrix barcode (or two-dimensional barcode) invented in 1994 by the Japanese automotive company <strong>Denso Wave</strong>. A barcode is a machine-readable optical label that can contain information about the item to which it is attached. In practice, QR codes often contain data for a locator, identifier, or tracker that points to a website or application.
          </p>
          <p class="leading-relaxed mt-4">
            A QR code uses four standardized encoding modes (numeric, alphanumeric, byte/binary, and kanji) to store data efficiently; extensions may also be used. A QR code consists of black squares arranged in a square grid on a white background, which can be read by an imaging device such as a camera, and processed using Reed–Solomon error correction until the image can be appropriately interpreted. The required data is then extracted from patterns that are present in both horizontal and vertical components of the image.
          </p>
          
          <h3 class="text-2xl font-bold text-white mt-8 mb-4">A Brief History of the Square</h3>
           <p class="leading-relaxed">
            The QR code system was invented within Denso Wave in 1994 by <strong>Masahiro Hara</strong>. At the time, conventional barcodes were becoming frustratingly limited they could only hold about 20 alphanumeric characters of information. Workers in the logistics industry had to scan multiple barcodes on a single box, which was inefficient and tiring. Hara set out to create a code that could hold more information and, crucially, could be read at high speeds.
           </p>
           <p class="leading-relaxed mt-4">
            Inspiration struck while Hara was playing the board game <strong>Go</strong>. He realized that the grid structure of the game could offer a way to encode data in two directions. By adding the distinctive "position detection patterns" (the three large squares at the corners), he solved the problem of reading speed, allowing scanners to instantly recognize the code and its orientation, even on fast-moving conveyor belts.
           </p>

          <h3 class="text-2xl font-bold text-white mt-8 mb-4">The Evolution from 1D to 2D</h3>
          <p class="leading-relaxed">
            Traditional barcodes (1D) represent data by varying the widths and spacings of parallel lines. They are limited in the amount of data they can hold—typically around 20 characters. As industries required more sophisticated tracking, the need for a code that could hold more information in a smaller space became apparent. The QR code addresses this by encoding data in two dimensions (horizontal and vertical), allowing it to hold hundreds of times more data than a traditional barcode.
          </p>
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <li class="bg-indigo-900/10 p-4 rounded-xl border border-indigo-500/20">
              <strong class="text-indigo-400 block mb-2">High Capacity</strong> 
              Up to 7,089 numeric characters or 4,296 alphanumeric characters.
            </li>
            <li class="bg-indigo-900/10 p-4 rounded-xl border border-indigo-500/20">
              <strong class="text-indigo-400 block mb-2">Small Printout Size</strong>
              Generally, 1/10th the size of a standard barcode for the same data.
            </li>
             <li class="bg-indigo-900/10 p-4 rounded-xl border border-indigo-500/20">
              <strong class="text-indigo-400 block mb-2">Japanese Origins</strong> 
              Designed to support Kanji/Kana characters natively, boosting adoption in Asia.
            </li>
             <li class="bg-indigo-900/10 p-4 rounded-xl border border-indigo-500/20">
              <strong class="text-indigo-400 block mb-2">Dirt resistant</strong> 
              Readable even when up to 30% of the symbol is soiled or damaged.
            </li>
          </ul>
        </div>
      </section>

      <!-- Section 2: Technical Mechanics -->
      <section class="space-y-6">
        <h2 class="text-4xl md:text-5xl font-black text-white leading-tight">
          <span class="text-purple-400">02.</span> How QR Codes Work Technically
        </h2>
        <div class="prose prose-lg prose-invert text-slate-400">
          <p class="leading-relaxed">
            To the human eye, a QR code looks like a random pixelated maze. However, it is a highly structured engineered system involving several key layers of geometry and logic. Understanding these layers reveals why QR codes are so robust and readable.
          </p>

          <h3 class="text-2xl font-bold text-white mt-8 mb-4">Anatomy of the Matrix</h3>
          <p class="leading-relaxed">
            The structure of a QR code is defined by specific functional patterns that help the scanner identify and decode the image:
          </p>
          
          <div class="grid grid-cols-1 gap-6 mt-8">
            <div class="flex gap-4">
              <div class="w-16 h-16 bg-white/5 rounded-lg flex-shrink-0 flex items-center justify-center text-2xl">▣</div>
              <div>
                <h4 class="text-white font-bold text-lg">Finder Patterns</h4>
                <p class="text-sm mt-1">The three distinct squares located at the top-left, top-right, and bottom-left corners. These tell the scanner it is looking at a QR code and determine the orientation (so you can scan it upside down).</p>
              </div>
            </div>
            <div class="flex gap-4">
              <div class="w-16 h-16 bg-white/5 rounded-lg flex-shrink-0 flex items-center justify-center text-2xl">⊡</div>
              <div>
                <h4 class="text-white font-bold text-lg">Alignment Patterns</h4>
                <p class="text-sm mt-1">Smaller squares that appear in larger QR codes. They assist in correcting distortion if the code is placed on a curved surface or scanned at an angle.</p>
              </div>
            </div>
             <div class="flex gap-4">
              <div class="w-16 h-16 bg-white/5 rounded-lg flex-shrink-0 flex items-center justify-center text-2xl">⑃</div>
              <div>
                <h4 class="text-white font-bold text-lg">Format Information</h4>
                <p class="text-sm mt-1">Strips of pixels near the finder patterns that contain information about the error correction level and the mask pattern used for the code.</p>
              </div>
            </div>
             <div class="flex gap-4">
              <div class="w-16 h-16 bg-white/5 rounded-lg flex-shrink-0 flex items-center justify-center text-2xl">⬜</div>
              <div>
                <h4 class="text-white font-bold text-lg">Quiet Zone</h4>
                <p class="text-sm mt-1">The empty white space surrounding the QR code. This buffer is critical as it helps the scanner distinguish the code from its surroundings. A standard quiet zone is 4 modules wide.</p>
              </div>
            </div>
          </div>

          <h3 class="text-2xl font-bold text-white mt-12 mb-4">Reed-Solomon Error Correction</h3>
          <p class="leading-relaxed">
            One of the most powerful features of QR codes is their ability to withstand damage. This is achieved using <strong>Reed-Solomon error correction</strong>, a mathematical algorithm also used in CDs and DVDs. This allows a certain percentage of the code to be unreadable (covered, torn, or smudged) while still allowing the scanner to reconstruct the full data.
          </p>
          <div class="bg-slate-900 border border-white/5 p-6 rounded-2xl mt-6">
            <h5 class="text-white font-bold mb-4">Error Correction Levels</h5>
            <div class="space-y-3">
              <div class="flex justify-between items-center text-sm">
                <span class="text-slate-300">Level L (Low)</span>
                <span class="text-indigo-400">7% restoration</span>
              </div>
              <div class="w-full bg-slate-800 h-1 rounded-full"><div class="bg-indigo-500 h-1 rounded-full" style="width: 7%"></div></div>
              
              <div class="flex justify-between items-center text-sm">
                <span class="text-slate-300">Level M (Medium)</span>
                <span class="text-indigo-400">15% restoration (Standard)</span>
              </div>
              <div class="w-full bg-slate-800 h-1 rounded-full"><div class="bg-indigo-500 h-1 rounded-full" style="width: 15%"></div></div>

              <div class="flex justify-between items-center text-sm">
                <span class="text-slate-300">Level Q (Quartile)</span>
                <span class="text-purple-400">25% restoration</span>
              </div>
               <div class="w-full bg-slate-800 h-1 rounded-full"><div class="bg-purple-500 h-1 rounded-full" style="width: 25%"></div></div>

              <div class="flex justify-between items-center text-sm">
                <span class="text-slate-300">Level H (High)</span>
                <span class="text-pink-400">30% restoration</span>
              </div>
               <div class="w-full bg-slate-800 h-1 rounded-full"><div class="bg-pink-500 h-1 rounded-full" style="width: 30%"></div></div>
            </div>
            <p class="text-xs text-slate-500 mt-4">
              *Level H is often used when embedding logos into the QR code, as the logo "damages" the code but the error correction restores the missing data.
            </p>
          </div>
        </div>
      </section>

      <!-- Section 3: Static vs Dynamic -->
      <section class="space-y-6">
        <h2 class="text-4xl md:text-5xl font-black text-white leading-tight">
          <span class="text-teal-400">03.</span> Static vs. Dynamic
        </h2>
        <div class="prose prose-lg prose-invert text-slate-400">
           <p class="leading-relaxed">
             When generating a QR code, you are often faced with a choice: Static or Dynamic. Understanding the difference is crucial for long-term campaigns.
           </p>

           <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
             <div class="bg-slate-900/30 p-8 rounded-2xl border border-white/5">
               <h3 class="text-2xl font-bold text-white mb-2">Static QR Codes</h3>
               <p class="text-sm mb-4">Data is hard-coded into the pattern.</p>
               <ul class="space-y-2 list-disc list-inside text-sm">
                 <li><strong>Permanent:</strong> Cannot be changed once printed.</li>
                 <li><strong>No Tracking:</strong> Scans cannot be counted.</li>
                 <li><strong>Complex:</strong> More data = denser, harder to scan patterns.</li>
                 <li><strong>Best for:</strong> Wi-Fi passwords, vCards, one-off text.</li>
               </ul>
             </div>
             
             <div class="bg-slate-900/30 p-8 rounded-2xl border border-indigo-500/20 relative overflow-hidden">
               <div class="absolute top-0 right-0 bg-indigo-600 text-xs font-bold px-3 py-1 rounded-bl-xl text-white">RECOMMENDED</div>
               <h3 class="text-2xl font-bold text-white mb-2">Dynamic QR Codes</h3>
               <p class="text-sm mb-4">Points to a redirect URL.</p>
               <ul class="space-y-2 list-disc list-inside text-sm">
                 <li><strong>Editable:</strong> Change the destination URL anytime.</li>
                 <li><strong>Trackable:</strong> See scan counts, location, and time.</li>
                 <li><strong>Simple:</strong> The pattern stays simple regardless of destination URL length.</li>
                 <li><strong>Best for:</strong> Marketing, Menus, Business Tracking.</li>
               </ul>
             </div>
           </div>
        </div>
      </section>

      <!-- Section 4: Use Cases -->
       <section class="space-y-6">
        <h2 class="text-4xl md:text-5xl font-black text-white leading-tight">
          <span class="text-pink-400">04.</span> Global Use Cases
        </h2>
        <div class="prose prose-lg prose-invert text-slate-400">
           <p class="leading-relaxed mb-8">
            From humble beginnings in automotive tracking, QR codes have permeated every layer of modern society. Their versatility allows them to bridge the physical and digital worlds seamlessly.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-slate-900/50 p-8 rounded-3xl border border-white/5 hover:border-pink-500/30 transition-colors">
              <span class="text-4xl mb-4 block">📱</span>
              <h3 class="text-xl font-bold text-white mb-2">Mobile Payments</h3>
              <p class="text-sm">
                In markets like China (WeChat, Alipay) and increasingly in the West (Venmo, PayPal), QR codes are the primary vehicle for peer-to-peer and retail transactions, bypassing the need for expensive POS hardware.
              </p>
            </div>

            <div class="bg-slate-900/50 p-8 rounded-3xl border border-white/5 hover:border-pink-500/30 transition-colors">
              <span class="text-4xl mb-4 block">🎫</span>
              <h3 class="text-xl font-bold text-white mb-2">Ticketing & Logistics</h3>
              <p class="text-sm">
                Airlines, concerts, and movie theaters use QR codes as digital tickets. In logistics, they track packages at every step of the supply chain with greater data density than traditional barcodes.
              </p>
            </div>

            <div class="bg-slate-900/50 p-8 rounded-3xl border border-white/5 hover:border-pink-500/30 transition-colors">
              <span class="text-4xl mb-4 block">🌐</span>
              <h3 class="text-xl font-bold text-white mb-2">Wi-Fi & Connectivity</h3>
              <p class="text-sm">
                Scanning a QR code to join a Wi-Fi network eliminates the frustration of typing complex passwords. Hotels and cafes use this extensively to improve guest experience.
              </p>
            </div>

            <div class="bg-slate-900/50 p-8 rounded-3xl border border-white/5 hover:border-pink-500/30 transition-colors">
              <span class="text-4xl mb-4 block">🔒</span>
              <h3 class="text-xl font-bold text-white mb-2">Authentication (2FA)</h3>
              <p class="text-sm">
                Apps like Google Authenticator use QR codes to seed the shared secret key between the server and the user's device, ensuring a secure handshake without manual key entry.
              </p>
            </div>
             <div class="bg-slate-900/50 p-8 rounded-3xl border border-white/5 hover:border-pink-500/30 transition-colors">
              <span class="text-4xl mb-4 block">🍽️</span>
              <h3 class="text-xl font-bold text-white mb-2">Contactless Menus</h3>
              <p class="text-sm">
                Accelerated by the pandemic, restaurants globally adopted QR codes to allow diners to view menus on their own devices, reducing manufacturing costs and improving hygiene.
              </p>
            </div>
             <div class="bg-slate-900/50 p-8 rounded-3xl border border-white/5 hover:border-pink-500/30 transition-colors">
              <span class="text-4xl mb-4 block">🎓</span>
              <h3 class="text-xl font-bold text-white mb-2">Education</h3>
              <p class="text-sm">
                Textbooks now include QR codes to link to video tutorials, extra exercises, or audio pronunciations, creating a hybrid learning experience.
              </p>
            </div>
          </div>
        </div>
      </section>

       <!-- Section 5: Best Practices -->
      <section class="space-y-6">
        <h2 class="text-4xl md:text-5xl font-black text-white leading-tight">
          <span class="text-orange-400">05.</span> Best Practices
        </h2>
        <div class="prose prose-lg prose-invert text-slate-400">
           <p class="leading-relaxed">
             To ensure your QR codes are scanned successfully by 100% of users, follow these design and printing guidelines.
           </p>
           <ul class="space-y-4 mt-6">
             <li class="flex gap-4 items-start">
               <span class="text-green-400 font-bold">✓</span>
               <div>
                 <strong class="text-white">Maintain Contrast:</strong> Always use a dark foreground on a light background. While inverted codes (white on black) work on some modern phones, they fail on many older devices.
               </div>
             </li>
              <li class="flex gap-4 items-start">
               <span class="text-green-400 font-bold">✓</span>
               <div>
                 <strong class="text-white">Respect the Quiet Zone:</strong> Never print text or images flush against the side of the QR code. Leave a white border of at least 4 modules width around the entire code.
               </div>
             </li>
              <li class="flex gap-4 items-start">
               <span class="text-green-400 font-bold">✓</span>
               <div>
                 <strong class="text-white">Size Matters:</strong> For print, the minimum size should be 2x2 cm (0.8x0.8 inches). For scanning at a distance (like a billboard), use the 10:1 ratio rule (distance of scanner divided by 10 equals size of code).
               </div>
             </li>
              <li class="flex gap-4 items-start">
               <span class="text-green-400 font-bold">✓</span>
               <div>
                 <strong class="text-white">Call to Action (CTA):</strong> Don't just print a code. Add a frame or text saying "Scan for Menu" or "Scan to Win". Users need a reason to take out their phone.
               </div>
             </li>
           </ul>
        </div>
      </section>

    </article>

    <!-- FAQ Section -->
    <section class="py-20 bg-slate-900/30 border-t border-white/5">
      <div class="container mx-auto px-6 max-w-3xl">
        <h2 class="text-3xl font-bold text-center text-white mb-12">Frequently Asked Questions</h2>
        
        <div class="space-y-4">
          <details class="group bg-slate-950/50 border border-white/5 rounded-2xl overflow-hidden">
            <summary class="flex justify-between items-center p-6 cursor-pointer hover:bg-white/5 transition-colors">
              <h3 class="font-bold text-white">Do QR codes expire?</h3>
              <span class="text-indigo-400 group-open:rotate-180 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
              </span>
            </summary>
            <div class="px-6 pb-6 text-slate-400 leading-relaxed">
              It depends on the type. <strong>Static QR codes</strong> expire only if the destination URL changes or is deleted; the code itself remains readable forever. <strong>Dynamic QR codes</strong> can expire if the service hosting the redirection stops working or the subscription lapses.
            </div>
          </details>

          <details class="group bg-slate-950/50 border border-white/5 rounded-2xl overflow-hidden">
            <summary class="flex justify-between items-center p-6 cursor-pointer hover:bg-white/5 transition-colors">
              <h3 class="font-bold text-white">Are QR codes safe to scan?</h3>
              <span class="text-indigo-400 group-open:rotate-180 transition-transform">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
              </span>
            </summary>
            <div class="px-6 pb-6 text-slate-400 leading-relaxed">
              QR codes themselves are just containers for data. However, they can link to malicious websites (phishing) just like an email link. Always ensure you are scanning codes from trusted sources and check the preview URL before opening.
            </div>
          </details>

          <details class="group bg-slate-950/50 border border-white/5 rounded-2xl overflow-hidden">
            <summary class="flex justify-between items-center p-6 cursor-pointer hover:bg-white/5 transition-colors">
              <h3 class="font-bold text-white">Can I customize the colors?</h3>
              <span class="text-indigo-400 group-open:rotate-180 transition-transform">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
              </span>
            </summary>
            <div class="px-6 pb-6 text-slate-400 leading-relaxed">
              Yes! While strong contrast (dark foreground, light background) is recommended for scannability, you can use other colors and even gradients. Modern error correction allows for significant visual customization without breaking the code.
            </div>
          </details>

          <details class="group bg-slate-950/50 border border-white/5 rounded-2xl overflow-hidden">
             <summary class="flex justify-between items-center p-6 cursor-pointer hover:bg-white/5 transition-colors">
              <h3 class="font-bold text-white">Can QR codes work without internet?</h3>
              <span class="text-indigo-400 group-open:rotate-180 transition-transform">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
              </span>
            </summary>
            <div class="px-6 pb-6 text-slate-400 leading-relaxed">
              Yes, if the QR code contains plain text, SMS drafts, Wi-Fi credentials, or vCard information, your phone can read and use that data without an internet connection. Only QR codes containing URLs require internet to visit the webpage.
            </div>
          </details>
        </div>
      </div>
    </section>

     <!-- Pre-footer CTA -->
     <section class="py-24 text-center">
        <div class="container mx-auto px-6">
           <h2 class="text-4xl font-black text-white mb-8">Ready to create your own?</h2>
           <div class="flex flex-wrap justify-center gap-6">
            <NuxtLink 
              to="/tools/qr-code-generator"
              class="bg-white text-indigo-900 hover:bg-slate-100 px-10 py-4 rounded-xl font-black text-lg transition-all shadow-xl active:scale-95"
            >
              Start Generating
            </NuxtLink>
           </div>
        </div>
     </section>

  </div>
</template>
