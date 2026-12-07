// src/data/predictions.js
// Classical Parashari Rule-based interpretations (Original Bilingual Text)

export const safetyDisclaimer = {
  en: "These are traditional Jyotish energetic indications, not guaranteed outcomes, and accuracy depends on exact birth time and place. They are not a substitute for medical, legal or financial advice.",
  hi: "यह पारंपरिक वैदिक ज्योतिष के अनुसार ग्रह स्थितियों का सांकेतिक अध्ययन है, कोई अटल पूर्वघोषणा नहीं। इसकी सटीकता पूर्णतः जन्म समय व स्थान पर निर्भर करती है। यह चिकित्सीय, विधिक या वित्तीय सलाह का विकल्प नहीं है।",
}

export const remediesPerPlanet = {
  Sun: {
    mantra: { en: "Om Suryaya Namaha (108 times at sunrise)", hi: "ॐ सूर्याय नमः (प्रातःकाल 108 बार)" },
    day: { en: "Sunday", hi: "रविवार" },
    color: { en: "Saffron / Copper", hi: "केसरिया अथवा तांबई" },
    charity: { en: "Donate wheat, jaggery or copper vessels to elders or spiritual places.", hi: "गेहूं, गुड़ अथवा तांबे के पात्र का दान करें।" },
    gemstoneAdvice: {
      en: "Ruby (Manikya) may be considered to strengthen self-confidence, but consult an experienced astrologer before wearing any gemstone.",
      hi: "आत्मबल वृद्धि हेतु माणिक्य का विचार किया जा सकता है, किंतु रत्न धारण से पूर्व योग्य ज्योतिषी का परामर्श अवश्य लें।",
    },
  },
  Moon: {
    mantra: { en: "Om Chandraya Namaha (evening time)", hi: "ॐ चंद्राय नमः (संध्या समय)" },
    day: { en: "Monday", hi: "सोमवार" },
    color: { en: "Pearl White / Milky Silver", hi: "दूधिया सफेद अथवा चांदी" },
    charity: { en: "Offer water or milk to travelers, support maternal figures.", hi: "जल या दूध की सेवा करें, मातृपक्ष का सम्मान करें।" },
    gemstoneAdvice: {
      en: "Natural Pearl (Moti) helps soothe turbulent emotional waves; consult an experienced astrologer before wearing any gemstone.",
      hi: "मन की शांति हेतु मोती का विचार किया जा सकता है; रत्न धारण से पूर्व व्यक्तिगत परामर्श अवश्य लें।",
    },
  },
  Mars: {
    mantra: { en: "Om Bhaumaya Namaha or Hanuman Chalisa", hi: "ॐ भौमाय नमः अथवा श्री हनुमान चालीसा" },
    day: { en: "Tuesday", hi: "मंगलवार" },
    color: { en: "Vermilion Red", hi: "सिंदूरी लाल" },
    charity: { en: "Donate red lentils (masoor dal) or volunteer in physical service.", hi: "मसूर की दाल का दान करें अथवा सेवा कार्यों में श्रमदान करें।" },
    gemstoneAdvice: {
      en: "Red Coral (Moonga) enhances vitality and courage; consult an experienced astrologer before wearing any gemstone.",
      hi: "साहस और ऊर्जा संवर्धन हेतु मूंगा पहना जाता है; रत्न धारण से पूर्व परामर्श अनिवार्य है।",
    },
  },
  Mercury: {
    mantra: { en: "Om Budhaya Namaha", hi: "ॐ बुधाय नमः" },
    day: { en: "Wednesday", hi: "बुधवार" },
    color: { en: "Emerald Green", hi: "हरा" },
    charity: { en: "Feed green fodder to cows, donate books or stationery to students.", hi: "गोमाता को हरा चारा खिलाएं, विद्यार्थियों को पुस्तकें भेंट करें।" },
    gemstoneAdvice: {
      en: "Emerald (Panna) stimulates analytical intellect; consult an experienced astrologer before wearing any gemstone.",
      hi: "बुद्धि व व्यापारिक सूझबूझ हेतु पन्ना शुभ माना गया है; रत्न धारण से पूर्व परामर्श अवश्य लें।",
    },
  },
  Jupiter: {
    mantra: { en: "Om Brihaspataye Namaha", hi: "ॐ बृहस्पतये नमः" },
    day: { en: "Thursday", hi: "गुरुवार" },
    color: { en: "Warm Yellow / Turmeric", hi: "हल्दी पीला" },
    charity: { en: "Donate yellow lentils, bananas, or support educational teachers.", hi: "चने की दाल, पीले फल अथवा आदरणीय गुरुजनों का सम्मान करें।" },
    gemstoneAdvice: {
      en: "Yellow Sapphire (Pukhraj) invokes divine wisdom and auspicious grace; consult an experienced astrologer before wearing any gemstone.",
      hi: "ज्ञान और भाग्य वृद्धि हेतु पुखराज का सुझाव दिया जाता है; धारण से पूर्व ज्योतिषी परामर्श लें।",
    },
  },
  Venus: {
    mantra: { en: "Om Shukraya Namaha", hi: "ॐ शुक्राय नमः" },
    day: { en: "Friday", hi: "शुक्रवार" },
    color: { en: "Pure White / Pastel Rose", hi: "शुभ्र सफेद अथवा गुलाबी" },
    charity: { en: "Donate rice, mishri or assist women welfare initiatives.", hi: "चावल, मिश्री का दान करें व नारी शक्ति का यथोचित सम्मान करें।" },
    gemstoneAdvice: {
      en: "Diamond or White Sapphire enhances harmony and aesthetic refinement; consult an experienced astrologer before wearing any gemstone.",
      hi: "सौंदर्य व वैवाहिक सौहार्द हेतु श्वेत पुखराज या हीरा विचारणीय है; पूर्व परामर्श लें।",
    },
  },
  Saturn: {
    mantra: { en: "Om Sham Shanaischaraya Namaha", hi: "ॐ शं शनैश्चराय नमः" },
    day: { en: "Saturday", hi: "शनिवार" },
    color: { en: "Navy Blue / Charcoal", hi: "गहरा नीला अथवा काला" },
    charity: { en: "Help manual workers, feed black dogs or birds, donate mustard oil.", hi: "श्रमिकों की सहायता करें, पक्षियों को दाना डालें, तिल का दान करें।" },
    gemstoneAdvice: {
      en: "Blue Sapphire (Neelam) requires extreme care and prior testing; consult an experienced astrologer before wearing any gemstone.",
      hi: "नीलम अत्यंत तीव्र प्रभावक रत्न है, बिना योग्य ज्योतिषी परीक्षण के इसे कदापि न पहनें।",
    },
  },
  Rahu: {
    mantra: { en: "Om Rahave Namaha (during dusk)", hi: "ॐ राहवे नमः (सायंकाल)" },
    day: { en: "Wednesday or Saturday evening", hi: "बुधवार अथवा शनिवार संध्या" },
    color: { en: "Smoky Grey", hi: "धूम्र वर्ण" },
    charity: { en: "Donate blankets or multi-grain food to shelters.", hi: "कंबल अथवा सप्तधान्य का जरूरतमंदों को दान करें।" },
    gemstoneAdvice: {
      en: "Hessonite (Gomed) stabilizes mental illusions; consult an experienced astrologer before wearing any gemstone.",
      hi: "मानसिक स्थिरता हेतु गोमेद का विचार किया जाता है; पूर्व परामर्श आवश्यक है।",
    },
  },
  Ketu: {
    mantra: { en: "Om Ketave Namaha", hi: "ॐ केतवे नमः" },
    day: { en: "Tuesday or Thursday", hi: "मंगलवार अथवा गुरुवार" },
    color: { en: "Earthy Brown / Variegated", hi: "चितकबरा अथवा भूरा" },
    charity: { en: "Feed street dogs, practice silent meditation, visit holy hermitages.", hi: "श्वानों को भोजन दें, मौन ध्यान करें एवं आध्यात्मिक स्थानों की यात्रा करें।" },
    gemstoneAdvice: {
      en: "Cat's Eye (Lehsuniya) deepens spiritual introspection; consult an experienced astrologer before wearing any gemstone.",
      hi: "आध्यात्मिक एकाग्रता हेतु लहसुनिया का सुझाव दिया जाता है; पूर्व परामर्श अनिवार्य है।",
    },
  },
}

