// src/engine/liveSky.js
// Real-time Vedic Panchang & Planetary Snapshot using astronomy-engine

import * as Astronomy from 'astronomy-engine'
import {
  getJulianDay,
  getLahiriAyanamsa,
  getTropicalEclipticLongitude,
  getNakshatraAndPada,
  ZODIAC_SIGNS,
} from './astronomy.js'
import { computePanchang } from './panchang.js'

export function getLiveVedicSky(date = new Date()) {
  const astroTime = Astronomy.MakeTime(date)
  const jd = getJulianDay(date)
  const ayanamsa = getLahiriAyanamsa(jd)

  const sunTrop = getTropicalEclipticLongitude('Sun', astroTime)
  const moonTrop = getTropicalEclipticLongitude('Moon', astroTime)
  const jupTrop = getTropicalEclipticLongitude('Jupiter', astroTime)
  const satTrop = getTropicalEclipticLongitude('Saturn', astroTime)

  const sunSid = ((sunTrop - ayanamsa) % 360 + 360) % 360
  const moonSid = ((moonTrop - ayanamsa) % 360 + 360) % 360
  const jupSid = ((jupTrop - ayanamsa) % 360 + 360) % 360
  const satSid = ((satTrop - ayanamsa) % 360 + 360) % 360

  const sunSign = ZODIAC_SIGNS[Math.floor(sunSid / 30)]
  const moonSign = ZODIAC_SIGNS[Math.floor(moonSid / 30)]
  const jupiterSign = ZODIAC_SIGNS[Math.floor(jupSid / 30)]
  const saturnSign = ZODIAC_SIGNS[Math.floor(satSid / 30)]

  const moonNakshatra = getNakshatraAndPada(moonSid)
  const panchang = computePanchang(sunSid, moonSid, date)

  return {
    timestamp: date,
    ayanamsa,
    sunSign,
    sunDeg: sunSid % 30,
    moonSign,
    moonDeg: moonSid % 30,
    jupiterSign,
    saturnSign,
    moonNakshatra,
    panchang,
  }
}
