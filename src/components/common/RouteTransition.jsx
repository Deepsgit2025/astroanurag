import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import Logo from './Logo'

export default function RouteTransition({ children }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className="relative">
      {/* Sacred Kesariya Orange & Kumkum Curtain Wipe (Visible on Phone & Desktop) */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#ea580c] via-[#c2410c] to-[#be123c] pointer-events-none"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'top' }}
      >
        <div className="p-4 sm:p-5 rounded-full bg-white/20 backdrop-blur-md shadow-2xl border border-amber-200/40">
          <Logo showWordmark={false} size="large" variant="dark" />
        </div>
      </motion.div>

      {/* Smooth Mobile-Visible Page Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -14, scale: 0.99 }}
        transition={{ duration: 0.44, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}
