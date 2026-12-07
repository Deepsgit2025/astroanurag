import {
  devanagariMap,
  rashiSyllableTable,
  firstLetterFallback,
  rashiData,
  planetaryData,
  digitData,
} from '../data/content'

/**
 * Transliterates Devanagari text to Roman lowercase a-z
 */
export function transliterateDevanagariToRoman(text) {
  if (!text) return ''

  let result = ''
  const chars = Array.from(text.trim())

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i]
    const nextChar = chars[i + 1]

    if (devanagariMap[char] !== undefined) {
      const mapped = devanagariMap[char]
      result += mapped

      // If this char is a consonant and not followed by a matra, halant, or vowel,
      // add inherent 'a' in Devanagari (unless at the very end of word or followed by virama)
      const isConsonant = char.charCodeAt(0) >= 0x0915 && char.charCodeAt(0) <= 0x0939
      const nextIsMatraOrVirama =
        nextChar &&
        ((nextChar.charCodeAt(0) >= 0x093e && nextChar.charCodeAt(0) <= 0x094d) ||
          nextChar === '्')

      if (isConsonant && !nextIsMatraOrVirama && nextChar && nextChar !== ' ') {
        result += 'a'
      }
    } else {
      result += char
    }
  }

  // Clean: lowercase, only a-z
  const cleaned = result.toLowerCase().replace(/[^a-z]/g, '')
  return cleaned
}

/**
 * Normalizes input name (handles both English and Hindi)
 */
export function normalizeName(name) {
  if (!name) return ''
  const hasDevanagari = /[\u0900-\u097F]/.test(name)
  if (hasDevanagari) {
    const transliterated = transliterateDevanagariToRoman(name)
    if (transliterated.length > 0) return transliterated
  }
  return name.toLowerCase().replace(/[^a-z]/g, '')
}

/**
 * Calculate Rashi from name based on syllables and fallback
 */
export function calculateRashi(name) {
  const normalized = normalizeName(name)
  if (!normalized) return 'Mesh'

  // Try matching first 3, then 2, then 1 characters
  const prefixes = [
    normalized.slice(0, 3),
    normalized.slice(0, 2),
    normalized.slice(0, 1),
  ]

  for (const prefix of prefixes) {
    if (!prefix) continue
    for (const item of rashiSyllableTable) {
      if (item.syllables.includes(prefix)) {
        return item.rashiKey
      }
    }
  }

  // Fallback to first letter
  const firstChar = normalized.charAt(0)
  return firstLetterFallback[firstChar] || 'Mesh'
}

/**
 * Reduce a positive integer to a single digit (1-9)
 */
export function reduceToSingleDigit(num) {
  let current = Math.abs(num)
  while (current > 9) {
    let sum = 0
    const str = current.toString()
    for (let i = 0; i < str.length; i++) {
      sum += parseInt(str[i], 10)
    }
    current = sum
  }
  return current === 0 ? 9 : current
}

/**
 * Calculate Mulank from Date of Birth string (YYYY-MM-DD or DD)
 */
export function calculateMulank(dobString) {
  if (!dobString) return 1
  const parts = dobString.split('-')
  // Day is the last part if YYYY-MM-DD, or first part if DD-MM-YYYY
  const day = parts.length === 3 ? parseInt(parts[2], 10) : parseInt(parts[0], 10)
  return reduceToSingleDigit(isNaN(day) ? 1 : day)
}

/**
 * Calculate Bhagyank from Date of Birth string (YYYY-MM-DD)
 */
export function calculateBhagyank(dobString) {
  if (!dobString) return 1
  const digits = dobString.replace(/[^0-9]/g, '')
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    sum += parseInt(digits[i], 10)
  }
  return reduceToSingleDigit(sum)
}

/**
 * Calculate Naam-Ank (Pythagorean Name Number)
 * a=1 ... i=9, j=1 ... r=9, s=1 ... z=8
 */
export function calculateNaamAnk(name) {
  const normalized = normalizeName(name)
  if (!normalized) return 1

  const pythagoreanMap = {
    a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8, i: 9,
    j: 1, k: 2, l: 3, m: 4, n: 5, o: 6, p: 7, q: 8, r: 9,
    s: 1, t: 2, u: 3, v: 4, w: 5, x: 6, y: 7, z: 8,
  }

  let sum = 0
  for (let i = 0; i < normalized.length; i++) {
    const char = normalized[i]
    sum += pythagoreanMap[char] || 0
  }

  return reduceToSingleDigit(sum)
}

/**
 * Full calculation bundle
 */
export function calculateAllPrediction(name, dob) {
  const rashiKey = calculateRashi(name)
  const rashiInfo = rashiData[rashiKey] || rashiData.Mesh
  const planetInfo = planetaryData[rashiInfo.planet] || planetaryData.Mars
  const mulank = calculateMulank(dob)
  const bhagyank = calculateBhagyank(dob)
  const naamAnk = calculateNaamAnk(name)

  return {
    rashiKey,
    rashi: rashiInfo,
    planetKey: rashiInfo.planet,
    planet: planetInfo,
    mulank,
    mulankData: digitData[mulank],
    bhagyank,
    bhagyankData: digitData[bhagyank],
    naamAnk,
    naamAnkData: digitData[naamAnk],
  }
}

