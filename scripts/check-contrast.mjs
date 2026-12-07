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
  // Normal body text on Dharmik Bhagwa Ivory & White backgrounds (min 4.5:1)
  { name: 'Ink text (#2a1205) on sacred ivory background (#fffaf2)', text: '#2a1205', bg: '#fffaf2', min: 4.5 },
  { name: 'Ink text (#2a1205) on white surface (#ffffff)', text: '#2a1205', bg: '#ffffff', min: 4.5 },
  { name: 'Muted text (#5c3d2e) on sacred ivory background (#fffaf2)', text: '#5c3d2e', bg: '#fffaf2', min: 4.5 },
  { name: 'Muted text (#5c3d2e) on white surface (#ffffff)', text: '#5c3d2e', bg: '#ffffff', min: 4.5 },
  { name: 'Primary Bhagwa (#9a3412) on sacred ivory background (#fffaf2)', text: '#9a3412', bg: '#fffaf2', min: 4.5 },
  { name: 'Primary Bhagwa (#9a3412) on white surface (#ffffff)', text: '#9a3412', bg: '#ffffff', min: 4.5 },

  // Dharmik Accents on light backgrounds
  { name: 'Kumkum rose (#9f1239) text on white surface (#ffffff)', text: '#9f1239', bg: '#ffffff', min: 4.5 },
  { name: 'Kumkum rose (#9f1239) text on sacred ivory (#fffaf2)', text: '#9f1239', bg: '#fffaf2', min: 4.5 },
  { name: 'Spiritual plum (#6b21a8) text on white surface (#ffffff)', text: '#6b21a8', bg: '#ffffff', min: 4.5 },
  { name: 'Spiritual plum (#6b21a8) text on sacred ivory (#fffaf2)', text: '#6b21a8', bg: '#fffaf2', min: 4.5 },
  { name: 'Tulsi teal (#0f766e) text on white surface (#ffffff)', text: '#0f766e', bg: '#ffffff', min: 4.5 },
  { name: 'Tulsi teal (#0f766e) text on sacred ivory (#fffaf2)', text: '#0f766e', bg: '#fffaf2', min: 4.5 },

  // Primary Bhagwa button gradient with white text
  { name: 'White text on Bhagwa button start (#c2410c)', text: '#ffffff', bg: '#c2410c', min: 4.5 },
  { name: 'White text on Bhagwa button end (#9a3412)', text: '#ffffff', bg: '#9a3412', min: 4.5 },

  // Sacred Maroon-Bhagwa feature sections with white and haldi-gold text
  { name: 'White text on dark Bhagwa section start (#4a1808)', text: '#ffffff', bg: '#4a1808', min: 4.5 },
  { name: 'White text on dark Bhagwa section end (#2b0c04)', text: '#ffffff', bg: '#2b0c04', min: 4.5 },
  { name: 'Haldi gold text (#fde68a) on dark Bhagwa start (#4a1808)', text: '#fde68a', bg: '#4a1808', min: 4.5 },
  { name: 'Haldi gold text (#fde68a) on dark Bhagwa end (#2b0c04)', text: '#fde68a', bg: '#2b0c04', min: 4.5 },

  // Interactive states: placeholder, focus
  { name: 'Placeholder text (#6b5244) on white surface (#ffffff)', text: '#6b5244', bg: '#ffffff', min: 4.5 },
  { name: 'Focus ring color (#9a3412) against sacred ivory (#fffaf2)', text: '#9a3412', bg: '#fffaf2', min: 3.0 },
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
