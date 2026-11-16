<script setup lang="ts">
useHead({
  title: 'QR Code Design Best Practices: Make Codes People Actually Scan',
  meta: [
    { name: 'description', content: 'Learn the design rules, color guidelines, size requirements, and placement strategies that maximize QR code scan rates. Avoid the common mistakes that make QR codes fail.' },
    { name: 'keywords', content: 'qr code design, qr code best practices, qr code size, qr code colors, qr code placement, how to design qr code' },
    { property: 'og:title', content: 'QR Code Design Best Practices' },
    { property: 'og:description', content: 'The design rules that guarantee your QR codes get scanned.' },
    { property: 'og:url', content: 'https://toolcom.org/blog/qr-code-best-practices' },
    { property: 'og:type', content: 'article' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "QR Code Design Best Practices: Make Codes People Actually Scan",
        "description": "The color, size, and placement guidelines that maximize QR code scan rates.",
        "author": { "@type": "Organization", "name": "ToolCom" },
        "publisher": { "@type": "Organization", "name": "ToolCom" },
        "datePublished": "2025-05-05",
        "dateModified": "2025-05-05"
      })
    }
  ]
})

const doRules = [
  { title: 'Use dark on light', desc: 'Dark foreground color on a light (ideally white) background. This is the most fundamental rule and impacts readability on all device types.' },
  { title: 'Maintain the quiet zone', desc: 'Leave at least 4 module-widths of white space around all four sides. Cutting into the quiet zone causes scan failures.' },
  { title: 'Print at the right size', desc: 'Minimum 2cm × 2cm for close-range scanning. Apply the 10:1 rule for distance: scanning distance ÷ 10 = minimum code size.' },
  { title: 'Always test before deploying', desc: 'Test with multiple phones (iPhone, Android) in your actual deployment environment before printing thousands of copies.' },
  { title: 'Add a clear call-to-action', desc: 'Label the code. "Scan to view menu" or "Scan to download our app" dramatically increases scan rates by removing guesswork.' },
]

const dontRules = [
  { title: 'Light on dark (without testing)', desc: 'Inverted codes (white on black) fail on many older Android cameras. Always test extensively if using inverted colors.' },
  { title: 'Over-compress the image', desc: 'JPEGs introduce compression artifacts that corrupt the pixel data. Always export QR codes as SVG (vector) or PNG (lossless).' },
  { title: 'Stretch or distort', desc: 'A QR code must be perfectly square. Stretching it breaks the internal geometry, making it unscannable.' },
  { title: 'Use similar hues for foreground and background', desc: 'Low contrast fails. Even if two colors look "different" to the human eye, a camera sensor may not distinguish them.' },
  { title: 'Skip testing on print proofs', desc: 'Monitor colors and print colors differ significantly. What looks like high contrast on screen may fail in print. Always proof before a full print run.' },
]
</script>

