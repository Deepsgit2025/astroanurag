// src/engine/astronomy.js
// Core astronomical calculations for Vedic astrology using astronomy-engine

import * as Astronomy from 'astronomy-engine'

export const ZODIAC_SIGNS = [
  { key: 'Aries', en: 'Aries', hi: 'मेष', lord: 'Mars' },
  { key: 'Taurus', en: 'Taurus', hi: 'वृषभ', lord: 'Venus' },
  { key: 'Gemini', en: 'Gemini', hi: 'मिथुन', lord: 'Mercury' },
  { key: 'Cancer', en: 'Cancer', hi: 'कर्क', lord: 'Moon' },
  { key: 'Leo', en: 'Leo', hi: 'सिंह', lord: 'Sun' },
  { key: 'Virgo', en: 'Virgo', hi: 'कन्या', lord: 'Mercury' },
  { key: 'Libra', en: 'Libra', hi: 'तुला', lord: 'Venus' },
  { key: 'Scorpio', en: 'Scorpio', hi: 'वृश्चिक', lord: 'Mars' },
  { key: 'Sagittarius', en: 'Sagittarius', hi: 'धनु', lord: 'Jupiter' },
  { key: 'Capricorn', en: 'Capricorn', hi: 'मकर', lord: 'Saturn' },
  { key: 'Aquarius', en: 'Aquarius', hi: 'कुंभ', lord: 'Saturn' },
  { key: 'Pisces', en: 'Pisces', hi: 'मीन', lord: 'Jupiter' },
]

export const NAKSHATRAS = [
  { name: 'Ashwini', hi: 'अश्विनी', lord: 'Ketu', deity: 'Ashwini Kumaras' },
  { name: 'Bharani', hi: 'भरणी', lord: 'Venus', deity: 'Yama' },
  { name: 'Krittika', hi: 'कृत्तिका', lord: 'Sun', deity: 'Agni' },
  { name: 'Rohini', hi: 'रोहिणी', lord: 'Moon', deity: 'Brahma' },
  { name: 'Mrigashira', hi: 'मृगशिरा', lord: 'Mars', deity: 'Soma' },
  { name: 'Ardra', hi: 'आर्द्रा', lord: 'Rahu', deity: 'Rudra' },
  { name: 'Punarvasu', hi: 'पुनर्वसु', lord: 'Jupiter', deity: 'Aditi' },
  { name: 'Pushya', hi: 'पुष्य', lord: 'Saturn', deity: 'Brihaspati' },
  { name: 'Ashlesha', hi: 'आश्लेषा', lord: 'Mercury', deity: 'Sarpa' },
  { name: 'Magha', hi: 'मघा', lord: 'Ketu', deity: 'Pitris' },
  { name: 'Purva Phalguni', hi: 'पूर्वाफाल्गुनी', lord: 'Venus', deity: 'Bhaga' },
  { name: 'Uttara Phalguni', hi: 'उत्तराफाल्गुनी', lord: 'Sun', deity: 'Aryaman' },
  { name: 'Hasta', hi: 'हस्त', lord: 'Moon', deity: 'Savitr' },
  { name: 'Chitra', hi: 'चित्रा', lord: 'Mars', deity: 'Vishwakarma' },
  { name: 'Swati', hi: 'स्वाति', lord: 'Rahu', deity: 'Vayu' },
  { name: 'Vishakha', hi: 'विशाखा', lord: 'Jupiter', deity: 'Indragni' },
  { name: 'Anuradha', hi: 'अनुराधा', lord: 'Saturn', deity: 'Mitra' },
  { name: 'Jyeshtha', hi: 'ज्येष्ठा', lord: 'Mercury', deity: 'Indra' },
  { name: 'Mula', hi: 'मूल', lord: 'Ketu', deity: 'Nirriti' },
  { name: 'Purva Ashadha', hi: 'पूर्वाषाढ़ा', lord: 'Venus', deity: 'Apas' },
  { name: 'Uttara Ashadha', hi: 'उत्तराषाढ़ा', lord: 'Sun', deity: 'Vishvadevas' },
  { name: 'Shravana', hi: 'श्रवण', lord: 'Moon', deity: 'Vishnu' },
  { name: 'Dhanishta', hi: 'धनिष्ठा', lord: 'Mars', deity: 'Ashta Vasus' },
  { name: 'Shatabhisha', hi: 'शतभिषा', lord: 'Rahu', deity: 'Varuna' },
  { name: 'Purva Bhadrapada', hi: 'पूर्वभाद्रपद', lord: 'Jupiter', deity: 'Aja Ekapada' },
  { name: 'Uttara Bhadrapada', hi: 'उत्तरभाद्रपद', lord: 'Saturn', deity: 'Ahirbudhnya' },
  { name: 'Revati', hi: 'रेवती', lord: 'Mercury', deity: 'Pushan' },
]

/**
 * Converts local date, time, and timezone offset to UTC Date
 */
export function getUtcDate(year, month, day, hour = 12, minute = 0, second = 0, tzOffsetHours = 5.5) {
  // Local milliseconds from epoch
  const localMs = Date.UTC(year, month - 1, day, hour, minute, second)
  // Subtract timezone offset to get UTC
  const utcMs = localMs - tzOffsetHours * 3600 * 1000
  return new Date(utcMs)
}

/**
 * Computes Julian Day from UTC Date
 */
