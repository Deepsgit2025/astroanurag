import React from 'react'
import { motion } from 'framer-motion'

export default function SouthIndianChart({
  lagnaSignIndex = 0,
  planets = [],
  title = 'Lagna Chart (South Indian)',
  subtitle = '',
  className = '',
}) {
  // Map planets to sign index 0..11 (0=Aries, 1=Taurus... 11=Pisces)
  const signPlanets = Array.from({ length: 12 }, () => [])
  planets.forEach((p) => {
    if (p.signIndex >= 0 && p.signIndex < 12) {
      signPlanets[p.signIndex].push(p)
    }
  })

  // Fixed 4x4 grid coordinates in South Indian tradition:
  // cell width = 100, height = 100 on a 400x400 viewBox
  const signCells = [
    { signIdx: 11, col: 0, row: 0, name: 'Pisces' },
    { signIdx: 0, col: 1, row: 0, name: 'Aries' },
    { signIdx: 1, col: 2, row: 0, name: 'Taurus' },
    { signIdx: 2, col: 3, row: 0, name: 'Gemini' },

    { signIdx: 10, col: 0, row: 1, name: 'Aquarius' },
    { signIdx: 3, col: 3, row: 1, name: 'Cancer' },

    { signIdx: 9, col: 0, row: 2, name: 'Capricorn' },
    { signIdx: 4, col: 3, row: 2, name: 'Leo' },

    { signIdx: 8, col: 0, row: 3, name: 'Sagittarius' },
    { signIdx: 7, col: 1, row: 3, name: 'Scorpio' },
    { signIdx: 6, col: 2, row: 3, name: 'Libra' },
    { signIdx: 5, col: 3, row: 3, name: 'Virgo' },
  ]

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
          {/* Outer Boundary */}
          <rect x="5" y="5" width="390" height="390" stroke="#eadfce" strokeWidth="2" fill="#fff" />

          {/* Grid lines */}
          <line x1="102" y1="5" x2="102" y2="395" stroke="#eadfce" strokeWidth="1" />
          <line x1="200" y1="5" x2="200" y2="395" stroke="#eadfce" strokeWidth="1" />
          <line x1="298" y1="5" x2="298" y2="395" stroke="#eadfce" strokeWidth="1" />

          <line x1="5" y1="102" x2="395" y2="102" stroke="#eadfce" strokeWidth="1" />
          <line x1="5" y1="200" x2="395" y2="200" stroke="#eadfce" strokeWidth="1" />
          <line x1="5" y1="298" x2="395" y2="298" stroke="#eadfce" strokeWidth="1" />

          {/* Central 2x2 empty square mask */}
          <rect x="103" y="103" width="194" height="194" fill="#fbf7f0" stroke="#eadfce" strokeWidth="1" />
          <text
            x="200"
            y="200"
            fontFamily="'Cormorant Garamond', serif"
            fontSize="14"
            fontWeight="bold"
            fill="#a95e0c"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            Vedic Chart
          </text>

          {/* Render each sign cell */}
          {signCells.map((cell) => {
            const x = cell.col * 98 + 6
            const y = cell.row * 98 + 6
            const isLagna = cell.signIdx === lagnaSignIndex
            const occupants = signPlanets[cell.signIdx]

            return (
              <g key={cell.signIdx}>
                {/* Lagna marker indicator */}
                {isLagna && (
                  <>
                    <line x1={x + 2} y1={y + 2} x2={x + 30} y2={y + 30} stroke="#b0245f" strokeWidth="2" />
                    <text
                      x={x + 36}
                      y={y + 16}
                      fontFamily="'Inter', sans-serif"
                      fontSize="9"
                      fontWeight="bold"
                      fill="#b0245f"
                    >
                      ASC
                    </text>
                  </>
                )}

                {/* Planets inside cell */}
                <g transform={`translate(${x + 48}, ${y + (isLagna ? 50 : 44)})`}>
                  {occupants.map((p, idx) => {
                    const rowOffset = (idx - (occupants.length - 1) / 2) * 13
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

