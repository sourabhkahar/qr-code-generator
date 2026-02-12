<template>
  <div class="container mx-auto px-6 py-20 max-w-4xl">
    <h1 class="text-4xl font-black mb-8 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
      Privacy Policy
    </h1>
    
    <div class="prose prose-invert prose-indigo max-w-none space-y-8 text-slate-300">
      <section>
        <h2 class="text-2xl font-bold text-white mb-4">1. Introduction</h2>
        <p>
          Welcome to QR Code Generator. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-bold text-white mb-4">2. Information We Collect</h2>
        <p>
          We collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about us or our products and services, when participating in activities on our website or otherwise contacting us.
        </p>
        <p>
          The personal information that we collect depends on the context of your interactions with us and the website, the choices you make and the products and features you use.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-bold text-white mb-4">3. How We Use Your Information</h2>
        <p>
          We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-bold text-white mb-4">4. Sharing Your Information</h2>
        <p>
          We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-bold text-white mb-4">5. Cookies and Other Tracking Technologies</h2>
        <p>
          We may use cookies and similar tracking technologies (like web beacons and pixels) to access or store information. Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Policy.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-bold text-white mb-4">6. Security of Your Information</h2>
        <p>
          We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-bold text-white mb-4">7. Contact Us</h2>
        <p>
          If you have questions or comments about this policy, you may email us at support@qr-gen.com.
        </p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Privacy Policy - QR Code Generator',
  meta: [
    { name: 'description', content: 'Read our Privacy Policy to understand how QR Code Generator collects, uses, and protects your personal information.' },
     // Common for legal pages to establish trust
    { property: 'og:title', content: 'Privacy Policy - QR Code Generator' },
    { property: 'og:description', content: 'Our commitment to your data privacy and security.' }
  ]
})
</script>
