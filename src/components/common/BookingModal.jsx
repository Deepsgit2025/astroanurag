import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../../context/LanguageContext'
import { useBooking } from '../../context/BookingContext'
import { siteContent } from '../../data/content'
import {
  X,
  Calendar,
  Clock,
  MessageCircle,
  Video,
  MapPin,
  Sparkles,
  CheckCircle2,
  QrCode,
} from 'lucide-react'
import UpiPaymentPanel from './UpiPaymentPanel'

const TOPICS = [
  { id: 'kundli', en: 'Astrology & Kundli Analysis', hi: 'ज्योतिष एवं जन्मकुंडली विश्लेषण' },
  { id: 'numerology', en: 'Numerology & Lo Shu Grid', hi: 'अंकशास्त्र एवं लो शू ग्रिड' },
  { id: 'color', en: 'Color Therapy Guidance', hi: 'कलर थेरेपी परामर्श' },
  { id: 'vastu', en: 'Vastu Directional Guidance', hi: 'वास्तु मार्गदर्शन' },
  { id: 'aura', en: 'Aura Cleansing & Chakra Balancing', hi: 'ऑरा क्लीनिंग एवं चक्र संतुलन' },
  { id: 'energy', en: 'Energy Alignment & Spiritual Guidance', hi: 'एनर्जी अलाइनमेंट एवं आध्यात्मिक मार्गदर्शन' },
  { id: 'dasha', en: 'Dasha-Mahadasha & Gochar Analysis', hi: 'दशा–महादशा एवं गोचर विश्लेषण' },
  { id: 'other', en: 'General Consultation', hi: 'सामान्य परामर्श' },
]

const TIME_SLOTS = [
  { id: 'morning', en: 'Morning (10:00 AM – 1:00 PM)', hi: 'प्रातः (10:00 AM – 1:00 PM)' },
  { id: 'afternoon', en: 'Afternoon (2:00 PM – 5:00 PM)', hi: 'दोपहर (2:00 PM – 5:00 PM)' },
  { id: 'evening', en: 'Evening (5:00 PM – 8:00 PM)', hi: 'सायं (5:00 PM – 8:00 PM)' },
]

