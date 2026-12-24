// Text copied by script from the app's own sources (Hikam/client and Hikam/server), never typed by hand:
// scripture and duas must stay letter for letter. To change one, change it in the app and copy it again.

// Surah Al-Fatiha: the Quran in Uthmani script with the Kanz ul Imaan tarjuma
export const FATIHA = [
  {
    ar: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    ur: "اللہ کے نام سے شروع جو بہت مہربان رحمت والا",
    en: "Allah - beginning with the name of - the Most Gracious, the Most Merciful.",
    roman: "Allah ke naam se shuru jo bahut meharbaan rahmat wala",
    hi: "अल्लाह के नाम से शुरू जो बहुत मेहरबान रहमत वाला"
  },
  {
    ar: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ",
    ur: "سب خوبیاں اللہ کو جو مالک سارے جہان والوں کا",
    en: "All praise is to Allah, the Lord Of The Creation.",
    roman: "Sab khoobiyaan Allah ko jo Maalik saare jahaan walon ka",
    hi: "सब खूबियाँ अल्लाह को जो मालिक सारे जहान वालों का"
  },
  {
    ar: "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    ur: "بہت مہربان رحمت والا",
    en: "The Most Gracious, the Most Merciful",
    roman: "Bohot Meherban Rehmat wala",
    hi: "बहुत मेहरबान रहमत वाला"
  },
  {
    ar: "مَٰلِكِ يَوْمِ ٱلدِّينِ",
    ur: "روز جزا کا مالک",
    en: "Owner of the Day of Recompense",
    roman: "Roz-e-Jaza ka Maalik",
    hi: "रोज़े जज़ा का मालिक"
  },
  {
    ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    ur: "ہم تجھی کو پوجیں اور تجھی سے مدد چاہیں",
    en: "You alone we worship and from You alone we seek help (and may we always).",
    roman: "Hum tujhi ko poojen aur tujhi se madad chahen",
    hi: "हम तुझी को पूजें और तुझी से मदद चाहें"
  },
  {
    ar: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ",
    ur: "ہم کو سیدھا راستہ چلا",
    en: "Guide us on the Straight Path.",
    roman: "Hum ko seedha rasta chala",
    hi: "हम को सीधा रास्ता चला"
  },
  {
    ar: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ",
    ur: "راستہ ان کا جن پر تو نے احسان کیا، نہ ان کا جن پر غضب ہوا اور نہ بہکے ہوؤں کا",
    en: "The path of those whom You have favoured – Not the path of those who earned Your anger – nor of those who are astray.",
    roman: "Rasta un ka jin par tu ne ehsaan kiya Na un ka jin par ghazab hua aur na bhatke huon ka",
    hi: "रास्ता उन का जिन पर तू ने एहसान किया न उन का जिन पर ग़ज़ब हुआ और न भटके हुओं का"
  }
];