export function generateParashariPredictions({
  lagnaSign,
  moonSign,
  moonNakshatra,
  planetsMap,
  dashaInfo,
  transits,
}) {
  const currentMD = dashaInfo.currentPeriod?.mahadasha || 'Jupiter'
  const currentAD = dashaInfo.currentPeriod?.antardasha || 'Saturn'

  // 1. Core Lagna Personality
  const lagnaProfile = {
    title: {
      en: `Ascendant in ${lagnaSign.en} (${lagnaSign.lord} as Lagnesha)`,
      hi: `लग्न: ${lagnaSign.hi} (लग्नेश: ${lagnaSign.lord})`,
    },
    nature: {
      en: `Your rising sign in ${lagnaSign.en} shapes your natural temperament, physical aura, and primary lens through which you meet life. Governed by ${lagnaSign.lord}, you tend to carry innate self-direction, resilient vitality, and an inclination toward purposeful self-expression.`,
      hi: `आपका लग्न ${lagnaSign.hi} है, जिसके स्वामी ${lagnaSign.lord} हैं। यह आपके मूल स्वभाव, जीवन दृष्टिकोण और आत्म-छवि का निर्धारण करता है। आपमें स्वाभाविक कर्मठता और व्यावहारिक बुद्धिमत्ता का वास है।`,
    },
  }

  // 2. Moon Sign Emotional Nature
  const moonProfile = {
    title: {
      en: `Moon in ${moonSign.en} (${moonNakshatra.name} Nakshatra)`,
      hi: `चंद्र राशि: ${moonSign.hi} (${moonNakshatra.hi} नक्षत्र)`,
    },
    nature: {
      en: `The natal Moon reflects your inner emotional compass, intuition, and mental sanctuary. In ${moonSign.en}, under ${moonNakshatra.name} ruled by ${moonNakshatra.lord}, your mind seeks clarity through balanced thought, valuing grounded relationships and creative harmony.`,
      hi: `चंद्रमा आपके मन, भावना और अंतःचेतना के स्वामी हैं। ${moonSign.hi} राशि एवं ${moonNakshatra.hi} नक्षत्र में चंद्रमा की स्थिति आपको संवेदनशील, चिंतनशील और विपरीत परिस्थितियों में भी शांति बनाए रखने की शक्ति देती है।`,
    },
  }

  // 3. Life Areas: Career, Wealth, Relationships, Education & Home
  const lifeAreas = [
    {
      key: 'career',
      title: { en: 'Career & Professional Life', hi: 'करियर एवं आजीविका' },
      guidance: {
        en: `Your 10th house of vocation and the placements of Sun and Saturn suggest strong organizational capacity. Periods favoring strategic expansion occur when your professional efforts align with service, consistent patience, and ethical principles.`,
        hi: `दशम भाव एवं कर्मकारक शनि की स्थिति सूचित करती है कि निरंतर प्रयास, तकनीकी या प्रबंधकीय कौशल और नीतिगत निर्णय आपके करियर को सुदृढ़ आधार प्रदान करेंगे।`,
      },
    },
    {
      key: 'wealth',
      title: { en: 'Wealth & Financial Stability', hi: 'धन एवं आर्थिक संतुलन' },
      guidance: {
        en: `The 2nd and 11th house configurations indicate that wealth grows best through diversified investments, disciplined saving habits, and collaborative endeavors rather than speculative impulses.`,
        hi: `धन एवं लाभ भाव के ग्रह संकेत देते हैं कि समझदारी से की गई बचत, दीर्घकालिक निवेश और वित्तीय अनुशासन से आपके कोष में सतत वृद्धि होगी।`,
      },
    },
    {
      key: 'relationships',
      title: { en: 'Relationships & Harmony', hi: 'संबंध एवं दांपत्य सौहार्द' },
      guidance: {
        en: `The 7th house and Venus point to the importance of mutual respect, emotional transparency, and patience in intimate bonds. Open listening transforms potential friction into enduring partnership warmth.`,
        hi: `सप्तम भाव और शुक्र का प्रभाव स्पष्ट करता है कि दांपत्य व साझेदारी में परस्पर संवाद, सम्मान और अहंकार के त्याग से सुखद सामंजस्य बना रहेगा।`,
      },
    },
    {
      key: 'education',
      title: { en: 'Intellect, Learning & Growth', hi: 'विद्या, बुद्धि एवं ज्ञान' },
      guidance: {
        en: `Mercury and Jupiter support ongoing self-study, higher conceptual skills, and the synthesis of classical wisdom with modern technical mastery.`,
        hi: `बुध एवं गुरु की शुभ दृष्टि आपकी अध्ययनशीलता और नई विद्याओं को शीघ्र आत्मसात करने की क्षमता को बल प्रदान करती है।`,
      },
    },
  ]

  // 4. Dasha Forecasts (Current period & Next 12 Months)
  const dashaForecast = {
    current: {
      en: `You are currently experiencing the Mahadasha of ${currentMD} with the Antardasha of ${currentAD}. This energetic chapter highlights structural consolidation, emotional refinement, and purposeful life recalibration.`,
      hi: `वर्तमान में आप ${currentMD} की महादशा में ${currentAD} की अंतर्दशा से गुजर रहे हैं। यह कालखंड प्राथमिकताओं के पुनर्मूल्यांकन, संयम और ठोस प्रगति का समय है।`,
    },
    next12Months: {
      en: `Over the coming 12 months, Jupiter's transit through house ${transits.jupiter.houseFromMoon} relative to your Moon fosters mental perspective, while Saturn in house ${transits.saturn.houseFromMoon} calls for diligent boundary-setting and practical perseverance.`,
      hi: `आगामी 12 महीनों में गुरु का गोचर आपके आत्मबल और विवेक को बढ़ाएगा, वहीं शनि का गोचर कर्म में एकाग्रता और धैर्य की अपेक्षा रखता है।`,
    },
  }

  return {
    lagnaProfile,
    moonProfile,
    lifeAreas,
    dashaForecast,
    remedies: remediesPerPlanet[currentMD] || remediesPerPlanet.Jupiter,
  }
}

