import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { useBooking } from '../../context/BookingContext'
import { siteContent } from '../../data/content'
import Logo from '../common/Logo'
import { Menu, X, ArrowUpRight, Languages } from 'lucide-react'

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage()
  const { openBooking } = useBooking()
  const { nav, brand } = siteContent
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { label: t(nav.home), path: '/' },
    { label: t(nav.about), path: '/about' },
    { label: t(nav.services), path: '/services' },
    { label: t(nav.kundli), path: '/kundli' },
    { label: t(nav.numerology), path: '/numerology' },
    { label: t(nav.contact), path: '/contact' },
  ]

  const whatsappMessage = encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते अनुराग जी, मैं परामर्श के लिए अपॉइंटमेंट लेना चाहता/चाहती हूँ।'
      : 'Namaste Anurag ji, I would like to book an appointment for a consultation.'
  )
  const bookUrl = `${brand.whatsappBaseUrl}?text=${whatsappMessage}`

  return (
    <header className="sticky top-0 left-0 right-0 z-40 bg-cream/95 backdrop-blur-md border-b border-border shadow-soft transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* Bespoke Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center shrink-0"
          aria-label="Anurag Tiwari Home"
        >
          <Logo size="default" />
        </Link>

        {/* Desktop Navigation Links with Gliding Active Pill */}
        <nav
          className="hidden lg:flex items-center gap-1 bg-white/85 border border-border rounded-full px-1.5 py-1 shadow-soft"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors ${
                  isActive ? 'text-white' : 'text-ink/80 hover:text-primary'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-ink shadow-sm -z-0"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Right Action Cluster: Language Switcher + Book Now */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <button
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-border bg-surface text-ink hover:border-primary hover:text-primary transition-colors shadow-soft"
            aria-label="Switch site language"
            title={lang === 'en' ? 'हिन्दी में बदलें' : 'Switch to English'}
          >
            <Languages className="w-3.5 h-3.5 text-primary" />
            <span className={lang === 'en' ? 'font-hindi' : 'font-sans'}>
              {t(nav.toggleLang)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => openBooking()}
            className="btn-primary px-4 py-2 text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <span>{t(nav.bookNow)}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger & Language Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleLang}
            className="px-3 py-1.5 rounded-full text-xs font-semibold border border-border bg-surface text-ink hover:border-primary transition-colors"
            aria-label="Toggle language"
          >
            {t(nav.toggleLang)}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-ink hover:text-primary rounded-xl border border-border bg-surface focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Slide-down Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-cream/98 backdrop-blur-lg border-b border-border shadow-soft-md"
          >
            <nav className="flex flex-col space-y-2 px-6 py-5" aria-label="Mobile navigation">
              {navLinks.map((link, idx) => {
                const isActive = location.pathname === link.path
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-colors ${
                        isActive
                          ? 'bg-ink text-white'
                          : 'text-ink/85 hover:bg-surface hover:text-primary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                )
              })}
              <div className="pt-4 mt-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    openBooking()
                  }}
                  className="btn-primary w-full py-3 text-xs uppercase tracking-wider justify-center"
                >
                  <span>{t(nav.bookNow)}</span>
                  <ArrowUpRight className="w-4 h-4 ml-1.5" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