// Five of the app's everyday duas (constants/duas.ts), in the order of a day
export const DUAS = [
  {
    id: "waking",
    title: {
      roman: "Neend se jagte waqt",
      en: "On waking",
      hi: "नींद से जागते वक़्त",
      ur: "نیند سے جاگتے وقت"
    },
    arabic: "اَلْحَمْدُ لِلّٰهِ الَّذِيْ اَحْيَانَا بَعْدَ مَا اَمَاتَنَا وَاِلَيْهِ النُّشُوْرُ",
    meaning: {
      roman: "Har tareef Allah ke liye hai, jisne humein maut ke baad zinda kiya, aur usi ki taraf uth kar jaana hai.",
      en: "All praise is for Allah, who gave us life after causing us to die, and to Him is the rising.",
      hi: "हर तारीफ़ अल्लाह के लिए है, जिसने हमें मौत के बाद ज़िंदा किया, और उसी की तरफ़ उठकर जाना है।",
      ur: "ہر تعریف اللہ کے لیے ہے، جس نے ہمیں موت کے بعد زندہ کیا، اور اسی کی طرف اٹھ کر جانا ہے۔"
    },
    source: {
      roman: "Sahih Bukhari",
      en: "Sahih al-Bukhari",
      hi: "सहीह बुख़ारी",
      ur: "صحیح بخاری"
    }
  },
  {
    id: "leave-home",
    title: {
      roman: "Ghar se nikalte waqt",
      en: "Leaving the home",
      hi: "घर से निकलते वक़्त",
      ur: "گھر سے نکلتے وقت"
    },
    arabic: "بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ وَلَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ",
    meaning: {
      roman: "Allah ke naam se. Maine Allah par bharosa kiya. Allah ke siwa na koi taaqat hai, na koi bal.",
      en: "In the name of Allah. I place my trust in Allah. There is no power and no strength except with Allah.",
      hi: "अल्लाह के नाम से। मैंने अल्लाह पर भरोसा किया। अल्लाह के सिवा न कोई ताक़त है, न कोई बल।",
      ur: "اللہ کے نام سے۔ میں نے اللہ پر بھروسا کیا۔ اللہ کے سوا نہ کوئی طاقت ہے، نہ کوئی زور۔"
    },
    source: {
      roman: "Abu Dawud, Tirmidhi",
      en: "Abu Dawud, Tirmidhi",
      hi: "अबू दाऊद, तिर्मिज़ी",
      ur: "ابو داؤد، ترمذی"
    }
  },
  {
    id: "before-eating",
    title: {
      roman: "Khana shuru karte waqt",
      en: "Before eating",
      hi: "खाना शुरू करते वक़्त",
      ur: "کھانا شروع کرتے وقت"
    },
    arabic: "بِسْمِ اللّٰهِ",
    meaning: {
      roman: "Allah ke naam se.",
      en: "In the name of Allah.",
      hi: "अल्लाह के नाम से।",
      ur: "اللہ کے نام سے۔"
    },
    source: {
      roman: "Sahih Bukhari, Sahih Muslim",
      en: "Sahih al-Bukhari, Sahih Muslim",
      hi: "सहीह बुख़ारी, सहीह मुस्लिम",
      ur: "صحیح بخاری، صحیح مسلم"
    }
  },
  {
    id: "enter-masjid",
    title: {
      roman: "Masjid mein dakhil hote waqt",
      en: "Entering the masjid",
      hi: "मस्जिद में दाख़िल होते वक़्त",
      ur: "مسجد میں داخل ہوتے وقت"
    },
    arabic: "اَللّٰهُمَّ افْتَحْ لِيْ اَبْوَابَ رَحْمَتِكَ",
    meaning: {
      roman: "Aye Allah, mere liye apni rehmat ke darwaze khol de.",
      en: "O Allah, open for me the doors of Your mercy.",
      hi: "ऐ अल्लाह, मेरे लिए अपनी रहमत के दरवाज़े खोल दे।",
      ur: "اے اللہ، میرے لیے اپنی رحمت کے دروازے کھول دے۔"
    },
    source: {
      roman: "Sahih Muslim",
      en: "Sahih Muslim",
      hi: "सहीह मुस्लिम",
      ur: "صحیح مسلم"
    }
  },
  {
    id: "before-sleep",
    title: {
      roman: "Sone se pehle",
      en: "Before sleep",
      hi: "सोने से पहले",
      ur: "سونے سے پہلے"
    },
    arabic: "بِاسْمِكَ اللّٰهُمَّ اَمُوْتُ وَاَحْيَا",
    meaning: {
      roman: "Aye Allah, tere naam ke saath main marta hoon aur jeeta hoon.",
      en: "In Your name, O Allah, I die and I live.",
      hi: "ऐ अल्लाह, तेरे नाम के साथ मैं मरता हूँ और जीता हूँ।",
      ur: "اے اللہ، تیرے نام کے ساتھ میں مرتا ہوں اور جیتا ہوں۔"
    },
    source: {
      roman: "Sahih Bukhari",
      en: "Sahih al-Bukhari",
      hi: "सहीह बुख़ारी",
      ur: "صحیح بخاری"
    }
  }
];

