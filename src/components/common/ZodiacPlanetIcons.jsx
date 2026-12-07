import React from 'react'

// Custom SVG paths for the 12 Zodiac Signs (stroke paths, no emojis or Unicode characters)
export function ZodiacIcon({ sign, size = 20, className = 'text-current', strokeWidth = 2 }) {
  const s = sign ? sign.toLowerCase() : ''

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Aries / Mesh */}
      {(s === 'aries' || s === 'mesh') && (
        <path d="M12 21V9M12 9C9 4 4 6 4 10C4 13 8 13 9 10M12 9C15 4 20 6 20 10C20 13 16 13 15 10" />
      )}
      {/* Taurus / Vrishabh */}
      {(s === 'taurus' || s === 'vrishabh') && (
        <>
          <circle cx="12" cy="14" r="6" />
          <path d="M6 4C7 8 10 9 12 9C14 9 17 8 18 4" />
        </>
      )}
      {/* Gemini / Mithun */}
      {(s === 'gemini' || s === 'mithun') && (
        <>
          <path d="M5 4C9 6 15 6 19 4M5 20C9 18 15 18 19 20" />
          <line x1="8" y1="5" x2="8" y2="19" />
          <line x1="16" y1="5" x2="16" y2="19" />
        </>
      )}
      {/* Cancer / Kark */}
      {(s === 'cancer' || s === 'kark') && (
        <>
          <circle cx="7" cy="8" r="3" />
          <circle cx="17" cy="16" r="3" />
          <path d="M10 8C13 8 17 10 17 13M14 16C11 16 7 14 7 11" />
        </>
      )}
      {/* Leo / Singh */}
      {(s === 'leo' || s === 'singh') && (
        <>
          <circle cx="7" cy="15" r="3" />
          <path d="M9 13C10 7 14 4 17 7C19 9 18 15 16 17C14 19 16 21 18 21" />
        </>
      )}
      {/* Virgo / Kanya */}
      {(s === 'virgo' || s === 'kanya') && (
        <path d="M4 6V17M4 8C4 5 7 5 8 8V17M8 8C8 5 11 5 12 8V17M12 8C12 5 15 5 16 8V18C16 21 14 21 13 19L19 13" />
      )}
      {/* Libra / Tula */}
      {(s === 'libra' || s === 'tula') && (
        <>
          <line x1="4" y1="20" x2="20" y2="20" />
          <line x1="4" y1="16" x2="9" y2="16" />
          <line x1="15" y1="16" x2="20" y2="16" />
          <path d="M9 16A3 3 0 0 1 15 16" />
        </>
      )}
      {/* Scorpio / Vrishchik */}
      {(s === 'scorpio' || s === 'vrishchik') && (
        <>
          <path d="M4 6V17M4 8C4 5 7 5 8 8V17M8 8C8 5 11 5 12 8V17M12 8C12 5 15 5 16 8V17C16 19 18 19 20 17" />
          <path d="M17 15L20 17L17 19" />
        </>
      )}
      {/* Sagittarius / Dhanu */}
      {(s === 'sagittarius' || s === 'dhanu') && (
        <>
          <line x1="6" y1="18" x2="18" y2="6" />
          <path d="M12 6H18V12" />
          <line x1="9" y1="12" x2="12" y2="15" />
        </>
      )}
      {/* Capricorn / Makar */}
      {(s === 'capricorn' || s === 'makar') && (
        <>
          <path d="M5 6V16C5 18 7 19 9 17L14 8C15 6 17 6 18 8C19 10 18 14 16 16C14 18 14 20 16 21" />
        </>
      )}
      {/* Aquarius / Kumbh */}
      {(s === 'aquarius' || s === 'kumbh') && (
        <>
          <path d="M4 9L7 7L10 9L13 7L16 9L19 7" />
          <path d="M4 16L7 14L10 16L13 14L16 16L19 14" />
        </>
      )}
      {/* Pisces / Meen */}
      {(s === 'pisces' || s === 'meen') && (
        <>
          <path d="M6 4C9 8 9 16 6 20" />
          <path d="M18 4C15 8 15 16 18 20" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </>
      )}
    </svg>
  )
}

// Custom SVG icons for the 9 Vedic Planets (Navagrahas)
export function PlanetIcon({ planet, size = 20, className = 'text-current', strokeWidth = 2 }) {
  const p = planet ? planet.toLowerCase() : ''

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Sun / Surya: Circle with central dot */}
      {(p === 'sun' || p === 'surya') && (
        <>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </>
      )}
      {/* Moon / Chandra: Crescent */}
      {(p === 'moon' || p === 'chandra') && (
        <path d="M15 4A8 8 0 1 0 19 16A9 9 0 0 1 15 4Z" />
      )}
      {/* Mars / Mangal: Circle with upper-right arrow */}
      {(p === 'mars' || p === 'mangal') && (
        <>
          <circle cx="10" cy="14" r="5" />
          <path d="M14 10L19 5M15 5H19V9" />
        </>
      )}
      {/* Mercury / Budh: Circle with crescent top & cross bottom */}
      {(p === 'mercury' || p === 'budh') && (
        <>
          <path d="M9 4C10 6 14 6 15 4" />
          <circle cx="12" cy="10" r="4" />
          <line x1="12" y1="14" x2="12" y2="20" />
          <line x1="9" y1="17" x2="15" y2="17" />
        </>
      )}
      {/* Jupiter / Guru: Stylized symbol 4 */}
      {(p === 'jupiter' || p === 'guru') && (
        <>
          <path d="M7 6C9 6 11 8 11 11V19" />
          <line x1="6" y1="14" x2="17" y2="14" />
          <line x1="15" y1="10" x2="15" y2="18" />
        </>
      )}
      {/* Venus / Shukra: Circle with cross bottom */}
      {(p === 'venus' || p === 'shukra') && (
        <>
          <circle cx="12" cy="9" r="5" />
          <line x1="12" y1="14" x2="12" y2="21" />
          <line x1="9" y1="18" x2="15" y2="18" />
        </>
      )}
      {/* Saturn / Shani: Sickle & cross */}
      {(p === 'saturn' || p === 'shani') && (
        <>
          <line x1="7" y1="4" x2="7" y2="14" />
          <line x1="4" y1="8" x2="10" y2="8" />
          <path d="M7 14C8 12 11 12 13 14C15 16 15 19 13 20C11 21 8 19 8 17" />
        </>
      )}
      {/* Rahu (North Node): Arch with loops */}
      {p === 'rahu' && (
        <>
          <circle cx="8" cy="16" r="3" />
          <circle cx="16" cy="16" r="3" />
          <path d="M8 13C8 8 16 8 16 13" />
        </>
      )}
      {/* Ketu (South Node): Inverted arch */}
      {p === 'ketu' && (
        <>
          <circle cx="8" cy="8" r="3" />
          <circle cx="16" cy="8" r="3" />
          <path d="M8 11C8 16 16 16 16 11" />
        </>
      )}
    </svg>
  )
}

