import React, { useEffect, useRef } from 'react'

export default function AuroraBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const starCount = width < 640 ? 95 : 190
    const starPalette = ['#ffffff', '#fef08a', '#bae6fd', '#fde68a', '#e9d5ff']
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.7,
      alpha: 0.25 + Math.random() * 0.75,
      speed: 0.005 + Math.random() * 0.018,
      phase: Math.random() * Math.PI * 2,
      color: starPalette[Math.floor(Math.random() * starPalette.length)],
    }))

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize, { passive: true })

    let rafId
    let frame = 0

    const draw = () => {
      frame += 1
      ctx.clearRect(0, 0, width, height)

      for (const s of stars) {
        const twinkle = prefersReduced
          ? s.alpha
          : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(frame * s.speed + s.phase))
        ctx.globalAlpha = twinkle
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      window.removeEventListener('resize', handleResize)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10 select-none bg-[#030408]"
      aria-hidden="true"
    >
      {/* Subtle deep-space cosmic nebula glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 14%, rgba(245, 158, 11, 0.08), transparent 42%), radial-gradient(circle at 82% 24%, rgba(99, 102, 241, 0.10), transparent 45%), radial-gradient(circle at 50% 85%, rgba(45, 212, 191, 0.07), transparent 45%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  )
}
