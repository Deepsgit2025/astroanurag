import { describe, it, expect } from 'vitest'
import * as Astronomy from 'astronomy-engine'
import {
  getUtcDate,
  getJulianDay,
  getLahiriAyanamsa,
  calculateAscendant,
  getNakshatraAndPada,
  getNavamsaSign,
  getPlanetDignity,
  NAKSHATRAS,
  ZODIAC_SIGNS,
} from '../src/engine/astronomy.js'
import { computeVimshottariDasha, DASHA_ORDER } from '../src/engine/dasha.js'
import { detectYogasAndDoshas } from '../src/engine/yogas.js'
import { computeKundli } from '../src/engine/kundli.js'

describe('Julian Day and Lahiri Ayanamsa Calculations', () => {
  it('computes exact Julian Day for J2000.0 epoch (2000-01-01 12:00:00 UTC)', () => {
    const epochDate = new Date(Date.UTC(2000, 0, 1, 12, 0, 0))
    const jd = getJulianDay(epochDate)
    expect(jd).toBeCloseTo(2451545.0, 5)
  })

  it('computes standard Lahiri Ayanamsa at J2000.0 epoch (23° 51\' 11" = 23.853056°)', () => {
    const jdEpoch = 2451545.0
    const ayanamsa = getLahiriAyanamsa(jdEpoch)
    expect(ayanamsa).toBeCloseTo(23.853056, 4)
  })

  it('computes annual precession rate close to 50.29 arcseconds/year (~0.013969°)', () => {
    const jd1 = 2451545.0
    const jd2 = jd1 + 365.25 // 1 tropical year later
    const diffDeg = getLahiriAyanamsa(jd2) - getLahiriAyanamsa(jd1)
    expect(diffDeg).toBeCloseTo(0.013969, 5)
  })
})

describe('Nakshatra and Pada Division (all 27 Nakshatras and 4 Padas)', () => {
  it('contains exactly 27 Nakshatras in order', () => {
    expect(NAKSHATRAS.length).toBe(27)
    expect(NAKSHATRAS[0].name).toBe('Ashwini')
    expect(NAKSHATRAS[26].name).toBe('Revati')
  })

  it('correctly maps 0 degrees to Ashwini Pada 1', () => {
    const res = getNakshatraAndPada(0.0)
    expect(res.nakshatra.name).toBe('Ashwini')
    expect(res.pada).toBe(1)
    expect(res.fractionElapsed).toBeCloseTo(0, 3)
  })

  it('correctly maps 3.4 degrees to Ashwini Pada 2', () => {
    const res = getNakshatraAndPada(3.4)
    expect(res.nakshatra.name).toBe('Ashwini')
    expect(res.pada).toBe(2)
  })

  it('correctly maps 13.5 degrees to Bharani Pada 1', () => {
    const res = getNakshatraAndPada(13.5)
    expect(res.nakshatra.name).toBe('Bharani')
    expect(res.pada).toBe(1)
  })

  it('correctly maps 359.8 degrees to Revati Pada 4', () => {
    const res = getNakshatraAndPada(359.8)
    expect(res.nakshatra.name).toBe('Revati')
    expect(res.pada).toBe(4)
  })

  it('maps all 27 nakshatras sequentially without gaps', () => {
    for (let i = 0; i < 27; i++) {
      const midLon = i * (360 / 27) + 1.0
      const res = getNakshatraAndPada(midLon)
      expect(res.index).toBe(i)
      expect(res.nakshatra.name).toBe(NAKSHATRAS[i].name)
    }
  })
})

describe('Navamsa (D9) Chart Calculation', () => {
  it('correctly computes Navamsa signs from classical starting points', () => {
    // 0 deg Aries (Fire sign) -> Aries
    expect(getNavamsaSign(0.0).key).toBe('Aries')
    // 30 deg Taurus (Earth sign) -> Capricorn
    expect(getNavamsaSign(30.0).key).toBe('Capricorn')
    // 60 deg Gemini (Air sign) -> Libra
    expect(getNavamsaSign(60.0).key).toBe('Libra')
    // 90 deg Cancer (Water sign) -> Cancer
    expect(getNavamsaSign(90.0).key).toBe('Cancer')
  })
})

describe('Ascendant (Lagna) Calculation', () => {
  it('returns valid sign index (0-11), degree in sign (0-30), and continuous longitude', () => {
    const date = new Date(Date.UTC(2024, 0, 15, 6, 30, 0))
    const jd = getJulianDay(date)
    const ayanamsa = getLahiriAyanamsa(jd)
    const astroTime = Astronomy.MakeTime(date)
    const lagna = calculateAscendant(astroTime, jd, 22.7196, 75.8577, ayanamsa)

    expect(lagna.longitude).toBeGreaterThanOrEqual(0)
    expect(lagna.longitude).toBeLessThan(360)
    expect(lagna.signIndex).toBeGreaterThanOrEqual(0)
    expect(lagna.signIndex).toBeLessThan(12)
    expect(lagna.degreeInSign).toBeGreaterThanOrEqual(0)
    expect(lagna.degreeInSign).toBeLessThan(30)
    expect(lagna.sign).toBeDefined()
    expect(lagna.sign.key).toBe(ZODIAC_SIGNS[lagna.signIndex].key)
  })
})