export default function BookingModal() {
  const { lang } = useLanguage()
  const { isOpen, defaultTopic, defaultNotes, closeBooking } = useBooking()
  const { brand } = siteContent

  const getTomorrowStr = () => {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    return d.toISOString().split('T')[0]
  }

  const [form, setForm] = useState({
    name: '',
    phone: '',
    topic: defaultTopic || 'kundli',
    mode: 'online',
    preferredDate: getTomorrowStr(),
    preferredSlot: 'morning',
    exactTime: '11:00',
    notes: defaultNotes || '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [paymentAmount, setPaymentAmount] = useState('501')
  const [utr, setUtr] = useState('')
  const [paymentSavedNotice, setPaymentSavedNotice] = useState('')

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false)
      setForm((prev) => ({
        ...prev,
        topic: defaultTopic || 'kundli',
        notes: defaultNotes || prev.notes,
      }))
    }
  }, [isOpen, defaultTopic, defaultNotes])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeBooking()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, closeBooking])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return

    const topicObj = TOPICS.find((t) => t.id === form.topic)
    const topicLabel = topicObj ? (lang === 'hi' ? topicObj.hi : topicObj.en) : form.topic
    const slotObj = TIME_SLOTS.find((s) => s.id === form.preferredSlot)
    const slotLabel = slotObj ? (lang === 'hi' ? slotObj.hi : slotObj.en) : form.preferredSlot
    const modeLabel =
      form.mode === 'online'
        ? lang === 'hi'
          ? 'ऑनलाइन वीडियो / वॉइस कॉल'
          : 'Online Video / Voice Call'
        : lang === 'hi'
        ? 'प्रत्यक्ष परामर्श (इंदौर)'
        : 'In-Person Session (Indore)'

    const msgLines = [
      lang === 'hi' ? 'नमस्ते अनुराग जी,' : 'Namaste Anurag ji,',
      lang === 'hi'
        ? 'मैं व्यक्तिगत परामर्श बुक करना चाहता/चाहती हूँ। मेरा विवरण नीचे है:'
        : 'I would like to book a personal consultation session. Here are my details:',
      '',
      `${lang === 'hi' ? 'नाम' : 'Name'}: ${form.name.trim()}`,
      form.phone.trim() ? `${lang === 'hi' ? 'फ़ोन' : 'Phone'}: ${form.phone.trim()}` : null,
      `${lang === 'hi' ? 'परामर्श विषय' : 'Topic'}: ${topicLabel}`,
      `${lang === 'hi' ? 'सत्र माध्यम' : 'Mode'}: ${modeLabel}`,
      `${lang === 'hi' ? 'पसंदीदा दिनांक' : 'Preferred Date'}: ${form.preferredDate}`,
      `${lang === 'hi' ? 'समय स्लॉट' : 'Time Slot'}: ${slotLabel}${form.exactTime ? ` (${form.exactTime})` : ''}`,
      form.notes.trim() ? `${lang === 'hi' ? 'जन्म विवरण / प्रश्न' : 'Birth Details / Notes'}: ${form.notes.trim()}` : null,
      showPayment && Number(paymentAmount) > 0
        ? `${lang === 'hi' ? 'भुगतान राशि' : 'Payment'}: ₹${paymentAmount} (10% Website Cut: ₹${(
            Number(paymentAmount) * 0.1
          ).toFixed(0)} | Net: ₹${(Number(paymentAmount) * 0.9).toFixed(0)})${
            utr.trim() ? ` | UTR: ${utr.trim()}` : ''
          }`
        : null,
      '',
      lang === 'hi'
        ? 'कृपया उपलब्धता की पुष्टि करें। धन्यवाद!'
        : 'Please confirm availability for this slot. Thank you!',
    ].filter(Boolean)

    const whatsappUrl = `${brand.whatsappBaseUrl}?text=${encodeURIComponent(msgLines.join('\n'))}`
    setSubmitted(true)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-ink/55 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'hi' ? 'परामर्श बुकिंग फॉर्म' : 'Consultation Booking Form'}
          onClick={closeBooking}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-surface border border-border rounded-card shadow-soft-lg overflow-hidden my-auto max-h-[92dvh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#2a1747] to-[#1b1033] text-white px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-decorative-saffron" />
                </div>
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold leading-tight">
                    {lang === 'hi' ? 'परामर्श समय निर्धारित करें' : 'Book Your Consultation'}
                  </h2>
                  <p className="text-[11px] text-dark-lilac/85">
                    {lang === 'hi'
                      ? 'अपनी सुविधा अनुसार दिनांक व समय चुनें'
                      : 'Choose your preferred date, time slot & topic'}
                  </p>
                </div>
              </div>
              <button
                onClick={closeBooking}
                className="p-2 rounded-full hover:bg-white/15 transition-colors"
                aria-label="Close booking modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-4 overflow-y-auto">
              {submitted && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>
                    {lang === 'hi'
                      ? 'व्हाट्सएप विंडो खुल गई है! कृपया वहां संदेश भेजें।'
                      : 'WhatsApp opened with your booking details! Please hit send there.'}
                  </span>
                </div>
              )}

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">
                    {lang === 'hi' ? 'आपका नाम *' : 'Your Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={lang === 'hi' ? 'उदा. राहुल शर्मा' : 'e.g. Rahul Sharma'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-border text-ink text-sm placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">
                    {lang === 'hi' ? 'व्हाट्सएप / फ़ोन नंबर' : 'WhatsApp / Phone Number'}
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={lang === 'hi' ? 'उदा. 9876543210' : 'e.g. +91 98765 43210'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-border text-ink text-sm placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Topic */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">
                  {lang === 'hi' ? 'परामर्श का विषय *' : 'Consultation Service / Topic *'}
                </label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-border text-ink text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {lang === 'hi' ? t.hi : t.en}
                    </option>
                  ))}
                </select>
              </div>

              {/* Session Mode */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">
                  {lang === 'hi' ? 'सत्र का माध्यम' : 'Session Mode'}
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, mode: 'online' })}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      form.mode === 'online'
                        ? 'bg-gold-light border-primary text-ink'
                        : 'bg-surface border-border text-muted hover:border-primary/40'
                    }`}
                  >
                    <Video className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === 'hi' ? 'ऑनलाइन कॉल' : 'Online Call'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, mode: 'inperson' })}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      form.mode === 'inperson'
                        ? 'bg-gold-light border-primary text-ink'
                        : 'bg-surface border-border text-muted hover:border-primary/40'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === 'hi' ? 'प्रत्यक्ष (इंदौर)' : 'In-Person (Indore)'}</span>
                  </button>
                </div>
              </div>

              {/* Preferred Date & Exact Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === 'hi' ? 'पसंदीदा दिनांक *' : 'Preferred Date *'}</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={form.preferredDate}
                    onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-border text-ink text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    <span>{lang === 'hi' ? 'उपयुक्त समय' : 'Preferred Time'}</span>
                  </label>
                  <input
                    type="time"
                    value={form.exactTime}
                    onChange={(e) => setForm({ ...form, exactTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 border border-border text-ink text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Time Slot Pills */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">
                  {lang === 'hi' ? 'समय अवधि (Slot)' : 'Time Window'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = form.preferredSlot === slot.id
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setForm({ ...form, preferredSlot: slot.id })}
                        className={`px-3 py-2 rounded-xl border text-[11px] font-medium text-center transition-all ${
                          active
                            ? 'bg-gold-light border-primary text-ink font-semibold'
                            : 'bg-surface border-border text-muted hover:border-primary/40'
                        }`}
                      >
                        {lang === 'hi' ? slot.hi : slot.en}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Birth Details / Question */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">
                  {lang === 'hi'
                    ? 'जन्म विवरण या विशेष प्रश्न (वैकल्पिक)'
                    : 'Birth Details (DOB, Time, Place) or Question (Optional)'}
                </label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder={
                    lang === 'hi'
                      ? 'उदा. 15 मई 1990, 2:30 PM, इंदौर — करियर व विवाह परामर्श...'
                      : 'e.g. 15 May 1990, 2:30 PM, Indore — career & marriage guidance...'
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-cream/40 border border-border text-ink text-sm placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* UPI QR Payment Gateway Toggle (Optional) */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setShowPayment((v) => !v)}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-primary/40 bg-gold-light/50 text-xs font-bold text-primary hover:bg-gold-light transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <QrCode className="w-4 h-4" />
                    <span>
                      {lang === 'hi'
                        ? 'UPI QR द्वारा भुगतान करें (10% कट सहित)'
                        : 'Pay via UPI QR Gateway (10% Website Cut)'}
                    </span>
                  </span>
                  <span>{showPayment ? '−' : '+'}</span>
                </button>

                {showPayment && (
                  <UpiPaymentPanel
                    amount={paymentAmount}
                    onAmountChange={setPaymentAmount}
                    utr={utr}
                    onUtrChange={setUtr}
                    topicLabel={TOPICS.find((t) => t.id === form.topic)?.en || 'Consultation'}
                    onRecordPayment={(entry) =>
                      setPaymentSavedNotice(
                        lang === 'hi'
                          ? `₹${entry.amount} दर्ज किया गया (10% कट: ₹${entry.cut10})`
                          : `Saved ₹${entry.amount} (10% Website Cut: ₹${entry.cut10})`
                      )
                    }
                  />
                )}

                {paymentSavedNotice && (
                  <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                    {paymentSavedNotice}
                  </div>
                )}
              </div>

              {/* Submit */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="btn-primary w-full py-3.5 px-6 text-xs sm:text-sm uppercase tracking-wider gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>
                    {lang === 'hi'
                      ? 'व्हाट्सएप पर समय कन्फर्म करें'
                      : 'Confirm Slot via WhatsApp'}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
