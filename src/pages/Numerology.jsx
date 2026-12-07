import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { siteContent, digitData } from '../data/content'
import {
  calculateMulank,
  calculateBhagyank,
  calculateNaamAnk,
  calculateRashi,
} from '../utils/prediction'
import RouteTransition from '../components/common/RouteTransition'
import {
  Hash,
  Calendar,
  User,
  MessageCircle,
  AlertCircle,
  Sparkles,
  Grid,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react'

// Missing number classical Lo Shu interpretations
const missingNumberMeanings = {
  1: {
    en: 'Missing 1: May encounter occasional hesitation in expressing genuine feelings or individual authority.',
    hi: 'अंक 1 अनुपस्थित: कभी-कभी व्यक्तिगत विचारों की स्पष्ट अभिव्यक्ति अथवा नेतृत्व निर्णय में हिचकिचाहट।',
  },
  2: {
    en: 'Missing 2: Needs conscious cultivation of patience, emotional sensitivity, and intuitive trust.',
    hi: 'अंक 2 अनुपस्थित: भावनात्मक संवेदनशीलता, दूसरों की स्थिति समझने व धैर्य का विकास आवश्यक।',
  },
  3: {
    en: 'Missing 3: May struggle with self-doubt in creative endeavors or academic focus in early years.',
    hi: 'अंक 3 अनुपस्थित: रचनात्मक अभिव्यक्ति, आत्मविश्वास एवं ज्ञान विस्तार में निरंतर अभ्यास की आवश्यकता।',
  },
  4: {
    en: 'Missing 4: Tends to dislike rigid routines; benefits from building structured organizational discipline.',
    hi: 'अंक 4 अनुपस्थित: व्यवस्थित दिनचर्या एवं कार्यस्थलों पर व्यावहारिक अनुशासन अपनाने से लाभ।',
  },
  5: {
    en: 'Missing 5: Emotional balance and adaptability during rapid life changes require steady mindfulness.',
    hi: 'अंक 5 अनुपस्थित: जीवन के अप्रत्याशित परिवर्तनों में मानसिक संतुलन व स्थिरता बनाए रखना महत्वपूर्ण।',
  },
  6: {
    en: 'Missing 6: Balancing domestic responsibilities with personal freedom requires open communication.',
    hi: 'अंक 6 अनुपस्थित: पारिवारिक दायित्वों और व्यक्तिगत स्वतंत्रता में सामंजस्य स्थापित करने की आवश्यकता।',
  },
  7: {
    en: 'Missing 7: Cultivating spiritual depth, research discipline, and inner contentment brings fulfillment.',
    hi: 'अंक 7 अनुपस्थित: आत्म-चिंतन, एकाग्रता एवं आध्यात्मिक अभ्यास से गहन संतोष प्राप्त होता है।',
  },
  8: {
    en: 'Missing 8: Sound financial discipline and long-term planning must be practiced deliberately.',
    hi: 'अंक 8 अनुपस्थित: वित्तीय प्रबंधन, बचत एवं भौतिक संपदा के मामलों में अतिरिक्त सजगता आवश्यक।',
  },
  9: {
    en: 'Missing 9: Cultivating broader humanitarian empathy and concluding unfinished projects brings peace.',
    hi: 'अंक 9 अनुपस्थित: उदार दृष्टिकोण, क्षमाशीलता एवं आरंभ किए गए कार्यों को पूर्ण करने पर ध्यान दें।',
  },
}

export default function Numerology() {
  const { lang, t } = useLanguage()
  const { brand } = siteContent

  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const handleCalculate = (e) => {
    e.preventDefault()

    if (!name.trim()) {
      setError(lang === 'hi' ? 'कृपया अपना नाम दर्ज करें।' : 'Please enter your name.')
      return
    }
    if (!dob) {
      setError(lang === 'hi' ? 'कृपया अपनी जन्म तिथि दर्ज करें।' : 'Please enter your date of birth.')
      return
    }

    setError('')

    const mulank = calculateMulank(dob)
    const bhagyank = calculateBhagyank(dob)
    const naamAnk = calculateNaamAnk(name)
    const rashiKey = calculateRashi(name)

    // Build digit collection for Lo Shu grid
    // Include all digits of birth date + mulank + bhagyank
    const digitsOnly = dob.replace(/[^0-9]/g, '')
    const allDigits = (digitsOnly + mulank + bhagyank).split('').map(Number)

    // Frequency map of digits 1..9
    const counts = {}
    for (let i = 1; i <= 9; i++) counts[i] = 0
    allDigits.forEach((d) => {
      if (d >= 1 && d <= 9) counts[d] = (counts[d] || 0) + 1
    })

    // Identify missing numbers
    const missing = []
    for (let i = 1; i <= 9; i++) {
      if (counts[i] === 0) missing.push(i)
    }

    // Planes Analysis
    // Lo Shu traditional 3x3 layout:
    // [4, 9, 2] -> Mental Plane (4-9-2)
    // [3, 5, 7] -> Emotional Plane (3-5-7)
    // [8, 1, 6] -> Practical Plane (8-1-6)
    // Vertical:
    // [4, 3, 8] -> Thought Plane
    // [9, 5, 1] -> Will Plane
    // [2, 7, 6] -> Action Plane
    const planes = [
      { name: 'Mental Plane (4-9-2)', hi: 'मानसिक तल (4-9-2)', present: counts[4] > 0 && counts[9] > 0 && counts[2] > 0 },
      { name: 'Emotional Plane (3-5-7)', hi: 'भावनात्मक तल (3-5-7)', present: counts[3] > 0 && counts[5] > 0 && counts[7] > 0 },
      { name: 'Practical Plane (8-1-6)', hi: 'व्यावहारिक तल (8-1-6)', present: counts[8] > 0 && counts[1] > 0 && counts[6] > 0 },
      { name: 'Thought Plane (4-3-8)', hi: 'विचार तल (4-3-8)', present: counts[4] > 0 && counts[3] > 0 && counts[8] > 0 },
      { name: 'Will Plane (9-5-1)', hi: 'इच्छाशक्ति तल (9-5-1)', present: counts[9] > 0 && counts[5] > 0 && counts[1] > 0 },
      { name: 'Action Plane (2-7-6)', hi: 'कर्म तल (2-7-6)', present: counts[2] > 0 && counts[7] > 0 && counts[6] > 0 },
    ]

    setResult({
      rawName: name.trim(),
      rawDob: dob,
      mulank,
      mulankProfile: digitData[mulank],
      bhagyank,
      bhagyankProfile: digitData[bhagyank],
      naamAnk,
      naamAnkProfile: digitData[naamAnk],
      rashiKey,
      counts,
      missing,
      planes,
    })
  }

  const getWhatsAppNumerologyUrl = () => {
    if (!result) return brand.whatsappBaseUrl

    const msg =
      lang === 'hi'
        ? `नमस्ते अनुराग जी, मेरा नाम ${result.rawName} है। जन्म तिथि: ${result.rawDob}। मूलांक: ${result.mulank}, भाग्यांक: ${result.bhagyank}, नामांक: ${result.naamAnk}, नाम राशि: ${result.rashiKey}। मैं अपने संपूर्ण अंकशास्त्र एवं लो-शू ग्रिड सुधार परामर्श हेतु संपर्क कर रहा/रही हूँ।`
        : `Namaste Anurag ji, my name is ${result.rawName}. DOB: ${result.rawDob}. Mulank: ${result.mulank}, Bhagyank: ${result.bhagyank}, Name Number: ${result.naamAnk}, Name Rashi: ${result.rashiKey}. I would like to book a complete Numerology & Lo Shu Grid consultation.`

    return `${brand.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`
  }

  return (
    <RouteTransition>
      <div className="py-12 sm:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-light border border-border text-primary text-xs uppercase tracking-widest font-semibold mb-4">
              <Hash className="w-3.5 h-3.5 text-primary" />
              <span>{lang === 'hi' ? 'अंकशास्त्र एवं लो-शू ग्रिड' : 'Vedic & Chinese Numerology'}</span>
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-ink tracking-tight mb-4">
              {lang === 'hi' ? 'मूलांक, भाग्यांक एवं 3x3 ऊर्जा ग्रिड' : 'Numbers & Vibrational Energy Grid'}
            </h1>
            <p className="text-base sm:text-lg text-muted">
              {lang === 'hi'
                ? 'अपने नाम और जन्म तिथि से जाने अपने मूलांक, भाग्यांक, नामांक, अनुपस्थित अंक एवं जीवन तल।'
                : 'Calculate your core destiny numbers, examine your 3x3 Lo Shu grid, and identify missing vibrational frequencies.'}
            </p>
          </div>

          {/* Form Card */}
          <div className="card-clean p-6 sm:p-10 mb-12">
            <form onSubmit={handleCalculate} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-ink mb-1.5 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === 'hi' ? 'नाम (अंग्रेजी या हिन्दी)' : 'Name (English or Devanagari)'}</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (error) setError('')
                    }}
                    placeholder={lang === 'hi' ? 'उदा. अमित शर्मा' : 'e.g. Amit Sharma'}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream/50 text-ink text-sm focus:bg-surface focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-ink mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === 'hi' ? 'जन्म तिथि' : 'Date of Birth'}</span>
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => {
                      setDob(e.target.value)
                      if (error) setError('')
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream/50 text-ink text-sm focus:bg-surface focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="text-center pt-2">
                <button
                  type="submit"
                  className="btn-primary px-8 py-3.5 text-xs uppercase tracking-wider gap-2 cursor-pointer"
                >
                  <Hash className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'अंक विश्लेषण देखें' : 'Reveal Numerology Analysis'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Results Area */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-10"
              >
                
                {/* 1. Core Numbers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Mulank */}
                  <div className="card-clean p-6 border-t-4 border-t-primary">
                    <div className="flex items-baseline justify-between mb-2">
                      <span className="text-xs uppercase tracking-widest text-muted font-bold">
                        {lang === 'hi' ? 'मूलांक (Root Number)' : 'Mulank (Root Number)'}
                      </span>
                      <span className="font-mono text-3xl font-bold text-primary">
                        {result.mulank}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-ink mb-1">
                      {t(result.mulankProfile.archetype)}
                    </div>
                    <p className="text-xs text-muted leading-relaxed mb-4">
                      {t(result.mulankProfile.meaning)}
                    </p>
                    <div className="pt-3 border-t border-border text-[11px] text-ink/80 flex flex-col gap-1">
                      <span><strong>Key Strength:</strong> Natural initiative & core nature</span>
                      <span><strong>Caution:</strong> Avoid stubborn haste in decisions</span>
                    </div>
                  </div>

                  {/* Bhagyank */}
                  <div className="card-clean p-6 border-t-4 border-t-accent-violet">
                    <div className="flex items-baseline justify-between mb-2">
                      <span className="text-xs uppercase tracking-widest text-muted font-bold">
                        {lang === 'hi' ? 'भाग्यांक (Destiny Number)' : 'Bhagyank (Destiny)'}
                      </span>
                      <span className="font-mono text-3xl font-bold text-accent-violet">
                        {result.bhagyank}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-ink mb-1">
                      {t(result.bhagyankProfile.archetype)}
                    </div>
                    <p className="text-xs text-muted leading-relaxed mb-4">
                      {t(result.bhagyankProfile.meaning)}
                    </p>
                    <div className="pt-3 border-t border-border text-[11px] text-ink/80 flex flex-col gap-1">
                      <span><strong>Life Calling:</strong> Professional trajectory & evolution</span>
                      <span><strong>Caution:</strong> Maintain balance with colleagues</span>
                    </div>
                  </div>

                  {/* Naam-Ank */}
                  <div className="card-clean p-6 border-t-4 border-t-accent-rose">
                    <div className="flex items-baseline justify-between mb-2">
                      <span className="text-xs uppercase tracking-widest text-muted font-bold">
                        {lang === 'hi' ? 'नामांक (Name Number)' : 'Naam-Ank (Pythagorean)'}
                      </span>
                      <span className="font-mono text-3xl font-bold text-accent-rose">
                        {result.naamAnk}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-ink mb-1">
                      {t(result.naamAnkProfile.archetype)}
                    </div>
                    <p className="text-xs text-muted leading-relaxed mb-4">
                      {t(result.naamAnkProfile.meaning)}
                    </p>
                    <div className="pt-3 border-t border-border text-[11px] text-ink/80 flex flex-col gap-1">
                      <span><strong>Social Vibration:</strong> Public resonance & reputation</span>
                      <span><strong>Name Rashi:</strong> {result.rashiKey}</span>
                    </div>
                  </div>

                </div>

                {/* 2. Lo Shu Grid (3x3) & Missing Numbers */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  
                  {/* 3x3 Lo Shu Graphic */}
                  <div className="md:col-span-5 card-clean p-6 flex flex-col items-center">
                    <h3 className="font-serif text-xl font-bold text-ink mb-2">
                      {lang === 'hi' ? '3x3 लो-शू ऊर्जा ग्रिड' : '3x3 Lo Shu Grid Matrix'}
                    </h3>
                    <p className="text-[11px] text-muted mb-6 text-center">
                      Traditional layout: [4 9 2] / [3 5 7] / [8 1 6]
                    </p>

                    <div className="grid grid-cols-3 gap-2 w-full max-w-[280px] aspect-square">
                      {[4, 9, 2, 3, 5, 7, 8, 1, 6].map((cellNum) => {
                        const count = result.counts[cellNum] || 0
                        return (
                          <div
                            key={cellNum}
                            className={`flex flex-col items-center justify-center rounded-2xl border transition-all ${
                              count > 0
                                ? 'bg-gold-light/60 border-primary text-ink shadow-sm'
                                : 'bg-cream/40 border-border text-muted/30'
                            }`}
                          >
                            <span className="font-mono text-2xl font-bold">
                              {count > 0 ? String(cellNum).repeat(Math.min(3, count)) : '—'}
                            </span>
                            <span className="text-[9px] uppercase font-mono text-muted/70 mt-0.5">
                              #{cellNum}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Missing Numbers & Plane Analysis */}
                  <div className="md:col-span-7 space-y-6">
                    
                    {/* Missing Numbers */}
                    <div className="card-clean p-6">
                      <h4 className="font-serif text-lg font-bold text-ink mb-3 flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-primary" />
                        <span>{lang === 'hi' ? 'अनुपस्थित अंक एवं उनका प्रभाव' : 'Missing Numbers & Life Lessons'}</span>
                      </h4>

                      {result.missing.length > 0 ? (
                        <div className="space-y-2.5">
                          {result.missing.map((num) => (
                            <div key={num} className="p-3 rounded-xl bg-cream/40 border border-border text-xs">
                              <span className="font-mono font-bold text-primary mr-2">Number {num}:</span>
                              <span className="text-muted leading-relaxed">
                                {lang === 'hi' ? missingNumberMeanings[num].hi : missingNumberMeanings[num].en}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted">
                          All 9 numbers are present in your energy matrix, indicating rare multidimensional versatility.
                        </p>
                      )}
                    </div>

                    {/* Planes / Arrows Analysis */}
                    <div className="card-clean p-6">
                      <h4 className="font-serif text-lg font-bold text-ink mb-3 flex items-center gap-2">
                        <Grid className="w-4 h-4 text-accent-violet" />
                        <span>{lang === 'hi' ? 'जीवन तल एवं ऊर्जा प्रवाह' : 'Planes / Arrows of Strength'}</span>
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        {result.planes.map((p) => (
                          <div
                            key={p.name}
                            className={`p-2.5 rounded-xl border flex items-center justify-between ${
                              p.present
                                ? 'bg-green-50 border-green-200 text-green-900 font-semibold'
                                : 'bg-cream/40 border-border text-muted'
                            }`}
                          >
                            <span>{lang === 'hi' ? p.hi : p.name}</span>
                            <span className="text-[10px] uppercase font-mono">
                              {p.present ? 'Active' : 'Incomplete'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>

                {/* WhatsApp Action Button */}
                <div className="text-center pt-6">
                  <a
                    href={getWhatsAppNumerologyUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-8 py-4 text-xs uppercase tracking-wider gap-2 inline-flex"
                  >
                    <MessageCircle className="w-5 h-5 fill-white" />
                    <span>{lang === 'hi' ? 'अंक सुधार व नाम संतुलन हेतु व्हाट्सएप पर चर्चा करें' : 'Discuss Numerology & Name Correction on WhatsApp'}</span>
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

