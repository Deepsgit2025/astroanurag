import React, { useMemo, useState } from 'react';
import { Gem, Sparkles, ShieldAlert, CheckCircle2, MessageCircle, Calendar, Hand } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useBooking } from '../../context/BookingContext';
import { siteContent } from '../../data/content';

// Sign index 0 (Aries) .. 11 (Pisces) -> Lords of Lagna (1st), 5th, 9th
const SIGN_LORDS = [
  'Mars',    // 0 Aries
  'Venus',   // 1 Taurus
  'Mercury', // 2 Gemini
  'Moon',    // 3 Cancer
  'Sun',     // 4 Leo
  'Mercury', // 5 Virgo
  'Venus',   // 6 Libra
  'Mars',    // 7 Scorpio
  'Jupiter', // 8 Sagittarius
  'Saturn',  // 9 Capricorn
  'Saturn',  // 10 Aquarius
  'Jupiter', // 11 Pisces
];

const SIGN_INDEX_BY_EN = {
  Aries: 0,
  Taurus: 1,
  Gemini: 2,
  Cancer: 3,
  Leo: 4,
  Virgo: 5,
  Libra: 6,
  Scorpio: 7,
  Sagittarius: 8,
  Capricorn: 9,
  Aquarius: 10,
  Pisces: 11,
};

