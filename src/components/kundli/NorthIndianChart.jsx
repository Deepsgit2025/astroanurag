import React from 'react'
import { motion } from 'framer-motion'
import { PlanetIcon } from '../common/ZodiacPlanetIcons'

export default function NorthIndianChart({
  lagnaSignIndex = 0,
  planets = [],
  title = 'Lagna Chart (D1)',
  subtitle = '',
  className = '',
}) {
  // Map planets to houses 1..12
  const housePlanets = Array.from({ length: 13 }, () => [])
  planets.forEach((p) => {
    if (p.house >= 1 && p.house <= 12) {
      housePlanets[p.house].push(p)
    }
  })

  // House sign numbers: House 1 = lagnaSignIndex + 1, etc.
  const getHouseSignNum = (house) => ((lagnaSignIndex + (house - 1)) % 12) + 1

  // Center coordinates for house text & planets in 400x400 viewBox
  const houseAnchors = {
    1: { cx: 200, cy: 110, signX: 200, signY: 55 },
    2: { cx: 105, cy: 60, signX: 130, signY: 35 },
    3: { cx: 55, cy: 110, signX: 35, signY: 130 },
    4: { cx: 110, cy: 200, signX: 55, signY: 200 },
    5: { cx: 55, cy: 290, signX: 35, signY: 270 },
    6: { cx: 105, cy: 340, signX: 130, signY: 365 },
    7: { cx: 200, cy: 290, signX: 200, signY: 345 },
    8: { cx: 295, cy: 340, signX: 270, signY: 365 },
    9: { cx: 345, cy: 290, signX: 365, signY: 270 },
    10: { cx: 290, cy: 200, signX: 345, signY: 200 },
    11: { cx: 345, cy: 110, signX: 365, signY: 130 },
    12: { cx: 295, cy: 60, signX: 270, signY: 35 },
  }

  return (
    <div className={`card-clean p-5 flex flex-col items-center bg-surface ${className}`}>
      {title && (
        <div className="text-center mb-3">
          <h4 className="font-serif text-lg font-semibold text-ink">{title}</h4>
          {subtitle && <p className="text-[11px] text-muted">{subtitle}</p>}
        </div>
      )}

      <div className="relative w-full max-w-[360px] aspect-square">
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full stroke-primary text-ink"
          fill="none"
          strokeWidth="1.5"
          aria-label={title}
        >
          {/* Outer Square */}
          <rect x="5" y="5" width="390" height="390" stroke="#eadfce" strokeWidth="2" fill="#fff" />

          {/* Diagonals */}
          <line x1="5" y1="5" x2="395" y2="395" stroke="#eadfce" strokeWidth="1.5" />
          <line x1="5" y1="395" x2="395" y2="5" stroke="#eadfce" strokeWidth="1.5" />

          {/* Inner Diamond */}
          <polygon
            points="200,5 395,200 200,395 5,200"
            stroke="#a95e0c"
            strokeWidth="2"
            fill="none"
          />

          {/* House Numbers & Planets */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((houseNum) => {
            const anchor = houseAnchors[houseNum]
            const signNum = getHouseSignNum(houseNum)
            const occupants = housePlanets[houseNum]

            return (
              <g key={houseNum}>
                {/* Sign Number */}
                <text
                  x={anchor.signX}
                  y={anchor.signY}
                  fontFamily="'Inter', sans-serif"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#9a5b0f"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  opacity="0.85"
                >
                  {signNum}
                </text>

                {/* Planets inside House */}
                <g transform={`translate(${anchor.cx}, ${anchor.cy})`}>
                  {occupants.map((p, idx) => {
                    const rowOffset = (idx - (occupants.length - 1) / 2) * 14
                    return (
                      <motion.g
                        key={p.key}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        transform={`translate(0, ${rowOffset})`}
                      >
                        <text
                          x="0"
                          y="0"
                          fontFamily="'Inter', sans-serif"
                          fontSize="10"
                          fontWeight="600"
                          fill={p.key === 'Sun' ? '#a95e0c' : p.key === 'Moon' ? '#5b3ba8' : '#241a2b'}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          {p.key.slice(0, 2)}
                          {p.isRetrograde ? '(R)' : ''}
                        </text>
                      </motion.g>
                    )
                  })}
                </g>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

