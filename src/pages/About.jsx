import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { siteContent } from '../data/content'
import RouteTransition from '../components/common/RouteTransition'
import { Sparkles, CheckCircle2, Award, Users, Compass, ArrowRight } from 'lucide-react'

export default function About() {
  const { lang, t } = useLanguage()
  const { about, philosophy, experience, brand } = siteContent

  const timelineMilestones = [
    {
      year: '2016',
      title: { en: 'Inception of Energy Healing & Vedic Practice', hi: 'वैदिक ज्योतिष एवं ऊर्जा शोधन का प्रारंभ' },
      desc: {
        en: 'Formal immersion into Energy Science, Aura Cleansing, and classical Parashari astrology principles.',
        hi: 'ऊर्जा विज्ञान, ऑरा क्लीनिंग एवं पारंपरिक पराशरी ज्योतिष का औपचारिक आरंभ।',
      },
    },
    {
      year: '2018',
      title: { en: 'Academic & Youth Mentorship Programs', hi: 'आईआईटी एवं शैक्षणिक संस्थानों में संवाद' },
      desc: {
        en: 'Student energization sessions and institutional engagements with IIT & Chameli Devi Group of Institutes.',
        hi: 'आईआईटी एवं चमेली देवी ग्रुप ऑफ इंस्टीट्यूट्स में छात्र ऊर्जा संवर्धन एवं मार्गदर्शन कार्यशालाएं।',
      },
    },
    {
      year: '2020',
      title: { en: 'NLP Mindset Integration & Corporate Synergy', hi: 'एनएलपी (NLP) एवं कॉर्पोरेट विश्लेषण' },
      desc: {
        en: 'Integrating Neuro-Linguistic Programming techniques to address modern career and psychological crossroads.',
        hi: 'आधुनिक करियर, नेतृत्व व मानसिक दबाव के समाधान हेतु एनएलपी तकनीकों का समावेश।',
      },
    },
    {
      year: '2023–Present',
      title: { en: '30,000+ Global Seeker Community & ResetYourSoul', hi: '30,000+ साधकों का वैश्विक समुदाय' },
      desc: {
        en: 'Over 10,000 individual consultations completed worldwide across India, USA, UK, UAE, and Canada.',
        hi: 'विश्व भर में 10,000 से अधिक सफल परामर्श एवं निरंतर सक्रिय आध्यात्मिक मार्गदर्शन।',
      },
    },
  ]

  return (
    <RouteTransition>
      <div className="py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-light border border-border text-primary text-xs uppercase tracking-widest font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>{t(about.badge)}</span>
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-ink tracking-tight mb-4">
              {t(about.heading)}
            </h1>
            <p className="text-base sm:text-lg text-muted">
              {lang === 'hi'
                ? 'पारंपरिक ज्ञान, आधुनिक समझ और भावनात्मक बुद्धिमत्ता का पावन संगम।'
                : 'A thoughtful blend of Traditional Wisdom, Modern Understanding and Emotional Intelligence.'}
            </p>
          </div>

          {/* Story & Cutout Portrait Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
            
            {/* Professional Portrait */}
            <div className="lg:col-span-5 flex justify-center">
              <div
                className="relative w-72 sm:w-80 md:w-[340px] h-[390px] sm:h-[440px] rounded-card overflow-hidden shadow-photo border-2 border-white ring-1 ring-primary/20 bg-surface"
              >
                <img
                  src="/anurag-professional.jpg"
                  alt="Anurag Tiwari, Vedic Astrologer and Spiritual Guide in Indore"
                  onError={(e) => {
                    e.currentTarget.src = '/anurag-portrait.png'
                  }}
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Story Paragraphs */}
            <div className="lg:col-span-7 card-clean p-8 sm:p-10 space-y-6">
              <div className="border-l-3 border-primary pl-5">
                <p className="text-base sm:text-lg text-ink font-normal leading-relaxed">
                  {t(about.p1)}
                </p>
              </div>

              <div className="border-l-3 border-accent-violet pl-5">
                <p className="text-base text-muted leading-relaxed">
                  {t(about.p2)}
                </p>
              </div>

              <div className="pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-ink">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Energy Science & Chakra Balancing Since 2016</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Analytical, Non-Fatalistic Guidance</span>
                </div>
              </div>
            </div>

          </div>

          {/* Animated Timeline */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
                {lang === 'hi' ? 'जीवन यात्रा एवं साधना' : 'Journey & Milestones'}
              </h2>
            </div>

            <div className="space-y-6 max-w-3xl mx-auto">
              {timelineMilestones.map((m, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.5 }}
                  className="card-clean p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                >
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-primary shrink-0 font-mono">
                    {m.year}
                  </span>
                  <div className="border-l border-border pl-5">
                    <h3 className="font-serif text-xl font-semibold text-ink mb-1">
                      {t(m.title)}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {t(m.desc)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Philosophy Refresher */}
          <div className="card-clean p-8 sm:p-12 mb-20 bg-cream/50">
            <h2 className="font-serif text-3xl font-normal text-ink text-center mb-10">
              {t(philosophy.heading)}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {philosophy.steps.map((s) => (
                <div key={s.number} className="p-6 rounded-2xl bg-surface border border-border">
                  <div className="w-10 h-10 rounded-full bg-accent-violet/10 text-accent-violet font-serif font-bold text-lg flex items-center justify-center mb-4">
                    {s.number}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink mb-2">
                    {t(s.title)}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    {t(s.desc)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Moments & Highlights Gallery */}
          <div className="mb-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="badge-pill mb-3">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>{lang === 'hi' ? 'प्रमुख झलकियाँ एवं संवाद' : 'Moments & Highlights'}</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
                {lang === 'hi' ? 'आध्यात्मिक संवाद एवं मंच सहभागिता' : 'Conferences, Dialogues & Presence'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="card-clean overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
                  <img
                    src="/anurag-ranveer.jpg"
                    alt="Anurag Tiwari with Ranveer Allahbadia"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6 bg-surface border-t border-border">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-1">
                    {lang === 'hi' ? 'विशेष अतिथि एवं मीडिया संवाद' : 'Creator & Spiritual Dialogue'}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {lang === 'hi'
                      ? 'रणवीर इलाहाबादिया (BeerBiceps) के साथ आध्यात्मिकता, ऊर्जा विज्ञान और आधुनिक जीवन पर संवाद।'
                      : 'With Ranveer Allahbadia (BeerBiceps) during an invited spiritual & mindset conclave.'}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ y: -4 }}
                className="card-clean overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
                  <img
                    src="/anurag-podcast.jpg"
                    alt="Anurag Tiwari in podcast and spiritual conversation"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6 bg-surface border-t border-border">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-1">
                    {lang === 'hi' ? 'आध्यात्मिक पॉडकास्ट एवं संवाद' : 'Podcast & Spiritual Dialogue'}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {lang === 'hi'
                      ? 'वैदिक परंपरा, चेतना, ऊर्जा संतुलन और आध्यात्मिक जीवनशैली पर गहन चर्चा।'
                      : 'In-depth podcast dialogue on Vedic traditions, consciousness, energy, and spiritual clarity.'}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: 0.15 }}
                whileHover={{ y: -4 }}
                className="card-clean overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
                  <img
                    src="/anurag-chair.jpg"
                    alt="Anurag Tiwari in consultation session"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6 bg-surface border-t border-border">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-1">
                    {lang === 'hi' ? 'वैदिक मार्गदर्शन एवं परामर्श' : 'Personal Guidance & Energy Sessions'}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {lang === 'hi'
                      ? '2016 से 10,000+ साधकों को ज्योतिष, अंकशास्त्र और ऊर्जा संतुलन द्वारा व्यावहारिक स्पष्टता।'
                      : 'Guiding 10,000+ seekers since 2016 with practical Vedic clarity, numerology, and chakra alignment.'}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: 0.15 }}
                whileHover={{ y: -4 }}
                className="card-clean overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
                  <img
                    src="/anurag-conclave.jpg"
                    alt="Anurag Tiwari at national leadership conclave"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6 bg-surface border-t border-border">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-1">
                    {lang === 'hi' ? 'राष्ट्रीय सम्मेलन एवं विशिष्ट अतिथि भेंट' : 'Invited Conclave & Leadership Meet'}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {lang === 'hi'
                      ? 'प्रतिष्ठित राष्ट्रीय मंचों एवं विचार-संवाद सम्मेलनों में विशिष्ट सहभागिता।'
                      : 'Representing holistic wellness and Vedic perspective at invited national conclaves.'}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ y: -4 }}
                className="card-clean overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
                  <img
                    src="/anurag-spiritual.jpg"
                    alt="Anurag Tiwari in spiritual dialogue"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6 bg-surface border-t border-border">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-1">
                    {lang === 'hi' ? 'आध्यात्मिक संत एवं वैदिक संवाद' : 'Spiritual Leadership & Vedic Exchange'}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {lang === 'hi'
                      ? 'संतों, साधकों और आध्यात्मिक मार्गदर्शकों के साथ वैदिक ज्ञान एवं साधना का सान्निध्य।'
                      : 'Meaningful exchanges with spiritual leaders on Vedic traditions, devotion, and inner clarity.'}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: 0.15 }}
                whileHover={{ y: -4 }}
                className="card-clean overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
                  <img
                    src="/anurag-conclave.jpg"
                    alt="Anurag Tiwari at national leadership conclave"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6 bg-surface border-t border-border">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-1">
                    {lang === 'hi' ? 'राष्ट्रीय सम्मेलन एवं विशिष्ट अतिथि भेंट' : 'Invited Conclave & Leadership Meet'}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {lang === 'hi'
                      ? 'प्रतिष्ठित राष्ट्रीय मंचों एवं विचार-संवाद सम्मेलनों में विशिष्ट सहभागिता।'
                      : 'Representing holistic wellness and Vedic perspective at invited national conclaves.'}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ y: -4 }}
                className="card-clean overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-cream">
                  <img
                    src="/anurag-spiritual.jpg"
                    alt="Anurag Tiwari in spiritual dialogue"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6 bg-surface border-t border-border">
                  <h3 className="font-serif text-xl font-semibold text-ink mb-1">
                    {lang === 'hi' ? 'आध्यात्मिक संत एवं वैदिक संवाद' : 'Spiritual Leadership & Vedic Exchange'}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {lang === 'hi'
                      ? 'संतों, साधकों और आध्यात्मिक मार्गदर्शकों के साथ वैदिक ज्ञान एवं साधना का सान्निध्य।'
                      : 'Meaningful exchanges with spiritual leaders on Vedic traditions, devotion, and inner clarity.'}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Exposure & Credentials Chips */}
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink mb-6">
              {t(experience.heading)}
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {experience.credentials.map((c, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full bg-surface border border-border text-xs sm:text-sm font-medium text-ink shadow-soft"
                >
                  {t(c)}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </RouteTransition>
  )
}