// The first dhikr of the app's tasbih
export const DHIKR = [
  {
    ar: "سُبْحَانَ ٱللَّٰه",
    roman: "Subhan Allah",
    en: "Glory be to Allah",
    ur: "اللہ پاک ہے"
  },
  {
    ar: "ٱلْحَمْدُ لِلَّٰهِ",
    roman: "Alhamdu lillah",
    en: "All praise is for Allah",
    ur: "سب تعریفیں اللہ کے لیے ہیں"
  },
  {
    ar: "ٱللَّهُ أَكْبَرُ",
    roman: "Allahu Akbar",
    en: "Allah is the Greatest",
    ur: "اللہ سب سے بڑا ہے"
  }
];

// The Hijri months as the app writes them (services/hijri.ts)
export const HIJRI_MONTHS = [
  {
    en: "Muharram",
    ar: "مُحَرَّم",
    ur: "محرم"
  },
  {
    en: "Safar",
    ar: "صَفَر",
    ur: "صفر"
  },
  {
    en: "Rabi al-Awwal",
    ar: "رَبِيْع الْاَوَّل",
    ur: "ربیع الاول"
  },
  {
    en: "Rabi al-Akhir",
    ar: "رَبِيْع الْآخِر",
    ur: "ربیع الآخر"
  },
  {
    en: "Jumada al-Ula",
    ar: "جُمَادَى الْاُوْلٰى",
    ur: "جمادی الاولیٰ"
  },
  {
    en: "Jumada al-Akhirah",
    ar: "جُمَادَى الْآخِرَة",
    ur: "جمادی الآخرہ"
  },
  {
    en: "Rajab",
    ar: "رَجَب",
    ur: "رجب"
  },
  {
    en: "Sha'ban",
    ar: "شَعْبَان",
    ur: "شعبان"
  },
  {
    en: "Ramadan",
    ar: "رَمَضَان",
    ur: "رمضان"
  },
  {
    en: "Shawwal",
    ar: "شَوَّال",
    ur: "شوال"
  },
  {
    en: "Dhul Qa'dah",
    ar: "ذُو الْقَعْدَة",
    ur: "ذوالقعدہ"
  },
  {
    en: "Dhul Hijjah",
    ar: "ذُو الْحِجَّة",
    ur: "ذوالحجہ"
  }
];

// Real answers of the app's search (server/chat.controller.ts), recorded for these questions. Long
// passages are cut at a clause.
export const ANSWERS = [
  {
    q: "Can I touch the Quran without wudu?",
    lang: "en",
    intro: "This answer is from the Quran (1)",
    refs: [
      {
        book: "quran",
        at: "Al-Waqi'ah 56:79",
        atUr: "الواقعہ 56:79",
        text: "None may touch it, except with ablution."
      }
    ]
  },
  {
    q: "maa baap ke huqooq",
    lang: "roman",
    intro: "Ye jawab Quran (1) aur Hadith (1) se hai",
    refs: [
      {
        book: "quran",
        at: "Luqman 31:14",
        atUr: "لقمان 31:14",
        text: "Aur humne aadmi ko uske maa baap ke baare mein taakeed farmaai…"
      },
      {
        book: "hadith",
        at: "Tirmidhi 1899",
        atUr: "ترمذی 1899",
        text: "The Lord's pleasure is in the parent's pleasure, and the Lord's anger is in the parent's anger."
      }
    ]
  },
  {
    q: "روزہ کس پر فرض ہے؟",
    lang: "ur",
    intro: "یہ جواب قرآن (1) اور بہارِ شریعت (1) سے ہے",
    refs: [
      {
        book: "quran",
        at: "Al-Baqarah 2:183",
        atUr: "البقرہ 2:183",
        text: "اے ایمان والو! تم پر روزے فرض کیے گئے جیسے اگلوں پر فرض ہوئے تھے کہ کہیں تمہیں پرہیزگاری ملے"
      },
      {
        book: "bahar",
        at: "Bahar-e-Shariat, jild 1, page 362",
        atUr: "بہارِ شریعت، جلد 1، صفحہ 362",
        text: "جن لوگوں نے ان عذروں کے سبب روزہ توڑا، اُن پر فرض ہے کہ ان روزوں کی قضا رکھیں"
      }
    ]
  }
] as const;
