import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'

export default function Logo({ showWordmark = true, size = 'default', variant = 'light', className = '' }) {
  const { lang } = useLanguage()
  const isSmall = size === 'small'
  const isLarge = size === 'large'
  const isDark = variant === 'dark'

  const emblemSize = isSmall ? 38 : isLarge ? 58 : 44

  return (
    <div className={`flex items-center gap-3 group select-none ${className}`}>
      {/* Sacred Geometry Vedic Mandala & Crescent-Sun Emblem */}
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{ width: emblemSize, height: emblemSize }}
      >
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="vedicGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="50%" stopColor="#b0245f" />
              <stop offset="100%" stopColor="#5b3ba8" />
            </linearGradient>
            <linearGradient id="vedicCoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#a95e0c" />
            </linearGradient>
          </defs>

          {/* Outer 12-Spoke Nakshatra / Aditya Ring */}
          <g className="animate-spin-slow origin-center">
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="url(#vedicGoldGrad)"
              strokeWidth="1.2"
              strokeDasharray="3 4"
              opacity="0.65"
            />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 60 60)`}>
                <line
                  x1="60"
                  y1="4"
                  x2="60"
                  y2="12"
                  stroke="url(#vedicGoldGrad)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx="60" cy="16" r="1.4" fill="#9a5b0f" opacity="0.75" />
              </g>
            ))}
          </g>

          {/* Primary Mandala Circle */}
          <motion.circle
            cx="60"
            cy="60"
            r="39"
            stroke="url(#vedicGoldGrad)"
            strokeWidth="2.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />

          {/* Sacred 8-Pointed Ashtadala Geometry */}
          <rect
            x="35"
            y="35"
            width="50"
            height="50"
            rx="3"
            stroke="url(#vedicGoldGrad)"
            strokeWidth="1.25"
            opacity="0.45"
          />
          <rect
            x="35"
            y="35"
            width="50"
            height="50"
            rx="3"
            stroke="url(#vedicGoldGrad)"
            strokeWidth="1.25"
            opacity="0.45"
            transform="rotate(45 60 60)"
          />

          {/* Inner Crescent Moon */}
          <path
            d="M 67 39 A 21 21 0 1 0 79 73 A 17 17 0 0 1 67 39 Z"
            fill="url(#vedicGoldGrad)"
            opacity="0.92"
          />

          {/* Radiant Surya Bindu */}
          <circle cx="63" cy="57" r="7.5" fill="url(#vedicCoreGrad)" />
          <circle cx="63" cy="57" r="3" fill="#ffffff" opacity="0.85" />
        </svg>
      </div>

      {/* Wordmark and Subtitle */}
      {showWordmark && (
        <div className="flex flex-col min-w-0">
          <span
            className={`font-serif text-lg sm:text-2xl font-bold tracking-tight transition-colors leading-none truncate ${
              isDark
                ? 'text-white group-hover:text-decorative-saffron'
                : 'text-ink group-hover:text-primary'
            }`}
          >
            {lang === 'hi' ? 'अनुराग तिवारी' : 'Anurag Tiwari'}
          </span>
          <span
            className={`text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.14em] uppercase font-semibold mt-1 truncate ${
              isDark ? 'text-dark-lilac/80' : 'text-muted'
            }`}
          >
            {lang === 'hi'
              ? 'वैदिक ज्योतिष • ऊर्जा विज्ञान'
              : 'Vedic Astrology • Energy Science'}
          </span>
        </div>
      )}
    </div>
  )
}
