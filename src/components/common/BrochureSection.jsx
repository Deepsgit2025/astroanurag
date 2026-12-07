import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  Download,
  ExternalLink,
  Eye,
  X,
  Heart,
  Sun,
  Compass,
  Phone,
  CheckCircle2,
  Tag,
  Calendar,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useBooking } from '../../context/BookingContext';

const PILLARS = [
  {
    id: 'inner-child',
    icon: Heart,
    accent: 'from-rose-500/20 to-amber-500/10 border-rose-400/30 text-rose-200',
    activeRing: 'ring-2 ring-rose-300/60 bg-white/15',
    title: {
      en: 'Inner Child Healing',
      hi: 'इनर चाइल्ड हीलिंग',
    },
    desc: {
      en: 'Release subconscious emotional blocks, childhood conditioning, and unspoken patterns.',
      hi: 'अवचेतन भावनात्मक अवरोधों, बचपन की कंडीशनिंग और पुराने पैटर्न से मुक्ति पाएं।',
    },
  },
  {
    id: 'self-love',
    icon: Sun,
    accent: 'from-amber-400/20 to-yellow-500/10 border-amber-300/30 text-amber-200',
    activeRing: 'ring-2 ring-amber-300/60 bg-white/15',
    title: {
      en: 'Self Love & Worth',
      hi: 'सेल्फ लव और आत्म-सम्मान',
    },
    desc: {
      en: 'Rebuild deep emotional resilience, healthy boundaries, and authentic confidence.',
      hi: 'गहरा भावनात्मक संतुलन, स्वस्थ सीमाएं और सच्चा आत्मविश्वास विकसित करें।',
    },
  },
  {
    id: 'chakra',
    icon: Compass,
    accent: 'from-teal-400/20 to-violet-500/10 border-teal-300/30 text-teal-200',
    activeRing: 'ring-2 ring-teal-300/60 bg-white/15',
    title: {
      en: 'Chakra Alignment',
      hi: 'चक्र संतुलन (अलाइनमेंट)',
    },
    desc: {
      en: 'Harmonize your seven energy centers through breathwork, meditation, and Yog Dhara practices.',
      hi: 'प्राणायाम, ध्यान और योग धारा अभ्यास से सातों ऊर्जा केंद्रों को संतुलित करें।',
    },
  },
];

const SESSION_PLAN = [
  { num: '01', pillar: 'inner-child', en: 'Know Your Inner Self & Core Patterns', hi: 'अपने आंतरिक स्व और मूल पैटर्न को जानें' },
  { num: '02', pillar: 'inner-child', en: 'Emotional Detox & Forgiveness Release', hi: 'भावनात्मक शुद्धि और क्षमा अभ्यास' },
  { num: '03', pillar: 'inner-child', en: 'Inner Child Dialogue & Reparenting', hi: 'इनर चाइल्ड संवाद और हीलिंग' },
  { num: '04', pillar: 'self-love', en: 'Breaking Limiting Beliefs & Fear Loops', hi: 'सीमित मान्यताओं और भय के चक्र को तोड़ना' },
  { num: '05', pillar: 'self-love', en: 'Mirror Work & Self-Compassion Rituals', hi: 'मिरर वर्क और आत्म-करुणा अभ्यास' },
  { num: '06', pillar: 'self-love', en: 'Healthy Boundaries & Relationship Harmony', hi: 'स्वस्थ सीमाएं और संबंध सामंजस्य' },
  { num: '07', pillar: 'chakra', en: 'Root & Sacral Grounding (Yog Dhara)', hi: 'मूलाधार और स्वाधिष्ठान ग्राउंडिंग (योग धारा)' },
  { num: '08', pillar: 'chakra', en: 'Solar Plexus & Personal Power Activation', hi: 'मणिपुर चक्र और आत्म-शक्ति जागरण' },
  { num: '09', pillar: 'chakra', en: 'Heart Center Expansion & Gratitude Flow', hi: 'अनाहत चक्र विस्तार और कृतज्ञता प्रवाह' },
  { num: '10', pillar: 'chakra', en: 'Throat & Third-Eye Clarity Breathwork', hi: 'विशुद्धि और आज्ञा चक्र स्पष्टता प्राणायाम' },
  { num: '11', pillar: 'chakra', en: 'Crown Silence & Guided Deep Meditation', hi: 'सहस्रार मौन और निर्देशित गहन ध्यान' },
  { num: '12', pillar: 'self-love', en: 'Daily Sadhana & Lifestyle Integration', hi: 'दैनिक साधना और जीवनशैली एकीकरण' },
  { num: '13', pillar: 'inner-child', en: 'Personal Transformation Roadmap & Check-in', hi: 'व्यक्तिगत रूपांतरण रोडमैप और समीक्षा' },
];