export function getJulianDay(utcDate) {
  const y = utcDate.getUTCFullYear()
  const m = utcDate.getUTCMonth() + 1
  const d = utcDate.getUTCDate()
  const h = utcDate.getUTCHours() + utcDate.getUTCMinutes() / 60 + utcDate.getUTCSeconds() / 3600

  let Y = y
  let M = m
  if (M <= 2) {
    Y -= 1
    M += 12
  }

  const A = Math.floor(Y / 100)
  const B = 2 - A + Math.floor(A / 4)

  const jd = Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + d + B - 1524.5 + h / 24
  return jd
}

/**
 * Lahiri (Chitrapaksha) Ayanamsa for a given Julian Day
 * Baseline J2000 = 23.853056 degrees (23° 51' 11")
 * Annual rate = 50.29 arcsec/year = 0.01396944 degrees/year
 */
export function getLahiriAyanamsa(julianDay) {
  const tYears = (julianDay - 2451545.0) / 365.25
  return 23.853056 + 0.01396944 * tYears
}

/**
 * Ecliptic true longitude of a body at a given UTC date
 */
export function getTropicalEclipticLongitude(bodyName, astroTime) {
  const rot = Astronomy.Rotation_EQJ_ECT(astroTime)
  let vec

  if (bodyName === 'Moon') {
    vec = Astronomy.GeoMoon(astroTime)
  } else {
    const body = Astronomy.Body[bodyName]
    vec = Astronomy.GeoVector(body, astroTime, true)
  }

  const vecEct = Astronomy.RotateVector(rot, vec)
  const sph = Astronomy.SphereFromVector(vecEct)
  return (sph.lon + 360) % 360
}

/**
 * Mean Lunar Node (Rahu and Ketu)
 */
export function getMeanRahuKetu(julianDay) {
  const T = (julianDay - 2451545.0) / 36525.0
  // Mean ascending node formula
  let rahu = (125.04452 - 1934.136261 * T) % 360
  if (rahu < 0) rahu += 360
  const ketu = (rahu + 180) % 360
  return { rahu, ketu }
}

/**
 * Computes Ascendant (Lagna)
 */
export function calculateAscendant(astroTime, julianDay, lat, lon, ayanamsa) {
  // GMST in hours from astronomy-engine
  const gmstHours = Astronomy.SiderealTime(astroTime)
  // Local Sidereal Time in degrees
  const lstDeg = ((gmstHours * 15 + lon) % 360 + 360) % 360

  const T = (julianDay - 2451545.0) / 36525.0
  const epsDeg = 23.43929111 - 0.013004167 * T
  const epsRad = (epsDeg * Math.PI) / 180
  const lstRad = (lstDeg * Math.PI) / 180
  const latRad = (lat * Math.PI) / 180

  const y = Math.cos(lstRad)
  const x = -(Math.sin(lstRad) * Math.cos(epsRad) + Math.tan(latRad) * Math.sin(epsRad))
  let ascTropical = (Math.atan2(y, x) * 180) / Math.PI
  ascTropical = (ascTropical + 360) % 360

  const ascSidereal = ((ascTropical - ayanamsa) % 360 + 360) % 360
  const signIndex = Math.floor(ascSidereal / 30)
  const degreeInSign = ascSidereal % 30

  return {
    longitude: ascSidereal,
    tropicalLongitude: ascTropical,
    signIndex,
    sign: ZODIAC_SIGNS[signIndex],
    degreeInSign,
  }
}

/**
 * Dignity calculation based on Parashari principles
 */
export function getPlanetDignity(planetKey, signIndex, degInSign) {
  // Exaltation and debilitation signs and deep degrees
  const dignityRules = {
    Sun: { exalted: 0, exaltedDeg: 10, debilitated: 6, own: [4] },
    Moon: { exalted: 1, exaltedDeg: 3, debilitated: 7, own: [3] },
    Mars: { exalted: 9, exaltedDeg: 28, debilitated: 3, own: [0, 7] },
    Mercury: { exalted: 5, exaltedDeg: 15, debilitated: 11, own: [2, 5] },
    Jupiter: { exalted: 3, exaltedDeg: 5, debilitated: 9, own: [8, 11] },
    Venus: { exalted: 11, exaltedDeg: 27, debilitated: 5, own: [1, 6] },
    Saturn: { exalted: 6, exaltedDeg: 20, debilitated: 0, own: [9, 10] },
    Rahu: { exalted: 1, debilitated: 7, own: [10] },
    Ketu: { exalted: 7, debilitated: 1, own: [8] },
  }

  const rule = dignityRules[planetKey]
  if (!rule) return 'Neutral'

  if (signIndex === rule.exalted) return 'Exalted'
  if (signIndex === rule.debilitated) return 'Debilitated'
  if (rule.own && rule.own.includes(signIndex)) return 'Own Sign'
  return 'Neutral'
}

/**
 * Navamsa (D9) calculation
 */
export function getNavamsaSign(siderealLongitude) {
  const navamsaIndex = Math.floor(siderealLongitude / 3.3333333333) % 12
  return ZODIAC_SIGNS[navamsaIndex]
}

/**
 * Nakshatra & Pada calculation
 */
export function getNakshatraAndPada(siderealLongitude) {
  const nakIndex = Math.floor(siderealLongitude / 13.3333333333) % 27
  const remainder = siderealLongitude % 13.3333333333
  const pada = Math.floor(remainder / 3.3333333333) + 1
  return {
    index: nakIndex,
    nakshatra: NAKSHATRAS[nakIndex],
    pada: Math.min(4, Math.max(1, pada)),
    fractionElapsed: remainder / 13.3333333333,
  }
}

