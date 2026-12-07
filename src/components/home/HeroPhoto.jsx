import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ZodiacIcon } from '../common/ZodiacPlanetIcons'
import { Upload, Download, Sparkles } from 'lucide-react'

export default function HeroPhoto({ className = '' }) {
  const [imgError, setImgError] = useState(false)
  const [showEditHelper, setShowEditHelper] = useState(false)
  const [customCutoutUrl, setCustomCutoutUrl] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [editStatus, setEditStatus] = useState('')
  const [ringRadius, setRingRadius] = useState(225)

  useEffect(() => {
    const updateRadius = () => {
      if (window.innerWidth < 640) setRingRadius(138)
      else if (window.innerWidth < 768) setRingRadius(192)
      else setRingRadius(226)
    }
    updateRadius()
    window.addEventListener('resize', updateRadius)

    const checkHash = () => {
      setShowEditHelper(window.location.hash === '#edit')
    }
    checkHash()
    window.addEventListener('hashchange', checkHash)

    try {
      const saved = localStorage.getItem('anurag_cutout_png')
      if (saved) setCustomCutoutUrl(saved)
    } catch (e) {
      // Ignore
    }

    return () => {
      window.removeEventListener('resize', updateRadius)
      window.removeEventListener('hashchange', checkHash)
    }
  }, [])

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsProcessing(true)
    setEditStatus('Generating portrait PNG...')

    try {
      const img = new Image()
      const reader = new FileReader()
      reader.onload = (event) => {
        img.onload = () => {
          const canvas = document.createElement('canvas')
          canvas.width = 600
          canvas.height = 750
          const ctx = canvas.getContext('2d')
          const minDim = Math.min(img.width, img.height)
          const sx = (img.width - minDim) / 2
          const sy = Math.max(0, (img.height - minDim) * 0.15)
          ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, 600, 750)
          const pngUrl = canvas.toDataURL('image/png')
          setCustomCutoutUrl(pngUrl)
          try {
            localStorage.setItem('anurag_cutout_png', pngUrl)
          } catch (err) { }
          setIsProcessing(false)
          setEditStatus('Portrait ready! Saved locally.')
        }
        img.src = event.target.result
      }
      reader.readAsDataURL(file)
    } catch (err) {
      setIsProcessing(false)
      setEditStatus('Error processing photo.')
    }
  }

  const zodiacSigns = [
    'aries', 'taurus', 'gemini', 'cancer',
    'leo', 'virgo', 'libra', 'scorpio',
    'sagittarius', 'capricorn', 'aquarius', 'pisces',
  ]

  const activeSrc = customCutoutUrl || '/anurag-portrait.png'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col items-center justify-center ${className}`}
    >
      {/* Gentle 8px Floating Wrapper */}
      <div className="relative w-[250px] sm:w-[320px] md:w-[360px] h-[330px] sm:h-[420px] md:h-[460px] flex items-center justify-center animate-float-slow">
        {/* Large Rotating Thin Zodiac Ring Behind Composition */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[288px] sm:w-[396px] md:w-[464px] h-[288px] sm:h-[396px] md:h-[464px] rounded-full border border-dashed border-primary/35 animate-spin-slow will-change-transform pointer-events-none select-none -z-10"
          aria-hidden="true"
        >
          {zodiacSigns.map((sign, idx) => {
            const angle = (idx * 360) / 12
            return (
              <div
                key={sign}
                className="absolute text-primary bg-cream/95 p-1 rounded-full shadow-sm"
                style={{
                  top: '50%',
                  left: '50%',
                  marginTop: '-12px',
                  marginLeft: '-12px',
                  transform: `rotate(${angle}deg) translate(0, -${ringRadius}px) rotate(-${angle}deg)`,
                }}
              >
                <ZodiacIcon sign={sign} size={14} strokeWidth={1.8} />
              </div>
            )
          })}
        </div>

        {/* Accent Orbit Dots */}
        <div className="absolute inset-0 pointer-events-none -z-10" aria-hidden="true">
          <div className="absolute top-[14%] left-[4%] w-3 h-3 rounded-full bg-accent-rose shadow-md animate-pulse" />
          <div className="absolute top-[48%] right-[0%] w-2.5 h-2.5 rounded-full bg-decorative-saffron shadow-md animate-pulse" />
          <div className="absolute bottom-[16%] left-[0%] w-3.5 h-3.5 rounded-full bg-accent-violet shadow-md animate-pulse" />
        </div>

        {/* Clean Tall Editorial Arch Frame (No text overlay on photo) */}
        <div
          className="relative w-[224px] sm:w-[290px] md:w-[324px] h-[300px] sm:h-[388px] md:h-[430px] overflow-hidden shadow-photo border-2 border-white bg-surface ring-1 ring-border"
          style={{
            borderRadius: '999px 999px 28px 28px',
          }}
        >
          {!imgError ? (
            <img
              src={activeSrc}
              alt="Anurag Tiwari, Vedic astrologer and spiritual guide in Indore"
              width="324"
              height="430"
              loading="eager"
              decoding="async"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-cream">
              <span className="font-serif text-6xl font-bold text-primary">AT</span>
              <span className="text-xs uppercase tracking-widest text-muted mt-2 font-medium">
                Anurag Tiwari
              </span>
            </div>
          )}

          {/* Subtle Inner Frame */}
          <div
            className="absolute inset-2 border border-white/45 pointer-events-none"
            style={{ borderRadius: '999px 999px 22px 22px' }}
            aria-hidden="true"
          />
        </div>

        {/* Soft Ground Shadow Ellipse */}
        <div
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-48 sm:w-56 h-5 rounded-full bg-ink/15 blur-md pointer-events-none -z-10"
          aria-hidden="true"
        />
      </div>

      {/* Admin Photo Tool (Visible ONLY on #edit) */}
      {showEditHelper && (
        <div className="mt-8 p-4 bg-surface border border-dashed border-primary rounded-card shadow-soft max-w-sm text-center text-xs">
          <div className="flex items-center justify-center gap-1.5 text-primary font-bold mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Portrait Helper (#edit mode)</span>
          </div>
          <p className="text-[11px] text-muted mb-3">
            Upload portrait photo to preview a local PNG.
          </p>

          <label className="btn-primary px-4 py-2 text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Photo</span>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </label>

          {isProcessing && <p className="text-xs text-primary mt-2">Processing...</p>}
          {editStatus && <p className="text-[11px] text-muted mt-2">{editStatus}</p>}

          {customCutoutUrl && (
            <div className="mt-3 pt-3 border-t border-border">
              <a
                href={customCutoutUrl}
                download="anurag-portrait.png"
                className="btn-outline px-3 py-1.5 text-[11px] inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PNG</span>
              </a>
            </div>
          )}
        </div>
      )}
    </motion.div>
  )
}
