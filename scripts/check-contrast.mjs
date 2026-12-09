// scripts/check-contrast.mjs
// Automated WCAG AA contrast verification for Anurag Tiwari site design tokens

function parseHex(hex) {
  let c = hex.replace('#', '').trim()
  if (c.length === 3) c = c.split('').map(x => x + x).join('')
  const num = parseInt(c, 16)
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  }
}

function relativeLuminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map(v => {
    const s = v / 255
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(parseHex(hex1))
  const l2 = relativeLuminance(parseHex(hex2))
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

const tokenPairs = [
  // Normal body text on Hinduism Kesariya Orange & Ivory backgrounds (min 4.5:1)
  { name: 'Ink text (#271105) on saffron cream background (#fff7ed)', text: '#271105', bg: '#fff7ed', min: 4.5 },
  { name: 'Ink text (#271105) on white surface (#ffffff)', text: '#271105', bg: '#ffffff', min: 4.5 },
  { name: 'Muted text (#5c341f) on saffron cream background (#fff7ed)', text: '#5c341f', bg: '#fff7ed', min: 4.5 },
  { name: 'Muted text (#5c341f) on white surface (#ffffff)', text: '#5c341f', bg: '#ffffff', min: 4.5 },
  { name: 'Primary Kesariya Orange (#c2410c) on saffron cream (#fff7ed)', text: '#c2410c', bg: '#fff7ed', min: 4.5 },
  { name: 'Primary Kesariya Orange (#c2410c) on white surface (#ffffff)', text: '#c2410c', bg: '#ffffff', min: 4.5 },

  // Sanatan Accents on light backgrounds
  { name: 'Kumkum rose (#be123c) text on white surface (#ffffff)', text: '#be123c', bg: '#ffffff', min: 4.5 },
  { name: 'Kumkum rose (#be123c) text on saffron cream (#fff7ed)', text: '#be123c', bg: '#fff7ed', min: 4.5 },
  { name: 'Spiritual plum (#6b21a8) text on white surface (#ffffff)', text: '#6b21a8', bg: '#ffffff', min: 4.5 },
  { name: 'Spiritual plum (#6b21a8) text on saffron cream (#fff7ed)', text: '#6b21a8', bg: '#fff7ed', min: 4.5 },
  { name: 'Tulsi teal (#0f766e) text on white surface (#ffffff)', text: '#0f766e', bg: '#ffffff', min: 4.5 },
  { name: 'Tulsi teal (#0f766e) text on saffron cream (#fff7ed)', text: '#0f766e', bg: '#fff7ed', min: 4.5 },

  // Primary Orange button gradient with white text
  { name: 'White text on Orange button start (#c2410c)', text: '#ffffff', bg: '#c2410c', min: 4.5 },
  { name: 'White text on Orange button end (#9a3412)', text: '#ffffff', bg: '#9a3412', min: 4.5 },

  // Sacred Temple Gerua feature sections with white and haldi-gold text
  { name: 'White text on dark Gerua section start (#7c2d12)', text: '#ffffff', bg: '#7c2d12', min: 4.5 },
  { name: 'White text on dark Gerua section end (#431407)', text: '#ffffff', bg: '#431407', min: 4.5 },
  { name: 'Haldi gold text (#fef08a) on dark Gerua start (#7c2d12)', text: '#fef08a', bg: '#7c2d12', min: 4.5 },
  { name: 'Haldi gold text (#fef08a) on dark Gerua end (#431407)', text: '#fef08a', bg: '#431407', min: 4.5 },

  // Interactive states: placeholder, focus
  { name: 'Placeholder text (#6b4835) on white surface (#ffffff)', text: '#6b4835', bg: '#ffffff', min: 4.5 },
  { name: 'Focus ring color (#c2410c) against saffron cream (#fff7ed)', text: '#c2410c', bg: '#fff7ed', min: 3.0 },
]

console.log('------------------------------------------------------------')
console.log(' WCAG AA Contrast Verification (scripts/check-contrast.mjs)')
console.log('------------------------------------------------------------')

let hasFailure = false

for (const pair of tokenPairs) {
  const ratio = contrastRatio(pair.text, pair.bg)
  const passed = ratio >= pair.min
  const rounded = ratio.toFixed(2)

  const status = passed ? 'PASS' : 'FAIL'
  console.log(`[${status}] ${pair.name}`)
  console.log(`       Foreground: ${pair.text} | Background: ${pair.bg}`)
  console.log(`       Ratio: ${rounded}:1 (required: ${pair.min}:1)\n`)

  if (!passed) {
    hasFailure = true
  }
}

if (hasFailure) {
  console.error('ERROR: One or more design token color pairs failed WCAG AA contrast.')
  process.exit(1)
} else {
  console.log('SUCCESS: All design token pairs meet or exceed WCAG AA contrast requirements.')
  process.exit(0)
}
