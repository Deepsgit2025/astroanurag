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
  // Normal body text on Full Black Starry Night backgrounds (min 4.5:1)
  { name: 'Ink text (#f8fafc) on deep black background (#05050a)', text: '#f8fafc', bg: '#05050a', min: 4.5 },
  { name: 'Ink text (#f8fafc) on obsidian card surface (#0d0f1a)', text: '#f8fafc', bg: '#0d0f1a', min: 4.5 },
  { name: 'Muted text (#cbd5e1) on deep black background (#05050a)', text: '#cbd5e1', bg: '#05050a', min: 4.5 },
  { name: 'Muted text (#cbd5e1) on obsidian card surface (#0d0f1a)', text: '#cbd5e1', bg: '#0d0f1a', min: 4.5 },
  { name: 'Primary gold (#f59e0b) on deep black background (#05050a)', text: '#f59e0b', bg: '#05050a', min: 4.5 },
  { name: 'Primary gold (#f59e0b) on obsidian card surface (#0d0f1a)', text: '#f59e0b', bg: '#0d0f1a', min: 4.5 },

  // Celestial Starlight Accents on dark backgrounds
  { name: 'Accent rose (#fb7185) text on obsidian surface (#0d0f1a)', text: '#fb7185', bg: '#0d0f1a', min: 4.5 },
  { name: 'Accent rose (#fb7185) text on deep black (#05050a)', text: '#fb7185', bg: '#05050a', min: 4.5 },
  { name: 'Accent violet (#c4b5fd) text on obsidian surface (#0d0f1a)', text: '#c4b5fd', bg: '#0d0f1a', min: 4.5 },
  { name: 'Accent violet (#c4b5fd) text on deep black (#05050a)', text: '#c4b5fd', bg: '#05050a', min: 4.5 },
  { name: 'Accent teal (#2dd4bf) text on obsidian surface (#0d0f1a)', text: '#2dd4bf', bg: '#0d0f1a', min: 4.5 },
  { name: 'Accent teal (#2dd4bf) text on deep black (#05050a)', text: '#2dd4bf', bg: '#05050a', min: 4.5 },

  // Primary button gradient with white text
  { name: 'White text on primary button gradient start (#b45309)', text: '#ffffff', bg: '#b45309', min: 4.5 },
  { name: 'White text on primary button gradient end (#92400e)', text: '#ffffff', bg: '#92400e', min: 4.5 },

  // Dark showcase sections with white and lilac text
  { name: 'White text on dark section start (#0a0b16)', text: '#ffffff', bg: '#0a0b16', min: 4.5 },
  { name: 'White text on pure midnight end (#030408)', text: '#ffffff', bg: '#030408', min: 4.5 },
  { name: 'Lilac text (#e9defa) on dark section start (#0a0b16)', text: '#e9defa', bg: '#0a0b16', min: 4.5 },
  { name: 'Lilac text (#e9defa) on pure midnight end (#030408)', text: '#e9defa', bg: '#030408', min: 4.5 },

  // Interactive states: placeholder, focus
  { name: 'Placeholder text (#94a3b8) on obsidian surface (#0d0f1a)', text: '#94a3b8', bg: '#0d0f1a', min: 4.5 },
  { name: 'Focus ring color (#f59e0b) against deep black (#05050a)', text: '#f59e0b', bg: '#05050a', min: 3.0 },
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
