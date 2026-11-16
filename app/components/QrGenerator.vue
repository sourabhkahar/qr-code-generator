<script setup lang="ts">
import QrcodeVue from 'qrcode.vue'
import { ref, computed } from 'vue'
import { Link, Phone, MessageSquare, User, Wifi, Mail, Download, Share2, Copy, Check, Image as ImageIcon, X } from 'lucide-vue-next'

const tabs = [
  { id: 'text', name: 'Text / Link', icon: Link },
  { id: 'phone', name: 'Phone', icon: Phone },
  { id: 'sms', name: 'SMS', icon: MessageSquare },
  { id: 'vcard', name: 'vCard', icon: User },
  { id: 'wifi', name: 'Wi-Fi', icon: Wifi },
  { id: 'email', name: 'Email', icon: Mail },
]

const activeTab = ref('text')
const copied = ref(false)

// Form Data
const textData = ref('')
const phoneData = ref({ number: '', countryCode: '+1' })
const smsData = ref({ number: '', countryCode: '+1', message: '' })
const wifiData = ref({ ssid: '', password: '', encryption: 'WPA', hidden: false })
const emailData = ref({ to: '', subject: '', body: '' })

// Escapes special characters in the Wi-Fi QR format (\ ; , : ")
const wifiEscape = (v: string) => v.replace(/([\\;,:"])/g, '\\$1')

const vCardData = ref({
  firstName: '',
  lastName: '',
  mobile: '',
  email: '',
  organization: '',
  website: ''
})

const qrValue = computed(() => {
  if (activeTab.value === 'text') {
    return textData.value || 'https://toolcom.org'
  }
  if (activeTab.value === 'phone') {
    if (!phoneData.value.number) return 'tel:+1234567890'
    return `tel:${phoneData.value.countryCode}${phoneData.value.number}`
  }
  if (activeTab.value === 'sms') {
    if (!smsData.value.number) return 'sms:+1234567890'
    return `sms:${smsData.value.countryCode}${smsData.value.number}${smsData.value.message ? `?body=${encodeURIComponent(smsData.value.message)}` : ''}`
  }
  if (activeTab.value === 'vcard') {
    const hasData = Object.values(vCardData.value).some(v => v !== '')
    if (!hasData) return 'BEGIN:VCARD\nVERSION:3.0\nFN:John Doe\nEND:VCARD'
    
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${vCardData.value.lastName};${vCardData.value.firstName};;;`,
      `FN:${vCardData.value.firstName} ${vCardData.value.lastName}`,
      `ORG:${vCardData.value.organization}`,
      `TEL;TYPE=CELL:${vCardData.value.mobile}`,
      `EMAIL:${vCardData.value.email}`,
      `URL:${vCardData.value.website}`,
      'END:VCARD'
    ].filter(line => !line.endsWith(':') && line !== 'FN: ').join('\n')
  }
  if (activeTab.value === 'wifi') {
    const w = wifiData.value
    if (!w.ssid) return 'WIFI:T:WPA;S:MyNetwork;P:password;;'
    const pass = w.encryption === 'nopass' ? '' : `P:${wifiEscape(w.password)};`
    return `WIFI:T:${w.encryption};S:${wifiEscape(w.ssid)};${pass}${w.hidden ? 'H:true;' : ''};`
  }
  if (activeTab.value === 'email') {
    const e = emailData.value
    if (!e.to) return 'mailto:hello@example.com'
    const params = [
      e.subject ? `subject=${encodeURIComponent(e.subject)}` : '',
      e.body ? `body=${encodeURIComponent(e.body)}` : ''
    ].filter(Boolean).join('&')
    return `mailto:${e.to}${params ? `?${params}` : ''}`
  }
  return ''
})

const qrSize = ref(280)
const qrLevel = ref('H' as any)
const qrMargin = ref(2)
const qrBackground = ref('#ffffff')
const qrForeground = ref('#000000')

const logoSrc = ref('')
const logoSize = ref(60)
const logoMargin = ref(2)
const excavate = ref(true)

const onLogoUpload = (event: Event) => {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
            logoSrc.value = e.target?.result as string
        }
        reader.readAsDataURL(file)
    }
}

const clearLogo = () => {
    logoSrc.value = ''
}

const imageSettings = computed(() => {
    if (!logoSrc.value) return undefined
    return {
        src: logoSrc.value,
        height: logoSize.value,
        width: logoSize.value,
        excavate: excavate.value,
    }
})

const downloadQr = () => {
  const canvas = document.querySelector('.qr-canvas canvas') as HTMLCanvasElement
  if (canvas) {
    const url = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.download = `qr-code-${activeTab.value}-${Date.now()}.png`
    link.href = url
    link.click()
  }
}

// Vector download: serialises the hidden SVG render of the same QR code
const downloadSvg = () => {
  const svg = document.querySelector('.qr-svg svg') as SVGSVGElement | null
  if (!svg) return
  const clone = svg.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  clone.setAttribute('width', '1024')
  clone.setAttribute('height', '1024')
  const blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.download = `qr-code-${activeTab.value}-${Date.now()}.svg`
  link.href = url
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const copyToClipboard = async () => {
    try {
        await navigator.clipboard.writeText(qrValue.value)
        copied.value = true
        setTimeout(() => copied.value = false, 2000)
    } catch (err) {
        console.error('Failed to copy: ', err)
    }
}

const countryCodes = [
    { code: '+1', name: 'USA/Canada' },
    { code: '+44', name: 'UK' },
    { code: '+91', name: 'India' },
    { code: '+61', name: 'Australia' },
    { code: '+81', name: 'Japan' },
    { code: '+49', name: 'Germany' },
    { code: '+33', name: 'France' },
    { code: '+86', name: 'China' },
    { code: '+7', name: 'Russia' },
    { code: '+55', name: 'Brazil' },
]
const shareQr = async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Check out my QR Code',
                text: 'Generated with ToolCom QR Code Generator',
                url: window.location.href
            })
        } catch (err) {
            console.error('Error sharing:', err)
        }
    } else {
        alert('Sharing is not supported on this browser.')
    }
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-12">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      <!-- Controls Panel -->
      <div class="lg:col-span-7 space-y-6">
        <div class="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
          <!-- Custom Tabs -->
          <div class="flex border-b border-white/5 p-2 gap-2 overflow-x-auto scrollbar-hide">
            <button 
              v-for="tab in tabs" 
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                'flex items-center gap-2 px-6 py-4 rounded-2xl transition-all font-semibold whitespace-nowrap',
                activeTab === tab.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              ]"
            >
              <component :is="tab.icon" class="w-5 h-5" />
              {{ tab.name }}
            </button>
          </div>

          <!-- Form Content -->
          <div class="p-8">
            <transition name="fade" mode="out-in">
              <div :key="activeTab" class="space-y-6">
                
                <!-- Text / Link -->
                <div v-if="activeTab === 'text'" class="space-y-4">
                  <label class="block text-sm font-medium text-slate-300 ml-1">URL or Plain Text</label>
                  <textarea 
                    v-model="textData"
                    placeholder="https://example.com or Enter your text here..."
                    class="w-full bg-slate-800/50 border border-white/10 rounded-2xl p-5 text-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[160px] transition-all"
                  ></textarea>
                </div>

                <!-- Wi-Fi -->
                <div v-if="activeTab === 'wifi'" class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-slate-300 ml-1 mb-2">Network name (SSID)</label>
                    <input v-model="wifiData.ssid" type="text" placeholder="e.g. Cafe_Guest" class="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-slate-300 ml-1 mb-2">Security</label>
                    <select v-model="wifiData.encryption" class="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
                      <option value="WPA">WPA / WPA2 / WPA3 (most common)</option>
                      <option value="WEP">WEP (old routers)</option>
                      <option value="nopass">No password (open network)</option>
                    </select>
                  </div>
                  <div v-if="wifiData.encryption !== 'nopass'">
                    <label class="block text-sm font-medium text-slate-300 ml-1 mb-2">Password</label>
                    <input v-model="wifiData.password" type="text" placeholder="Wi-Fi password" class="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                  </div>
                  <label class="flex items-center gap-2 text-sm text-slate-400 ml-1">
                    <input v-model="wifiData.hidden" type="checkbox" class="accent-indigo-500" /> Hidden network
                  </label>
                  <p class="text-xs text-slate-500 ml-1">Your password is only used to draw the code in your browser. It is never sent to ToolCom.</p>
                </div>

                <!-- Email -->
                <div v-if="activeTab === 'email'" class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-slate-300 ml-1 mb-2">Send to</label>
                    <input v-model="emailData.to" type="email" placeholder="you@example.com" class="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-slate-300 ml-1 mb-2">Subject (optional)</label>
                    <input v-model="emailData.subject" type="text" placeholder="e.g. Feedback about my visit" class="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-slate-300 ml-1 mb-2">Message (optional)</label>
                    <textarea v-model="emailData.body" rows="4" placeholder="Pre-filled message text" class="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"></textarea>
                  </div>
                </div>

                <!-- Phone -->
                <div v-if="activeTab === 'phone'" class="space-y-4">
                  <label class="block text-sm font-medium text-slate-300 ml-1">Phone Number</label>
                  <div class="flex gap-3">
                    <select 
                        v-model="phoneData.countryCode"
                        class="bg-slate-800/50 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 outline-none appearance-none"
                    >
                        <option v-for="c in countryCodes" :key="c.code" :value="c.code">{{ c.code }} ({{ c.name }})</option>
                    </select>
                    <input 
                      type="tel"
                      v-model="phoneData.number"
                      placeholder="Enter phone number"
                      class="flex-1 bg-slate-800/50 border border-white/10 rounded-2xl p-5 text-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                    />
                  </div>
                  <p class="text-xs text-slate-500 px-1 italic">Scan to call this number instantly.</p>
                </div>

                <!-- SMS -->
                <div v-if="activeTab === 'sms'" class="space-y-4">
                    <label class="block text-sm font-medium text-slate-300 ml-1">Recipient & Message</label>
                    <div class="flex gap-3 mb-4">
                        <select 
                            v-model="smsData.countryCode"
                            class="bg-slate-800/50 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 outline-none cursor-pointer"
                        >
                            <option v-for="c in countryCodes" :key="c.code" :value="c.code">{{ c.code }} ({{ c.name }})</option>
                        </select>
                        <input 
                            type="tel"
                            v-model="smsData.number"
                            placeholder="Recipient number"
                            class="flex-1 bg-slate-800/50 border border-white/10 rounded-2xl p-5 text-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        />
                    </div>
                    <textarea 
                        v-model="smsData.message"
                        placeholder="Message (optional)"
                        class="w-full bg-slate-800/50 border border-white/10 rounded-2xl p-5 text-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[120px]"
                    ></textarea>
                    <p class="text-xs text-slate-500 px-1 italic">Scan to open SMS app with pre-filled number and text.</p>
                </div>

                <!-- vCard -->
                <div v-if="activeTab === 'vcard'" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="space-y-4">
                        <label class="block text-sm font-medium text-slate-300 ml-1">First Name</label>
                        <input v-model="vCardData.firstName" type="text" placeholder="John" class="w-full bg-slate-800/50 border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none" />
                    </div>
                    <div class="space-y-4">
                        <label class="block text-sm font-medium text-slate-300 ml-1">Last Name</label>
                        <input v-model="vCardData.lastName" type="text" placeholder="Doe" class="w-full bg-slate-800/50 border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none" />
                    </div>
                    <div class="space-y-4">
                        <label class="block text-sm font-medium text-slate-300 ml-1">Organization</label>
                        <input v-model="vCardData.organization" type="text" placeholder="Acme Corp" class="w-full bg-slate-800/50 border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none" />
                    </div>
                    <div class="space-y-4">
                        <label class="block text-sm font-medium text-slate-300 ml-1">Mobile</label>
                        <input v-model="vCardData.mobile" type="tel" placeholder="+1234567890" class="w-full bg-slate-800/50 border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none" />
                    </div>
                    <div class="space-y-4">
                        <label class="block text-sm font-medium text-slate-300 ml-1">Email</label>
                        <input v-model="vCardData.email" type="email" placeholder="john@example.com" class="w-full bg-slate-800/50 border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none" />
                    </div>
                    <div class="space-y-4">
                        <label class="block text-sm font-medium text-slate-300 ml-1">Website</label>
                        <input v-model="vCardData.website" type="url" placeholder="https://example.com" class="w-full bg-slate-800/50 border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none" />
                    </div>
                </div>

              </div>
            </transition>
          </div>
        </div>

        <!-- Customization -->
        <div class="bg-indigo-600/5 border border-indigo-500/10 rounded-[2rem] p-6 flex flex-wrap gap-6 items-center">
            <div class="flex items-center gap-3">
                <span class="text-sm font-bold text-slate-400 uppercase tracking-widest">Colors</span>
                <input type="color" v-model="qrForeground" class="w-8 h-8 rounded-full border-0 cursor-pointer overflow-hidden p-0 bg-transparent" />
                <input type="color" v-model="qrBackground" class="w-8 h-8 rounded-full border-0 cursor-pointer overflow-hidden p-0 bg-transparent" />
            </div>
            <div class="h-8 w-[1px] bg-white/10 hidden md:block"></div>
            <div class="flex items-center gap-3 flex-1">
                <span class="text-sm font-bold text-slate-400 uppercase tracking-widest">Precision</span>
                <select v-model="qrLevel" class="bg-slate-800 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none">
                    <option value="L">Low (7%)</option>
                    <option value="M">Medium (15%)</option>
                    <option value="Q">Quartile (25%)</option>
                    <option value="H">High (30%)</option>
                </select>
            </div>
        </div>

        <!-- Logo Customization -->
        <div class="bg-indigo-600/5 border border-indigo-500/10 rounded-[2rem] p-8 space-y-6">
            <div class="flex items-center justify-between">
                <h3 class="text-lg font-bold flex items-center gap-2">
                    <ImageIcon class="w-5 h-5 text-indigo-400" />
                    Custom Logo / Image
                </h3>
                <button v-if="logoSrc" @click="clearLogo" class="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors">
                    <X class="w-3 h-3" /> Remove Logo
                </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div v-if="!logoSrc" class="relative group">
                    <input 
                        type="file" 
                        accept="image/*" 
                        @change="onLogoUpload"
                        class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div class="border-2 border-dashed border-white/10 group-hover:border-indigo-500/50 rounded-2xl p-8 text-center transition-all bg-white/5">
                        <ImageIcon class="w-10 h-10 text-slate-500 mx-auto mb-3 group-hover:text-indigo-400 transition-colors" />
                        <p class="text-sm text-slate-400 group-hover:text-slate-200">Upload your brand logo</p>
                        <p class="text-[10px] text-slate-600 mt-2 uppercase tracking-tighter">PNG, JPG recommended</p>
                    </div>
                </div>

                <div v-else class="flex items-center gap-6 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <img :src="logoSrc" class="w-16 h-16 object-contain rounded-lg bg-white p-1 shadow-lg" />
                    <div class="flex-1 space-y-1">
                        <p class="text-sm font-bold truncate">Logo Uploaded</p>
                        <p class="text-[10px] text-slate-500 uppercase">Will be centered automatically</p>
                    </div>
                </div>

                <div class="space-y-4" v-if="logoSrc">
                    <div>
                        <div class="flex justify-between mb-2">
                            <label class="text-xs font-bold text-slate-400 uppercase">Logo Size</label>
                            <span class="text-xs text-indigo-400">{{ logoSize }}px</span>
                        </div>
                        <input type="range" v-model="logoSize" min="20" max="100" class="w-full accent-indigo-500" />
                    </div>
                    <div class="flex items-center gap-3">
                        <input type="checkbox" v-model="excavate" id="excavate" class="w-4 h-4 rounded border-white/10 bg-slate-800 text-indigo-600 focus:ring-indigo-500" />
                        <label for="excavate" class="text-xs font-bold text-slate-400 uppercase cursor-pointer">Remove QR Pixels behind logo</label>
                    </div>
                </div>
                <div v-else class="text-slate-500 text-sm italic">
                    Add a logo to make your QR code stand out and look professional.
                </div>
            </div>
        </div>
      </div>

      <!-- Preview Panel -->
      <div class="lg:col-span-5 lg:sticky lg:top-24">
        <div class="bg-white p-8 rounded-[3rem] shadow-[0_40px_100px_-15px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col items-center">
            <div class="qr-canvas p-4 bg-white rounded-2xl mb-8 relative group">
                <div class="absolute inset-0 bg-indigo-500/5 rounded-2xl group-hover:bg-indigo-500/0 transition-all"></div>
                <qrcode-vue 
                    :value="qrValue" 
                    :size="qrSize" 
                    :level="qrLevel" 
                    :background="qrBackground"
                    :foreground="qrForeground"
                    :margin="qrMargin"
                    :image-settings="imageSettings"
                    render-as="canvas"
                />
                <!-- Hidden vector copy used for SVG download -->
                <div class="qr-svg hidden" aria-hidden="true">
                    <qrcode-vue
                        :value="qrValue"
                        :size="qrSize"
                        :level="qrLevel"
                        :background="qrBackground"
                        :foreground="qrForeground"
                        :margin="qrMargin"
                        :image-settings="imageSettings"
                        render-as="svg"
                    />
                </div>
            </div>
            
            <div class="w-full space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <button
                        @click="downloadQr"
                        class="group bg-indigo-600 hover:bg-indigo-500 text-white p-5 rounded-2xl flex items-center justify-center gap-2 font-bold text-lg transition-all shadow-xl shadow-indigo-500/20 active:scale-95"
                    >
                        <Download class="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                        PNG
                    </button>
                    <button
                        @click="downloadSvg"
                        class="group bg-slate-900 hover:bg-slate-800 text-white p-5 rounded-2xl flex items-center justify-center gap-2 font-bold text-lg transition-all shadow-xl active:scale-95"
                    >
                        <Download class="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                        SVG
                    </button>
                </div>
                <p class="text-center text-xs text-slate-500">PNG for screens &amp; social media · SVG for print (scales to any size)</p>

                <div class="grid grid-cols-2 gap-4">
                    <button 
                        @click="copyToClipboard"
                        class="bg-slate-100 hover:bg-slate-200 text-slate-900 p-4 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all active:scale-95"
                    >
                        <Check v-if="copied" class="w-5 h-5 text-green-600" />
                        <Copy v-else class="w-5 h-5" />
                        {{ copied ? 'Copied!' : 'Copy Value' }}
                    </button>
                    <button 
                        @click="shareQr"
                        class="bg-slate-100 hover:bg-slate-200 text-slate-900 p-4 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all active:scale-95"
                    >
                        <Share2 class="w-5 h-5" />
                        Share
                    </button>
                </div>
            </div>

            <div class="mt-8 text-center">
                 <p class="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-black">Generated in your browser · Never expires · No watermark</p>
                 <div class="mt-4 flex justify-center gap-1">
                     <div v-for="i in 3" :key="i" class="w-1.5 h-1.5 rounded-full bg-indigo-500/20"></div>
                 </div>
            </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

/* Hide scrollbar for Chrome, Safari and Opera */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
.scrollbar-hide {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}

input[type="color"]::-webkit-color-swatch-wrapper {
	padding: 0;
}
input[type="color"]::-webkit-color-swatch {
	border: none;
    border-radius: 9999px;
}
</style>
