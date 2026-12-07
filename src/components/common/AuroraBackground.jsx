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
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden -z-10"
        style={{
          background:
            'linear-gradient(135deg, rgba(254,205,211,0.52) 0%, rgba(254,215,170,0.48) 18%, rgba(254,240,138,0.46) 36%, rgba(167,243,208,0.48) 54%, rgba(186,230,253,0.52) 72%, rgba(199,210,254,0.52) 86%, rgba(245,208,254,0.52) 100%)',
        }}
      />
    )
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10 select-none"
      aria-hidden="true"
      style={{
        background:
          'linear-gradient(135deg, rgba(254,205,211,0.48) 0%, rgba(254,215,170,0.44) 18%, rgba(254,240,138,0.42) 36%, rgba(167,243,208,0.44) 54%, rgba(186,230,253,0.48) 72%, rgba(199,210,254,0.48) 86%, rgba(245,208,254,0.48) 100%)',
      }}
    >
      {/* Cursor-Reactive Rainbow Prism Aura (Desktop) */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          background:
            'conic-gradient(from 0deg, rgba(244,63,94,0.28), rgba(251,146,60,0.28), rgba(250,204,21,0.28), rgba(52,211,153,0.28), rgba(56,189,248,0.28), rgba(129,140,248,0.28), rgba(232,121,249,0.28), rgba(244,63,94,0.28))',
        }}
        className="hidden md:block fixed top-0 left-0 w-[440px] h-[440px] rounded-full blur-[95px]"
      />

      {/* Full-Spectrum Rainbow Wash for Mobile */}
      <div
        className="md:hidden absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 15% 15%, rgba(244,63,94,0.22), transparent 45%), radial-gradient(circle at 85% 22%, rgba(250,204,21,0.22), transparent 45%), radial-gradient(circle at 20% 58%, rgba(52,211,153,0.22), transparent 48%), radial-gradient(circle at 82% 82%, rgba(139,92,246,0.24), transparent 48%)',
        }}
      />

      {/* Rainbow Band 1: Rose & Coral */}
      <motion.div
        style={{ x: saffronX, y: saffronY, scale: saffronScale }}
        className="hidden md:block absolute top-[2%] -left-[8%] w-[560px] h-[560px] rounded-full bg-gradient-to-br from-[#fb7185]/35 to-[#fb923c]/32 blur-[105px]"
      />

      {/* Rainbow Band 2: Amber & Emerald */}
      <motion.div
        style={{ x: roseX, y: roseY, scale: roseScale }}
        className="hidden md:block absolute top-[18%] -right-[8%] w-[580px] h-[580px] rounded-full bg-gradient-to-br from-[#facc15]/32 to-[#34d399]/32 blur-[110px]"
      />

      {/* Rainbow Band 3: Sky & Indigo */}
      <motion.div
        style={{ x: violetX, y: violetY, scale: violetScale }}
        className="hidden md:block absolute top-[48%] left-[4%] w-[620px] h-[620px] rounded-full bg-gradient-to-br from-[#38bdf8]/32 to-[#818cf8]/32 blur-[115px]"
      />

      {/* Rainbow Band 4: Violet & Magenta */}
      <motion.div
        style={{ x: tealX, y: tealY, scale: tealScale }}
        className="hidden md:block absolute bottom-[6%] right-[4%] w-[560px] h-[560px] rounded-full bg-gradient-to-br from-[#a855f7]/32 to-[#ec4899]/30 blur-[105px]"
      />
    </div>
  )
}
