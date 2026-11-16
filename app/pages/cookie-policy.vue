<template>
  <div class="container mx-auto px-6 py-12 md:py-24 max-w-4xl prose prose-invert prose-indigo">
    <h1 class="text-4xl md:text-5xl font-black mb-8 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Cookie Policy</h1>
    <p class="text-slate-400"><strong>Last Updated: {{ new Date().toLocaleDateString() }}</strong></p>
    
    <div class="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl mt-8 text-slate-300 space-y-6">
      <p>
        At ToolCom, we believe in being clear and open about how we collect and use data related to you. 
        This Cookie Policy applies to any ToolCom product or service that links to this policy or incorporates it by reference.
      </p>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">1. What are Cookies?</h2>
      <p>
        Cookies are small text files that are placed on your computer or mobile device when you visit a website. 
        They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.
      </p>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">2. How We Use Cookies</h2>
      <p>
        We use cookies to enhance your experience on our website. Specifically, we use them to:
      </p>
      <ul class="list-disc pl-6 space-y-2">
        <li>Understand and save user's preferences for future visits.</li>
        <li>Compile aggregate data about site traffic and site interactions in order to offer better site experiences and tools in the future.</li>
        <li>Serve personalized advertisements through Google AdSense.</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">3. Third-Party Cookies</h2>
      <p>
        In some special cases, we also use cookies provided by trusted third parties. The following section details which third party cookies you might encounter through this site.
      </p>
      <ul class="list-disc pl-6 space-y-2">
        <li><strong>Google AdSense:</strong> We use Google AdSense to serve ads. Google uses cookies to help serve the ads it displays on the websites of its partners. When users visit a Google partner's website, a cookie may be dropped on that end user's browser.</li>
        <li><strong>Analytics:</strong> We may use third-party analytics (like Google Analytics) to track and measure usage of this site so that we can continue to produce engaging content.</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">4. Managing Cookies</h2>
      <p>
        You can choose to have your computer warn you each time a cookie is being sent, or you can choose to turn off all cookies. You do this through your browser settings. Since browser is a little different, look at your browser's Help Menu to learn the correct way to modify your cookies.
      </p>
      <p>
        If you turn cookies off, some of the features that make your site experience more efficient may not function properly.
      </p>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">5. Contact Us</h2>
      <p>
        If there are any questions regarding this cookie policy, you may contact us using our <NuxtLink to="/contact" class="text-indigo-400 hover:text-indigo-300">Contact page</NuxtLink>.
      </p>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: 'Cookie Policy - ToolCom',
  meta: [
    { name: 'description', content: 'Read the ToolCom Cookie Policy to understand how we use cookies to improve your experience on our website.' }
  ]
})
</script
