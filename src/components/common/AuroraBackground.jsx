import React, { useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'

export default function AuroraBackground() {
  const { scrollYProgress } = useScroll()

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Cursor-reactive ambient glow on desktop (keeps normal browser cursor)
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

  // Scroll-driven transforms for the 4 celestial orbs
  const saffronY = useTransform(scrollYProgress, [0, 0.4, 1], [0, 200, 450])
  const saffronX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 80, -40])
  const saffronScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.25, 0.9])

  const roseY = useTransform(scrollYProgress, [0, 0.4, 1], [0, -120, -280])
  const roseX = useTransform(scrollYProgress, [0, 0.6, 1], [0, -90, 70])
  const roseScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 0.85, 1.2])

  const violetY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 320, 600])
  const violetX = useTransform(scrollYProgress, [0, 0.5, 1], [0, -120, 100])
  const violetScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.3, 1])

  const tealY = useTransform(scrollYProgress, [0, 0.5, 1], [0, -200, 350])
  const tealX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 110, -80])
  const tealScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.15, 1.1])

  if (prefersReduced) {
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 opacity-40">
        <div className="absolute top-[10%] left-[-5%] w-[480px] h-[480px] rounded-full bg-[#B07D3A]/18 blur-[90px]" />
        <div className="absolute top-[25%] right-[-5%] w-[520px] h-[520px] rounded-full bg-[#45223B]/14 blur-[100px]" />
        <div className="absolute top-[55%] left-[10%] w-[500px] h-[500px] rounded-full bg-[#16173A]/15 blur-[100px]" />
        <div className="absolute bottom-[5%] right-[10%] w-[460px] h-[460px] rounded-full bg-[#2A4E63]/16 blur-[90px]" />
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10 select-none opacity-55"
      aria-hidden="true"
    >
      {/* Cursor-Reactive Celestial Aura (Desktop) */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="hidden md:block fixed top-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-[#B07D3A]/18 via-[#45223B]/12 to-[#2A4E63]/18 blur-[90px]"
      />

      {/* Lightweight static gradient for mobile performance */}
      <div className="md:hidden absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(176,125,58,0.14),transparent_45%),radial-gradient(circle_at_85%_75%,rgba(42,78,99,0.14),transparent_50%)]" />

      {/* Antique Gold Orb */}
      <motion.div
        style={{ x: saffronX, y: saffronY, scale: saffronScale }}
        className="hidden md:block absolute top-[5%] -left-[10%] w-[540px] h-[540px] rounded-full bg-[#B07D3A]/20 blur-[100px]"
      />

      {/* Deep Plum Orb */}
      <motion.div
        style={{ x: roseX, y: roseY, scale: roseScale }}
        className="hidden md:block absolute top-[22%] -right-[10%] w-[580px] h-[580px] rounded-full bg-[#45223B]/16 blur-[110px]"
      />

      {/* Midnight Indigo Orb */}
      <motion.div
        style={{ x: violetX, y: violetY, scale: violetScale }}
        className="hidden md:block absolute top-[50%] left-[5%] w-[620px] h-[620px] rounded-full bg-[#16173A]/16 blur-[120px]"
      />

      {/* Celestial Teal Orb */}
      <motion.div
        style={{ x: tealX, y: tealY, scale: tealScale }}
        className="hidden md:block absolute bottom-[10%] right-[5%] w-[520px] h-[520px] rounded-full bg-[#2A4E63]/18 blur-[100px]"
      />
    </div>
  )
}
