import React, { useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'

export default function AuroraBackground() {
  const { scrollYProgress } = useScroll()

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 })

  useEffect(() => {
    if (prefersReduced) return
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) return

    const handleMove = (e) => {
      mouseX.set(e.clientX - 200)
      mouseY.set(e.clientY - 200)
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [prefersReduced, mouseX, mouseY])

  const saffronY = useTransform(scrollYProgress, [0, 0.4, 1], [0, 180, 420])
  const saffronX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 70, -40])
  const saffronScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 0.92])

  const kumkumY = useTransform(scrollYProgress, [0, 0.4, 1], [0, -110, -240])
  const kumkumX = useTransform(scrollYProgress, [0, 0.6, 1], [0, -80, 60])
  const kumkumScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 0.9, 1.15])

  if (prefersReduced) {
    return (
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden -z-10"
        style={{
          background:
            'radial-gradient(circle at 12% 15%, rgba(234, 88, 12, 0.14), transparent 45%), radial-gradient(circle at 86% 22%, rgba(245, 158, 11, 0.16), transparent 45%), radial-gradient(circle at 50% 82%, rgba(194, 65, 12, 0.12), transparent 50%)',
        }}
        aria-hidden="true"
      />
    )
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10 select-none"
      aria-hidden="true"
    >
      {/* Cursor-Reactive Sacred Bhagwa Glow (Desktop) */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="hidden md:block fixed top-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-[#ea580c]/14 via-[#f59e0b]/12 to-[#be123c]/10 blur-[95px]"
      />

      {/* Mobile Sacred Saffron & Haldi Animated Glow */}
      <motion.div
        animate={{ opacity: [0.75, 1, 0.75], scale: [1, 1.05, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="md:hidden absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(234, 88, 12, 0.18), transparent 48%), radial-gradient(circle at 82% 78%, rgba(245, 158, 11, 0.20), transparent 50%)',
        }}
      />

      {/* Sacred Bhagwa (Saffron) Orb */}
      <motion.div
        style={{ x: saffronX, y: saffronY, scale: saffronScale }}
        className="hidden md:block absolute top-[4%] -left-[8%] w-[540px] h-[540px] rounded-full bg-[#ea580c]/16 blur-[105px]"
      />

      {/* Marigold & Haldi Orb */}
      <motion.div
        style={{ x: kumkumX, y: kumkumY, scale: kumkumScale }}
        className="hidden md:block absolute top-[20%] -right-[8%] w-[560px] h-[560px] rounded-full bg-[#f59e0b]/18 blur-[110px]"
      />

      {/* Kumkum & Sandalwood Warmth */}
      <div className="hidden md:block absolute bottom-[8%] left-[12%] w-[520px] h-[520px] rounded-full bg-[#fb7185]/12 blur-[115px]" />
    </div>
  )
}
