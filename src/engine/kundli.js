// src/engine/kundli.js
// Master Vedic Kundli Orchestrator

import * as Astronomy from 'astronomy-engine'
import {
  getUtcDate,
  getJulianDay,
  getLahiriAyanamsa,
  getTropicalEclipticLongitude,
  getMeanRahuKetu,
  calculateAscendant,
  getPlanetDignity,
  getNavamsaSign,
  getNakshatraAndPada,
  ZODIAC_SIGNS,
} from './astronomy'
import { computePanchang } from './panchang'
import { computeVimshottariDasha } from './dasha'
import { detectYogasAndDoshas, computeTransits } from './yogas'
import { generateParashariPredictions } from '../data/predictions'

export function computeKundli({
  name,
  dateOfBirth, // YYYY-MM-DD
  timeOfBirth = '12:00', // HH:mm
  isTimeUnknown = false,
  latitude = 22.7196, // default Indore
  longitude = 75.8577,
  timezoneOffset = 5.5,
  placeName = 'Indore, India',
}) {
  const [yearStr, monthStr, dayStr] = dateOfBirth.split('-')
  const year = parseInt(yearStr, 10)
  const month = parseInt(monthStr, 10)
  const day = parseInt(dayStr, 10)

  let hour = 12
  let minute = 0
  if (!isTimeUnknown && timeOfBirth) {
    const [hStr, mStr] = timeOfBirth.split(':')
    hour = parseInt(hStr, 10) || 12
    minute = parseInt(mStr, 10) || 0
  }

  // 1. UTC Date & Julian Day
  const utcDate = getUtcDate(year, month, day, hour, minute, 0, timezoneOffset)
  const julianDay = getJulianDay(utcDate)
  const astroTime = Astronomy.MakeTime(utcDate)

  // 2. Lahiri Ayanamsa
  const ayanamsa = getLahiriAyanamsa(julianDay)

  // 3. Ascendant (Lagna)
  const lagna = calculateAscendant(astroTime, julianDay, latitude, longitude, ayanamsa)
  const lagnaSignIndex = lagna.signIndex

  // 4. Planets calculation
  const planetKeys = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn']
  const planets = []
  const planetsMap = {}

  // Time + 1 day for retrograde detection
  const utcDatePlusDay = new Date(utcDate.getTime() + 24 * 3600 * 1000)
  const astroTimePlusDay = Astronomy.MakeTime(utcDatePlusDay)

  planetKeys.forEach((key) => {
    const tropLon = getTropicalEclipticLongitude(key, astroTime)
    const siderealLon = ((tropLon - ayanamsa) % 360 + 360) % 360

    // Retrograde check (longitude change over 1 day)
    let isRetrograde = false
    if (key !== 'Sun' && key !== 'Moon') {
      const tropLonNext = getTropicalEclipticLongitude(key, astroTimePlusDay)
      const diff = ((tropLonNext - tropLon + 540) % 360) - 180
      isRetrograde = diff < 0
    }

    const signIndex = Math.floor(siderealLon / 30)
    const degreeInSign = siderealLon % 30
    const house = ((signIndex - lagnaSignIndex + 12) % 12) + 1
    const dignity = getPlanetDignity(key, signIndex, degreeInSign)
    const navamsa = getNavamsaSign(siderealLon)
    const nakshatraInfo = getNakshatraAndPada(siderealLon)

    const planetObj = {
      key,
      name: { en: key, hi: getHindiPlanetName(key) },
      tropicalLongitude: tropLon,
      longitude: siderealLon,
      signIndex,
      sign: ZODIAC_SIGNS[signIndex],
      degreeInSign,
      house,
      isRetrograde,
      dignity,
      navamsa,
      nakshatra: nakshatraInfo.nakshatra,
      pada: nakshatraInfo.pada,
      fractionElapsed: nakshatraInfo.fractionElapsed,
    }

    planets.push(planetObj)
    planetsMap[key] = planetObj
  })

  // Rahu and Ketu
  const { rahu: rahuSidereal, ketu: ketuSidereal } = getMeanRahuKetu(julianDay)

  // Rahu
  const rahuSignIdx = Math.floor(rahuSidereal / 30)
  const rahuHouse = ((rahuSignIdx - lagnaSignIndex + 12) % 12) + 1
  const rahuNakInfo = getNakshatraAndPada(rahuSidereal)
  const rahuObj = {
    key: 'Rahu',
    name: { en: 'Rahu', hi: 'राहु' },
    longitude: rahuSidereal,
    signIndex: rahuSignIdx,
    sign: ZODIAC_SIGNS[rahuSignIdx],
    degreeInSign: rahuSidereal % 30,
    house: rahuHouse,
    isRetrograde: true,
    dignity: getPlanetDignity('Rahu', rahuSignIdx, rahuSidereal % 30),
    navamsa: getNavamsaSign(rahuSidereal),
    nakshatra: rahuNakInfo.nakshatra,
    pada: rahuNakInfo.pada,
  }
  planets.push(rahuObj)
  planetsMap['Rahu'] = rahuObj

  // Ketu
  const ketuSignIdx = Math.floor(ketuSidereal / 30)
  const ketuHouse = ((ketuSignIdx - lagnaSignIndex + 12) % 12) + 1
  const ketuNakInfo = getNakshatraAndPada(ketuSidereal)
  const ketuObj = {
    key: 'Ketu',
    name: { en: 'Ketu', hi: 'केतु' },
    longitude: ketuSidereal,
    signIndex: ketuSignIdx,
    sign: ZODIAC_SIGNS[ketuSignIdx],
    degreeInSign: ketuSidereal % 30,
    house: ketuHouse,
    isRetrograde: true,
    dignity: getPlanetDignity('Ketu', ketuSignIdx, ketuSidereal % 30),
    navamsa: getNavamsaSign(ketuSidereal),
    nakshatra: ketuNakInfo.nakshatra,
    pada: ketuNakInfo.pada,
  }
  planets.push(ketuObj)
  planetsMap['Ketu'] = ketuObj

  // 5. Moon details
  const moon = planetsMap.Moon
  const sun = planetsMap.Sun
  const moonSignIndex = moon.signIndex

  // 6. Panchang
  const localDate = new Date(year, month - 1, day, hour, minute)
  const panchang = computePanchang(sun.longitude, moon.longitude, localDate)

  // 7. Vimshottari Dasha
  const dashaInfo = computeVimshottariDasha(moon.nakshatra.index ?? 0, moon.fractionElapsed, localDate)

  // 8. Yogas and Doshas
  const { yogas, doshas } = detectYogasAndDoshas(planetsMap, lagnaSignIndex, moonSignIndex)

  // 9. Transits today & Sade Sati
  const transits = computeTransits(moonSignIndex)

  // 10. Rule-based Parashari Predictions
  const predictions = generateParashariPredictions({
    lagnaSign: lagna.sign,
    moonSign: moon.sign,
    moonNakshatra: moon.nakshatra,
    planetsMap,
    dashaInfo,
    transits,
  })

  return {
    meta: {
      name,
      dateOfBirth,
      timeOfBirth,
      isTimeUnknown,
      placeName,
      latitude,
      longitude,
      timezoneOffset,
      julianDay,
      ayanamsa,
      calculationMethod: 'Lahiri (Chitrapaksha) Ayanamsa + NASA/astronomy-engine Swiss Ephemeris Standard',
    },
    lagna,
    planets,
    planetsMap,
    panchang,
    dasha: dashaInfo,
    yogas,
    doshas,
    transits,
    predictions,
  }
}

function getHindiPlanetName(p) {
  const map = {
    Sun: 'सूर्य',
    Moon: 'चंद्र',
    Mars: 'मंगल',
    Mercury: 'बुध',
    Jupiter: 'गुरु',
    Venus: 'शुक्र',
    Saturn: 'शनि',
    Rahu: 'राहु',
    Ketu: 'केतु',
  }
  return map[p] || p
}

