// src/engine/dasha.js
// Vimshottari Dasha timeline computation (120 year cycle)

export const DASHA_ORDER = [
  { lord: 'Ketu', years: 7 },
  { lord: 'Venus', years: 20 },
  { lord: 'Sun', years: 6 },
  { lord: 'Moon', years: 10 },
  { lord: 'Mars', years: 7 },
  { lord: 'Rahu', years: 18 },
  { lord: 'Jupiter', years: 16 },
  { lord: 'Saturn', years: 19 },
  { lord: 'Mercury', years: 17 },
]

export function computeVimshottariDasha(nakshatraIndex, fractionElapsed, birthDate) {
  // Nakshatra lord cycle repeats every 9 nakshatras (Ashwini = Ketu = index 0)
  const startingLordIndex = nakshatraIndex % 9
  const startingLord = DASHA_ORDER[startingLordIndex]

  // Remaining balance of first lord
  const balanceYears = (1 - fractionElapsed) * startingLord.years
  const msPerYear = 365.25 * 24 * 3600 * 1000

  const mahadashas = []
  let currentStartMs = birthDate.getTime()
  const todayMs = Date.now()

  let currentPeriod = null

  // Build full 120-year cycle starting from the birth lord
  for (let i = 0; i < 9; i++) {
    const lordIdx = (startingLordIndex + i) % 9
    const dashaDef = DASHA_ORDER[lordIdx]
    const yearsForThis = i === 0 ? balanceYears : dashaDef.years
    const durationMs = yearsForThis * msPerYear
    const endMs = currentStartMs + durationMs

    const startDate = new Date(currentStartMs)
    const endDate = new Date(endMs)
    const isCurrentMD = todayMs >= currentStartMs && todayMs < endMs

    // Sub-periods: 9 Antardashas within this Mahadasha
    const antardashas = []
    let adStartMs = currentStartMs

    for (let j = 0; j < 9; j++) {
      const adLordIdx = (lordIdx + j) % 9
      const adDef = DASHA_ORDER[adLordIdx]
      // Proportional formula: (MD_years * AD_years) / 120
      const adYears = (dashaDef.years * adDef.years) / 120
      // Scale if first MD was partial
      const scaleFactor = i === 0 ? balanceYears / dashaDef.years : 1
      const actualAdYears = adYears * scaleFactor
      const adDurationMs = actualAdYears * msPerYear
      const adEndMs = adStartMs + adDurationMs

      const adStartDate = new Date(adStartMs)
      const adEndDate = new Date(adEndMs)
      const isCurrentAD = todayMs >= adStartMs && todayMs < adEndMs

      const adItem = {
        lord: adDef.lord,
        startDate: adStartDate,
        endDate: adEndDate,
        isCurrent: isCurrentAD,
      }

      antardashas.push(adItem)

      if (isCurrentAD && isCurrentMD) {
        currentPeriod = {
          mahadasha: dashaDef.lord,
          antardasha: adDef.lord,
          startDate: adStartDate,
          endDate: adEndDate,
          mdStartDate: startDate,
          mdEndDate: endDate,
        }
      }

      adStartMs = adEndMs
    }

    mahadashas.push({
      lord: dashaDef.lord,
      fullYears: dashaDef.years,
      actualYears: yearsForThis,
      startDate,
      endDate,
      isCurrent: isCurrentMD,
      antardashas,
    })

    currentStartMs = endMs
  }

  // Fallback if person is older than 120 years or future date
  if (!currentPeriod && mahadashas.length > 0) {
    const activeMD = mahadashas.find(m => m.isCurrent) || mahadashas[0]
    const activeAD = activeMD.antardashas.find(a => a.isCurrent) || activeMD.antardashas[0]
    currentPeriod = {
      mahadasha: activeMD.lord,
      antardasha: activeAD.lord,
      startDate: activeAD.startDate,
      endDate: activeAD.endDate,
      mdStartDate: activeMD.startDate,
      mdEndDate: activeMD.endDate,
    }
  }

  return {
    mahadashas,
    currentPeriod,
  }
}