<template>
  <div>
    <!-- Article Header -->
    <section class="relative overflow-hidden pt-20 pb-12 md:pt-32 md:pb-16 bg-slate-950">
      <div class="absolute -top-40 -right-40 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
      <div class="container mx-auto px-6 max-w-4xl">
        <div class="mb-6">
          <NuxtLink to="/blog" class="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors text-sm font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back to Blog
          </NuxtLink>
        </div>
        <div class="flex items-center gap-4 mb-6">
          <span class="bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-bold px-3 py-1 rounded-full">Design</span>
          <span class="text-slate-500 text-sm">May 5, 2025</span>
          <span class="text-slate-500 text-sm">· 7 min read</span>
        </div>
        <h1 class="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
          QR Code Design Best Practices: Make Codes People Actually Scan
        </h1>
        <p class="text-xl text-slate-400 leading-relaxed max-w-3xl">
          A QR code that fails to scan is worse than no QR code at all — it frustrates users and damages your brand. Follow these design principles to ensure every scan works, every time.
        </p>
      </div>
    </section>

    <!-- Article Body -->
    <article class="py-16">
      <div class="container mx-auto px-6 max-w-4xl">
        <div class="prose prose-lg prose-invert text-slate-400 max-w-none space-y-8">

          <h2 class="text-3xl font-black text-white">Why Design Matters for QR Codes</h2>
          <p>
            QR codes are machine-read, not human-read. This means their design requirements are fundamentally different from other graphic elements. What looks visually appealing to a human eye can be completely unreadable to a smartphone camera sensor. The camera needs to identify a very specific set of patterns — finder patterns, timing patterns, and data modules — against a reliably contrasting background.
          </p>
          <p>
            The good news is that QR codes include built-in error correction (Reed-Solomon algorithm) that allows for a certain degree of creative customization without sacrificing functionality. Understanding where the flexibility exists — and where it doesn't — is the key to designing beautiful, scannable QR codes.
          </p>

          <h2 class="text-3xl font-black text-white">Rule 1: Contrast is Non-Negotiable</h2>
          <p>
            The single most important design rule for a scannable QR code is sufficient contrast between the foreground (the dark modules) and the background (the light area). The camera sensor needs a clear, unambiguous distinction between "dark" and "light" pixels to decode the matrix.
          </p>
          <h3 class="text-xl font-bold text-white">The Safe Approach</h3>
          <p>
            Black modules on a white background is the gold standard. It offers maximum contrast and will work on literally any scanning device, in any lighting condition. If you need to match a brand color, black-on-white is always a safe starting point.
          </p>
          <h3 class="text-xl font-bold text-white">Using Brand Colors</h3>
          <p>
            You can use your brand colors for the QR code foreground, provided you follow these rules:
          </p>
          <ul class="list-disc list-inside space-y-2">
            <li>The foreground color must be significantly darker than the background. Test the contrast ratio — aim for at least 4:1 (WCAG AA level).</li>
            <li>Never use a light foreground on a dark background without extensive testing on multiple device types.</li>
            <li>Avoid similar hues for foreground and background (e.g., dark blue on navy). The camera sees hue differently than the human eye.</li>
            <li>Colors like yellow, light orange, and light green are risky as foreground colors — they may appear low-contrast to camera sensors even if they look vivid to humans.</li>
          </ul>

          <h2 class="text-3xl font-black text-white">Rule 2: Size and the 10:1 Scanning Rule</h2>
          <p>
            QR codes have a minimum printable size, below which the individual data modules become too small for camera sensors to resolve. The standard minimum is <strong class="text-white">2cm × 2cm (approximately 0.8 × 0.8 inches)</strong> for close-range scanning (a user holding their phone 15–25cm from the code).
          </p>
          <p>
            For larger-scale deployments — posters, banners, billboards — use the <strong class="text-white">10:1 distance rule</strong>: divide the maximum expected scanning distance by 10 to get the minimum code size.
          </p>
          <div class="not-prose bg-slate-900/60 border border-white/5 rounded-2xl p-6 my-6">
            <h4 class="text-white font-bold mb-4">10:1 Rule: Size Examples</h4>
            <div class="overflow-x-auto">
              <table class="w-full text-sm text-slate-400">
                <thead>
                  <tr class="border-b border-white/10 text-slate-300">
                    <th class="text-left py-3 pr-6">Use Case</th>
                    <th class="text-left py-3 pr-6">Max Scanning Distance</th>
                    <th class="text-left py-3">Min QR Code Size</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-white/5">
                  <tr><td class="py-3 pr-6">Business card / flyer</td><td class="py-3 pr-6">30 cm</td><td class="py-3">3 cm × 3 cm</td></tr>
                  <tr><td class="py-3 pr-6">Restaurant table card</td><td class="py-3 pr-6">50 cm</td><td class="py-3">5 cm × 5 cm</td></tr>
                  <tr><td class="py-3 pr-6">A4 poster / window</td><td class="py-3 pr-6">1 m</td><td class="py-3">10 cm × 10 cm</td></tr>
                  <tr><td class="py-3 pr-6">Large outdoor banner</td><td class="py-3 pr-6">3 m</td><td class="py-3">30 cm × 30 cm</td></tr>
                  <tr><td class="py-3 pr-6">Billboard</td><td class="py-3 pr-6">10 m</td><td class="py-3">1 m × 1 m</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <h2 class="text-3xl font-black text-white">Rule 3: The Quiet Zone is Sacred</h2>
          <p>
            Every QR code specification requires a "quiet zone" — an unobstructed area of empty white space around all four sides of the code. The ISO/IEC 18004 standard specifies this zone as a minimum of 4 module-widths. A module is the smallest square element in the QR code grid.
          </p>
          <p>
            Violating the quiet zone is one of the most common causes of scan failure in deployed QR codes. Placing text, images, or decorative borders flush against the edge of a QR code causes scanners to mis-identify the boundaries of the code, leading to failed reads.
          </p>
          <p>
            When designing a QR code for a badge, label, or card, always ensure the quiet zone is preserved. If you're tight on space, shrink the card — don't shrink the quiet zone.
          </p>

          <h2 class="text-3xl font-black text-white">Rule 4: Error Correction and Logo Embedding</h2>
          <p>
            QR codes use Reed-Solomon error correction, which allows the code to remain scannable even if a portion of the data modules is obscured. There are four error correction levels:
          </p>
          <ul class="list-disc list-inside space-y-2">
            <li><strong class="text-white">Level L (Low):</strong> 7% of the code can be damaged</li>
            <li><strong class="text-white">Level M (Medium):</strong> 15% — the default for most use cases</li>
            <li><strong class="text-white">Level Q (Quartile):</strong> 25% — useful when moderate damage is expected</li>
            <li><strong class="text-white">Level H (High):</strong> 30% — essential when embedding a logo</li>
          </ul>
          <p>
            When you embed a logo in the center of a QR code, you're intentionally damaging up to 30% of the data area. This is why Logo QR codes always require Error Correction Level H. The logo must stay within the recoverable zone — typically no larger than 30% of the total code area. Exceeding this threshold will result in scan failure regardless of the error correction level.
          </p>

          <h2 class="text-3xl font-black text-white">Rule 5: File Format Matters</h2>
          <p>
            The file format you export your QR code in has a significant impact on quality. Always export as <strong class="text-white">SVG</strong> or <strong class="text-white">PNG</strong>:
          </p>
          <ul class="list-disc list-inside space-y-2">
            <li><strong class="text-white">SVG (recommended for print):</strong> A vector format that scales to any size without any loss of quality. Perfect for any print use case, from a business card to a billboard.</li>
            <li><strong class="text-white">PNG (recommended for digital use):</strong> A lossless raster format. No compression artifacts. Suitable for web display, email, or anywhere a fixed resolution is acceptable.</li>
            <li><strong class="text-white">Avoid JPEG:</strong> JPEG compression introduces artifacts into the pixel data of the QR code, blurring the sharp edges of the modules and causing scan failures.</li>
          </ul>

          <!-- Do / Don't -->
          <h2 class="text-3xl font-black text-white">The Complete Do's and Don'ts</h2>
        </div>

        <div class="not-prose grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div>
            <h3 class="text-lg font-black text-green-400 mb-4 flex items-center gap-2"><span>✅</span> DO</h3>
            <div class="space-y-3">
              <div v-for="rule in doRules" :key="rule.title" class="bg-green-900/10 border border-green-500/20 rounded-xl p-4">
                <div class="font-bold text-white text-sm mb-1">{{ rule.title }}</div>
                <div class="text-slate-400 text-xs leading-relaxed">{{ rule.desc }}</div>
              </div>
            </div>
          </div>
          <div>
            <h3 class="text-lg font-black text-red-400 mb-4 flex items-center gap-2"><span>❌</span> DON'T</h3>
            <div class="space-y-3">
              <div v-for="rule in dontRules" :key="rule.title" class="bg-red-900/10 border border-red-500/20 rounded-xl p-4">
                <div class="font-bold text-white text-sm mb-1">{{ rule.title }}</div>
                <div class="text-slate-400 text-xs leading-relaxed">{{ rule.desc }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="prose prose-lg prose-invert text-slate-400 max-w-none mt-10 space-y-8">
          <h2 class="text-3xl font-black text-white">Placement Strategy: Where to Put Your QR Codes</h2>
          <p>
            Even a perfectly designed QR code will underperform if it's placed where people can't or won't scan it. Location context shapes scanning behavior profoundly.
          </p>
          <h3 class="text-xl font-bold text-white">High-Intent Placements</h3>
          <p>
            The best placements are where your audience is stationary, engaged, and has a clear reason to act. Point-of-sale counters, product packaging, restaurant tables, trade show booths, and event name tags all meet these criteria.
          </p>
          <h3 class="text-xl font-bold text-white">Low-Intent Placements (Use With Caution)</h3>
          <p>
            Transit ads (bus, subway) seem ideal because people are stationary and bored, but phone signal can be patchy and passengers may not want to pull out their phones. Outdoor billboards and highway signage are a poor fit — drivers cannot scan codes safely, and pedestrian distance often exceeds practical scanning range.
          </p>
          <h3 class="text-xl font-bold text-white">The Call-to-Action Multiplier</h3>
          <p>
            Pairing every QR code with a clear, specific call-to-action can increase scan rates by 2–5x. "Scan me" tells people what to do but not why. "Scan to save 15% today" tells them the benefit. "Scan to see live demo" creates curiosity. Be specific about the value they receive, and your scan rates will reflect it.
          </p>
        </div>

        <!-- CTA -->
        <div class="mt-16 bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-purple-500/20 rounded-3xl p-10 text-center">
          <h3 class="text-2xl font-black text-white mb-4">Create a Perfectly Designed QR Code</h3>
          <p class="text-slate-400 mb-8">Apply these best practices with our free generator. Set error correction level, customize colors, and export as SVG.</p>
          <NuxtLink
            to="/tools/qr-code-generator"
            class="inline-block bg-purple-600 hover:bg-purple-500 text-white px-10 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-purple-500/20 active:scale-95"
          >
            Open QR Generator →
          </NuxtLink>
        </div>

        <!-- More Articles -->
        <div class="mt-16 pt-12 border-t border-white/5">
          <h3 class="text-xl font-black text-white mb-8">More Articles</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <NuxtLink to="/blog/qr-codes-for-business" class="group bg-slate-900/40 border border-white/5 hover:border-indigo-500/30 rounded-2xl p-6 transition-all">
              <span class="text-3xl mb-3 block">📈</span>
              <div class="text-xs text-indigo-400 font-bold mb-2">Business</div>
              <div class="font-bold text-white group-hover:text-indigo-400 transition-colors leading-snug">How to Use QR Codes to Grow Your Business in 2025</div>
            </NuxtLink>
            <NuxtLink to="/blog/qr-codes-for-restaurants" class="group bg-slate-900/40 border border-white/5 hover:border-orange-500/30 rounded-2xl p-6 transition-all">
              <span class="text-3xl mb-3 block">🍽️</span>
              <div class="text-xs text-orange-400 font-bold mb-2">Hospitality</div>
              <div class="font-bold text-white group-hover:text-orange-400 transition-colors leading-snug">The Complete Guide to QR Code Menus for Restaurants</div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </article>
  </div>
</template>