const PLANET_GEMSTONES = {
  Sun: {
    planetEn: 'Sun (Surya)',
    planetHi: 'सूर्य (Sun)',
    stoneEn: 'Ruby (Manikya)',
    stoneHi: 'माणिक्य (Ruby)',
    substituteEn: 'Red Garnet / Sunstone',
    substituteHi: 'तामड़ा / सनस्टोन',
    swatch: 'from-rose-600 via-red-500 to-amber-500',
    badgeBg: 'bg-rose-50 text-rose-800 border-rose-200',
    ratti: '3.25 – 5.25 Ratti',
    metal: { en: 'Gold or Copper', hi: 'सोना या तांबा' },
    finger: { en: 'Ring Finger (Anamika)', hi: 'अनामिका उंगली (Ring Finger)' },
    day: { en: 'Sunday Morning (Sunrise)', hi: 'रविवार प्रातः (सूर्योदय के बाद)' },
    mantra: 'ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः',
    caution: false,
  },
  Moon: {
    planetEn: 'Moon (Chandra)',
    planetHi: 'चंद्र (Moon)',
    stoneEn: 'Natural Pearl (Moti)',
    stoneHi: 'मोती (Natural Pearl)',
    substituteEn: 'Moonstone (Chandrakant)',
    substituteHi: 'चंद्रकांत मणि (Moonstone)',
    swatch: 'from-slate-100 via-sky-100 to-amber-50',
    badgeBg: 'bg-sky-50 text-sky-900 border-sky-200',
    ratti: '4.25 – 6.25 Ratti',
    metal: { en: 'Silver', hi: 'चांदी' },
    finger: { en: 'Little Finger (Kanishthika)', hi: 'कनिष्ठिका उंगली (Little Finger)' },
    day: { en: 'Monday Morning (Shukla Paksha)', hi: 'सोमवार प्रातः (शुक्ल पक्ष)' },
    mantra: 'ॐ श्रां श्रीं श्रौं सः चंद्रमसे नमः',
    caution: false,
  },
  Mars: {
    planetEn: 'Mars (Mangal)',
    planetHi: 'मंगल (Mars)',
    stoneEn: 'Red Coral (Moonga)',
    stoneHi: 'मूंगा (Red Coral)',
    substituteEn: 'Carnelian / Red Jasper',
    substituteHi: 'कार्नेलियन / लाल अकीक',
    swatch: 'from-red-500 via-orange-500 to-rose-400',
    badgeBg: 'bg-orange-50 text-orange-900 border-orange-200',
    ratti: '5.25 – 7.25 Ratti',
    metal: { en: 'Copper or Gold', hi: 'तांबा या सोना' },
    finger: { en: 'Ring Finger (Anamika)', hi: 'अनामिका उंगली (Ring Finger)' },
    day: { en: 'Tuesday Morning', hi: 'मंगलवार प्रातः' },
    mantra: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः',
    caution: false,
  },
  Mercury: {
    planetEn: 'Mercury (Budha)',
    planetHi: 'बुध (Mercury)',
    stoneEn: 'Emerald (Panna)',
    stoneHi: 'पन्ना (Emerald)',
    substituteEn: 'Peridot / Green Onyx',
    substituteHi: 'पेरिडॉट / मरगज',
    swatch: 'from-emerald-600 via-teal-500 to-green-400',
    badgeBg: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    ratti: '4.25 – 6.25 Ratti',
    metal: { en: 'Gold or Silver', hi: 'सोना या चांदी' },
    finger: { en: 'Little Finger (Kanishthika)', hi: 'कनिष्ठिका उंगली (Little Finger)' },
    day: { en: 'Wednesday Morning', hi: 'बुधवार प्रातः' },
    mantra: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः',
    caution: false,
  },
  Jupiter: {
    planetEn: 'Jupiter (Guru)',
    planetHi: 'बृहस्पति / गुरु (Jupiter)',
    stoneEn: 'Yellow Sapphire (Pukhraj)',
    stoneHi: 'पुखराज (Yellow Sapphire)',
    substituteEn: 'Yellow Topaz / Citrine (Sunela)',
    substituteHi: 'सुनहला / पीला टोपाज़',
    swatch: 'from-amber-400 via-yellow-400 to-orange-300',
    badgeBg: 'bg-amber-50 text-amber-900 border-amber-200',
    ratti: '4.25 – 6.25 Ratti',
    metal: { en: 'Gold (or Panchdhatu)', hi: 'सोना (या पंचधातु)' },
    finger: { en: 'Index Finger (Tarjani)', hi: 'तर्जनी उंगली (Index Finger)' },
    day: { en: 'Thursday Morning', hi: 'गुरुवार प्रातः' },
    mantra: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः',
    caution: false,
  },
  Venus: {
    planetEn: 'Venus (Shukra)',
    planetHi: 'शुक्र (Venus)',
    stoneEn: 'Diamond / White Sapphire (Heera)',
    stoneHi: 'हीरा / सफेद पुखराज (ओपल)',
    substituteEn: 'White Opal / Zircon',
    substituteHi: 'सफेद ओपल / ज़िरकॉन',
    swatch: 'from-violet-200 via-pink-100 to-sky-100',
    badgeBg: 'bg-violet-50 text-violet-900 border-violet-200',
    ratti: '0.50 – 1.00 Ct (Opal: 5–7 Ratti)',
    metal: { en: 'Silver or Platinum / White Gold', hi: 'चांदी या प्लेटिनम' },
    finger: { en: 'Ring or Middle Finger', hi: 'अनामिका या मध्यमा उंगली' },
    day: { en: 'Friday Morning', hi: 'शुक्रवार प्रातः' },
    mantra: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः',
    caution: false,
  },
  Saturn: {
    planetEn: 'Saturn (Shani)',
    planetHi: 'शनि (Saturn)',
    stoneEn: 'Blue Sapphire (Neelam)',
    stoneHi: 'नीलम (Blue Sapphire)',
    substituteEn: 'Amethyst (Jamuniya) / Blue Spinel',
    substituteHi: 'जमुनिया (Amethyst) / नीली',
    swatch: 'from-indigo-700 via-blue-600 to-violet-600',
    badgeBg: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    ratti: '4.25 – 6.25 Ratti (Trial first)',
    metal: { en: 'Silver or Ashtadhatu', hi: 'चांदी या अष्टधातु' },
    finger: { en: 'Middle Finger (Madhyama)', hi: 'मध्यमा उंगली (Middle Finger)' },
    day: { en: 'Saturday Evening', hi: 'शनिवार सायंकाल' },
    mantra: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः',
    caution: true,
  },
};

