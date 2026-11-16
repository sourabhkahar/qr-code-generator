<script setup lang="ts">
// TODO: make sure this mailbox exists (e.g. via Zoho Mail, Google Workspace or your registrar's email forwarding)
const contactEmail = 'contact@toolcom.org'

useHead({
  title: 'Contact Us',
  meta: [
    { name: 'description', content: 'Contact ToolCom with questions, bug reports, tool suggestions or business enquiries. We reply to every message within 2 working days.' },
    { property: 'og:url', content: 'https://toolcom.org/contact' },
  ]
})

const form = reactive({ name: '', email: '', topic: 'Question', message: '' })

// Opens the visitor's email app with the message pre-filled (no backend needed on a static site)
const submitForm = () => {
  const subject = `[ToolCom] ${form.topic} from ${form.name}`
  const body = `${form.message}\n\n— ${form.name} (${form.email})`
  window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
</script>

<template>
  <div class="container mx-auto px-6 py-12 md:py-24 max-w-4xl">
    <div class="mb-12 text-center">
      <h1 class="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Contact Us</h1>
      <p class="text-slate-400 text-lg max-w-2xl mx-auto">
        Found a bug, have a question about one of our tools, or want to suggest a new one? We read every message and usually reply within 2 working days.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <div class="bg-slate-900/50 border border-white/5 rounded-3xl p-6">
        <div class="text-3xl mb-3">✉️</div>
        <h2 class="text-white font-bold mb-1">Email</h2>
        <a :href="`mailto:${contactEmail}`" class="text-indigo-400 hover:text-indigo-300 break-all">{{ contactEmail }}</a>
      </div>
      <div class="bg-slate-900/50 border border-white/5 rounded-3xl p-6">
        <div class="text-3xl mb-3">🐞</div>
        <h2 class="text-white font-bold mb-1">Reporting a bug?</h2>
        <p class="text-slate-400 text-sm">Tell us which tool, your browser and device, and what you expected to happen.</p>
      </div>
      <div class="bg-slate-900/50 border border-white/5 rounded-3xl p-6">
        <div class="text-3xl mb-3">💡</div>
        <h2 class="text-white font-bold mb-1">Tool ideas</h2>
        <p class="text-slate-400 text-sm">Many of our features came from user requests. Describe the job you are trying to get done.</p>
      </div>
    </div>

    <div class="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl">
      <form class="space-y-6" @submit.prevent="submitForm">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label for="name" class="block text-sm font-medium text-slate-300">Your name</label>
            <input v-model="form.name" type="text" id="name" required class="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-600" placeholder="Your name" />
          </div>
          <div class="space-y-2">
            <label for="email" class="block text-sm font-medium text-slate-300">Your email</label>
            <input v-model="form.email" type="email" id="email" required class="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-600" placeholder="you@example.com" />
          </div>
        </div>
        <div class="space-y-2">
          <label for="topic" class="block text-sm font-medium text-slate-300">Topic</label>
          <select v-model="form.topic" id="topic" class="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>Question</option>
            <option>Bug report</option>
            <option>Tool suggestion</option>
            <option>Business enquiry</option>
          </select>
        </div>
        <div class="space-y-2">
          <label for="message" class="block text-sm font-medium text-slate-300">Message</label>
          <textarea v-model="form.message" id="message" rows="6" required class="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-600" placeholder="Write your message here..."></textarea>
        </div>
        <button type="submit" class="w-full md:w-auto bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-indigo-500/20 active:scale-95">
          Send message
        </button>
        <p class="text-xs text-slate-500">This opens your email app with your message ready to send to {{ contactEmail }}.</p>
      </form>
    </div>
  </div>
</template>
