import React, { useState, useRef, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { siteContent } from '../../data/content'
import { getLiveVedicSky } from '../../engine/liveSky'
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  ArrowRight,
  MessageCircle,
} from 'lucide-react'

function buildAssistantReply(query, lang, sky) {
  const q = query.toLowerCase().trim()
  const isHi = lang === 'hi'

  // 1. Live Panchang / Today's Astrology / Nakshatra / Tithi / Transit
  if (
    /panchang|today|tithi|nakshatra|transit|gochar|moon|sun|jupiter|saturn|ayanamsa|पंचांग|आज|तिथि|नक्षत्र|गोचर|राशि/.test(
      q
    )
  ) {
    return {
      text: isHi
        ? `आज का लाइव वैदिक पंचांग (इंदौर मानक):\n• वार एवं तिथि: ${sky.panchang.vara.hi}, ${sky.panchang.tithi.hi} (${sky.panchang.tithi.paksha === 'Shukla' ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष'})\n• चंद्र राशि: ${sky.moonSign.hi} (${sky.moonDeg.toFixed(1)}°) | नक्षत्र: ${sky.moonNakshatra.nakshatra.hi} (चरण ${sky.moonNakshatra.pada})\n• सूर्य: ${sky.sunSign.hi} | गुरु: ${sky.jupiterSign.hi} | शनि: ${sky.saturnSign.hi}\n• लाहिड़ी अयनांश: ${sky.ayanamsa.toFixed(4)}°\n\nआप अपनी संपूर्ण जन्मकुंडली और दशा विश्लेषण हमारे कुंडली टूल पर निःशुल्क देख सकते हैं।`
        : `Today's Live Vedic Panchang & Sky:\n• Vara & Tithi: ${sky.panchang.vara.en}, ${sky.panchang.tithi.name} (${sky.panchang.tithi.paksha} Paksha)\n• Moon Sign: ${sky.moonSign.en} (${sky.moonDeg.toFixed(1)}°) | Nakshatra: ${sky.moonNakshatra.nakshatra.name} (Pada ${sky.moonNakshatra.pada})\n• Sun: ${sky.sunSign.en} | Jupiter: ${sky.jupiterSign.en} | Saturn: ${sky.saturnSign.en}\n• Lahiri Ayanamsa: ${sky.ayanamsa.toFixed(4)}°\n\nYou can generate your full natal Kundli and Vimshottari Dasha using our free calculator.`,
      actions: [
        { label: isHi ? 'निःशुल्क कुंडली देखें' : 'Open Free Kundli', to: '/kundli' },
      ],
    }
  }

  // 2. Kundli / Horoscope / Birth Chart / Dasha / Yoga / Dosha
  if (
    /kundli|kundali|chart|lagna|dasha|mahadasha|mangal|kaal sarp|sade sati|navamsa|कुंडली|लग्न|दशा|मंगल|साढ़ेसाती/.test(
      q
    )
  ) {
    return {
      text: isHi
        ? `हमारी वेबसाइट पर वास्तविक खगोलीय गणना (Lahiri Ayanamsa + NASA/astronomy-engine) आधारित निःशुल्क कुंडली टूल उपलब्ध है। इसमें उत्तर एवं दक्षिण भारतीय चार्ट, 9 ग्रहों की स्थिति, नवमांश (D9), 120-वर्षीय विंशोत्तरी दशा, गजकेसरी/बुधादित्य योग, मंगल दोष व साढ़ेसाती विश्लेषण शामिल हैं। व्यक्तिगत परामर्श (45–60 मिनट) हेतु आप व्हाट्सएप पर भी जुड़ सकते हैं।`
        : `Our website includes a free, real-ephemeris Vedic Kundli generator (Lahiri Chitrapaksha Ayanamsa). It computes North & South Indian charts, all 9 planetary degrees & dignities, Navamsa (D9), 120-year Vimshottari Dasha, Yogas (Gaja Kesari, Budha-Aditya, Pancha Mahapurusha), Mangal Dosha, and Sade Sati. For a 45–60 minute 1-on-1 reading with Anurag Tiwari, you can book via WhatsApp.`,
      actions: [
        { label: isHi ? 'कुंडली टूल खोलें' : 'Go to Kundli Tool', to: '/kundli' },
        { label: isHi ? 'व्हाट्सएप बुकिंग' : 'Book on WhatsApp', href: siteContent.brand.whatsappBaseUrl },
      ],
    }
  }

  // 3. Numerology / Lo Shu Grid / Mulank / Bhagyank / Name number
  if (
    /numerology|lo shu|loshu|mulank|bhagyank|naam|name|number|अंकशास्त्र|लो शू|मूलांक|भाग्यांक|नामांक/.test(
      q
    )
  ) {
    return {
      text: isHi
        ? `अंकशास्त्र एवं 3x3 लो-शू ग्रिड कैलकुलेटर में आप अपने नाम और जन्म तिथि से मूलांक, भाग्यांक, नामांक, अनुपस्थित अंक और विचार-इच्छा-कर्म तलों का विश्लेषण निःशुल्क प्राप्त कर सकते हैं। नाम सुधार या व्यावसायिक अंक मिलान के लिए 30–45 मिनट का व्यक्तिगत सत्र उपलब्ध है।`
        : `Our Numerology & 3x3 Lo Shu Grid tool calculates your Mulank (Root Number), Bhagyank (Destiny Number), Naam-Ank (Name Number), missing grid numbers, and Mental/Emotional/Practical planes instantly. For name spelling alignment or newborn/business naming, Anurag ji offers a 30–45 minute consultation.`,
      actions: [
        { label: isHi ? 'अंकशास्त्र टूल खोलें' : 'Open Numerology Tool', to: '/numerology' },
      ],
    }
  }

  // 3.5. ResetYourSoul / Brochure / Self Transformation / Inner Child / Yog Dhara
  if (
    /brochure|pdf|resetyoursoul|reset your soul|yog dhara|transformation|inner child|self love|hypnotherapy|ब्रोशर|पीडीएफ|इनर चाइल्ड|योग धारा/.test(
      q
    )
  ) {
    return {
      text: isHi
        ? `ResetYourSoul & Yog Dhara द्वारा "सेल्फ़ ट्रांसफ़ॉर्मेशन प्रोग्राम" (13 मॉड्यूल: अवचेतन मन, इनर चाइल्ड हीलिंग, सेल्फ़ लव, चक्र संरेखण, NLP, हिप्नोथेरेपी एवं ध्यान) का आधिकारिक ब्रोशर वेबसाइट पर उपलब्ध है। संपर्क: +91 92434 19282 / +91 75665 78458।`
        : `The ResetYourSoul & Yog Dhara "Self Transformation Program" (13 modules covering Subconscious Mind, Inner Child Healing, Self Love, Chakra Alignment, NLP, Hypnotherapy & Meditation) is available directly on our Services & Home pages. Contact: +91 92434 19282 / +91 75665 78458.`,
      actions: [
        { label: isHi ? 'ब्रोशर PDF देखें' : 'View Brochure PDF', href: '/resetyoursoul-brochure.pdf' },
        { label: isHi ? 'सेवाएं पृष्ठ' : 'Services Page', to: '/services' },
      ],
    }
  }

  // 4. Vastu / Color Therapy / Aura / Chakra / Energy Healing
  if (
    /vastu|color|colour|aura|chakra|energy|healing|nlp|spiritual|वास्तु|कलर|रंग|ऑरा|चक्र|ऊर्जा/.test(
      q
    )
  ) {
    return {
      text: isHi
        ? `अनुराग तिवारी जी 2016 से ऊर्जा विज्ञान, ऑरा क्लीनिंग, चक्र संतुलन, कलर थेरेपी और बिना तोड़-फोड़ वाले व्यावहारिक वास्तु मार्गदर्शन में विशेषज्ञता रखते हैं। इसमें एनएलपी (NLP) और ध्यान पद्धतियों का भी समावेश होता है।`
        : `Since 2016, Anurag Tiwari has specialized in Aura Cleansing, Chakra Balancing, Color Therapy, Energy Alignment, and non-destructive Vastu guidance—combining Vedic energy science with NLP methodologies and mindfulness.`,
      actions: [
        { label: isHi ? 'सभी 7 सेवाएं देखें' : 'Explore All 7 Services', to: '/services' },
        { label: isHi ? 'परामर्श बुक करें' : 'Book Consultation', to: '/contact' },
      ],
    }
  }

  // 5. Services list
  if (/service|offer|consult|help|सेवा|परामर्श|क्या/.test(q)) {
    return {
      text: isHi
        ? `अनुराग तिवारी जी की 7 प्रमुख सेवाएं हैं:\n1. ज्योतिष एवं कुंडली विश्लेषण\n2. अंकशास्त्र एवं लो शू ग्रिड\n3. कलर थेरेपी\n4. वास्तु मार्गदर्शन\n5. ऑरा क्लीनिंग एवं चक्र बैलेंसिंग\n6. एनर्जी अलाइनमेंट एवं आध्यात्मिक मार्गदर्शन\n7. दशा–महादशा एवं गोचर विश्लेषण\n\nकिसी भी सेवा की विस्तृत जानकारी और बुकिंग के लिए सेवाएं पृष्ठ देखें।`
        : `Anurag Tiwari offers 7 specialized consultations:\n1. Astrology & Kundli Analysis\n2. Numerology & Lo Shu Grid\n3. Color Therapy\n4. Vastu Guidance\n5. Aura Cleansing & Chakra Balancing\n6. Energy Alignment & Spiritual Guidance\n7. Dasha–Mahadasha & Gochar Analysis\n\nVisit the Services page to inspect what each session covers.`,
      actions: [
        { label: isHi ? 'सेवाएं देखें' : 'View Services', to: '/services' },
      ],
    }
  }

  // 6. About Anurag / Experience / Credentials / Indore / Followers
  if (
    /who|anurag|about|experience|iit|chameli|who-related|mnc|indore|follower|instagram|कौन|अनुराग|परिचय|अनुभव|इंदौर/.test(
      q
    )
  ) {
    return {
      text: isHi
        ? `अनुराग तिवारी (इंदौर, भारत) 2016 से सक्रिय वैदिक ज्योतिषी, अंकशास्त्री एवं एनर्जी हीलर हैं। उन्होंने 10,000+ परामर्श पूर्ण किए हैं और AstroAnurag (5K+) तथा ResetYourSoul.astro (21K+) सहित 30,000+ साधकों का समुदाय है। वे IIT व चमेली देवी संस्थान, MNC अनुभव, NLP प्रशिक्षण और WHO-संबंधित कल्याण पहलों से जुड़े रहे हैं।`
        : `Anurag Tiwari (Indore, India) is a Vedic astrologer, numerologist, and energy healer practicing since 2016 with 10,000+ consultations and a 30,000+ community across AstroAnurag (5K+) and ResetYourSoul.astro (21K+). His background includes engagements with IIT & Chameli Devi Group of Institutes, MNC corporate exposure, NLP training, Student Energisation Programs, and WHO-related wellness initiatives.`,
      actions: [
        { label: isHi ? 'संपूर्ण परिचय पढ़ें' : 'Read Full Story', to: '/about' },
      ],
    }
  }

  // 7. Booking / Price / Phone / WhatsApp / Contact / Hours
  if (
    /book|appoint|price|fee|cost|contact|phone|whatsapp|call|time|slot|बुक|अपॉइंटमेंट|फ़ोन|संपर्क|शुल्क|फीस/.test(
      q
    )
  ) {
    return {
      text: isHi
        ? `परामर्श ऑनलाइन (Google Meet / Zoom / WhatsApp कॉल) और इंदौर में प्रत्यक्ष (अग्रिम अपॉइंटमेंट द्वारा) उपलब्ध हैं।\n• फ़ोन / व्हाट्सएप: +91 92434 19282\n• समय: सोमवार से शनिवार, 10:00 AM – 7:00 PM\n\nशुल्क और उपलब्ध स्लॉट जानने के लिए संपर्क पृष्ठ पर फॉर्म भरें या सीधे व्हाट्सएप करें।`
        : `Sessions are available worldwide online (Video/WhatsApp Call) and in-person in Indore by prior appointment.\n• Phone / WhatsApp: +91 92434 19282\n• Hours: Mon–Sat, 10:00 AM – 7:00 PM IST\n\nTo check fees and available time slots, send your inquiry via our Contact page or WhatsApp.`,
      actions: [
        { label: isHi ? 'संपर्क पृष्ठ खोलें' : 'Go to Contact Page', to: '/contact' },
        {
          label: isHi ? 'व्हाट्सएप पर बात करें' : 'Chat on WhatsApp',
          href: `${siteContent.brand.whatsappBaseUrl}?text=${encodeURIComponent(
            isHi
              ? 'नमस्ते अनुराग जी, मैं परामर्श शुल्क और उपलब्ध समय स्लॉट के बारे में जानना चाहता/चाहती हूँ।'
              : 'Namaste Anurag ji, I would like to know the consultation fees and available time slots.'
          )}`,
        },
      ],
    }
  }

  // Default helpful fallback
  return {
    text: isHi
      ? `मैं तारा (Tara AI) हूँ — अनुराग तिवारी वेबसाइट की आपकी वैदिक सहायक। आप मुझसे आज का पंचांग, निःशुल्क कुंडली व लो-शू अंकशास्त्र टूल, 7 परामर्श सेवाओं, अनुभव या अपॉइंटमेंट बुकिंग (+91 92434 19282) के बारे में कुछ भी पूछ सकते हैं।`
      : `I'm Tara AI, your Vedic Astrology & Website Guide for Anurag Tiwari's platform. You can ask me about today's live Panchang, how to use the free Kundli or Lo Shu Numerology tools, our 7 consultation services, Anurag ji's credentials, or booking a session (+91 92434 19282).`,
    actions: [
      { label: isHi ? 'निःशुल्क कुंडली' : 'Free Kundli', to: '/kundli' },
      { label: isHi ? 'सेवाएं' : 'Services', to: '/services' },
    ],
  }
}

