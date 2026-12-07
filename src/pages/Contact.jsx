import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { siteContent } from '../data/content'
import RouteTransition from '../components/common/RouteTransition'
import {
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  Send,
  Compass,
  CheckCircle2,
  Calendar,
  Sparkles,
} from 'lucide-react'

export default function Contact() {
  const { lang, t } = useLanguage()
  const { brand } = siteContent

  const [form, setForm] = useState({
    name: '',
    phone: '',
    topic: 'kundli',
    preferredTime: 'morning',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const topics = [
    { id: 'kundli', en: 'Astrology & Kundli Analysis', hi: 'ज्योतिष एवं जन्मकुंडली विश्लेषण' },
    { id: 'numerology', en: 'Numerology & Lo Shu Grid', hi: 'अंकशास्त्र एवं लो शू ग्रिड' },
    { id: 'color', en: 'Color Therapy Guidance', hi: 'कलर थेरेपी परामर्श' },
    { id: 'vastu', en: 'Vastu Directional Guidance', hi: 'वास्तु मार्गदर्शन' },
    { id: 'aura', en: 'Aura Cleansing & Chakra Balancing', hi: 'ऑरा क्लीनिंग एवं चक्र संतुलन' },
    { id: 'energy', en: 'Energy Alignment & Spiritual Coaching', hi: 'ऊर्जा संरेखण एवं आध्यात्मिक मार्गदर्शन' },
    { id: 'dasha', en: 'Dasha-Gochar Planetary Timing', hi: 'दशा-गोचर ग्रह काल विश्लेषण' },
    { id: 'other', en: 'General Consultation', hi: 'सामान्य परामर्श' },
  ]

  const timeSlots = [
    { id: 'morning', en: 'Morning (10:00 AM - 1:00 PM)', hi: 'प्रातः (10:00 AM - 1:00 PM)' },
    { id: 'afternoon', en: 'Afternoon (2:00 PM - 5:00 PM)', hi: 'दोपहर (2:00 PM - 5:00 PM)' },
    { id: 'evening', en: 'Evening (5:00 PM - 8:00 PM)', hi: 'सायं (5:00 PM - 8:00 PM)' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return

    const selectedTopic = topics.find((t) => t.id === form.topic)
    const topicLabel = selectedTopic ? (lang === 'hi' ? selectedTopic.hi : selectedTopic.en) : form.topic
    const selectedSlot = timeSlots.find((s) => s.id === form.preferredTime)
    const slotLabel = selectedSlot ? (lang === 'hi' ? selectedSlot.hi : selectedSlot.en) : form.preferredTime

    const msgLines = [
      lang === 'hi' ? 'नमस्ते अनुराग जी,' : 'Namaste Anurag ji,',
      lang === 'hi'
        ? `मैं व्यक्तिगत परामर्श हेतु समय निर्धारित करना चाहता/चाहती हूँ।`
        : `I would like to schedule a personal consultation session.`,
      '',
      `${lang === 'hi' ? 'नाम' : 'Name'}: ${form.name.trim()}`,
      form.phone.trim() ? `${lang === 'hi' ? 'फ़ोन' : 'Phone'}: ${form.phone.trim()}` : null,
      `${lang === 'hi' ? 'विषय' : 'Consultation Topic'}: ${topicLabel}`,
      `${lang === 'hi' ? 'अनुकूल समय' : 'Preferred Slot'}: ${slotLabel}`,
      form.notes.trim() ? `${lang === 'hi' ? 'विवरण' : 'Notes'}: ${form.notes.trim()}` : null,
      '',
      lang === 'hi' ? 'कृपया उपलब्ध समय स्लॉट बताएं। धन्यवाद!' : 'Please let me know the available time slots. Thank you!',
    ].filter(Boolean)

    const whatsappUrl = `https://wa.me/919243419282?text=${encodeURIComponent(msgLines.join('\n'))}`
    setSubmitted(true)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <RouteTransition>
      <div className="py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="badge-pill mb-4 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              {lang === 'hi' ? 'संपर्क एवं परामर्श' : 'Connect & Consult'}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-ink mb-4">
              {lang === 'hi' ? 'अपनी ऊर्जा को समझने हेतु संपर्क करें' : 'Ready to understand your energy?'}
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              {lang === 'hi'
                ? 'व्यक्तिगत, प्रत्यक्ष (इंदौर) एवं विश्वभर में ऑनलाइन परामर्श उपलब्ध। अनुराग तिवारी जी से सीधे जुड़ें।'
                : 'Direct, personal, and strictly confidential consultations. Connect with Anurag Tiwari via WhatsApp, phone, or schedule an in-person meeting in Indore.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* WhatsApp Quick Action */}
              <div className="card-clean p-6 sm:p-8 bg-gradient-to-br from-white via-white to-amber-50/40 border-gold/30">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-5">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-ink mb-2">
                  {lang === 'hi' ? 'व्हाट्सएप पर तुरंत संदेश भेजें' : 'Chat directly on WhatsApp'}
                </h3>
                <p className="text-sm text-muted mb-6 leading-relaxed">
                  {lang === 'hi'
                    ? 'अपॉइंटमेंट बुकिंग और प्राथमिक जानकारी के लिए सबसे तेज माध्यम।'
                    : 'The quickest way to book a slot, share birth details, and receive prompt responses.'}
                </p>
                <a
                  href="https://wa.me/919243419282?text=Namaste%20Anurag%20ji,%20I%20would%20like%20to%20consult%20with%20you."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full text-center py-3.5 px-6 inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide"
                >
                  <MessageCircle className="w-4 h-4" />
                  {lang === 'hi' ? 'व्हाट्सएप चैट प्रारंभ करें' : 'Open WhatsApp Chat'}
                </a>
              </div>

              {/* Direct Details */}
              <div className="card-clean p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                      {lang === 'hi' ? 'फोन / सीधा संपर्क' : 'Direct Phone'}
                    </div>
                    <a
                      href="tel:+919243419282"
                      className="text-lg font-serif font-bold text-ink hover:text-primary transition-colors"
                    >
                      +91 92434 19282
                    </a>
                    <div className="text-xs text-muted mt-0.5">
                      {lang === 'hi' ? 'सोमवार से शनिवार (10:00 AM - 7:00 PM)' : 'Monday to Saturday (10:00 AM - 7:00 PM)'}
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border-light" />

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-violet/10 text-violet flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                      {lang === 'hi' ? 'स्थान' : 'Location'}
                    </div>
                    <div className="text-base font-serif font-bold text-ink">
                      {lang === 'hi' ? 'इंदौर, मध्य प्रदेश, भारत' : 'Indore, Madhya Pradesh, India'}
                    </div>
                    <div className="text-xs text-muted mt-0.5">
                      {lang === 'hi' ? 'प्रत्यक्ष परामर्श अग्रिम बुकिंग पर उपलब्ध' : 'In-person visits by prior appointment only'}
                    </div>
                    <a
                      href="https://maps.google.com/?q=Indore,+Madhya+Pradesh,+India"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline mt-2"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      {lang === 'hi' ? 'गूगल मैप्स पर देखें' : 'View on Google Maps'}
                    </a>
                  </div>
                </div>

                <div className="h-px bg-border-light" />

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-teal/10 text-teal flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                      {lang === 'hi' ? 'सत्र प्रारूप' : 'Session Modes'}
                    </div>
                    <div className="text-sm font-medium text-ink">
                      {lang === 'hi' ? 'वीडियो कॉल (Google Meet / Zoom)' : 'Video Call (Google Meet / Zoom)'}
                    </div>
                    <div className="text-xs text-muted mt-0.5">
                      {lang === 'hi' ? 'या प्रत्यक्ष बैठक (इंदौर कार्यालय)' : 'or In-Person Consultation (Indore office)'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Structured Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="card-clean p-6 sm:p-10">
                <div className="mb-6">
                  <h2 className="font-serif text-2xl font-bold text-ink mb-2">
                    {lang === 'hi' ? 'परामर्श हेतु संदेश भेजें' : 'Schedule a Consultation'}
                  </h2>
                  <p className="text-sm text-muted">
                    {lang === 'hi'
                      ? 'नीचे दिए गए विवरण भरें। यह आपके संदेश को प्रारूपित कर व्हाट्सएप पर प्रेषित करेगा।'
                      : 'Fill in your details below. This will format a detailed request directly on WhatsApp for Anurag Tiwari.'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      {lang === 'hi' ? 'आपका पूरा नाम *' : 'Your Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={lang === 'hi' ? 'उदा. राहुल शर्मा' : 'e.g. Rahul Sharma'}
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-ink text-sm placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      {lang === 'hi' ? 'व्हाट्सएप / संपर्क नंबर' : 'WhatsApp / Contact Number'}
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder={lang === 'hi' ? 'उदा. 9876543210' : 'e.g. +91 98765 43210'}
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-ink text-sm placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Topic Dropdown */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      {lang === 'hi' ? 'परामर्श का विषय *' : 'Consultation Topic *'}
                    </label>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-ink text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    >
                      {topics.map((t) => (
                        <option key={t.id} value={t.id}>
                          {lang === 'hi' ? t.hi : t.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Slot */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      {lang === 'hi' ? 'पसंदीदा समय स्लॉट' : 'Preferred Time Slot'}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {timeSlots.map((slot) => {
                        const active = form.preferredTime === slot.id
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => setForm({ ...form, preferredTime: slot.id })}
                            className={`px-3 py-2.5 rounded-xl border text-xs font-medium text-left transition-all ${
                              active
                                ? 'bg-primary/10 border-primary text-ink font-semibold'
                                : 'bg-surface border-border text-muted hover:border-gold/50'
                            }`}
                          >
                            {lang === 'hi' ? slot.hi : slot.en}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      {lang === 'hi' ? 'कोई विशेष प्रश्न या विवरण (वैकल्पिक)' : 'Specific Question or Details (Optional)'}
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder={
                        lang === 'hi'
                          ? 'उदा. जन्म विवरण: 15 मई 1990, 14:30, इंदौर...'
                          : 'e.g. Birth details: 15 May 1990, 14:30, Indore, career query...'
                      }
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-border text-ink text-sm placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="btn-gold w-full py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide"
                    >
                      <Send className="w-4 h-4" />
                      {lang === 'hi' ? 'व्हाट्सएप पर विवरण भेजें' : 'Send Request via WhatsApp'}
                    </button>
                    <p className="text-xs text-muted text-center mt-3">
                      {lang === 'hi'
                        ? 'आपकी व्यक्तिगत जानकारी पूर्णतः सुरक्षित और गोपनीय रखी जाती है।'
                        : 'Your personal information is strictly confidential and never shared.'}
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RouteTransition>
  )
}

