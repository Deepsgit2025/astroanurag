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
  // Normal body text on light backgrounds (min 4.5:1)
  { name: 'Ink text (#16173A) on cream background', text: '#16173A', bg: '#fbf7f0', min: 4.5 },
  { name: 'Ink text (#16173A) on white surface', text: '#16173A', bg: '#ffffff', min: 4.5 },
  { name: 'Muted text (#443449) on cream background', text: '#443449', bg: '#fbf7f0', min: 4.5 },
  { name: 'Muted text (#443449) on white surface', text: '#443449', bg: '#ffffff', min: 4.5 },
  { name: 'Primary link/text on cream background', text: '#9a5b0f', bg: '#fbf7f0', min: 4.5 },
  { name: 'Primary link/text on white surface', text: '#9a5b0f', bg: '#ffffff', min: 4.5 },

  // Sagittarius Accent colours on light backgrounds
  { name: 'Accent plum (#45223B) text on white surface', text: '#45223B', bg: '#ffffff', min: 4.5 },
  { name: 'Accent plum (#45223B) text on cream background', text: '#45223B', bg: '#fbf7f0', min: 4.5 },
  { name: 'Accent violet (#443449) text on white surface', text: '#443449', bg: '#ffffff', min: 4.5 },
  { name: 'Accent violet (#443449) text on cream background', text: '#443449', bg: '#fbf7f0', min: 4.5 },
  { name: 'Accent teal (#2A4E63) text on white surface', text: '#2A4E63', bg: '#ffffff', min: 4.5 },
  { name: 'Accent teal (#2A4E63) text on cream background', text: '#2A4E63', bg: '#fbf7f0', min: 4.5 },

  // Primary button gradient with white text
  { name: 'White text on primary button gradient start', text: '#ffffff', bg: '#a95e0c', min: 4.5 },
  { name: 'White text on primary button gradient end', text: '#ffffff', bg: '#8f4f0a', min: 4.5 },

  // Sagittarius Dark sections with white and lilac text
  { name: 'White text on Sagittarius plum (#45223B)', text: '#ffffff', bg: '#45223B', min: 4.5 },
  { name: 'White text on Sagittarius midnight (#16173A)', text: '#ffffff', bg: '#16173A', min: 4.5 },
  { name: 'Lilac text (#e9defa) on Sagittarius plum (#45223B)', text: '#e9defa', bg: '#45223B', min: 4.5 },
  { name: 'Lilac text (#e9defa) on Sagittarius midnight (#16173A)', text: '#e9defa', bg: '#16173A', min: 4.5 },

  // Interactive states: placeholder, focus
  { name: 'Placeholder text (#6b5f73) on input surface (#ffffff)', text: '#6b5f73', bg: '#ffffff', min: 4.5 },
  { name: 'Focus ring color (#9a5b0f) against cream background', text: '#9a5b0f', bg: '#fbf7f0', min: 3.0 },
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
