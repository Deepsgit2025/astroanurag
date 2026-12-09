import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, RotateCcw, ChevronRight, Calendar } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useBooking } from '../../context/BookingContext'

const DAILY_MANTRAS = [
  {
    deity: { en: 'Gayatri Mantra • Universal Wisdom', hi: 'गायत्री मंत्र • सद्बुद्धि एवं तेज' },
    sanskrit: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्',
    meaning: {
      en: 'We meditate upon the radiant divine light of Savitur; may it illuminate our intellect.',
      hi: 'हम उस परम तेजस्वी सविता देव का ध्यान करते हैं; वे हमारी बुद्धि को सन्मार्ग पर प्रेरित करें।',
    },
  },
  {
    deity: { en: 'Surya Mantra • Confidence & Vitality', hi: 'सूर्य मंत्र • आत्मबल एवं आरोग्य' },
    sanskrit: 'ॐ घृणि सूर्याय नमः',
    meaning: {
      en: 'Salutations to the radiant Sun, bestower of clarity, health, and inner strength.',
      hi: 'तेज, स्वास्थ्य और आत्मविश्वास के दाता भगवान सूर्य को नमस्कार।',
    },
  },
  {
    deity: { en: 'Guru (Brihaspati) • Grace & Prosperity', hi: 'बृहस्पति मंत्र • ज्ञान एवं समृद्धि' },
    sanskrit: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः',
    meaning: {
      en: 'Invoking Jupiter’s wisdom for righteous growth, abundance, and auspiciousness.',
      hi: 'सद्ज्ञान, शुभता और समृद्धि के लिए देवगुरु बृहस्पति का आवाहन।',
    },
  },
  {
    deity: { en: 'Mahamrityunjaya • Peace & Protection', hi: 'महामृत्युंजय मंत्र • शांति एवं रक्षा' },
    sanskrit: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्',
    meaning: {
      en: 'We worship the three-eyed Lord Shiva who nourishes and protects all beings.',
      hi: 'हम त्रिनेत्र भगवान शिव की आराधना करते हैं जो जीवन में शांति व संरक्षण देते हैं।',
    },
  },
]

export default function SacredMantraCard() {
  const { lang } = useLanguage()
  const { openBooking } = useBooking()
  const [index, setIndex] = useState(0)
  const [count, setCount] = useState(0)

  const current = DAILY_MANTRAS[index]

  const nextMantra = () => {
    setIndex((prev) => (prev + 1) % DAILY_MANTRAS.length)
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="card-clean p-5 sm:p-6 bg-gradient-to-r from-[#fff7ed] via-white to-[#ffedd5] border border-primary/25 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
      >
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-light border border-primary/25 text-primary text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{current.deity[lang]}</span>
          </div>
          <p className="font-serif text-lg sm:text-2xl font-bold text-ink leading-snug">
            {current.sanskrit}
          </p>
          <p className="text-xs sm:text-sm text-muted">{current.meaning[lang]}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setCount((c) => (c >= 108 ? 1 : c + 1))}
            className="btn-primary px-4 py-2.5 text-xs uppercase tracking-wider gap-2 cursor-pointer"
          >
            <span>
              {lang === 'hi' ? `जप गिनती: ${count} / 108` : `Chant Bead: ${count} / 108`}
            </span>
          </button>

          {count > 0 && (
            <button
              type="button"
              onClick={() => setCount(0)}
              aria-label="Reset jap counter"
              className="p-2.5 rounded-full bg-surface border border-border text-muted hover:text-primary transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={nextMantra}
            className="btn-outline px-4 py-2.5 text-xs uppercase tracking-wider gap-1 cursor-pointer"
          >
            <span>{lang === 'hi' ? 'अगला मंत्र' : 'Next Mantra'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() =>
              openBooking({
                topic: 'other',
                notes: lang === 'hi' ? 'व्यक्तिगत परामर्श एवं मंत्र मार्गदर्शन' : 'Personal Consultation & Mantra Guidance',
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#7c2d12] hover:bg-[#9a3412] text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-amber-200" />
            <span>{lang === 'hi' ? 'सत्र बुक करें' : 'Book Session'}</span>
          </button>
        </div>
      </motion.div>
    </section>
  )
}
