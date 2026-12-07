import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { siteContent } from '../data/content'
import { computeKundli } from '../engine/kundli'
import { citiesDirectory, searchPlacesWorldwide } from '../engine/places'
import NorthIndianChart from '../components/kundli/NorthIndianChart'
import SouthIndianChart from '../components/kundli/SouthIndianChart'
import GemstonePanel from '../components/kundli/GemstonePanel'
import RouteTransition from '../components/common/RouteTransition'
import {
  Orbit,
  Calendar,
  Clock,
  MapPin,
  User,
  Printer,
  MessageCircle,
  AlertCircle,
  Sparkles,
  Info,
  CheckCircle2,
  ChevronDown,
  Globe,
} from 'lucide-react'

export default function Kundli() {
  const { lang, t } = useLanguage()
  const { brand } = siteContent

  // Form State
  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [time, setTime] = useState('12:00')
  const [isTimeUnknown, setIsTimeUnknown] = useState(false)
  const [selectedCity, setSelectedCity] = useState(citiesDirectory[0]) // Indore
  const [citySearch, setCitySearch] = useState('')
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false)
  const [remoteCities, setRemoteCities] = useState([])
  const [isSearchingMap, setIsSearchingMap] = useState(false)
  const cityDropdownRef = useRef(null)
  const [useCustomLocation, setUseCustomLocation] = useState(false)
  const [customLat, setCustomLat] = useState('22.7196')
  const [customLon, setCustomLon] = useState('75.8577')
  const [customTz, setCustomTz] = useState('5.5')
  const [formError, setFormError] = useState('')

  // Chart & Result State
  const [kundliResult, setKundliResult] = useState(null)
  const [chartStyle, setChartStyle] = useState('north') // 'north' or 'south'
  const [activeTab, setActiveTab] = useState('charts') // 'charts', 'planets', 'yogas', 'dasha', 'predictions'

  // Close place dropdown on outside click
  useEffect(() => {
    const handleOutside = (e) => {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(e.target)) {
        setIsCityDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  // Debounced live worldwide map search via Open-Meteo + Photon OSM
  useEffect(() => {
    const q = citySearch.trim()
    if (!isCityDropdownOpen || q.length < 2) {
      setRemoteCities([])
      setIsSearchingMap(false)
      return
    }

    const controller = new AbortController()
    setIsSearchingMap(true)
    const timer = setTimeout(async () => {
      try {
        const results = await searchPlacesWorldwide(q, controller.signal)
        setRemoteCities(results)
      } catch (err) {
        if (err.name !== 'AbortError') setRemoteCities([])
      } finally {
        setIsSearchingMap(false)
      }
    }, 350)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [citySearch, isCityDropdownOpen])

  // Filter cities for autocomplete (including spelling aliases such as Visidha/Pvuisidha -> Vidisha)
  const qLower = citySearch.trim().toLowerCase()
  const filteredCities = citiesDirectory
    .filter((c) =>
      `${c.name} ${c.state} ${c.country} ${c.aliases || ''}`.toLowerCase().includes(qLower)
    )
    .sort((a, b) => {
      if (!qLower) return 0
      const aName = a.name.toLowerCase()
      const bName = b.name.toLowerCase()
      const aAlias = (a.aliases || '').toLowerCase()
      const bAlias = (b.aliases || '').toLowerCase()
      const aStarts = aName.startsWith(qLower) || aAlias.includes(qLower) ? 1 : 0
      const bStarts = bName.startsWith(qLower) || bAlias.includes(qLower) ? 1 : 0
      return bStarts - aStarts
    })

  const handleCalculate = (e) => {
    e.preventDefault()

    if (!name.trim()) {
      setFormError(lang === 'hi' ? 'कृपया अपना नाम दर्ज करें।' : 'Please enter your name.')
      return
    }
    if (!dob) {
      setFormError(lang === 'hi' ? 'कृपया अपनी जन्म तिथि दर्ज करें।' : 'Please enter your date of birth.')
      return
    }

    setFormError('')

    const lat = useCustomLocation ? parseFloat(customLat) || 22.7196 : selectedCity.lat
    const lon = useCustomLocation ? parseFloat(customLon) || 75.8577 : selectedCity.lon
    const tz = useCustomLocation ? parseFloat(customTz) || 5.5 : selectedCity.tz
    const place = useCustomLocation ? 'Custom Coordinates' : `${selectedCity.name}, ${selectedCity.country}`

    const result = computeKundli({
      name: name.trim(),
      dateOfBirth: dob,
      timeOfBirth: isTimeUnknown ? '12:00' : time,
      isTimeUnknown,
      latitude: lat,
      longitude: lon,
      timezoneOffset: tz,
      placeName: place,
    })

    setKundliResult(result)
  }

  const handlePrint = () => {
    window.print()
  }

  // Generate WhatsApp prefilled consultation link
  const getWhatsAppKundliUrl = () => {
    if (!kundliResult) return brand.whatsappBaseUrl

    const lagnaName = kundliResult.isTimeUnknown ? 'Time Unknown' : kundliResult.lagna.sign.en
    const moonSign = kundliResult.planetsMap.Moon.sign.en
    const moonNak = kundliResult.planetsMap.Moon.nakshatra.name
    const currentDasha = `${kundliResult.dasha.currentPeriod?.mahadasha || ''}/${kundliResult.dasha.currentPeriod?.antardasha || ''}`

    const msg =
      lang === 'hi'
        ? `नमस्ते अनुराग जी, मेरा नाम ${kundliResult.meta.name} है। जन्म तिथि: ${kundliResult.meta.dateOfBirth}, लग्न: ${lagnaName}, चंद्र राशि: ${moonSign}, नक्षत्र: ${moonNak}, दशा: ${currentDasha}। मैं इस जन्मकुंडली पर विस्तृत परामर्श सत्र बुक करना चाहता/चाहती हूँ।`
        : `Namaste Anurag ji, my name is ${kundliResult.meta.name}. DOB: ${kundliResult.meta.dateOfBirth}, Lagna: ${lagnaName}, Moon Sign: ${moonSign}, Nakshatra: ${moonNak}, Current Dasha: ${currentDasha}. I would like to book an in-depth chart consultation with you.`

    return `${brand.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`
  }

  return (
    <RouteTransition>
      <div className="py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 no-print">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-light border border-border text-primary text-xs uppercase tracking-widest font-semibold mb-4">
              <Orbit className="w-3.5 h-3.5 text-primary" />
              <span>{lang === 'hi' ? 'वैदिक जन्मकुंडली गणना' : 'Vedic Kundli Engine'}</span>
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-ink tracking-tight mb-4">
              {lang === 'hi' ? 'सटीक जन्मकुंडली एवं ग्रह विश्लेषण' : 'Comprehensive Vedic Birth Chart'}
            </h1>
            <p className="text-base sm:text-lg text-muted">
              {lang === 'hi'
                ? 'लहिड़ी (चित्रापक्ष) अयनांश, सम्पूर्ण ग्रह स्पष्ट, विंशोत्तरी दशा एवं शास्त्रीय पराशरी भविष्यकथन।'
                : 'Real-time ephemeris calculations, North/South Indian charts, Vimshottari timeline and Parashari interpretations.'}
            </p>
          </div>

          {/* Input Form Card */}
          <div className="card-clean p-6 sm:p-10 mb-12 no-print">
            <form onSubmit={handleCalculate} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                
                {/* Name */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-ink mb-1.5 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === 'hi' ? 'नाम' : 'Full Name'}</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'hi' ? 'उदा. अनुराग' : 'e.g. Rahul Sharma'}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream/50 text-ink focus:bg-surface focus:border-primary transition-colors text-sm"
                  />
                </div>

                {/* Date of Birth */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-ink mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === 'hi' ? 'जन्म तिथि' : 'Date of Birth'}</span>
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream/50 text-ink focus:bg-surface focus:border-primary transition-colors text-sm"
                  />
                </div>

                {/* Time of Birth */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-ink mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === 'hi' ? 'जन्म समय (24 घंटे)' : 'Time of Birth (24h)'}</span>
                  </label>
                  <input
                    type="time"
                    disabled={isTimeUnknown}
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl border border-border text-sm transition-colors ${
                      isTimeUnknown
                        ? 'bg-cream text-muted/50 cursor-not-allowed'
                        : 'bg-cream/50 text-ink focus:bg-surface focus:border-primary'
                    }`}
                  />
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      id="time-unknown"
                      checked={isTimeUnknown}
                      onChange={(e) => setIsTimeUnknown(e.target.checked)}
                      className="rounded border-border text-primary focus:ring-primary"
                    />
                    <label htmlFor="time-unknown" className="text-[11px] text-muted select-none cursor-pointer">
                      {lang === 'hi' ? 'सटीक समय ज्ञात नहीं है' : "I don't know exact time"}
                    </label>
                  </div>
                </div>

                {/* Place of Birth */}
                <div className="relative" ref={cityDropdownRef}>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-ink mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === 'hi' ? 'जन्म स्थान (संपूर्ण विश्व)' : 'Place of Birth (Global Search)'}</span>
                  </label>

                  <div
                    onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream/50 text-ink text-sm flex items-center justify-between cursor-pointer"
                  >
                    <span className="truncate">
                      {selectedCity.name}
                      {selectedCity.state ? `, ${selectedCity.state}` : ''}, {selectedCity.country}
                    </span>
                    <ChevronDown className="w-4 h-4 text-muted shrink-0" />
                  </div>

                  {/* Dropdown search (Local Directory + Live Global Map Search) */}
                  {isCityDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 z-30 mt-1 max-h-72 overflow-y-auto bg-surface border border-border rounded-xl shadow-lg p-2">
                      <input
                        type="text"
                        placeholder={
                          lang === 'hi'
                            ? 'कोई भी शहर, कस्बा या गांव खोजें (जैसे विदिशा)...'
                            : 'Search any city, town or village (e.g. Vidisha)...'
                        }
                        value={citySearch}
                        onChange={(e) => setCitySearch(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-border mb-2 focus:outline-none focus:ring-2 focus:ring-primary"
                        autoFocus
                      />

                      {filteredCities.length > 0 && (
                        <div className="mb-2">
                          <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted">
                            {lang === 'hi' ? 'त्वरित शहर सूची' : 'Quick Directory'}
                          </div>
                          <div className="space-y-0.5">
                            {filteredCities.slice(0, 20).map((c) => (
                              <div
                                key={`${c.name}-${c.state}-${c.country}`}
                                onClick={() => {
                                  setSelectedCity(c)
                                  setCitySearch('')
                                  setIsCityDropdownOpen(false)
                                }}
                                className="px-3 py-1.5 rounded-lg text-xs hover:bg-gold-light cursor-pointer text-ink flex items-center justify-between gap-2"
                              >
                                <span className="font-medium truncate">
                                  {c.name}{c.state ? `, ${c.state}` : ''}
                                </span>
                                <span className="text-[10px] text-muted shrink-0">
                                  {c.country} (UTC {c.tz >= 0 ? `+${c.tz}` : c.tz})
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {citySearch.trim().length >= 2 && (
                        <div className="pt-2 border-t border-border">
                          <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                            <Globe className="w-3 h-3" />
                            <span>
                              {isSearchingMap
                                ? lang === 'hi'
                                  ? 'विश्व मानचित्र पर खोजा जा रहा है...'
                                  : 'Searching global map...'
                                : lang === 'hi'
                                ? 'विश्व मानचित्र परिणाम'
                                : 'Global Map Results'}
                            </span>
                          </div>
                          {remoteCities.length > 0 ? (
                            <div className="space-y-0.5 mt-1">
                              {remoteCities.map((rc, i) => (
                                <div
                                  key={`remote-${i}-${rc.lat}-${rc.lon}`}
                                  onClick={() => {
                                    setSelectedCity(rc)
                                    setCitySearch('')
                                    setIsCityDropdownOpen(false)
                                  }}
                                  className="px-3 py-1.5 rounded-lg text-xs hover:bg-gold-light cursor-pointer text-ink flex flex-col"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-semibold truncate">{rc.name}</span>
                                    <span className="text-[10px] text-muted shrink-0">
                                      UTC {rc.tz >= 0 ? `+${rc.tz}` : rc.tz}
                                    </span>
                                  </div>
                                  <span className="text-[10px] text-muted truncate">
                                    {rc.displayLabel}
                                  </span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            !isSearchingMap && (
                              <p className="px-3 py-1.5 text-[11px] text-muted">
                                {lang === 'hi' ? 'कोई अतिरिक्त स्थान नहीं मिला।' : 'No additional map results.'}
                              </p>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted font-mono">
                    <span>
                      {selectedCity.lat.toFixed(2)}°N, {selectedCity.lon.toFixed(2)}°E • UTC{' '}
                      {selectedCity.tz >= 0 ? `+${selectedCity.tz}` : selectedCity.tz}
                    </span>
                  </div>

                  {selectedCity.country !== 'India' && (
                    <p className="text-[10px] text-accent-rose mt-0.5">
                      {lang === 'hi' ? 'नोट: विदेशी स्थानों हेतु जन्म समय का UTC अंतर जांचें।' : 'Note: Confirm historical DST/UTC offset at birth.'}
                    </p>
                  )}
                </div>

              </div>

              {/* Error Message */}
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border">
                <div className="text-[11px] text-muted flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-primary" />
                  <span>
                    {isTimeUnknown
                      ? (lang === 'hi' ? 'समय अज्ञात होने पर चंद्र राशि व पंचांग की गणना होगी।' : 'Sun/Moon based charts calculated when time is unknown.')
                      : (lang === 'hi' ? 'सटीक जन्म समय से लग्न व सभी 12 भावों की गणना होगी।' : 'Exact birth time calculates Lagna and all 12 houses.')}
                  </span>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full sm:w-auto px-8 py-3 text-xs uppercase tracking-wider gap-2 cursor-pointer"
                >
                  <Orbit className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'जन्मकुंडली गणना करें' : 'Compute Vedic Chart'}</span>
                </button>
              </div>

            </form>
          </div>

          {/* RESULTS DISPLAY AREA */}
          <AnimatePresence>
            {kundliResult && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-12 print-area"
              >
                
                {/* 1. Summary Bar & Print/Share Actions */}
                <div className="card-clean p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-surface border-2 border-primary/20">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-primary block">
                      Vedic Astro Profile
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
                      {kundliResult.meta.name}
                    </h2>
                    <p className="text-xs text-muted mt-1">
                      {kundliResult.meta.dateOfBirth} • {kundliResult.meta.timeOfBirth} • {kundliResult.meta.placeName}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 no-print">
                    <button
                      onClick={handlePrint}
                      className="btn-outline px-4 py-2 text-xs uppercase tracking-wider gap-1.5 cursor-pointer"
                      title="Print or Save PDF"
                    >
                      <Printer className="w-4 h-4" />
                      <span>PDF / Print</span>
                    </button>

                    <a
                      href={getWhatsAppKundliUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary px-5 py-2 text-xs uppercase tracking-wider gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span>{lang === 'hi' ? 'अनुराग जी से चर्चा करें' : 'Discuss with Anurag ji'}</span>
                    </a>
                  </div>
                </div>

                {/* 2. Panchang & Core Identity Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                  <div className="card-clean p-4 text-center">
                    <span className="text-[10px] uppercase tracking-widest text-muted block font-semibold">
                      {lang === 'hi' ? 'लग्न' : 'Ascendant'}
                    </span>
                    <span className="font-serif text-lg font-bold text-primary mt-1 block">
                      {kundliResult.isTimeUnknown ? 'N/A' : t(kundliResult.lagna.sign)}
                    </span>
                    <span className="text-[10px] text-muted">
                      {kundliResult.isTimeUnknown ? 'Time required' : `${kundliResult.lagna.degreeInSign.toFixed(2)}°`}
                    </span>
                  </div>

                  <div className="card-clean p-4 text-center">
                    <span className="text-[10px] uppercase tracking-widest text-muted block font-semibold">
                      {lang === 'hi' ? 'चंद्र राशि' : 'Moon Sign'}
                    </span>
                    <span className="font-serif text-lg font-bold text-accent-violet mt-1 block">
                      {t(kundliResult.planetsMap.Moon.sign)}
                    </span>
                    <span className="text-[10px] text-muted">
                      {kundliResult.planetsMap.Moon.degreeInSign.toFixed(2)}°
                    </span>
                  </div>

                  <div className="card-clean p-4 text-center">
                    <span className="text-[10px] uppercase tracking-widest text-muted block font-semibold">
                      {lang === 'hi' ? 'नक्षत्र एवं पद' : 'Nakshatra & Pada'}
                    </span>
                    <span className="font-serif text-lg font-bold text-ink mt-1 block">
                      {kundliResult.planetsMap.Moon.nakshatra.name}
                    </span>
                    <span className="text-[10px] text-muted">
                      Pada {kundliResult.planetsMap.Moon.pada} (Lord: {kundliResult.planetsMap.Moon.nakshatra.lord})
                    </span>
                  </div>

                  <div className="card-clean p-4 text-center">
                    <span className="text-[10px] uppercase tracking-widest text-muted block font-semibold">
                      {lang === 'hi' ? 'तिथि' : 'Tithi'}
                    </span>
                    <span className="font-serif text-lg font-bold text-ink mt-1 block truncate">
                      {kundliResult.panchang.tithi.name}
                    </span>
                    <span className="text-[10px] text-muted">
                      {kundliResult.panchang.tithi.paksha} Paksha
                    </span>
                  </div>

                  <div className="card-clean p-4 text-center">
                    <span className="text-[10px] uppercase tracking-widest text-muted block font-semibold">
                      {lang === 'hi' ? 'वार' : 'Weekday'}
                    </span>
                    <span className="font-serif text-lg font-bold text-ink mt-1 block">
                      {t(kundliResult.panchang.vara)}
                    </span>
                    <span className="text-[10px] text-muted">
                      Lord: {kundliResult.panchang.vara.lord}
                    </span>
                  </div>

                  <div className="card-clean p-4 text-center">
                    <span className="text-[10px] uppercase tracking-widest text-muted block font-semibold">
                      {lang === 'hi' ? 'योग' : 'Yoga'}
                    </span>
                    <span className="font-serif text-lg font-bold text-ink mt-1 block truncate">
                      {kundliResult.panchang.yoga}
                    </span>
                    <span className="text-[10px] text-muted">
                      Auspicious Blend
                    </span>
                  </div>
                </div>

                {/* 3. Navigation Tabs */}
                <div className="flex flex-wrap gap-2 border-b border-border pb-3 no-print">
                  {[
                    { id: 'charts', label: lang === 'hi' ? 'कुंडली आरेख (Charts)' : 'Charts (D1 & D9)' },
                    { id: 'planets', label: lang === 'hi' ? 'ग्रह स्पष्ट तालिका' : 'Planets Table' },
                    { id: 'dasha', label: lang === 'hi' ? 'विंशोत्तरी दशा' : 'Vimshottari Dasha' },
                    { id: 'yogas', label: lang === 'hi' ? 'योग एवं दोष' : 'Yogas & Doshas' },
                    { id: 'predictions', label: lang === 'hi' ? 'फलकथन एवं उपाय' : 'Predictions & Remedies' },
                    { id: 'gemstones', label: lang === 'hi' ? 'रत्न सुझाव (Gemstones)' : 'Gemstone Panel' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-surface border border-border text-ink hover:border-primary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* TAB 1: CHARTS */}
                {(activeTab === 'charts' || true) && (
                  <div className={activeTab !== 'charts' ? 'hidden print:block' : 'block'}>
                    <div className="flex items-center justify-between mb-4 no-print">
                      <h3 className="font-serif text-2xl font-bold text-ink">
                        {lang === 'hi' ? 'जन्म एवं नवमांश कुंडली' : 'Birth (D1) & Navamsa (D9) Charts'}
                      </h3>

                      {/* North / South Style Toggle */}
                      <div className="flex items-center gap-1.5 p-1 bg-surface border border-border rounded-full text-xs">
                        <button
                          onClick={() => setChartStyle('north')}
                          className={`px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                            chartStyle === 'north' ? 'bg-primary text-white' : 'text-muted'
                          }`}
                        >
                          North Indian
                        </button>
                        <button
                          onClick={() => setChartStyle('south')}
                          className={`px-3 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                            chartStyle === 'south' ? 'bg-primary text-white' : 'text-muted'
                          }`}
                        >
                          South Indian
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {chartStyle === 'north' ? (
                        <>
                          <NorthIndianChart
                            lagnaSignIndex={kundliResult.lagna.signIndex}
                            planets={kundliResult.planets}
                            title="Lagna Chart (D1 - Birth)"
                            subtitle={lang === 'hi' ? 'लग्न चक्र (शरीर एवं व्यक्तित्व)' : 'Root physical & psychological blueprint'}
                          />
                          <NorthIndianChart
                            lagnaSignIndex={kundliResult.planetsMap.Moon.navamsa.signIndex ?? 0}
                            planets={kundliResult.planets.map(p => ({ ...p, house: ((p.navamsa.signIndex - (kundliResult.planetsMap.Moon.navamsa.signIndex ?? 0) + 12) % 12) + 1 }))}
                            title="Navamsa Chart (D9 - Soul)"
                            subtitle={lang === 'hi' ? 'नवमांश चक्र (आंतरिक शक्ति व दांपत्य)' : 'Inner spiritual fruit & relational strength'}
                          />
                        </>
                      ) : (
                        <>
                          <SouthIndianChart
                            lagnaSignIndex={kundliResult.lagna.signIndex}
                            planets={kundliResult.planets}
                            title="Lagna Chart (South Indian)"
                            subtitle="Fixed-sign astrological diagram"
                          />
                          <SouthIndianChart
                            lagnaSignIndex={kundliResult.planetsMap.Moon.navamsa.signIndex ?? 0}
                            planets={kundliResult.planets.map(p => ({ ...p, signIndex: p.navamsa.signIndex ?? 0 }))}
                            title="Navamsa Chart (South Indian)"
                            subtitle="D9 Soul diagram"
                          />
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 2: PLANETS TABLE */}
                {(activeTab === 'planets') && (
                  <div className="card-clean p-6 overflow-x-auto">
                    <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                      {lang === 'hi' ? 'विस्तृत ग्रह स्थिति तालिका' : 'Planetary Positions & Dignity Table'}
                    </h3>
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-border bg-cream/60 text-muted uppercase tracking-wider font-semibold">
                          <th className="p-3">Planet</th>
                          <th className="p-3">Sign</th>
                          <th className="p-3">Degree</th>
                          <th className="p-3">House</th>
                          <th className="p-3">Nakshatra & Pada</th>
                          <th className="p-3">Dignity</th>
                          <th className="p-3">State</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {kundliResult.planets.map((p) => (
                          <tr key={p.key} className="hover:bg-cream/40 transition-colors">
                            <td className="p-3 font-semibold text-ink flex items-center gap-1.5">
                              <span>{t(p.name)}</span>
                            </td>
                            <td className="p-3 text-ink">{t(p.sign)}</td>
                            <td className="p-3 font-mono">{p.degreeInSign.toFixed(2)}°</td>
                            <td className="p-3 font-bold text-primary">{p.house}</td>
                            <td className="p-3 text-muted">
                              {p.nakshatra.name} (Pada {p.pada})
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                p.dignity === 'Exalted'
                                  ? 'bg-green-100 text-green-800'
                                  : p.dignity === 'Debilitated'
                                  ? 'bg-red-100 text-red-800'
                                  : p.dignity === 'Own Sign'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-cream text-muted'
                              }`}>
                                {p.dignity}
                              </span>
                            </td>
                            <td className="p-3 text-muted">
                              {p.isRetrograde ? (
                                <span className="text-accent-rose font-bold">Retrograde (वक्र)</span>
                              ) : (
                                'Direct (मार्गी)'
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* TAB 3: VIMSHOTTARI DASHA */}
                {(activeTab === 'dasha') && (
                  <div className="card-clean p-6 sm:p-8 space-y-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-border">
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-ink">
                          {lang === 'hi' ? 'विंशोत्तरी महादशा एवं अंतर्दशा कालक्रम' : 'Vimshottari Dasha Timeline (120 Years)'}
                        </h3>
                        <p className="text-xs text-muted mt-0.5">
                          {lang === 'hi' ? 'जन्म नक्षत्र स्वामी से आरंभ होकर 120 वर्षीय ग्रह दशा चक्र।' : 'Calculated proportionally from natal Moon nakshatra balance at birth.'}
                        </p>
                      </div>

                      {/* Current highlighted period badge */}
                      <div className="p-3 rounded-2xl bg-gold-light border border-primary/30 text-xs">
                        <span className="text-[10px] uppercase tracking-wider text-primary font-bold block">
                          Current Running Period
                        </span>
                        <span className="font-serif text-lg font-bold text-ink">
                          {kundliResult.dasha.currentPeriod?.mahadasha} - {kundliResult.dasha.currentPeriod?.antardasha}
                        </span>
                        <span className="text-[11px] text-muted block">
                          Until {kundliResult.dasha.currentPeriod?.endDate?.toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* Timeline items */}
                    <div className="space-y-4">
                      {kundliResult.dasha.mahadashas.map((md, idx) => (
                        <div
                          key={md.lord}
                          className={`p-4 rounded-2xl border transition-colors ${
                            md.isCurrent
                              ? 'bg-gold-light/40 border-primary/40 shadow-sm'
                              : 'bg-surface border-border'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                              <span>{md.lord} Mahadasha</span>
                              {md.isCurrent && (
                                <span className="px-2 py-0.5 rounded-full bg-primary text-white text-[10px] font-mono uppercase tracking-wider">
                                  Active
                                </span>
                              )}
                            </span>
                            <span className="text-xs text-muted font-mono">
                              {md.startDate.toLocaleDateString()} – {md.endDate.toLocaleDateString()}
                            </span>
                          </div>

                          {/* Antardashas row */}
                          <div className="grid grid-cols-3 sm:grid-cols-9 gap-1 text-center pt-2">
                            {md.antardashas.map((ad) => (
                              <div
                                key={ad.lord}
                                className={`p-1.5 rounded-lg text-[10px] ${
                                  ad.isCurrent && md.isCurrent
                                    ? 'bg-primary text-white font-bold'
                                    : 'bg-cream text-muted'
                                }`}
                              >
                                <div>{ad.lord.slice(0, 3)}</div>
                                <div className="text-[9px] opacity-75">{ad.endDate.getFullYear()}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 4: YOGAS & DOSHAS */}
                {(activeTab === 'yogas') && (
                  <div className="space-y-8">
                    
                    {/* Yogas Card */}
                    <div className="card-clean p-6 sm:p-8">
                      <h3 className="font-serif text-2xl font-bold text-ink mb-6 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <span>{lang === 'hi' ? 'कुंडली में उपस्थित शुभ योग' : 'Auspicious Classical Yogas Formed'}</span>
                      </h3>

                      {kundliResult.yogas.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {kundliResult.yogas.map((y) => (
                            <div key={y.key} className="p-4 rounded-2xl bg-cream/40 border border-border">
                              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-green-100 text-green-800 font-bold">
                                {y.status}
                              </span>
                              <h4 className="font-serif text-xl font-bold text-ink mt-2">
                                {t(y.name)}
                              </h4>
                              <p className="text-xs text-muted mt-1 leading-relaxed">
                                {t(y.description)}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted">
                          Standard harmonious planetary configurations without major compound yogas.
                        </p>
                      )}
                    </div>

                    {/* Doshas & Remedies Card */}
                    <div className="card-clean p-6 sm:p-8">
                      <h3 className="font-serif text-2xl font-bold text-ink mb-6">
                        {lang === 'hi' ? 'दोष विश्लेषण एवं पारंपरिक शमन' : 'Dosha Evaluation & Balanced Remedies'}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {kundliResult.doshas.map((d) => (
                          <div key={d.key} className="p-5 rounded-2xl bg-surface border border-border">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-serif text-lg font-bold text-ink">
                                {t(d.name)}
                              </h4>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                d.present
                                  ? 'bg-amber-100 text-amber-800'
                                  : d.cancelled
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-green-100 text-green-800'
                              }`}>
                                {d.status}
                              </span>
                            </div>

                            <p className="text-xs text-muted leading-relaxed mb-3">
                              {t(d.description)}
                            </p>

                            {d.remedy && (
                              <div className="p-3 rounded-xl bg-gold-light/40 border border-border text-[11px] text-ink">
                                <strong>{lang === 'hi' ? 'सुझाया गया उपाय:' : 'Recommended Harmony:'}</strong>{' '}
                                {t(d.remedy)}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sade Sati Card */}
                    <div className="card-clean p-6 sm:p-8 bg-cream/40">
                      <h4 className="font-serif text-xl font-bold text-ink mb-2">
                        {lang === 'hi' ? 'शनि साढ़ेसाती एवं वर्तमान गोचर प्रभाव' : 'Saturn Sade Sati & Transits Today'}
                      </h4>
                      <p className="text-xs text-muted mb-4">
                        {t(kundliResult.transits.sadeSati.description)}
                      </p>
                      <div className="text-xs text-ink font-semibold">
                        Phase: {kundliResult.transits.sadeSati.phase}
                      </div>
                    </div>

                  </div>
                )}

                {/* TAB 5: PREDICTIONS & REMEDIES */}
                {(activeTab === 'predictions') && (
                  <div className="space-y-8">
                    
                    {/* Parashari Guidance Blocks */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="card-clean p-6">
                        <span className="text-[10px] uppercase tracking-widest text-primary font-bold block mb-1">
                          Ascendant Signature
                        </span>
                        <h4 className="font-serif text-xl font-bold text-ink mb-2">
                          {t(kundliResult.predictions.lagnaProfile.title)}
                        </h4>
                        <p className="text-xs text-muted leading-relaxed">
                          {t(kundliResult.predictions.lagnaProfile.nature)}
                        </p>
                      </div>

                      <div className="card-clean p-6">
                        <span className="text-[10px] uppercase tracking-widest text-accent-violet font-bold block mb-1">
                          Moon Mental Nature
                        </span>
                        <h4 className="font-serif text-xl font-bold text-ink mb-2">
                          {t(kundliResult.predictions.moonProfile.title)}
                        </h4>
                        <p className="text-xs text-muted leading-relaxed">
                          {t(kundliResult.predictions.moonProfile.nature)}
                        </p>
                      </div>
                    </div>

                    {/* Life Areas */}
                    <div className="card-clean p-6 sm:p-8">
                      <h3 className="font-serif text-2xl font-bold text-ink mb-6">
                        {lang === 'hi' ? 'प्रमुख जीवन आयाम विश्लेषण' : 'Life Spheres & Potentials'}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {kundliResult.predictions.lifeAreas.map((area) => (
                          <div key={area.key} className="p-4 rounded-2xl bg-cream/30 border border-border">
                            <h4 className="font-serif text-lg font-bold text-ink mb-1.5">
                              {t(area.title)}
                            </h4>
                            <p className="text-xs text-muted leading-relaxed">
                              {t(area.guidance)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Next 12 Months Outlook */}
                    <div className="card-clean p-6 sm:p-8 bg-gold-light/20 border border-primary/20">
                      <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-1">
                        Upcoming Cycle Outlook
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-ink mb-2">
                        {lang === 'hi' ? 'आगामी 12 महीनों का ग्रह संकेत' : 'Next 12 Months Astrological Outlook'}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink/80 leading-relaxed font-normal mb-4">
                        {t(kundliResult.predictions.dashaForecast.next12Months)}
                      </p>
                      <p className="text-xs text-muted italic">
                        {t(kundliResult.predictions.dashaForecast.current)}
                      </p>
                    </div>

                    {/* Planetary Remedies Block */}
                    <div className="card-clean p-6 sm:p-8">
                      <h3 className="font-serif text-2xl font-bold text-ink mb-6">
                        {lang === 'hi' ? 'व्यक्तिगत ग्रह शांति एवं ऊर्जा संतुलन उपाय' : 'Personalized Planetary Remedies'}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div className="p-4 rounded-xl bg-cream/40 border border-border">
                          <strong className="block text-ink uppercase tracking-wider text-[11px] mb-1">
                            {lang === 'hi' ? 'दैनिक मंत्र साधना' : 'Daily Mantra'}
                          </strong>
                          <span className="text-primary font-semibold">
                            {t(kundliResult.predictions.remedies.mantra)}
                          </span>
                        </div>
                        <div className="p-4 rounded-xl bg-cream/40 border border-border">
                          <strong className="block text-ink uppercase tracking-wider text-[11px] mb-1">
                            {lang === 'hi' ? 'शुभ दिन व रंग' : 'Auspicious Day & Color'}
                          </strong>
                          <span className="text-ink">
                            {t(kundliResult.predictions.remedies.day)} • {t(kundliResult.predictions.remedies.color)}
                          </span>
                        </div>
                        <div className="p-4 rounded-xl bg-cream/40 border border-border sm:col-span-2">
                          <strong className="block text-ink uppercase tracking-wider text-[11px] mb-1">
                            {lang === 'hi' ? 'दान एवं सेवा' : 'Charitable Service'}
                          </strong>
                          <span className="text-muted">
                            {t(kundliResult.predictions.remedies.charity)}
                          </span>
                        </div>
                        <div className="p-4 rounded-xl bg-surface border border-primary/30 sm:col-span-2">
                          <strong className="block text-primary uppercase tracking-wider text-[11px] mb-1">
                            {lang === 'hi' ? 'रत्न विचार एवं सावधानी' : 'Gemstone Guideline'}
                          </strong>
                          <span className="text-xs text-ink/90 font-medium">
                            {t(kundliResult.predictions.remedies.gemstoneAdvice)}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                )}

                {/* TAB 6: GEMSTONE (RATNA) SUGGESTION PANEL */}
                {(activeTab === 'gemstones') && (
                  <GemstonePanel kundliResult={kundliResult} />
                )}

                {/* Visible Safety & Method Note */}
                <div className="p-6 rounded-2xl bg-cream border border-border text-xs text-muted space-y-2">
                  <div className="flex items-center gap-2 text-ink font-bold">
                    <Info className="w-4 h-4 text-primary" />
                    <span>Calculation Method & Ethical Standard</span>
                  </div>
                  <p className="leading-relaxed">
                    {kundliResult.meta.calculationMethod}. Planetary coordinates computed using astronomical ephemeris standards.
                  </p>
                  <p className="leading-relaxed italic">
                    {lang === 'hi'
                      ? 'पारंपरिक वैदिक ज्योतिष केवल सांकेतिक जीवन-दिशा प्रदान करता है, कोई अटल घोषणा नहीं। स्वास्थ्य, विधिक अथवा वित्तीय मामलों में संबंधित विशेषज्ञों का मार्गदर्शन अनिवार्य है।'
                      : 'Traditional Jyotish offers energetic indications, not fatalistic outcomes. It does not replace medical, legal, or financial professional counsel.'}
                  </p>
                </div>

                {/* Final Booking WhatsApp Banner */}
                <div className="text-center pt-6 no-print space-y-2.5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold uppercase tracking-wider">
                      {lang === 'hi' ? 'प्रथम चैट निःशुल्क • First Chat Free' : 'First Chat Free with Pt. Anurag Tiwari'}
                    </span>
                  </div>
                  <a
                    href={getWhatsAppKundliUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-8 py-4 text-xs uppercase tracking-wider gap-2 inline-flex"
                  >
                    <MessageCircle className="w-5 h-5 fill-white" />
                    <span>{lang === 'hi' ? 'पहली निःशुल्क चैट शुरू करें / परामर्श बुक करें' : 'Start First Free Chat / Book Full Chart Consultation'}</span>
                  </a>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </RouteTransition>
  )
}

