import React, { useEffect, useRef } from 'react'

const SPRINKLE_COLORS = [
  '#f43f5e', // Rose
  '#fb923c', // Orange
  '#facc15', // Yellow/Gold
  '#34d399', // Emerald
  '#38bdf8', // Sky Blue
  '#818cf8', // Indigo
  '#e879f9', // Violet/Magenta
]

export default function CursorSprinkles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (prefersReduced || isCoarsePointer) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize, { passive: true })

    const particles = []
    let lastSpawn = 0

    const spawnParticles = (x, y, count = 3, speedMult = 1) => {
      for (let i = 0; i < count; i++) {
        if (particles.length > 90) particles.shift()
        const angle = Math.random() * Math.PI * 2
        const speed = (0.4 + Math.random() * 1.4) * speedMult
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          size: 2.2 + Math.random() * 3.8,
          alpha: 0.9,
          decay: 0.016 + Math.random() * 0.018,
          rotation: Math.random() * Math.PI,
          rotSpeed: (Math.random() - 0.5) * 0.1,
          color: SPRINKLE_COLORS[Math.floor(Math.random() * SPRINKLE_COLORS.length)],
          isStar: Math.random() > 0.35,
        })
      }
    }

    const handleMouseMove = (e) => {
      const now = performance.now()
      if (now - lastSpawn < 18) return
      lastSpawn = now
      spawnParticles(e.clientX, e.clientY, 2, 1)
    }

    const handleClick = (e) => {
      spawnParticles(e.clientX, e.clientY, 10, 1.8)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('click', handleClick, { passive: true })

    let rafId = 0
    const drawFourPointStar = (p) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      ctx.globalAlpha = Math.max(0, p.alpha)
      ctx.fillStyle = p.color

      const outer = p.size
      const inner = p.size * 0.32
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outer : inner
        const a = (i * Math.PI) / 4
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r)
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r)
      }
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.015 // subtle float/gravity
        p.rotation += p.rotSpeed
        p.alpha -= p.decay

        if (p.alpha <= 0) {
          particles.splice(i, 1)
          continue
        }

        if (p.isStar) {
          drawFourPointStar(p)
        } else {
          ctx.save()
          ctx.globalAlpha = Math.max(0, p.alpha * 0.85)
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('click', handleClick)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 hidden md:block no-print"
    />
  )
}
