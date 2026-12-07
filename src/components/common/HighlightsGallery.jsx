import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { Sparkles, ArrowRight } from 'lucide-react'

const GALLERY_ITEMS = [
  {
    src: '/anurag-ranveer.jpg',
    alt: 'Anurag Tiwari with Ranveer Allahbadia',
    objectPos: 'object-top',
    title: { en: 'Creator & Spiritual Dialogue', hi: 'विशेष अतिथि एवं मीडिया संवाद' },
    desc: {
      en: 'With Ranveer Allahbadia (BeerBiceps) during an invited spiritual & mindset conclave.',
      hi: 'रणवीर इलाहाबादिया (BeerBiceps) के साथ आध्यात्मिकता, ऊर्जा विज्ञान और आधुनिक जीवन पर संवाद।',
    },
  },
  {
    src: '/anurag-podcast.jpg',
    alt: 'Anurag Tiwari in podcast and spiritual conversation',
    objectPos: 'object-center',
    title: { en: 'Podcast & Spiritual Dialogue', hi: 'आध्यात्मिक पॉडकास्ट एवं संवाद' },
    desc: {
      en: 'In-depth podcast dialogue on Vedic traditions, consciousness, energy, and spiritual clarity.',
      hi: 'वैदिक परंपरा, चेतना, ऊर्जा संतुलन और आध्यात्मिक जीवनशैली पर गहन चर्चा।',
    },
  },
  {
    src: '/anurag-conclave.jpg',
    alt: 'Anurag Tiwari at national leadership conclave',
    objectPos: 'object-top',
    title: { en: 'Invited Conclave & Leadership Meet', hi: 'राष्ट्रीय सम्मेलन एवं विशिष्ट अतिथि भेंट' },
    desc: {
      en: 'Representing holistic wellness and Vedic perspective at invited national conclaves.',
      hi: 'प्रतिष्ठित राष्ट्रीय मंचों एवं विचार-संवाद सम्मेलनों में विशिष्ट सहभागिता।',
    },
  },
  {
    src: '/anurag-chair.jpg',
    alt: 'Anurag Tiwari in consultation session',
    objectPos: 'object-center',
    title: { en: 'Personal Guidance & Energy Sessions', hi: 'वैदिक मार्गदर्शन एवं परामर्श' },
    desc: {
      en: 'Guiding 10,000+ seekers since 2016 with practical Vedic clarity, numerology, and chakra alignment.',
      hi: '2016 से 10,000+ साधकों को ज्योतिष, अंकशास्त्र और ऊर्जा संतुलन द्वारा व्यावहारिक स्पष्टता।',
    },
  },
]

export default function HighlightsGallery({ showAboutLink = false }) {
  const { lang } = useLanguage()

  return (
    <section className="py-14 sm:py-20 bg-cream border-t border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="badge-pill mb-3">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>{lang === 'hi' ? 'प्रमुख झलकियाँ एवं संवाद' : 'Moments & Highlights'}</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-ink tracking-tight mb-3">
            {lang === 'hi' ? 'आध्यात्मिक संवाद एवं मंच सहभागिता' : 'Conferences, Meetups & Dialogues'}
          </h2>
          <p className="text-sm sm:text-base text-muted">
            {lang === 'hi'
              ? 'राष्ट्रीय सम्मेलनों, पॉडकास्ट संवादों और व्यक्तिगत परामर्श सत्रों की कुछ झलकियाँ।'
              : 'Snapshots from national conclaves, spiritual dialogues, and personal consultation sessions.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="card-clean overflow-hidden flex flex-col bg-surface"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${item.objectPos} transition-transform duration-700 hover:scale-[1.04]`}
                />
              </div>
              <div className="p-4 sm:p-5 bg-surface border-t border-border flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-ink mb-1">
                    {lang === 'hi' ? item.title.hi : item.title.en}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    {lang === 'hi' ? item.desc.hi : item.desc.en}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {showAboutLink && (
          <div className="mt-10 text-center">
            <Link
              to="/about"
              className="btn-outline px-7 py-3 text-xs uppercase tracking-wider gap-2 inline-flex"
            >
              <span>{lang === 'hi' ? 'अनुराग तिवारी जी के बारे में और जानें' : 'Explore Full Journey & Credentials'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
