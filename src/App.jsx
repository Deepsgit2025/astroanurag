import React, { Suspense, lazy } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { LanguageProvider } from './context/LanguageContext'
import { BookingProvider } from './context/BookingContext'
import BookingModal from './components/common/BookingModal'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import AuroraBackground from './components/common/AuroraBackground'
import ScrollProgressBar from './components/common/ScrollProgressBar'
import FloatingWhatsApp from './components/common/FloatingWhatsApp'
import AstroAIAgent from './components/common/AstroAIAgent'
import CursorSprinkles from './components/common/CursorSprinkles'

// Code-split pages via React.lazy
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const Kundli = lazy(() => import('./pages/Kundli'))
const Numerology = lazy(() => import('./pages/Numerology'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteFallback() {
  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-3" />
      <span className="text-xs uppercase tracking-widest text-muted font-semibold">
        Loading
      </span>
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/kundli" element={<Kundli />} />
        <Route path="/numerology" element={<Numerology />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <BookingProvider>
        <div className="min-h-screen bg-cream text-ink flex flex-col relative overflow-x-hidden selection:bg-gold-light selection:text-ink">
        {/* Top Scroll Indicator */}
        <ScrollProgressBar />

        {/* Cursor Starlight Sprinkles */}
        <CursorSprinkles />

        {/* Ambient Blurred Aurora Orbs */}
        <AuroraBackground />

        {/* Primary Sticky Header */}
        <Navbar />

        {/* Main Content View with Animated Route Transitions */}
        <main className="flex-1">
          <Suspense fallback={<RouteFallback />}>
            <AnimatedRoutes />
          </Suspense>
        </main>

        {/* Site Footer */}
        <Footer />

        {/* Floating AI Website & Astrology Agent (Tara AI) */}
        <AstroAIAgent />

        {/* Floating Quick WhatsApp Action */}
        <FloatingWhatsApp />

        {/* Global Consultation Booking Modal */}
        <BookingModal />
      </div>
      </BookingProvider>
    </LanguageProvider>
  )
}
