import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { useBooking } from '../context/BookingContext'
import { siteContent } from '../data/content'
import RouteTransition from '../components/common/RouteTransition'
import BrochureSection from '../components/common/BrochureSection'
import {
  Orbit,
  Hash,
  Palette,
  Home as HomeIcon,
  Waves,
  Sun,
  CalendarClock,
  MessageCircle,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react'

const serviceIcons = [
  Orbit,
  Hash,
  Palette,
  HomeIcon,
  Waves,
  Sun,
  CalendarClock,
]

export default function Services() {
  const { lang, t } = useLanguage()
  const { openBooking } = useBooking()
  const { services, brand } = siteContent

  const detailedServices = [
    {
      id: 'astrology',
      title: { en: 'Astrology & Kundli Analysis', hi: 'ज्योतिष एवं कुंडली विश्लेषण' },
      tagline: { en: 'Complete Vedic Horoscope Decoding', hi: 'प्रामाणिक जन्मकुंडली का सर्वांगीण अध्ययन' },
      covers: {
        en: 'Lagna analysis, planetary strengths (Shadbala basics), Kendra-Trikona house relationships, planetary aspects, and life blueprints.',
        hi: 'लग्न, ग्रह बल, केंद्र-त्रिकोण संबंध, दृष्टि प्रभाव एवं जीवन की मुख्य दिशाओं का गहन विश्लेषण।',
      },
      helps: {
        en: 'Seekers facing career plateaus, relationship dilemmas, health stress, or seeking life direction and spiritual purpose.',
        hi: 'करियर में ठहराव, वैवाहिक अथवा संबंधों के निर्णय, मानसिक तनाव व जीवन उद्देश्य तलाश रहे व्यक्ति।',
      },
      receives: {
        en: 'In-depth consultation, high-resolution chart diagram, tailored remedies (mantras, donations, gemstone advice if suitable).',
        hi: 'विस्तृत मौखिक एवं लिखित परामर्श, कुंडली आरेख एवं व्यावहारिक उपाय (मंत्र, दान एवं अनुकूल रत्न मार्गदर्शन)।',
      },
      session: {
        en: '45–60 minutes 1-on-1 session via WhatsApp voice/video call or in-person at Indore.',
        hi: '45–60 मिनट का व्यक्तिगत संवाद (व्हाट्सएप वीडियो/ऑडियो कॉल अथवा इंदौर में प्रत्यक्ष)।',
      },
    },
    {
      id: 'numerology',
      title: { en: 'Numerology & Lo Shu Grid', hi: 'अंकशास्त्र एवं लो शू ग्रिड' },
      tagline: { en: 'Numerical Vibrations & 3x3 Energy Grid', hi: 'अंक ऊर्जा एवं 3x3 लो-शू ग्रिड संतुलन' },
      covers: {
        en: 'Root Number (Mulank), Destiny Number (Bhagyank), Pythagorean Name vibrations, missing numbers in the Lo Shu grid, and plane analysis.',
        hi: 'मूलांक, भाग्यांक, नामांक, लो-शू ग्रिड में अनुपस्थित अंक एवं विचार-इच्छा-कर्म तलों का संतुलन।',
      },
      helps: {
        en: 'Individuals seeking name spelling alignment, newborn naming, auspicious dates for business launches, and home/business vibration harmony.',
        hi: 'नाम सुधार, नवजात शिशु नामकरण, व्यावसायिक शुभ तिथियां और व्यक्तिगत ऊर्जा संतुलन के इच्छुक साधक।',
      },
      receives: {
        en: 'Complete Numerology sheet, personalized Lo Shu grid report, lucky colors, dates, and name spelling recommendations.',
        hi: 'सम्पूर्ण अंक पत्रक, लो-शू ग्रिड रिपोर्ट, अनुकूल रंग, शुभ तिथियां व नामांक सुधार परामर्श।',
      },
      session: {
        en: '30–45 minutes detailed analysis with practical implementation guidance.',
        hi: '30–45 मिनट का व्यावहारिक अंक विश्लेषण सत्र।',
      },
    },
    {
      id: 'color',
      title: { en: 'Color Therapy', hi: 'कलर थेरेपी (रंग चिकित्सा)' },
      tagline: { en: 'Balancing Elements Through Spectral Frequencies', hi: 'रंग तरंगों द्वारा तत्वों का शोधन' },
      covers: {
        en: 'Identification of dominant and depleted planetary colors in your auric field, apparel suggestions, gemstone color resonance.',
        hi: 'आभामंडल में क्षीण अथवा असंतुलित रंग आवृत्तियों की पहचान, वस्त्र, खान-पान एवं परिवेश में रंगों का चयन।',
      },
      helps: {
        en: 'Those experiencing chronic mood swings, lethargy, anxiety, creative blockages, or emotional fatigue.',
        hi: 'मानसिक अशांति, ऊर्जा की कमी, अवसाद, रचनात्मक अवरोध या निरंतर थकावट महसूस करने वाले लोग।',
      },
      receives: {
        en: 'Personalized Chromotherapy blueprint, daily palette guide, and workspace color harmonization tips.',
        hi: 'व्यक्तिगत रंग परामर्श चार्ट, दैनिक जीवन में रंगों का वैज्ञानिक उपयोग व वास्तु रंग गाइड।',
      },
      session: {
        en: '30 minutes focused session tailored to elemental restoration.',
        hi: '30 मिनट का तत्व संतुलन सत्र।',
      },
    },
    {
      id: 'vastu',
      title: { en: 'Vastu Guidance', hi: 'वास्तु मार्गदर्शन' },
      tagline: { en: 'Harmonizing Living & Working Spaces', hi: 'गृह एवं कार्यक्षेत्र में सकारात्मक ऊर्जा संचार' },
      covers: {
        en: 'Cardinal and inter-cardinal directional energy flow, placement of key zones, elimination of subtle directional blockages without demolition.',
        hi: 'दिशाओं का ऊर्जा प्रवाह, पंचतत्व संतुलन, बिना तोड़-फोड़ के सरल और व्यावहारिक वास्तु दोष निवारण।',
      },
      helps: {
        en: 'Homeowners, tenants, factory owners, and office professionals seeking peace, wealth retention, and healthy family dynamics.',
        hi: 'घर, दुकान अथवा कार्यालय में अशांति, धन संचय में बाधा या स्वास्थ्य समस्याओं से जूझ रहे परिवार।',
      },
      receives: {
        en: 'Compass direction layout review, non-destructive energy remedies, elemental balancing remedies.',
        hi: 'मानचित्र समीक्षा, सरल उपाय, ऊर्जा शोधन एवं दिशा संतुलन मार्गदर्शन।',
      },
      session: {
        en: 'Online blueprint review or direct in-person onsite consultation in Indore.',
        hi: 'ऑनलाइन नक्शा विश्लेषण अथवा इंदौर क्षेत्र में प्रत्यक्ष स्थल निरीक्षण।',
      },
    },
    {
      id: 'aura',
      title: { en: 'Aura Cleansing & Chakra Balancing', hi: 'ऑरा क्लीनिंग एवं चक्र बैलेंसिंग' },
      tagline: { en: 'Releasing Stagnant Energetic Imprints', hi: 'नकारात्मक ऊर्जा का शोधन एवं सात चक्रों का जागरण' },
      covers: {
        en: 'Root to Crown (Muladhara to Sahasrara) chakra scanning, energetic cord-cutting, aura strengthening, and pranic realignment.',
        hi: 'मूलाधार से सहस्रार तक 7 मुख्य चक्रों का संरेखण, आभामंडल का विस्तार एवं आंतरिक शांति बहाली।',
      },
      helps: {
        en: 'People suffering from persistent negative feelings, heaviness, insomnia, spiritual exhaustion, or unresolved emotional wounds.',
        hi: 'भारीपन, अनिद्रा, नकारात्मक विचारों के चक्रवात अथवा लंबे तनाव से पीड़ित व्यक्ति।',
      },
      receives: {
        en: 'Live guided chakra meditation, personalized energy cleansing protocol, seed mantra practice.',
        hi: 'लाइव ध्यान मार्गदर्शन, ऊर्जा शोधन प्रक्रिया एवं व्यक्तिगत बीज मंत्र साधना विधि।',
      },
      session: {
        en: '45 minutes peaceful, guided online meditative session.',
        hi: '45 मिनट का ध्यान एवं ऊर्जा शोधन सत्र।',
      },
    },
    {
      id: 'energy',
      title: { en: 'Energy Alignment & Spiritual Guidance', hi: 'एनर्जी अलाइनमेंट एवं आध्यात्मिक मार्गदर्शन' },
      tagline: { en: 'Conscious Evolution & Life Crossroads', hi: 'आत्म-बोध एवं जीवन के महत्वपूर्ण निर्णयों में स्पष्टता' },
      covers: {
        en: 'Empathetic counseling blending Vedic metaphysics, mindfulness, emotional intelligence, and cognitive awareness.',
        hi: 'आध्यात्मिक समझ, भावनात्मक संवेदनशीलता एवं व्यावहारिक जीवन दर्शन का समन्वय।',
      },
      helps: {
        en: 'Seekers navigating critical career shifts, mid-life transitions, existential questions, or seeking inner sovereignty.',
        hi: 'जीवन के दोराहे पर खड़े साधक, करियर परिवर्तन के इच्छुक एवं आंतरिक स्पष्टता की चाह रखने वाले।',
      },
      receives: {
        en: 'Clear clarity roadmap, daily mindfulness rituals, reflective journaling prompts, and spiritual anchors.',
        hi: 'निर्णय स्पष्टता रोडमैप, दैनिक सजगता अभ्यास एवं व्यक्तिगत मार्गदर्शन।',
      },
      session: {
        en: '60 minutes deep reflective conversation with Anurag Tiwari.',
        hi: '60 मिनट का गहन संवाद सत्र।',
      },
    },
    {
      id: 'dasha',
      title: { en: 'Dasha–Mahadasha & Gochar Analysis', hi: 'दशा–महादशा एवं गोचर विश्लेषण' },
      tagline: { en: 'Precision Timing of Planetary Transits', hi: 'ग्रह दशा एवं गोचर की समय गणना' },
      covers: {
        en: 'Vimshottari Mahadasha/Antardasha timing, Saturn Sade Sati, Jupiter transits, nodal shifts (Rahu-Ketu), and timely decision windows.',
        hi: 'विंशोत्तरी दशा, अंतर्दशा, शनि साढ़ेसाती, गुरु गोचर एवं राहु-केतु के परिवर्तनों का काल निर्धारण।',
      },
      helps: {
        en: 'Anyone planning major investments, marriages, relocations, legal steps, or career transitions in the next 1–3 years.',
        hi: 'निकट भविष्य (1–3 वर्ष) में विवाह, व्यापार आरंभ, स्थानांतरण अथवा बड़े निवेश की योजना बना रहे व्यक्ति।',
      },
      receives: {
        en: 'Timeline forecast sheet, high-impact windows, cautionary periods, and timely planetary appeasements.',
        hi: 'समय-सारणी विश्लेषण, अनुकूल कालखंड, सावधानी के समय एवं ग्रह शांति उपाय।',
      },
      session: {
        en: '45 minutes focused astrological timing analysis.',
        hi: '45 मिनट का सूक्ष्म काल-गणना परामर्श सत्र।',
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
              <span>{t(services.badge)}</span>
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-ink tracking-tight mb-4">
              {t(services.heading)}
            </h1>
            <p className="text-base sm:text-lg text-muted">
              {t(services.subheading)}
            </p>
          </div>

          {/* 7 Detailed Sections */}
          <div className="space-y-12">
            {detailedServices.map((srv, idx) => {
              const IconComp = serviceIcons[idx] || Orbit
              const serviceTitle = t(srv.title)
              const whatsappMessage = encodeURIComponent(
                lang === 'hi'
                  ? `नमस्ते अनुराग जी, मैं "${serviceTitle}" परामर्श के लिए अपॉइंटमेंट बुक करना चाहता/चाहती हूँ।`
                  : `Namaste Anurag ji, I would like to book a consultation for "${serviceTitle}".`
              )
              const bookUrl = `${brand.whatsappBaseUrl}?text=${whatsappMessage}`

              return (
                <motion.div
                  key={srv.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5 }}
                  className="card-clean p-8 sm:p-12 hover:border-primary/50 transition-colors"
                >
                  <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-border">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-cream border border-border flex items-center justify-center text-primary shadow-soft">
                        <IconComp className="w-7 h-7" />
                      </div>
                      <div>
                        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
                          {serviceTitle}
                        </h2>
                        <p className="text-xs sm:text-sm text-primary font-medium mt-0.5">
                          {t(srv.tagline)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          topic: srv.id === 'astrology' ? 'kundli' : srv.id,
                        })
                      }
                      className="btn-primary px-6 py-3 text-xs uppercase tracking-wider shrink-0 gap-2"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span>{lang === 'hi' ? 'यह परामर्श बुक करें' : 'Book This Session'}</span>
                    </button>
                  </div>

                  {/* 4 Informational Blocks */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 text-xs sm:text-sm">
                    <div className="p-4 rounded-2xl bg-cream/50 border border-border">
                      <span className="font-bold text-ink uppercase tracking-wider text-[11px] block mb-1">
                        {lang === 'hi' ? 'क्या सम्मिलित है' : 'What It Covers'}
                      </span>
                      <p className="text-muted leading-relaxed font-normal">
                        {t(srv.covers)}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-cream/50 border border-border">
                      <span className="font-bold text-ink uppercase tracking-wider text-[11px] block mb-1">
                        {lang === 'hi' ? 'किसके लिए उपयोगी है' : 'Who It Helps'}
                      </span>
                      <p className="text-muted leading-relaxed font-normal">
                        {t(srv.helps)}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-surface border border-border">
                      <span className="font-bold text-ink uppercase tracking-wider text-[11px] block mb-1">
                        {lang === 'hi' ? 'आपको क्या प्राप्त होगा' : 'What You Receive'}
                      </span>
                      <p className="text-muted leading-relaxed font-normal">
                        {t(srv.receives)}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-surface border border-border">
                      <span className="font-bold text-ink uppercase tracking-wider text-[11px] block mb-1">
                        {lang === 'hi' ? 'सत्र की अवधि व माध्यम' : 'How the Session Works'}
                      </span>
                      <p className="text-muted leading-relaxed font-normal">
                        {t(srv.session)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-16">
            <BrochureSection />
          </div>
        </div>
      </div>
    </RouteTransition>
  )
}

