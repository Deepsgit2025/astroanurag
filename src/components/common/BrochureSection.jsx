import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { useBooking } from '../../context/BookingContext'
import {
  Sparkles,
  Heart,
  Waves,
  Sun,
  Download,
  ExternalLink,
  CheckCircle2,
  Phone,
  MessageCircle,
} from 'lucide-react'

const PILLARS = [
  {
    icon: Sun,
    accent: 'bg-amber-500/10 text-amber-700',
    title: { en: 'Inner Child Healing', hi: 'इनर चाइल्ड हीलिंग' },
    desc: {
      en: 'Revisiting your values and morals and asking yourself what you need right now to feel safe, loved, and supported.',
      hi: 'अपने मूल्यों और भावनाओं को समझकर भीतर से सुरक्षित, स्नेहपूर्ण और संतुलित महसूस करना।',
    },
  },
  {
    icon: Heart,
    accent: 'bg-rose-500/10 text-rose-700',
    title: { en: 'Self Love', hi: 'आत्म-प्रेम (Self Love)' },
    desc: {
      en: 'Cultivating deep appreciation for oneself through actions that support physical, psychological, and spiritual growth.',
      hi: 'शारीरिक, मानसिक और आध्यात्मिक विकास को पोषित करने वाली सकारात्मक जीवनशैली व आत्म-सम्मान।',
    },
  },
  {
    icon: Waves,
    accent: 'bg-violet-500/10 text-violet-700',
    title: { en: 'Chakra Alignment', hi: 'चक्र संरेखण (Chakra Alignment)' },
    desc: {
      en: "Balancing the body's seven main energy centers—from root to crown—to promote emotional, physical, and mental well-being.",
      hi: 'मूलाधार से सहस्रार तक सातों मुख्य चक्रों का संतुलन — भावनात्मक, शारीरिक और मानसिक स्वास्थ्य हेतु।',
    },
  },
]

const SESSION_PLAN = [
  { en: 'Power of Subconscious Mind', hi: 'अवचेतन मन की शक्ति' },
  { en: 'Goal Setting & Achieving', hi: 'लक्ष्य निर्धारण एवं सिद्धि' },
  { en: 'Phobia Removal', hi: 'भय एवं फोबिया निवारण' },
  { en: 'Trance Meditation', hi: 'ट्रांस ध्यान साधना' },
  { en: 'Negativity Removal', hi: 'नकारात्मकता का निष्कासन' },
  { en: 'Celebrating Failure', hi: 'असफलता से सीख व उत्सव' },
  { en: 'Inner Child Healing', hi: 'इनर चाइल्ड हीलिंग' },
  { en: 'Breathing Patterns', hi: 'प्राणायाम एवं श्वास तकनीक' },
  { en: 'DNA Reimprinting', hi: 'डीएनए री-इंप्रिंटिंग' },
  { en: 'Power of Belief & Changing It', hi: 'विश्वास की शक्ति एवं परिवर्तन' },
  { en: 'Negative Belief System Release', hi: 'नकारात्मक धारणाओं से मुक्ति' },
  { en: 'Self Love & Acceptance', hi: 'आत्म-प्रेम एवं स्वीकृति' },
  { en: 'Advanced Law of Attraction', hi: 'उन्नत आकर्षण का नियम' },
]

