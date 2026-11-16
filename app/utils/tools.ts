export interface ToolInfo {
  slug: string
  path: string
  name: string
  emoji: string
  category: string
  short: string
  description: string
  features: string[]
}

// Single source of truth for every tool on ToolCom.
// Add a new entry here when a new tool page is created under app/pages/tools/.
export const tools: ToolInfo[] = [
  {
    slug: 'qr-code-generator',
    path: '/tools/qr-code-generator',
    name: 'QR Code Generator',
    emoji: '🔳',
    category: 'Generators',
    short: 'Create QR codes for links, text, phone numbers, SMS and contact cards.',
    description:
      'Turn any URL, message, phone number, SMS or vCard contact into a scannable QR code. Pick your colours, add a logo, and download a print-ready SVG or PNG. The code is drawn live in your browser as you type, so you can see exactly what you will get before you download it.',
    features: ['URL, text, phone, SMS & vCard', 'Custom colours and logo', 'SVG & PNG download', 'No watermark, never expires'],
  },
  {
    slug: 'favicon-generator',
    path: '/tools/favicon-generator',
    name: 'Favicon Generator',
    emoji: '🖼️',
    category: 'Web Developer',
    short: 'Turn a logo or image into every favicon and app icon size your site needs.',
    description:
      'Drop in a PNG, JPG or SVG and get a complete favicon pack: favicon.ico, 16×16 and 32×32 PNGs, Apple touch icon and Android Chrome icons, plus the HTML tags to paste into your site. Your image is resized on your own device and never uploaded to a server.',
    features: ['ICO + all PNG sizes', 'Apple & Android icons', 'One-click ZIP download', 'Processed 100% on your device'],
  },
]
