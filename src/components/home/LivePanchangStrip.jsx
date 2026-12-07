import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { getLiveVedicSky } from '../../engine/liveSky'
import { Sun, Moon, Sparkles, Compass, ArrowRight, Calendar } from 'lucide-react'

export default function LivePanchangStrip() {
  const { lang } = useLanguage()
  const sky = useMemo(() => getLiveVedicSky(new Date()), [])

  const cards = [
    {
      icon: Calendar,
      accent: 'text-primary bg-primary/10',
      label: lang === 'hi' ? 'आज का वार एवं तिथि' : "Today's Vara & Tithi",
      value:
        lang === 'hi'
          ? `${sky.panchang.vara.hi} • ${sky.panchang.tithi.hi}`
          : `${sky.panchang.vara.en} • ${sky.panchang.tithi.name}`,
      sub:
        lang === 'hi'
          ? `${sky.panchang.tithi.paksha === 'Shukla' ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष'} • योग: ${sky.panchang.yoga}`
          : `${sky.panchang.tithi.paksha} Paksha • Yoga: ${sky.panchang.yoga}`,
    },
    {
      icon: Moon,
      accent: 'text-accent-violet bg-accent-violet/10',
      label: lang === 'hi' ? 'चंद्र राशि एवं नक्षत्र' : 'Moon Rashi & Nakshatra',
      value:
        lang === 'hi'
          ? `${sky.moonSign.hi} (${sky.moonSign.en})`
          : `${sky.moonSign.en} (${sky.moonDeg.toFixed(1)}°)`,
      sub:
        lang === 'hi'
          ? `नक्षत्र: ${sky.moonNakshatra.nakshatra.hi} (चरण ${sky.moonNakshatra.pada})`
          : `Nakshatra: ${sky.moonNakshatra.nakshatra.name} • Pada ${sky.moonNakshatra.pada}`,
    },
    {
      icon: Sun,
      accent: 'text-accent-rose bg-accent-rose/10',
      label: lang === 'hi' ? 'सूर्य एवं गुरु गोचर' : 'Sun & Jupiter Transit',
      value:
        lang === 'hi'
          ? `सूर्य: ${sky.sunSign.hi} • गुरु: ${sky.jupiterSign.hi}`
          : `Sun: ${sky.sunSign.en} • Jupiter: ${sky.jupiterSign.en}`,
      sub:
        lang === 'hi'
          ? `शनि गोचर: ${sky.saturnSign.hi} राशि`
          : `Saturn Transit: ${sky.saturnSign.en}`,
    },
    {
      icon: Compass,
      accent: 'text-accent-teal bg-accent-teal/10',
      label: lang === 'hi' ? 'लाहिड़ी अयनांश' : 'Lahiri Ayanamsa',
      value: `${sky.ayanamsa.toFixed(4)}°`,
      sub:
        lang === 'hi'
          ? 'नासा / द्रिक गणित लाइव गणना'
          : 'Live Ephemeris Calculation',
    },
  ]

  return (
    <section className="py-4 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="card-frosted p-5 sm:p-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-border/80">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-accent-teal animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-ink">
                {lang === 'hi'
                  ? 'लाइव वैदिक पंचांग एवं ग्रह गोचर (आज)'
                  : "Live Vedic Panchang & Planetary Transit (Today)"}
              </span>
            </div>
            <Link
              to="/kundli"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {lang === 'hi' ? 'अपनी जन्मकुंडली बनाएं' : 'Generate Your Full Kundli'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((c, idx) => {
              const Icon = c.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="p-4 rounded-2xl bg-cream/70 border border-border/80 flex items-start gap-3.5 transition-shadow hover:shadow-soft"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${c.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-1">
                      {c.label}
                    </div>
                    <div className="font-serif text-base font-bold text-ink truncate">
                      {c.value}
                    </div>
                    <div className="text-xs text-muted mt-0.5 truncate">{c.sub}</div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