export default function GemstonePanel({ kundliResult }) {
  const { lang } = useLanguage();
  const { openBooking } = useBooking();
  const [selectedRole, setSelectedRole] = useState('life');

  const suggestions = useMemo(() => {
    const lagnaEn = kundliResult?.lagna?.sign?.en || 'Aries';
    const lagnaIdx = SIGN_INDEX_BY_EN[lagnaEn] ?? 0;

    const firstLord = SIGN_LORDS[lagnaIdx];
    const fifthLord = SIGN_LORDS[(lagnaIdx + 4) % 12];
    const ninthLord = SIGN_LORDS[(lagnaIdx + 8) % 12];

    const items = [
      {
        role: 'life',
        label: { en: 'Life Stone (Lagna Ratna)', hi: 'जीवन रत्न (लग्नेश रत्न)' },
        houseNote: {
          en: `1st House Lord (${firstLord}) — Supports vitality, confidence, health, and life direction.`,
          hi: `प्रथम भाव (लग्नेश ${firstLord}) — स्वास्थ्य, आत्मविश्वास, व्यक्तित्व और जीवन-दिशा को सशक्त करता है।`,
        },
        gem: PLANET_GEMSTONES[firstLord],
      },
      {
        role: 'lucky',
        label: { en: 'Lucky Stone (Bhagya Ratna)', hi: 'भाग्य रत्न (नवमेश रत्न)' },
        houseNote: {
          en: `9th House Lord (${ninthLord}) — Enhances fortune, dharma, higher growth, and timely opportunities.`,
          hi: `नवम भाव (भाग्येश ${ninthLord}) — सौभाग्य, धर्म, उच्च प्रगति और शुभ अवसरों में वृद्धि करता है।`,
        },
        gem: PLANET_GEMSTONES[ninthLord],
      },
      {
        role: 'benefic',
        label: { en: 'Wisdom Stone (Punya Ratna)', hi: 'पुण्य रत्न (पंचमेश रत्न)' },
        houseNote: {
          en: `5th House Lord (${fifthLord}) — Strengthens intellect, creativity, education, and inner clarity.`,
          hi: `पंचम भाव (पंचमेश ${fifthLord}) — बुद्धि, रचनात्मकता, शिक्षा और मानसिक स्पष्टता को बढ़ाता है।`,
        },
        gem: PLANET_GEMSTONES[fifthLord],
      },
    ];

    return items;
  }, [kundliResult]);

  const activeItem = suggestions.find((s) => s.role === selectedRole) || suggestions[0];

  const getStoneWhatsAppUrl = (item) => {
    const lagnaName = kundliResult?.lagna?.sign?.[lang] || kundliResult?.lagna?.sign?.en || '';
    const moonName = kundliResult?.planetsMap?.Moon?.sign?.[lang] || '';
    const stoneTitle = lang === 'hi' ? item.gem.stoneHi : item.gem.stoneEn;
    const msg =
      lang === 'hi'
        ? `नमस्ते अनुराग जी (प्रथम चैट निःशुल्क), मेरी कुंडली (${kundliResult?.meta?.name || ''}, लग्न: ${lagnaName}, चंद्र राशि: ${moonName}) में ${stoneTitle} (${item.label.hi}) सुझाया गया है। क्या मेरे लिए यह रत्न धारण करना शुभ रहेगा?`
        : `Namaste Anurag ji (First Chat Free), my Kundli (${kundliResult?.meta?.name || ''}, Lagna: ${lagnaName}, Moon Sign: ${moonName}) suggests ${stoneTitle} as my ${item.label.en}. I would like your free first-chat guidance before wearing it.`;
    return `${siteContent.brand.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="card-clean p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-light/60 border border-primary/25 text-primary text-[11px] font-bold uppercase tracking-wider">
                <Gem className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'वैदिक रत्न परामर्श पैनल' : 'Vedic Ratna Suggestion Panel'}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                <span>{lang === 'hi' ? 'प्रथम चैट निःशुल्क (First Chat Free)' : 'First Chat Free'}</span>
              </div>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
              {lang === 'hi'
                ? 'आपकी कुंडली के अनुसार शुभ रत्न सुझाव'
                : 'Personalized Gemstone (Ratna) Suggestions'}
            </h3>
            <p className="text-xs sm:text-sm text-muted mt-1 max-w-2xl">
              {lang === 'hi'
                ? 'पराशरी त्रिकोण सिद्धांत (लग्नेश, पंचमेश और नवमेश) के आधार पर आपकी कुंडली के तीन प्रमुख शुभ रत्न।'
                : 'Derived from classical Parashari Trikona principles (1st Lagna, 5th Punya, and 9th Bhagya house lords) for your exact Lagna.'}
            </p>
          </div>
        </div>

        {/* 3 Trikona Stone Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {suggestions.map((item) => {
            const isSelected = item.role === selectedRole;
            return (
              <button
                key={item.role}
                type="button"
                onClick={() => setSelectedRole(item.role)}
                className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-cream border-primary shadow-md ring-2 ring-primary/20'
                    : 'bg-surface border-border hover:border-primary/50 hover:bg-cream/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${item.gem.badgeBg}`}
                  >
                    {item.label[lang]}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.gem.swatch} border border-black/10 flex items-center justify-center shadow-sm shrink-0`}
                  >
                    <Gem className="w-4 h-4 text-ink/80 drop-shadow-sm" />
                  </div>
                </div>

                <h4 className="font-serif text-lg font-bold text-ink leading-snug">
                  {lang === 'hi' ? item.gem.stoneHi : item.gem.stoneEn}
                </h4>
                <p className="text-xs font-semibold text-primary mt-0.5">
                  {lang === 'hi' ? item.gem.planetHi : item.gem.planetEn}
                </p>
                <p className="text-xs text-muted mt-2.5 leading-relaxed">
                  {item.houseNote[lang]}
                </p>

                <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between text-[11px] font-semibold text-ink">
                  <span>{item.gem.ratti}</span>
                  <span className="text-primary">
                    {isSelected
                      ? lang === 'hi'
                        ? 'चयनित'
                        : 'Selected'
                      : lang === 'hi'
                        ? 'विवरण देखें'
                        : 'View Ritual'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Stone Wearing Ritual & Guidance */}
      <div className="card-clean p-6 sm:p-8 bg-gradient-to-br from-white via-cream/40 to-gold-light/20">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-border">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${activeItem.gem.swatch} border border-black/10 flex items-center justify-center shadow-md shrink-0`}
            >
              <Gem className="w-6 h-6 text-ink/85" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary block">
                {activeItem.label[lang]} • {lang === 'hi' ? activeItem.gem.planetHi : activeItem.gem.planetEn}
              </span>
              <h4 className="font-serif text-2xl font-bold text-ink">
                {lang === 'hi' ? activeItem.gem.stoneHi : activeItem.gem.stoneEn}
              </h4>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={getStoneWhatsAppUrl(activeItem)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-4 py-2.5 text-xs uppercase tracking-wider gap-1.5 inline-flex items-center"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{lang === 'hi' ? 'प्रथम चैट निःशुल्क — रत्न पूछें' : 'First Chat Free — Verify Stone'}</span>
            </a>
            <button
              type="button"
              onClick={() =>
                openBooking({
                  topic: 'kundli',
                  notes:
                    lang === 'hi'
                      ? `रत्न परामर्श: ${activeItem.gem.stoneHi} (${activeItem.label.hi})`
                      : `Gemstone Consultation: ${activeItem.gem.stoneEn} (${activeItem.label.en})`,
                })
              }
              className="btn-outline px-4 py-2.5 text-xs uppercase tracking-wider gap-1.5 inline-flex items-center cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>{lang === 'hi' ? 'सत्र बुक करें' : 'Book Consultation'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-surface border border-border">
            <strong className="block text-muted uppercase tracking-wider text-[10px] mb-1">
              {lang === 'hi' ? 'वजन (रत्ती / कैरेट)' : 'Recommended Weight'}
            </strong>
            <span className="font-bold text-ink text-sm">{activeItem.gem.ratti}</span>
          </div>

          <div className="p-4 rounded-xl bg-surface border border-border">
            <strong className="block text-muted uppercase tracking-wider text-[10px] mb-1">
              {lang === 'hi' ? 'धातु एवं उंगली' : 'Metal & Finger'}
            </strong>
            <span className="font-semibold text-ink block">{activeItem.gem.metal[lang]}</span>
            <span className="text-muted inline-flex items-center gap-1 mt-0.5">
              <Hand className="w-3 h-3 text-primary" />
              {activeItem.gem.finger[lang]}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-surface border border-border">
            <strong className="block text-muted uppercase tracking-wider text-[10px] mb-1">
              {lang === 'hi' ? 'धारण दिवस एवं समय' : 'Auspicious Day & Time'}
            </strong>
            <span className="font-semibold text-ink">{activeItem.gem.day[lang]}</span>
          </div>

          <div className="p-4 rounded-xl bg-surface border border-border">
            <strong className="block text-muted uppercase tracking-wider text-[10px] mb-1">
              {lang === 'hi' ? 'उपरत्न (विकल्प)' : 'Uparatna (Substitute)'}
            </strong>
            <span className="font-semibold text-ink">
              {lang === 'hi' ? activeItem.gem.substituteHi : activeItem.gem.substituteEn}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-surface border border-primary/25 sm:col-span-2 lg:col-span-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <strong className="block text-primary uppercase tracking-wider text-[10px] mb-1">
                {lang === 'hi' ? 'प्राण-प्रतिष्ठा मंत्र (108 बार)' : 'Energizing Vedic Mantra (108 Chants)'}
              </strong>
              <span className="font-serif text-base font-bold text-ink">{activeItem.gem.mantra}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {lang === 'hi' ? 'शुक्ल पक्ष में धारण करें' : 'Wear in Shukla Paksha'}
            </span>
          </div>
        </div>

        {/* Ethical & Shadbala Caution */}
        <div
          className={`mt-5 p-4 rounded-xl border text-xs flex items-start gap-3 ${
            activeItem.gem.caution
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-cream border-border text-muted'
          }`}
        >
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
          <p className="leading-relaxed">
            {activeItem.gem.caution
              ? lang === 'hi'
                ? 'विशेष सावधानी: नीलम (Blue Sapphire) एक अत्यंत तीव्र प्रभाव वाला रत्न है। कुंडली में शनि की स्थिति, अंशबल, महादशा और 3-दिवसीय परीक्षण के बिना इसे कभी धारण न करें।'
                : 'Important Caution: Blue Sapphire (Neelam) is a high-intensity gemstone. Always confirm Saturn’s house placement, Shadbala, Dasha, and perform a 3-day trial under Pt. Anurag Tiwari’s guidance before permanent wear.'
              : lang === 'hi'
                ? 'रत्न केवल लग्न के आधार पर सुझाए जाते हैं। किसी भी रत्न को धारण करने से पहले कुंडली में ग्रह की स्थिति (नीच, अस्त, 6/8/12 भाव या महादशा) की व्यक्तिगत जांच अवश्य कराएं।'
                : 'Gemstones depend on both Lagna lordship and planetary dignity (combustion, debilitation, 6/8/12 placement, and active Dasha). Always verify with a personal chart review before wearing.'}
          </p>
        </div>
      </div>
    </div>
  );
}
