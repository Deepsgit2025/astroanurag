import React from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, #f43f5e 0%, #fb923c 17%, #facc15 34%, #34d399 52%, #38bdf8 70%, #6366f1 85%, #d946ef 100%)',
      }}
      className="fixed top-0 left-0 right-0 h-[3.5px] origin-left z-50 pointer-events-none"
      aria-hidden="true"
    />
  )
}