export default function BrochureSection() {
  const { lang } = useLanguage();
  const { openBooking } = useBooking();
  const [selectedPillar, setSelectedPillar] = useState('all');
  const [showPreview, setShowPreview] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 25, active: false });

  useEffect(() => {
    if (!showPreview) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowPreview(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPreview]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const filteredSessions =
    selectedPillar === 'all'
      ? SESSION_PLAN
      : SESSION_PLAN.filter((item) => item.pillar === selectedPillar);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#45223B] via-[#16173A] to-[#2A4E63] text-white border border-[#B07D3A]/35 shadow-2xl p-6 sm:p-10 transition-shadow duration-300"
      >
        {/* Cursor-reactive celestial spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: spotlight.active ? 1 : 0.45,
            background: `radial-gradient(620px circle at ${spotlight.x}% ${spotlight.y}%, rgba(251, 191, 36, 0.16), rgba(244, 114, 182, 0.08) 42%, transparent 70%)`,
          }}
        />

        {/* Top Highlight Banner */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-white/15">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-amber-300/30 text-amber-200 text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>ResetYourSoul &amp; Yog Dhara</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400/25 to-rose-400/25 border border-amber-300/40 text-amber-100 text-xs sm:text-sm font-semibold">
            <Tag className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>
              {lang === 'en'
                ? 'Order Now & Get Up to 10% Discount • Limited Slots'
                : 'अभी बुक करें और 10% तक की छूट पाएं • सीमित स्थान'}
            </span>
          </div>
        </div>

        {/* Main Header + Primary Actions */}
        <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              {lang === 'en' ? 'Official Program Brochure' : 'आधिकारिक कार्यक्रम ब्रोशर'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight text-white">
              {lang === 'en'
                ? 'Explore Your Self — Self Transformation Program'
                : 'स्वयं को जानें — आत्म-रूपांतरण कार्यक्रम'}
            </h2>
            <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-2xl">
              {lang === 'en'
                ? 'A structured 13-session journey guided by Pt. Anurag Shastri & Yog Dhara, uniting Inner Child Healing, Self Love, and Chakra Alignment into practical daily transformation.'
                : 'पं. अनुराग शास्त्री और योग धारा द्वारा निर्देशित 13-सत्रों की व्यवस्थित यात्रा, जो इनर चाइल्ड हीलिंग, सेल्फ लव और चक्र संतुलन को दैनिक जीवन के रूपांतरण से जोड़ती है।'}
            </p>

            {/* Interactive Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#241a2b] font-semibold text-sm shadow-lg shadow-amber-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>{lang === 'en' ? 'Preview Brochure' : 'ब्रोशर प्रीव्यू देखें'}</span>
              </button>

              <a
                href="/resetyoursoul-brochure.pdf"
                download="ResetYourSoul-Self-Transformation-Brochure.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>{lang === 'en' ? 'Download PDF' : 'PDF डाउनलोड करें'}</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  openBooking({
                    topic: 'energy',
                    notes:
                      lang === 'en'
                        ? 'ResetYourSoul & Yog Dhara — Self Transformation Program (13-Session Plan, 10% offer inquiry)'
                        : 'ResetYourSoul & Yog Dhara — आत्म-रूपांतरण कार्यक्रम (13-सत्र योजना)',
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-500/25 hover:bg-rose-500/35 text-rose-100 border border-rose-300/40 font-semibold text-sm transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-rose-200" />
                <span>{lang === 'en' ? 'Enroll / Book Slot' : 'स्लॉट बुक करें'}</span>
              </button>
            </div>

            {/* Direct Brochure Helplines */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs sm:text-sm text-purple-100/85">
              <span className="inline-flex items-center gap-1.5 font-medium text-amber-200">
                <Phone className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Program Desk:' : 'संपर्क सूत्र:'}</span>
              </span>
              <a
                href="tel:+919243419282"
                className="underline decoration-amber-300/50 hover:text-amber-200 transition-colors"
              >
                +91 92434 19282
              </a>
              <span aria-hidden="true" className="text-white/30">•</span>
              <a
                href="tel:+917566578458"
                className="underline decoration-amber-300/50 hover:text-amber-200 transition-colors"
              >
                +91 75665 78458
              </a>
            </div>
          </div>

          {/* 3 Interactive Pillar Cards */}
          <div className="lg:col-span-5 grid gap-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isSelected = selectedPillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() =>
                    setSelectedPillar((prev) => (prev === pillar.id ? 'all' : pillar.id))
                  }
                  className={`text-left rounded-2xl p-4 bg-gradient-to-r ${pillar.accent} border transition-all duration-200 hover:translate-x-1 cursor-pointer ${
                    isSelected ? pillar.activeRing : 'hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-white/10 shrink-0">
                      <Icon className="w-4 h-4 text-amber-200" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-base font-bold text-white">
                          {pillar.title[lang]}
                        </h3>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/10 text-amber-200">
                          {isSelected
                            ? lang === 'en'
                              ? 'Filtered'
                              : 'फ़िल्टर सक्रिय'
                            : lang === 'en'
                              ? 'Filter'
                              : 'फ़िल्टर'}
                        </span>
                      </div>
                      <p className="text-xs text-purple-100/85 leading-relaxed">
                        {pillar.desc[lang]}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 13-Item Interactive Session Plan */}
        <div className="relative z-10 mt-9 pt-7 border-t border-white/15">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-300" />
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                {lang === 'en'
                  ? '13-Session Transformation Plan'
                  : '13-सत्र आत्म-रूपांतरण योजना'}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedPillar('all')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  selectedPillar === 'all'
                    ? 'bg-amber-400 text-[#241a2b]'
                    : 'bg-white/10 text-purple-100 hover:bg-white/20'
                }`}
              >
                {lang === 'en' ? 'All 13 Sessions' : 'सभी 13 सत्र'}
              </button>
              {PILLARS.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillar(pillar.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    selectedPillar === pillar.id
                      ? 'bg-amber-400 text-[#241a2b]'
                      : 'bg-white/10 text-purple-100 hover:bg-white/20'
                  }`}
                >
                  {pillar.title[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {filteredSessions.map((session) => (
              <div
                key={session.num}
                className="group flex items-center gap-3 rounded-xl px-3.5 py-2.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-amber-300/35 transition-all"
              >
                <span className="font-mono text-xs font-bold px-2 py-1 rounded-lg bg-amber-400/20 text-amber-200 border border-amber-300/25 shrink-0">
                  {session.num}
                </span>
                <span className="text-xs sm:text-sm text-purple-50 leading-snug">
                  {session[lang]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive PDF Brochure Modal Viewer */}
      {showPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            lang === 'en'
              ? 'ResetYourSoul Self Transformation Brochure Preview'
              : 'ResetYourSoul आत्म-रूपांतरण ब्रोशर प्रीव्यू'
          }
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setShowPreview(false)}
        >
          <div
            className="relative w-full max-w-5xl h-[88vh] flex flex-col rounded-2xl overflow-hidden bg-[#16173A] border border-[#B07D3A]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#45223B] border-b border-white/15 text-white">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-bold leading-tight">
                    {lang === 'en'
                      ? 'ResetYourSoul & Yog Dhara — Brochure'
                      : 'ResetYourSoul & Yog Dhara — ब्रोशर'}
                  </h3>
                  <p className="text-[11px] text-purple-200/80">
                    {lang === 'en'
                      ? 'Explore Your Self • Self Transformation Program'
                      : 'स्वयं को जानें • आत्म-रूपांतरण कार्यक्रम'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/resetyoursoul-brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                  <span className="hidden sm:inline">
                    {lang === 'en' ? 'Open Tab' : 'नए टैब में खोलें'}
                  </span>
                </a>
                <a
                  href="/resetyoursoul-brochure.pdf"
                  download="ResetYourSoul-Self-Transformation-Brochure.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-[#241a2b] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Download' : 'डाउनलोड'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowPreview(false)}
                  aria-label={lang === 'en' ? 'Close brochure preview' : 'ब्रोशर प्रीव्यू बंद करें'}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Frame */}
            <div className="flex-1 bg-[#140b26] relative">
              <iframe
                src="/resetyoursoul-brochure.pdf#view=FitH"
                title={
                  lang === 'en'
                    ? 'ResetYourSoul Self Transformation Brochure PDF'
                    : 'ResetYourSoul आत्म-रूपांतरण ब्रोशर PDF'
                }
                className="w-full h-full border-0"
              />
            </div>

            {/* Mobile/Fallback Footer */}
            <div className="px-4 sm:px-6 py-2.5 bg-[#45223B] border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-purple-100/85">
              <span>
                {lang === 'en'
                  ? 'If your mobile browser does not display inline PDFs, use Download or Open Tab above.'
                  : 'यदि आपके मोबाइल ब्राउज़र में PDF दिखाई न दे, तो ऊपर दिए गए डाउनलोड या नए टैब बटन का उपयोग करें।'}
              </span>
              <span className="text-amber-200 font-semibold">
                +91 92434 19282 • +91 75665 78458
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
