// src/engine/panchang.js
// Vedic Panchang components: Tithi, Vara, Yoga, Karana

export const TITHIS = [
  { name: 'Pratipada', hi: 'प्रतिपदा', paksha: 'Shukla' },
  { name: 'Dwitiya', hi: 'द्वितीया', paksha: 'Shukla' },
  { name: 'Tritiya', hi: 'तृतीया', paksha: 'Shukla' },
  { name: 'Chaturthi', hi: 'चतुर्थी', paksha: 'Shukla' },
  { name: 'Panchami', hi: 'पंचमी', paksha: 'Shukla' },
  { name: 'Shashthi', hi: 'षष्ठी', paksha: 'Shukla' },
  { name: 'Saptami', hi: 'सप्तमी', paksha: 'Shukla' },
  { name: 'Ashtami', hi: 'अष्टमी', paksha: 'Shukla' },
  { name: 'Navami', hi: 'नवमी', paksha: 'Shukla' },
  { name: 'Dashami', hi: 'दशमी', paksha: 'Shukla' },
  { name: 'Ekadashi', hi: 'एकादशी', paksha: 'Shukla' },
  { name: 'Dwadashi', hi: 'द्वादशी', paksha: 'Shukla' },
  { name: 'Trayodashi', hi: 'त्रयोदशी', paksha: 'Shukla' },
  { name: 'Chaturdashi', hi: 'चतुर्दशी', paksha: 'Shukla' },
  { name: 'Purnima', hi: 'पूर्णिमा', paksha: 'Shukla' },

  { name: 'Pratipada', hi: 'प्रतिपदा', paksha: 'Krishna' },
  { name: 'Dwitiya', hi: 'द्वितीया', paksha: 'Krishna' },
  { name: 'Tritiya', hi: 'तृतीया', paksha: 'Krishna' },
  { name: 'Chaturthi', hi: 'चतुर्थी', paksha: 'Krishna' },
  { name: 'Panchami', hi: 'पंचमी', paksha: 'Krishna' },
  { name: 'Shashthi', hi: 'षष्ठी', paksha: 'Krishna' },
  { name: 'Saptami', hi: 'सप्तमी', paksha: 'Krishna' },
  { name: 'Ashtami', hi: 'अष्टमी', paksha: 'Krishna' },
  { name: 'Navami', hi: 'नवमी', paksha: 'Krishna' },
  { name: 'Dashami', hi: 'दशमी', paksha: 'Krishna' },
  { name: 'Ekadashi', hi: 'एकादशी', paksha: 'Krishna' },
  { name: 'Dwadashi', hi: 'द्वादशी', paksha: 'Krishna' },
  { name: 'Trayodashi', hi: 'त्रयोदशी', paksha: 'Krishna' },
  { name: 'Chaturdashi', hi: 'चतुर्दशी', paksha: 'Krishna' },
  { name: 'Amavasya', hi: 'अमावस्या', paksha: 'Krishna' },
]

export const YOGAS = [
  'Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana',
  'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda',
  'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra',
  'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva',
  'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma',
  'Indra', 'Vaidhriti',
]

export const VARAS = [
  { en: 'Sunday', hi: 'रविवार', lord: 'Sun' },
  { en: 'Monday', hi: 'सोमवार', lord: 'Moon' },
  { en: 'Tuesday', hi: 'मंगलवार', lord: 'Mars' },
  { en: 'Wednesday', hi: 'बुधवार', lord: 'Mercury' },
  { en: 'Thursday', hi: 'गुरुवार', lord: 'Jupiter' },
  { en: 'Friday', hi: 'शुक्रवार', lord: 'Venus' },
  { en: 'Saturday', hi: 'शनिवार', lord: 'Saturn' },
]

export function computePanchang(sunLon, moonLon, localDate) {
  // Tithi: each 12 degrees of difference between Moon and Sun
  const diff = ((moonLon - sunLon) % 360 + 360) % 360
  const tithiIndex = Math.min(29, Math.floor(diff / 12))
  const tithi = TITHIS[tithiIndex]

  // Yoga: sum of Sun and Moon in 13° 20' segments
  const sum = (sunLon + moonLon) % 360
  const yogaIndex = Math.min(26, Math.floor(sum / 13.3333333333))
  const yoga = YOGAS[yogaIndex]

  // Vara (weekday)
  const dayOfWeek = localDate.getDay() // 0 = Sunday
  const vara = VARAS[dayOfWeek]

  // Karana: half-tithi
  const karanaIndex = Math.floor(diff / 6) % 60

  return {
    tithi,
    tithiNumber: tithiIndex + 1,
    yoga,
    vara,
    karanaIndex,
  }
}

