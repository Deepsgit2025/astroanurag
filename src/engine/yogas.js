// src/engine/yogas.js
// Classical Parashari Yoga and Dosha detection engine

import * as Astronomy from 'astronomy-engine'
import {
  getTropicalEclipticLongitude,
  getLahiriAyanamsa,
  getJulianDay,
  ZODIAC_SIGNS,
} from './astronomy'

export function detectYogasAndDoshas(planetsMap, lagnaSignIndex, moonSignIndex) {
  const yogas = []
  const doshas = []

  // Helper: get house from Lagna (1-indexed)
  const getHouse = (planetKey) => planetsMap[planetKey]?.house || 1
  const getSign = (planetKey) => planetsMap[planetKey]?.signIndex ?? 0
  const getDignity = (planetKey) => planetsMap[planetKey]?.dignity || 'Neutral'

  // Kendra and Trikona house lists
  const kendras = [1, 4, 7, 10]
  const trikonas = [1, 5, 9]

  // 1. Gaja Kesari Yoga: Jupiter in a kendra from Moon
  const jupSign = getSign('Jupiter')
  const moonHouseFromMoon = 1
  const jupHouseFromMoon = ((jupSign - moonSignIndex + 12) % 12) + 1
  if (kendras.includes(jupHouseFromMoon)) {
    yogas.push({
      key: 'gaja-kesari',
      name: { en: 'Gaja Kesari Yoga', hi: 'गजकेसरी योग' },
      status: 'Present',
      description: {
        en: 'Jupiter is in an auspicious kendra from the Moon, indicating intellectual brilliance, natural respect, resilience, and noble character.',
        hi: 'चंद्रमा से केंद्र भाव में गुरु स्थित होने से यह शुभ योग बनता है, जो विवेक, आदर, समृद्धि और विषम परिस्थितियों में रक्षा प्रदान करता है।',
      },
    })
  }

  // 2. Budha-Aditya Yoga: Sun and Mercury in the same sign
  if (getSign('Sun') === getSign('Mercury')) {
    yogas.push({
      key: 'budha-aditya',
      name: { en: 'Budha-Aditya Yoga', hi: 'बुधादित्य योग' },
      status: 'Present',
      description: {
        en: 'Sun and Mercury conjunct in the same sign, conferring sharp analytical intellect, communication mastery, and academic aptitude.',
        hi: 'सूर्य एवं बुध की एक ही राशि में युति से तीव्र बुद्धि, प्रशासनिक समझ और उत्कृष्ट संवाद क्षमता का वरदान मिलता है।',
      },
    })
  }

  // 3. Chandra-Mangala Yoga: Moon and Mars together
  if (getSign('Moon') === getSign('Mars')) {
    yogas.push({
      key: 'chandra-mangala',
      name: { en: 'Chandra-Mangala Yoga', hi: 'चंद्र-मंगल योग' },
      status: 'Present',
      description: {
        en: 'Moon and Mars in conjunction promote energetic enterprise, financial acumen, and strong determination.',
        hi: 'चंद्रमा और मंगल की युति से कर्मठता, आर्थिक सूझबूझ और स्वतंत्र उद्यमशीलता की प्रवृत्ति विकसित होती है।',
      },
    })
  }

  // 4. Pancha Mahapurusha Yogas
  const mahapurushaMap = {
    Mars: { name: 'Ruchaka Yoga', hi: 'रुचक योग' },
    Mercury: { name: 'Bhadra Yoga', hi: 'भद्र योग' },
    Jupiter: { name: 'Hamsa Yoga', hi: 'हंस योग' },
    Venus: { name: 'Malavya Yoga', hi: 'मालव्य योग' },
    Saturn: { name: 'Shasha Yoga', hi: 'शश योग' },
  }

  Object.entries(mahapurushaMap).forEach(([pKey, pYoga]) => {
    const house = getHouse(pKey)
    const dignity = getDignity(pKey)
    if (kendras.includes(house) && (dignity === 'Exalted' || dignity === 'Own Sign')) {
      yogas.push({
        key: `mahapurusha-${pKey.toLowerCase()}`,
        name: { en: pYoga.name, hi: pYoga.hi },
        status: 'Present',
        description: {
          en: `${pKey} occupies an exalted or own sign in a cardinal kendra house, forming one of the revered Pancha Mahapurusha yogas for leadership and distinction.`,
          hi: `${pKey} केंद्र भाव में स्वराशि या उच्च राशि में स्थित होकर पंच महापुरुष योग का निर्माण करते हैं, जो दीर्घकालिक प्रतिष्ठा का सूचक है।`,
        },
      })
    }
  })

  // 5. Raja Yoga (Kendra lord and Trikona lord)
  // For whole sign, lords of houses:
  const getHouseLord = (houseNum) => {
    const signIdx = (lagnaSignIndex + (houseNum - 1)) % 12
    return ZODIAC_SIGNS[signIdx].lord
  }

  const kendraLords = [getHouseLord(1), getHouseLord(4), getHouseLord(7), getHouseLord(10)]
  const trikonaLords = [getHouseLord(1), getHouseLord(5), getHouseLord(9)]
  let rajaYogaFormed = false

  for (const kLord of kendraLords) {
    for (const tLord of trikonaLords) {
      if (kLord !== tLord && getSign(kLord) === getSign(tLord)) {
        rajaYogaFormed = true
        break
      }
    }
    if (rajaYogaFormed) break
  }

  if (rajaYogaFormed) {
    yogas.push({
      key: 'raja-yoga',
      name: { en: 'Dharma-Karmadhipati Raja Yoga', hi: 'धर्म-कर्माधिपति राजयोग' },
      status: 'Present',
      description: {
        en: 'Conjunction of Kendra and Trikona lords brings auspicious opportunities, professional rise, and purposeful achievements.',
        hi: 'केंद्र व त्रिकोण के स्वामियों के शुभ संबंध से राजयोग निर्मित होता है, जो सामाजिक उत्थान और अधिकार प्रदान करता है।',
      },
    })
  }

  // 6. Dhana Yoga (2nd and 11th house connection)
  const lord2 = getHouseLord(2)
  const lord11 = getHouseLord(11)
  if (lord2 && lord11 && (getSign(lord2) === getSign(lord11) || getHouse(lord2) === 11 || getHouse(lord11) === 2)) {
    yogas.push({
      key: 'dhana-yoga',
      name: { en: 'Dhana Yoga', hi: 'धन योग' },
      status: 'Present',
      description: {
        en: 'Auspicious relationship between the houses of wealth and cumulative gains channels financial stability and abundance.',
        hi: 'धन भाव एवं लाभ भाव के स्वामियों के परस्पर संबंध से जीवन में सतत आर्थिक समृद्धि व बचत के साधन बनते हैं।',
      },
    })
  }

  // 7. Mangal Dosha (Kuja Dosha)
  const marsHouse = getHouse('Mars')
  const mangalHouses = [1, 2, 4, 7, 8, 12]
  const isMangalPosition = mangalHouses.includes(marsHouse)

  // Cancellation conditions: Mars in own/exalted sign, Jupiter aspect
  const marsDignity = getDignity('Mars')
  const jupHouse = getHouse('Jupiter')
  const jupAspectsMars = [1, 5, 7, 9].map(h => ((jupHouse + h - 2) % 12) + 1).includes(marsHouse)
  const isCancelled = marsDignity === 'Own Sign' || marsDignity === 'Exalted' || jupAspectsMars

  doshas.push({
    key: 'mangal-dosha',
    name: { en: 'Mangal Dosha (Kuja)', hi: 'मंगल दोष' },
    status: isMangalPosition ? (isCancelled ? 'Neutralized / Cancelled' : 'Present') : 'Absent',
    present: isMangalPosition && !isCancelled,
    cancelled: isCancelled,
    description: {
      en: isMangalPosition
        ? isCancelled
          ? 'Mars occupies an active placement, but traditional cancellation criteria (exaltation/own sign or Jupiterian grace) fully harmonize its energy.'
          : 'Mars is placed in a sensitive relational house, suggesting high passion, energetic independence, and the value of mutual patience in partnership.'
        : 'Mars is placed harmoniously outside the sensitive marital houses.',
      hi: isMangalPosition
        ? isCancelled
          ? 'मंगल संवेदनशील भाव में हैं, परंतु स्वराशि/उच्च या गुरु के शुभ प्रभाव से यह दोष शांत एवं निष्प्रभावी हो चुका है।'
          : 'मंगल संवेदनशील भाव में स्थित होने से वैवाहिक तालमेल में आपसी समझ, धैर्य एवं ऊर्जा के सदुपयोग की आवश्यकता रहती है।'
        : 'मंगल संवेदनशील भावों से बाहर शुभ स्थिति में हैं।',
    },
    remedy: {
      en: 'Chant Hanuman Chalisa on Tuesdays, cultivate peaceful dialogue, and respect partner perspective.',
      hi: 'मंगलवार को हनुमान चालीसा का पाठ करें, मीठी वाणी रखें और आपसी संवाद में शांति बनाए रखें।',
    },
  })

  // 8. Kaal Sarp Dosha Check
  // Check if all 7 visible planets are on one side of Rahu-Ketu axis
  const rahuSign = getSign('Rahu')
  const ketuSign = getSign('Ketu')
  const visiblePlanets = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn']

  let countSideA = 0
  let countSideB = 0

  visiblePlanets.forEach((p) => {
    const s = getSign(p)
    // Distance from Rahu in forward direction
    const dist = (s - rahuSign + 12) % 12
    if (dist > 0 && dist < 6) countSideA++
    if (dist > 6 && dist < 12) countSideB++
  })

  const isKaalSarp = countSideA === 7 || countSideB === 7
  doshas.push({
    key: 'kaal-sarp',
    name: { en: 'Kaal Sarp Yoga', hi: 'कालसर्प योग' },
    status: isKaalSarp ? 'Present' : 'Absent',
    present: isKaalSarp,
    description: {
      en: isKaalSarp
        ? 'Planetary energies align between the nodal axis, indicating early life hurdles followed by profound transformative strength in later years.'
        : 'Planets are distributed freely across the celestial wheel, free from the nodal encirclement.',
      hi: isKaalSarp
        ? 'सभी ग्रह राहु और केतु के अक्ष के मध्य स्थित हैं, जो जीवन के आरंभिक दौर में संघर्ष परंतु बाद में असाधारण आध्यात्मिक व सामाजिक उत्थान प्रदान करते हैं।'
        : 'कुंडली में सभी ग्रह राहु-केतु अक्ष से मुक्त हैं।',
    },
    remedy: {
      en: 'Regular meditation, Lord Shiva worship, and selfless community service channel nodal tensions into spiritual mastery.',
      hi: 'नियमित शिव आराधना, महामृत्युंजय मंत्र जप एवं निस्वार्थ सेवा से सभी बाधाएं दूर होती हैं।',
    },
  })

  return { yogas, doshas }
}

