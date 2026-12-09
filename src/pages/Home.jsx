import React, { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { useBooking } from '../context/BookingContext'
import { siteContent } from '../data/content'
import HeroPhoto from '../components/home/HeroPhoto'
import LivePanchangStrip from '../components/home/LivePanchangStrip'
import SacredMantraCard from '../components/home/SacredMantraCard'
import BrochureSection from '../components/common/BrochureSection'
import HighlightsGallery from '../components/common/HighlightsGallery'
import RouteTransition from '../components/common/RouteTransition'
import SectionWave from '../components/common/SectionWave'
import {
  Orbit,
  Hash,
  Palette,
  Home as HomeIcon,
  Waves,
  Sun,
  CalendarClock,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Award,
  Users,
  Compass,
} from 'lucide-react'

// Icon mapping per service
const serviceIcons = {
  astrology: Orbit,
  numerology: Hash,
  color: Palette,
  vastu: HomeIcon,
  aura: Waves,
  energy: Sun,
  dasha: CalendarClock,
}

// Accent backgrounds per service
const serviceAccentGradients = [
  'bg-gradient-to-br from-amber-500/10 to-amber-700/20 text-amber-700',
  'bg-gradient-to-br from-teal-500/10 to-teal-700/20 text-teal-700',
  'bg-gradient-to-br from-pink-500/10 to-pink-700/20 text-pink-700',
  'bg-gradient-to-br from-emerald-500/10 to-emerald-700/20 text-emerald-700',
  'bg-gradient-to-br from-purple-500/10 to-purple-700/20 text-purple-700',
  'bg-gradient-to-br from-rose-500/10 to-rose-700/20 text-rose-700',
  'bg-gradient-to-br from-indigo-500/10 to-indigo-700/20 text-indigo-700',
]

function Counter({ value, suffix = '', duration = 2.0 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setCount(value)
      return
    }
    if (!isInView) return

    let frame = 0
    const totalFrames = Math.round(duration * 60)
    const timer = setInterval(() => {
      frame++
      const progress = frame / totalFrames
      const current = Math.round(value * (1 - (1 - progress) * (1 - progress)))
      setCount(current)
      if (frame >= totalFrames) {
        setCount(value)
        clearInterval(timer)
      }
    }, 1000 / 60)

    return () => clearInterval(timer)
  }, [isInView, value, duration])

  return (
    <span ref={ref} className="font-mono">
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function Home() {
  const { lang, t } = useLanguage()
  const { openBooking } = useBooking()
  const { hero, services, philosophy, experience, contact, brand, testimonials } = siteContent

  const whatsappMessage = encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते अनुराग जी, मैं परामर्श के लिए अपॉइंटमेंट बुक करना चाहता/चाहती हूँ।'
      : 'Namaste Anurag ji, I would like to book a consultation session with you.'
  )
  const bookUrl = `${brand.whatsappBaseUrl}?text=${whatsappMessage}`

  return (
    <RouteTransition>
      <div className="relative overflow-hidden">
        
        {/* ==================== 1. HERO SECTION ==================== */}
        <section className="relative pt-8 pb-12 sm:pt-14 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-8 items-center">
              
              {/* Photo on Mobile (First), Desktop Right */}
              <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
                <HeroPhoto />
              </div>

              {/* Text on Mobile (Second), Desktop Left */}
              <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
                
                {/* Tag */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-block mb-4"
                >
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-surface border border-border text-primary text-xs uppercase tracking-widest font-semibold shadow-soft">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span>{t(hero.tag)}</span>
                  </span>
                </motion.div>

                {/* Main Heading with second sentence gradient text */}
                <motion.h1
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-ink leading-[1.15] mb-6"
                >
                  <span>{t(hero.headingLine1)} </span>
                  <span className="bg-gradient-to-r from-[#f59e0b] via-[#b0245f] to-[#5b3ba8] bg-clip-text text-transparent font-medium block sm:inline">
                    {t(hero.headingLine2)}
                  </span>
                </motion.h1>

                {/* Intro */}
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-base sm:text-lg text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
                >
                  {t(hero.intro)}
                </motion.p>

                {/* Buttons: Book Consultation & Free Kundli */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
                >
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="btn-primary w-full sm:w-auto px-7 py-3.5 text-xs uppercase tracking-wider gap-2 text-center"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>{t(hero.btnBook)}</span>
                  </button>

                  <Link
                    to="/kundli"
                    className="btn-outline w-full sm:w-auto px-7 py-3.5 text-xs uppercase tracking-wider gap-2 text-center"
                  >
                    <Orbit className="w-4 h-4 text-primary" />
                    <span>{lang === 'hi' ? 'निःशुल्क जन्मकुंडली बनाएं' : 'Get Your Free Kundli'}</span>
                  </Link>
                </motion.div>

                {/* 3 Animated Counters */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="pt-6 border-t border-border grid grid-cols-3 gap-2 sm:gap-4 text-center lg:text-left"
                >
                  {hero.counters.map((c, idx) => (
                    <div key={idx}>
                      <div className="font-serif text-xl sm:text-3xl font-bold text-ink">
                        <Counter value={c.value} suffix={c.suffix} />
                      </div>
                      <div className="text-[10px] sm:text-xs text-muted uppercase tracking-wider font-medium mt-0.5 leading-tight">
                        {t(c.label)}
                      </div>
                    </div>
                  ))}
                </motion.div>

              </div>

            </div>
          </div>
        </section>

        {/* Live Vedic Panchang & Planetary Transit Strip */}
        <LivePanchangStrip />

        {/* Interactive Daily Sacred Mantra & 108-Bead Jap Counter */}
        <SacredMantraCard />

        {/* Section Divider Wave */}
        <SectionWave fill="#ffffff" />

        {/* ==================== 2. SERVICES PREVIEW ==================== */}
        <section className="py-14 sm:py-20 bg-surface relative">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cream border border-border text-primary text-xs uppercase tracking-widest font-semibold mb-3">
                <Orbit className="w-3.5 h-3.5" />
                <span>{t(services.badge)}</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-ink tracking-tight mb-3">
                {t(services.heading)}
              </h2>
              <p className="text-sm sm:text-base text-muted">
                {t(services.subheading)}
              </p>
            </div>

            {/* 7 Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.items.map((item, idx) => {
                const IconComp = Object.values(serviceIcons)[idx] || Orbit
                const accentGrad = serviceAccentGradients[idx] || serviceAccentGradients[0]

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -6 }}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect()
                      e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
                      e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
                    }}
                    className={`group relative overflow-hidden card-clean p-7 flex flex-col justify-between hover:border-primary/40 transition-colors ${
                      idx === 6 ? 'md:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    {/* Subtle Celestial Cursor-Reactive Spotlight */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background:
                          'radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(245, 158, 11, 0.12), rgba(176, 36, 95, 0.05) 50%, transparent 72%)',
                      }}
                      aria-hidden="true"
                    />
                    <div className="relative z-10">
                      {/* Icon */}
                      <div className="flex items-center justify-between mb-5">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${accentGrad}`}>
                          <IconComp className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-mono text-muted/60 font-semibold">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink mb-2">
                        {t(item.title)}
                      </h3>

                      <p className="text-sm text-muted leading-relaxed">
                        {t(item.desc)}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-border flex items-center justify-between">
                      <Link
                        to="/services"
                        className="text-xs font-semibold text-primary hover:text-primary-hover flex items-center gap-1"
                      >
                        <span>{lang === 'hi' ? 'विस्तार से जानें' : 'Learn More'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <div className="mt-12 text-center">
              <Link
                to="/services"
                className="btn-outline px-8 py-3.5 text-xs uppercase tracking-wider gap-2 inline-flex"
              >
                <span>
                  {lang === 'hi'
                    ? 'सभी 7 सेवाएं एवं परामर्श देखें'
                    : 'View All 7 Services & Modalities'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>
        </section>

        {/* ==================== 3. HOW IT WORKS (3 STEPS) ==================== */}
        <section className="py-14 sm:py-20 bg-cream border-t border-border relative">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-surface border border-border text-accent-violet text-xs uppercase tracking-widest font-semibold mb-3">
                <Compass className="w-3.5 h-3.5" />
                <span>{t(philosophy.badge)}</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-ink tracking-tight mb-3">
                {t(philosophy.heading)}
              </h2>
              <p className="text-sm sm:text-base text-muted">
                {t(philosophy.subheading)}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {philosophy.steps.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -5 }}
                  className="card-clean p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-full bg-accent-violet/10 text-accent-violet flex items-center justify-center font-serif text-xl font-bold mb-6">
                      {step.number}
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-ink mb-3">
                      {t(step.title)}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {t(step.desc)}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-border text-[11px] font-mono text-muted/60 uppercase tracking-widest">
                    {lang === 'hi' ? `चरण ${idx + 1} / 3` : `Step ${idx + 1} of 3`}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* ==================== 4. FEATURED BAND (DARK GRADIENT) ==================== */}
        <section className="py-14 sm:py-20 bg-gradient-to-br from-[#2a1747] to-[#1b1033] text-white relative">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              
              {/* Kundli Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="p-8 sm:p-10 rounded-card bg-white/[0.06] border border-white/15 hover:border-white/30 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-accent-rose/20 text-accent-rose flex items-center justify-center mb-5">
                    <Orbit className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
                    {lang === 'hi' ? 'सटीक वैदिक जन्मकुंडली' : 'Accurate Vedic Kundli'}
                  </h3>
                  <p className="text-sm text-[#e9defa] leading-relaxed mb-6 font-light">
                    {lang === 'hi'
                      ? 'नासा खगोलीय गणनाओं एवं लहिड़ी अयनांश पर आधारित संपूर्ण जन्मकुंडली, नवमांश, दशा, योग व गोचर विश्लेषण।'
                      : 'Astronomical planetary engine with Lahiri Ayanamsa, North/South Indian charts, 120-year Vimshottari dasha, and transits.'}
                  </p>
                </div>
                <Link
                  to="/kundli"
                  className="btn-primary w-full py-3.5 text-xs uppercase tracking-wider justify-center gap-2"
                >
                  <span>{lang === 'hi' ? 'कुंडली बनाएं (निःशुल्क)' : 'Calculate My Kundli (Free)'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>

              {/* Numerology Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="p-8 sm:p-10 rounded-card bg-white/[0.06] border border-white/15 hover:border-white/30 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-decorative-saffron/20 text-decorative-saffron flex items-center justify-center mb-5">
                    <Hash className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
                    {lang === 'hi' ? 'अंकशास्त्र एवं लो-शू ग्रिड' : 'Numerology & Lo Shu Grid'}
                  </h3>
                  <p className="text-sm text-[#e9defa] leading-relaxed mb-6 font-light">
                    {lang === 'hi'
                      ? 'मूलांक, भाग्यांक, नामांक, 3x3 लो-शू ऊर्जा ग्रिड तथा नाम अक्षर से राशि का त्वरित और वैज्ञानिक बोध।'
                      : 'Decode your Root, Destiny, and Pythagorean Name numbers, complete with the 3x3 Lo Shu energy grid and missing numbers.'}
                  </p>
                </div>
                <Link
                  to="/numerology"
                  className="w-full py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold inline-flex items-center justify-center gap-2 border border-white/30 bg-white/10 text-white hover:bg-white/20 transition-all"
                >
                  <span>{lang === 'hi' ? 'अंक विश्लेषण देखें' : 'Explore Numerology Tool'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ==================== 5. EXPERIENCE & COMMUNITY ==================== */}
        <section className="py-14 sm:py-20 bg-surface relative">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-light border border-border text-primary text-xs uppercase tracking-widest font-semibold mb-3">
                <Award className="w-3.5 h-3.5 text-primary" />
                <span>{t(experience.badge)}</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-ink tracking-tight mb-3">
                {t(experience.heading)}
              </h2>
              <p className="text-sm sm:text-base text-muted">
                {t(experience.subheading)}
              </p>
            </div>

            {/* Credential Chips */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10">
              {experience.credentials.map((cred, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  whileHover={{ y: -2 }}
                  className="px-5 py-2.5 rounded-full bg-cream border border-border text-ink text-xs sm:text-sm font-medium shadow-soft"
                >
                  {t(cred)}
                </motion.div>
              ))}
            </div>

            {/* Community Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-8 border-t border-border">
              {experience.communityBadges.map((badge, idx) => (
                <a
                  key={idx}
                  href={badge.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-clean p-6 flex flex-col justify-between group hover:border-primary transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono uppercase tracking-wider text-muted font-bold flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-primary" />
                        <span>{t(badge.platform)}</span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-gold-light text-primary text-xs font-mono font-bold">
                        {badge.followers}
                      </span>
                    </div>
                    <p className="text-xs text-muted leading-relaxed font-normal">
                      {t(badge.desc)}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs font-semibold text-primary">
                    <span>{lang === 'hi' ? 'प्रोफ़ाइल देखें' : 'Visit Profile'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              ))}
            </div>

          </div>
        </section>

        {/* ==================== 5.2. MEETUP & CONCLAVE HIGHLIGHTS ==================== */}
        <HighlightsGallery showAboutLink={true} />

        {/* ==================== 5.5. RESETYOURSOUL BROCHURE & PROGRAM ==================== */}
        <BrochureSection />

        {/* ==================== 6. TESTIMONIALS SECTION ==================== */}
        {/* Render ONLY if real verified testimonials exist in content.js.
            Per strict instructions: Ship empty with clear comment. DO NOT invent fake reviews, names or statistics. */}
        {testimonials && testimonials.length > 0 && (
          <section className="py-20 bg-cream border-t border-border">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
              {/* Testimonials content renders here when client provides authentic client feedback */}
            </div>
          </section>
        )}

        {/* ==================== 7. FINAL CTA CARD ==================== */}
        <section className="py-14 sm:py-20 bg-cream">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 sm:p-14 md:p-16 rounded-card bg-gradient-to-br from-[#2a1747] to-[#1b1033] text-white text-center shadow-soft-lg"
            >
              <span className="text-xs uppercase tracking-widest text-[#ecc17c] font-bold block mb-3">
                {t(brand.city)}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
                {t(contact.heading)}
              </h2>
              <p className="text-sm sm:text-base text-[#e9defa] max-w-xl mx-auto mb-10 leading-relaxed font-light">
                {t(contact.subheading)}
              </p>
              <button
                type="button"
                onClick={() => openBooking()}
                className="btn-primary px-8 py-4 text-sm uppercase tracking-wider inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>{t(contact.btnWhatsApp)}</span>
              </button>
            </motion.div>
          </div>
        </section>

      </div>
    </RouteTransition>
  )
}

