<script setup lang="ts">
useHead({
  title: 'Privacy Policy',
  meta: [
    { name: 'description', content: 'How ToolCom handles your data: our tools process files in your browser, and how we and Google use cookies to show ads.' },
    { property: 'og:title', content: 'Privacy Policy | ToolCom' },
    { property: 'og:url', content: 'https://toolcom.org/privacy-policy' },
  ]
})
</script>

<template>
  <div class="container mx-auto px-6 py-20 max-w-4xl">
    <h1 class="text-4xl font-black mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Privacy Policy</h1>
    <p class="text-slate-500 mb-10">Last updated: 16 November 2026</p>

    <div class="space-y-10 text-slate-300 leading-relaxed">
      <section class="space-y-3">
        <h2 class="text-2xl font-bold text-white">1. Who we are</h2>
        <p>This policy applies to ToolCom (<strong>toolcom.org</strong>), a website offering free browser-based tools. "We", "us" and "our" refer to ToolCom. If you have questions about this policy, email <a href="mailto:contact@toolcom.org" class="text-indigo-400">contact@toolcom.org</a>.</p>
      </section>

      <section class="space-y-3">
        <h2 class="text-2xl font-bold text-white">2. Data you enter into our tools</h2>
        <p>Our tools (including the QR Code Generator and the Favicon Generator) run entirely in your web browser. Text, links, Wi-Fi passwords, contact details and images that you enter or upload into a tool are processed on your own device and are <strong>not sent to or stored on our servers</strong>. When you close the page, that data is gone.</p>
      </section>

      <section class="space-y-3">
        <h2 class="text-2xl font-bold text-white">3. Information collected automatically</h2>
        <p>Like most websites, our hosting provider (Google Firebase Hosting) records standard technical information when you load a page, such as your IP address, browser type, the page requested and the date and time. This is used to deliver the site, keep it secure and understand overall traffic. We do not use it to identify you personally.</p>
      </section>

      <section class="space-y-3">
        <h2 class="text-2xl font-bold text-white">4. Advertising and cookies (Google AdSense)</h2>
        <p>We use Google AdSense to show ads, which keeps our tools free. In connection with this:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.</li>
          <li>Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.</li>
          <li>You may opt out of personalised advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener" class="text-indigo-400">Google Ads Settings</a>. You can also opt out of some third-party vendors' use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener" class="text-indigo-400">www.aboutads.info</a>.</li>
          <li>To learn more, see <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener" class="text-indigo-400">How Google uses information from sites that use its services</a>.</li>
        </ul>
        <p>Visitors in the European Economic Area, the UK and Switzerland will be asked for consent before personalised ads are shown. More detail is in our <NuxtLink to="/cookie-policy" class="text-indigo-400">Cookie Policy</NuxtLink>.</p>
      </section>

      <section class="space-y-3">
        <h2 class="text-2xl font-bold text-white">5. When you contact us</h2>
        <p>If you email us, we receive your email address and whatever you include in your message. We use this only to reply to you and keep it for as long as needed to handle your request. We never sell or share it for marketing.</p>
      </section>

      <section class="space-y-3">
        <h2 class="text-2xl font-bold text-white">6. Children</h2>
        <p>ToolCom is not directed at children under 13, and we do not knowingly collect personal information from them.</p>
      </section>

      <section class="space-y-3">
        <h2 class="text-2xl font-bold text-white">7. Your rights</h2>
        <p>Depending on where you live (for example under the GDPR or India's Digital Personal Data Protection Act), you may have the right to access, correct or delete personal data we hold about you. Email <a href="mailto:contact@toolcom.org" class="text-indigo-400">contact@toolcom.org</a> and we will respond within 30 days.</p>
      </section>

      <section class="space-y-3">
        <h2 class="text-2xl font-bold text-white">8. Changes to this policy</h2>
        <p>We may update this policy when our tools or the law change. The "Last updated" date at the top will always show the latest version.</p>
      </section>
    </div>
  </div>
</template>
