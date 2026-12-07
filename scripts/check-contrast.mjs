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
  { name: 'Ink text on cream background', text: '#241a2b', bg: '#fbf7f0', min: 4.5 },
  { name: 'Ink text on white surface', text: '#241a2b', bg: '#ffffff', min: 4.5 },
  { name: 'Muted text on cream background', text: '#5a4e60', bg: '#fbf7f0', min: 4.5 },
  { name: 'Muted text on white surface', text: '#5a4e60', bg: '#ffffff', min: 4.5 },
  { name: 'Primary link/text on cream background', text: '#9a5b0f', bg: '#fbf7f0', min: 4.5 },
  { name: 'Primary link/text on white surface', text: '#9a5b0f', bg: '#ffffff', min: 4.5 },

  // Accent colours on light backgrounds
  { name: 'Accent rose text on white surface', text: '#b0245f', bg: '#ffffff', min: 4.5 },
  { name: 'Accent rose text on cream background', text: '#b0245f', bg: '#fbf7f0', min: 4.5 },
  { name: 'Accent violet text on white surface', text: '#5b3ba8', bg: '#ffffff', min: 4.5 },
  { name: 'Accent violet text on cream background', text: '#5b3ba8', bg: '#fbf7f0', min: 4.5 },
  { name: 'Accent teal text on white surface', text: '#0f766e', bg: '#ffffff', min: 4.5 },
  { name: 'Accent teal text on cream background', text: '#0f766e', bg: '#fbf7f0', min: 4.5 },

  // Primary button gradient with white text
  { name: 'White text on primary button gradient start', text: '#ffffff', bg: '#a95e0c', min: 4.5 },
  { name: 'White text on primary button gradient end', text: '#ffffff', bg: '#8f4f0a', min: 4.5 },

  // Dark sections with white and lilac text
  { name: 'White text on dark section background start', text: '#ffffff', bg: '#2a1747', min: 4.5 },
  { name: 'White text on dark section background end', text: '#ffffff', bg: '#1b1033', min: 4.5 },
  { name: 'Lilac text (#e9defa) on dark section background start', text: '#e9defa', bg: '#2a1747', min: 4.5 },
  { name: 'Lilac text (#e9defa) on dark section background end', text: '#e9defa', bg: '#1b1033', min: 4.5 },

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