/**
 * Transits of Saturn and Jupiter today relative to natal Moon sign
 */
export function computeTransits(natalMoonSignIndex) {
  const now = new Date()
  const jdToday = getJulianDay(now)
  const ayanamsaToday = getLahiriAyanamsa(jdToday)
  const astroTime = Astronomy.MakeTime(now)

  // Tropical longitudes
  const saturnTrop = getTropicalEclipticLongitude('Saturn', astroTime)
  const jupiterTrop = getTropicalEclipticLongitude('Jupiter', astroTime)

  const saturnSidereal = ((saturnTrop - ayanamsaToday) % 360 + 360) % 360
  const jupiterSidereal = ((jupiterTrop - ayanamsaToday) % 360 + 360) % 360

  const saturnSignIndex = Math.floor(saturnSidereal / 30)
  const jupiterSignIndex = Math.floor(jupiterSidereal / 30)

  // Houses from natal Moon (1-indexed)
  const saturnHouseFromMoon = ((saturnSignIndex - natalMoonSignIndex + 12) % 12) + 1
  const jupiterHouseFromMoon = ((jupiterSignIndex - natalMoonSignIndex + 12) % 12) + 1

  // Sade Sati check: Saturn in 12th, 1st, or 2nd from natal Moon
  let sadeSatiStatus = {
    active: false,
    phase: 'None',
    description: {
      en: 'You are currently not undergoing the 7.5-year Sade Sati cycle of Saturn.',
      hi: 'वर्तमान में आप पर शनि की साढ़ेसाती का प्रभाव नहीं है।',
    },
  }

  if (saturnHouseFromMoon === 12) {
    sadeSatiStatus = {
      active: true,
      phase: 'First Phase (Rising)',
      description: {
        en: 'Saturn is transiting the 12th house from your natal Moon (First Phase of Sade Sati). A period calling for prudent spending, internal discipline, and mindful travel.',
        hi: 'शनि आपकी जन्म राशि से 12वें भाव में गोचर कर रहे हैं (साढ़ेसाती का प्रथम चरण)। यह चरण अनुशासन, अनावश्यक व्यय से बचाव और आत्म-चिंतन का संकेत देता है।',
      },
    }
  } else if (saturnHouseFromMoon === 1) {
    sadeSatiStatus = {
      active: true,
      phase: 'Second Phase (Peak)',
      description: {
        en: 'Saturn is transiting directly over your natal Moon (Peak Phase of Sade Sati). Fosters deep mental maturity, career focus, and emotional restructuring.',
        hi: 'शनि आपकी जन्म राशि पर ही गोचर कर रहे हैं (साढ़ेसाती का द्वितीय / शिखर चरण)। यह समय मानसिक परिपक्वता, धैर्य और कर्म की शुद्धि का काल है।',
      },
    }
  } else if (saturnHouseFromMoon === 2) {
    sadeSatiStatus = {
      active: true,
      phase: 'Third Phase (Setting)',
      description: {
        en: 'Saturn is transiting the 2nd house from your natal Moon (Setting Phase). Financial recovery, grounded communications, and stabilization of family affairs.',
        hi: 'शनि आपकी जन्म राशि से द्वितीय भाव में गोचर कर रहे हैं (साढ़ेसाती का तृतीय / उतरता चरण)। यह स्थिति वित्तीय स्थिरता और पारिवारिक संतुलन की ओर ले जाती है।',
      },
    }
  }

  return {
    saturn: {
      longitude: saturnSidereal,
      sign: ZODIAC_SIGNS[saturnSignIndex],
      houseFromMoon: saturnHouseFromMoon,
    },
    jupiter: {
      longitude: jupiterSidereal,
      sign: ZODIAC_SIGNS[jupiterSignIndex],
      houseFromMoon: jupiterHouseFromMoon,
    },
    sadeSati: sadeSatiStatus,
  }
}