export default function BrochureSection() {
  const { lang } = useLanguage()
  const { openBooking } = useBooking()

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <span className="badge-pill mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>
              {lang === 'hi'
                ? 'रीसेटयोरसोल एवं योग धारा • ब्रोशर'
                : 'ResetYourSoul & Yog Dhara • Program Brochure'}
            </span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-ink tracking-tight mb-4">
            {lang === 'hi'
              ? 'सेल्फ़ ट्रांसफ़ॉर्मेशन प्रोग्राम'
              : 'Explore Yourself: Self Transformation Program'}
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            {lang === 'hi'
              ? 'दैनिक जीवन की चुनौतियों से उबरकर खुशहाल, सकारात्मक और ऊर्जावान जीवन जीने के लिए डिज़ाइन किया गया समग्र प्रशिक्षण कार्यक्रम — जिसमें सिद्धांत, अभ्यास, माइंड टेक्निक्स, हिप्नोथेरेपी, NLP और ध्यान का संगम है।'
              : 'A life-transformational program covering day-to-day challenges through a powerful blend of theories, practical exercises, mind techniques, hypnotherapy, NLP, and meditation—unlocking happiness, peace, health, wealth, relationships, career, and spirituality.'}
          </p>
        </motion.div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="card-clean p-6 sm:p-7 flex flex-col justify-between bg-cream/40"
              >
                <div>
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-4 ${pillar.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink mb-2">
                    {lang === 'hi' ? pillar.title.hi : pillar.title.en}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {lang === 'hi' ? pillar.desc.hi : pillar.desc.en}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* 13-Module Session Plan + Brochure PDF Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5 }}
          className="card-clean p-6 sm:p-10 bg-gradient-to-br from-cream/70 via-white to-gold-light/50"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Session Plan Grid */}
            <div className="lg:col-span-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink mb-2">
                {lang === 'hi' ? 'संपूर्ण सत्र योजना (13 मॉड्यूल)' : 'Complete Session Plan (13 Modules)'}
              </h3>
              <p className="text-xs sm:text-sm text-muted mb-6">
                {lang === 'hi'
                  ? 'ऊर्जा प्रवाह, ऑरा क्लीनिंग, चक्र संतुलन, NLP और ध्यान के व्यावहारिक चरण:'
                  : 'Energy channelisation, healing, aura cleansing, NLP & guided inner transformation:'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SESSION_PLAN.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-border/80 text-xs sm:text-sm text-ink font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>{lang === 'hi' ? item.hi : item.en}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Brochure Download & Booking Box */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-gradient-to-br from-[#2a1747] to-[#1b1033] text-white space-y-5 shadow-soft-md">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-decorative-saffron font-bold block mb-1.5">
                  {lang === 'hi' ? 'सीमित स्थान उपलब्ध' : 'ResetYourSoul & Yog Dhara'}
                </span>
                <h4 className="font-serif text-2xl font-bold text-white mb-2">
                  {lang === 'hi' ? 'आधिकारिक ब्रोशर डाउनलोड करें' : 'Program Brochure & Enrollment'}
                </h4>
                <p className="text-xs text-[#e9defa] leading-relaxed font-light">
                  {lang === 'hi'
                    ? 'पूरे पाठ्यक्रम का विवरण PDF में देखें या सीधे अपना सत्र बुक करें।'
                    : 'View or download the official 2-page ResetYourSoul Self Transformation PDF brochure, or reserve your slot directly.'}
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href="/resetyoursoul-brochure.pdf"
                  download="ResetYourSoul-Self-Transformation-Brochure.pdf"
                  className="btn-primary w-full py-3 px-4 text-xs uppercase tracking-wider gap-2 justify-center"
                >
                  <Download className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'ब्रोशर डाउनलोड करें (PDF)' : 'Download Brochure (PDF)'}</span>
                </a>

                <a
                  href="/resetyoursoul-brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{lang === 'hi' ? 'ब्रोशर ऑनलाइन देखें' : 'View Brochure Online'}</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      topic: 'energy',
                      notes:
                        lang === 'hi'
                          ? 'ResetYourSoul सेल्फ़ ट्रांसफ़ॉर्मेशन प्रोग्राम ब्रोशर के संबंध में।'
                          : 'Inquiry regarding ResetYourSoul Self Transformation Program brochure.',
                    })
                  }
                  className="w-full py-2.5 px-4 rounded-full border border-decorative-saffron/50 bg-decorative-saffron/15 hover:bg-decorative-saffron/25 text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{lang === 'hi' ? 'प्रोग्राम बुक करें' : 'Book Program Session'}</span>
                </button>
              </div>

              <div className="pt-4 border-t border-white/15 text-[11px] text-[#e9defa] space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <Phone className="w-3.5 h-3.5 text-decorative-saffron" />
                  <span>+91 92434 19282 • +91 75665 78458</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
