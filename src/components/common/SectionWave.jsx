import React from 'react'

export default function SectionWave({ fill = '#ffffff', flip = false, className = '' }) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="relative block w-full h-8 sm:h-12 text-current"
        style={{ color: fill }}
      >
        <path
          d="M0,0 C150,90 350,-40 500,45 C650,130 900,20 1200,50 L1200,120 L0,120 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  )
}