export default function AstroAIAgent() {
  const { lang } = useLanguage()
  const navigate = useNavigate()
  const sky = useMemo(() => getLiveVedicSky(new Date()), [])

  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const scrollRef = useRef(null)

  // Initialize greeting when opened or language changes
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text:
          lang === 'hi'
            ? 'नमस्ते! मैं तारा (Tara AI) हूँ — आपकी वैदिक ज्योतिष एवं वेबसाइट सहायक। आज का पंचांग, कुंडली टूल, अंकशास्त्र, सेवाएं या अपॉइंटमेंट बुकिंग के बारे में पूछें।'
            : "Namaste! I'm Tara AI, your Vedic Astrology & Website Guide. Ask me about today's live Panchang, free Kundli & Numerology tools, services, or booking a consultation.",
        actions: [],
      },
    ])
  }, [lang])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isOpen])

  const quickPrompts =
    lang === 'hi'
      ? [
          'आज का पंचांग क्या है?',
          'निःशुल्क कुंडली कैसे देखें?',
          'कौन-सी सेवाएं उपलब्ध हैं?',
          'परामर्श कैसे बुक करें?',
        ]
      : [
          "Today's Panchang",
          'Free Kundli & Charts',
          'Services Offered',
          'How to Book?',
        ]

  const sendMessage = (textToSend) => {
    const clean = (textToSend ?? input).trim()
    if (!clean) return

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: clean }
    const reply = buildAssistantReply(clean, lang, sky)
    const botMsg = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: reply.text,
      actions: reply.actions || [],
    }

    setMessages((prev) => [...prev, userMsg, botMsg])
    if (textToSend === undefined) setInput('')
  }

  const handleActionClick = (act) => {
    if (act.to) {
      navigate(act.to)
      setIsOpen(false)
    } else if (act.href) {
      window.open(act.href, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="fixed bottom-[5.25rem] sm:bottom-24 right-3 sm:right-6 z-40 no-print">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            className="mb-3 w-[calc(100vw-1.5rem)] sm:w-[400px] h-[72dvh] sm:h-[calc(100vh-9.5rem)] max-h-[680px] min-h-[380px] bg-surface border border-border rounded-card shadow-soft-lg overflow-hidden flex flex-col"
            role="dialog"
            aria-label={lang === 'hi' ? 'तारा AI ज्योतिष सहायक' : 'Tara AI Astrology Assistant'}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-dark-start to-dark-end text-white px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-decorative-saffron" />
                </div>
                <div>
                  <div className="text-xs font-bold tracking-wide">
                    {lang === 'hi' ? 'तारा AI • वैदिक सहायक' : 'Tara AI • Vedic Guide'}
                  </div>
                  <div className="text-[10px] text-dark-lilac/85">
                    {lang === 'hi' ? 'तत्काल मार्गदर्शन एवं नेविगेशन' : 'Instant Answers & Site Navigation'}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors"
                aria-label="Close AI Assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-cream/40"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      m.role === 'user'
                        ? 'bg-ink text-white rounded-br-sm'
                        : 'bg-surface border border-border text-ink rounded-bl-sm shadow-soft'
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.actions && m.actions.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-border/70 flex flex-wrap gap-1.5">
                        {m.actions.map((act, i) => (
                          <button
                            key={i}
                            onClick={() => handleActionClick(act)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cream border border-border text-[11px] font-semibold text-primary hover:border-primary transition-colors"
                          >
                            {act.href ? (
                              <MessageCircle className="w-3 h-3" />
                            ) : (
                              <ArrowRight className="w-3 h-3" />
                            )}
                            <span>{act.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {m.role === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-ink/10 text-ink flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 py-2 bg-surface border-t border-border/70 flex gap-1.5 overflow-x-auto">
              {quickPrompts.map((qp) => (
                <button
                  key={qp}
                  onClick={() => sendMessage(qp)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-cream border border-border text-[11px] font-medium text-ink hover:border-primary hover:text-primary transition-colors"
                >
                  {qp}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                sendMessage()
              }}
              className="p-3 bg-surface border-t border-border flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={lang === 'hi' ? 'अपना प्रश्न लिखें...' : 'Ask about Kundli, services, Panchang...'}
                className="flex-1 px-3.5 py-2 rounded-full bg-cream/60 border border-border text-xs text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full btn-primary shrink-0"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen((v) => !v)}
        className="h-12 px-4 rounded-full bg-gradient-to-r from-dark-start to-dark-end text-white shadow-soft-lg border border-white/15 inline-flex items-center gap-2 transition-shadow hover:shadow-xl"
        aria-label={lang === 'hi' ? 'तारा AI सहायक खोलें' : 'Open Tara AI Assistant'}
      >
        {isOpen ? <X className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-decorative-saffron" />}
        <span className="text-xs font-semibold tracking-wide">
          {lang === 'hi' ? 'तारा AI' : 'Tara AI'}
        </span>
      </motion.button>
    </div>
  )
}