describe('Vimshottari Dasha Engine (120-Year Cycle)', () => {
  it('has 9 planetary lords summing to 120 total years', () => {
    const totalYears = DASHA_ORDER.reduce((acc, curr) => acc + curr.years, 0)
    expect(totalYears).toBe(120)
  })

  it('computes 9 Mahadashas beginning from Moon nakshatra lord with correct balance', () => {
    // Ashwini nakshatra (lord Ketu = 7 years) at 50% fraction elapsed
    const birthDate = new Date('1990-05-15T09:00:00Z')
    const dasha = computeVimshottariDasha(0, 0.5, birthDate)

    expect(dasha.mahadashas.length).toBe(9)
    expect(dasha.mahadashas[0].lord).toBe('Ketu')
    expect(dasha.mahadashas[0].actualYears).toBeCloseTo(3.5, 2) // 50% of 7
    expect(dasha.mahadashas[1].lord).toBe('Venus')
    expect(dasha.mahadashas[1].actualYears).toBe(20)

    // Verify all 9 Antardashas are computed inside each Mahadasha
    dasha.mahadashas.forEach((md) => {
      expect(md.antardashas.length).toBe(9)
    })
  })
})

describe('Yoga and Dosha Detection Engine', () => {
  it('detects Gaja Kesari Yoga when Jupiter is kendra from Moon', () => {
    const mockPlanets = {
      Jupiter: { house: 4, signIndex: 3, dignity: 'Exalted' },
      Moon: { house: 1, signIndex: 0, dignity: 'Neutral' },
      Sun: { house: 9, signIndex: 8, dignity: 'Neutral' },
      Mercury: { house: 10, signIndex: 9, dignity: 'Neutral' },
      Mars: { house: 3, signIndex: 2, dignity: 'Neutral' },
      Venus: { house: 5, signIndex: 4, dignity: 'Neutral' },
      Saturn: { house: 6, signIndex: 5, dignity: 'Neutral' },
      Rahu: { house: 2, signIndex: 1, dignity: 'Neutral' },
      Ketu: { house: 8, signIndex: 7, dignity: 'Neutral' },
    }
    const { yogas } = detectYogasAndDoshas(mockPlanets, 0, 0)
    const gajaKesari = yogas.find((y) => y.name.en === 'Gaja Kesari Yoga')
    expect(gajaKesari).toBeDefined()
  })

  it('detects Budha-Aditya Yoga when Sun and Mercury share the same sign', () => {
    const mockPlanets = {
      Sun: { house: 1, signIndex: 4, dignity: 'Own Sign' },
      Mercury: { house: 1, signIndex: 4, dignity: 'Neutral' },
      Jupiter: { house: 2, signIndex: 5, dignity: 'Neutral' },
      Moon: { house: 3, signIndex: 6, dignity: 'Debilitated' },
      Mars: { house: 5, signIndex: 8, dignity: 'Neutral' },
      Venus: { house: 6, signIndex: 9, dignity: 'Neutral' },
      Saturn: { house: 7, signIndex: 10, dignity: 'Own Sign' },
      Rahu: { house: 8, signIndex: 11, dignity: 'Neutral' },
      Ketu: { house: 2, signIndex: 5, dignity: 'Neutral' },
    }
    const { yogas } = detectYogasAndDoshas(mockPlanets, 4, 6)
    const budhaAditya = yogas.find((y) => y.name.en === 'Budha-Aditya Yoga')
    expect(budhaAditya).toBeDefined()
  })

  it('detects Mangal Dosha when Mars is in house 1, 4, 7, 8, or 12', () => {
    const mockPlanets = {
      Mars: { house: 7, signIndex: 6, dignity: 'Neutral' },
      Sun: { house: 9, signIndex: 8, dignity: 'Neutral' },
      Moon: { house: 2, signIndex: 1, dignity: 'Exalted' },
      Mercury: { house: 10, signIndex: 9, dignity: 'Neutral' },
      Jupiter: { house: 3, signIndex: 2, dignity: 'Neutral' },
      Venus: { house: 5, signIndex: 4, dignity: 'Neutral' },
      Saturn: { house: 6, signIndex: 5, dignity: 'Neutral' },
      Rahu: { house: 11, signIndex: 10, dignity: 'Neutral' },
      Ketu: { house: 5, signIndex: 4, dignity: 'Neutral' },
    }
    const { doshas } = detectYogasAndDoshas(mockPlanets, 0, 1)
    const mangal = doshas.find((d) => d.name.en.includes('Mangal'))
    expect(mangal).toBeDefined()
  })
})

describe('Three Reference Birth Charts — Ephemeris Precision', () => {
  // Reference 1: Indore, 1990-05-15 14:30 IST (UTC: 1990-05-15 09:00:00)
  // Lat: 22.7196° N, Lon: 75.8577° E
  // Swiss Ephemeris / Drik benchmark: Sun ~30.56° (Taurus 0°33'), Moon ~271.90° (Capricorn 1°54'), Lagna ~150.46° (Virgo 0°28')
  it('Chart 1 (Indore 1990-05-15 14:30 IST): Sun & Moon within 0.05°, Lagna within 0.5°', async () => {
    const chart = await computeKundli({
      name: 'Ref 1 - Indore',
      dateOfBirth: '1990-05-15',
      timeOfBirth: '14:30',
      latitude: 22.7196,
      longitude: 75.8577,
      timezoneOffset: 5.5,
    })

    const sun = chart.planets.find((p) => p.key === 'Sun')
    const moon = chart.planets.find((p) => p.key === 'Moon')
    const lagna = chart.lagna

    expect(sun.longitude).toBeCloseTo(30.557, 1) // within 0.05°
    expect(Math.abs(sun.longitude - 30.557)).toBeLessThan(0.05)

    expect(moon.longitude).toBeCloseTo(271.901, 1) // within 0.05°
    expect(Math.abs(moon.longitude - 271.901)).toBeLessThan(0.05)

    expect(lagna.longitude).toBeCloseTo(150.463, 0) // within 0.5°
    expect(Math.abs(lagna.longitude - 150.463)).toBeLessThan(0.5)

    expect(lagna.sign.key).toBe('Virgo')
    expect(sun.sign.key).toBe('Taurus')
    expect(moon.sign.key).toBe('Capricorn')
  })

  // Reference 2: New Delhi, 2000-01-01 06:00 IST (UTC: 2000-01-01 00:30:00)
  // Lat: 28.6139° N, Lon: 77.2090° E
  // Benchmark: Sun ~256.03° (Sagittarius 16°02'), Moon ~193.69° (Libra 13°41'), Lagna ~238.04° (Scorpio 28°02')
  it('Chart 2 (Delhi 2000-01-01 06:00 IST): Sun & Moon within 0.05°, Lagna within 0.5°', async () => {
    const chart = await computeKundli({
      name: 'Ref 2 - Delhi',
      dateOfBirth: '2000-01-01',
      timeOfBirth: '06:00',
      latitude: 28.6139,
      longitude: 77.2090,
      timezoneOffset: 5.5,
    })

    const sun = chart.planets.find((p) => p.key === 'Sun')
    const moon = chart.planets.find((p) => p.key === 'Moon')
    const lagna = chart.lagna

    expect(sun.longitude).toBeCloseTo(256.027, 1)
    expect(Math.abs(sun.longitude - 256.027)).toBeLessThan(0.05)

    expect(moon.longitude).toBeCloseTo(193.692, 1)
    expect(Math.abs(moon.longitude - 193.692)).toBeLessThan(0.05)

    expect(lagna.longitude).toBeCloseTo(238.043, 0)
    expect(Math.abs(lagna.longitude - 238.043)).toBeLessThan(0.5)

    expect(sun.sign.key).toBe('Sagittarius')
    expect(moon.sign.key).toBe('Libra')
    expect(lagna.sign.key).toBe('Scorpio')
  })

  // Reference 3: Mumbai, 1985-11-20 20:15 IST (UTC: 1985-11-20 14:45:00)
  // Lat: 19.0760° N, Lon: 72.8777° E
  // Benchmark: Sun ~214.57° (Scorpio 4°34'), Moon ~318.99° (Aquarius 18°59'), Lagna ~68.46° (Gemini 8°27')
  it('Chart 3 (Mumbai 1985-11-20 20:15 IST): Sun & Moon within 0.05°, Lagna within 0.5°', async () => {
    const chart = await computeKundli({
      name: 'Ref 3 - Mumbai',
      dateOfBirth: '1985-11-20',
      timeOfBirth: '20:15',
      latitude: 19.0760,
      longitude: 72.8777,
      timezoneOffset: 5.5,
    })

    const sun = chart.planets.find((p) => p.key === 'Sun')
    const moon = chart.planets.find((p) => p.key === 'Moon')
    const lagna = chart.lagna

    expect(sun.longitude).toBeCloseTo(214.573, 1)
    expect(Math.abs(sun.longitude - 214.573)).toBeLessThan(0.05)

    expect(moon.longitude).toBeCloseTo(318.989, 1)
    expect(Math.abs(moon.longitude - 318.989)).toBeLessThan(0.05)

    expect(lagna.longitude).toBeCloseTo(68.457, 0)
    expect(Math.abs(lagna.longitude - 68.457)).toBeLessThan(0.5)

    expect(sun.sign.key).toBe('Scorpio')
    expect(moon.sign.key).toBe('Aquarius')
    expect(lagna.sign.key).toBe('Gemini')
  })
})

