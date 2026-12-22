// Whole surahs (chapters) shown on /verses/<slug>/, linked from the top of /verses/.
//
// Arabic: Uthmani script (Hafs), copied verbatim from the King Fahd Complex text as published by
// The Noble Qur'an Encyclopedia (quranenc.com), via the quran-json package. Do not retype it by hand.
// Verse numbering follows Hafs: in Al-Fatiha the Bismillah is verse 1; in other surahs it is an
// unnumbered opening line (`bismillah: true`).
//
// koPron (Hangul pronunciation), translit (Latin) and the ko/en meanings are plain renderings made for
// this site, not a published translation. They need a scholar's check before `reviewed` is set.

export interface SurahVerse {
  ar: string;
  koPron: string;
  translit: string;
  ko: string;
  en: string;
}

export interface Surah {
  slug: string;
  number: number;
  arName: string;
  name: { ko: string; en: string };
  meaning: { ko: string; en: string };
  card: { ko: string; en: string };
  intro: { ko: string[]; en: string[] };
  after?: { ko: string; en: string };
  related: { id: string; ko: string; en: string }[];
  bismillah?: boolean;
  verses: SurahVerse[];
  reviewed: boolean;
}

const P_KO = '예언자 무함마드(그분께 하나님의 평화가 깃들기를)';

export const BISMILLAH = {
  ar: 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ',
  koPron: '비스밀라히 르라흐마니 르라힘',
  translit: 'Bismillāhir-raḥmānir-raḥīm',
  ko: '가장 자비로우시고 한없이 자애로우신 하나님의 이름으로.',
  en: 'In the name of God, the Most Merciful, the Most Compassionate.',
};

export const SURAHS: Surah[] = [
  {
    slug: 'fatiha',
    number: 1,
    arName: 'الفاتحة',
    name: { ko: '알 파티하', en: 'Al-Fatiha' },
    meaning: { ko: '여는 장', en: 'The Opening' },
    card: {
      ko: '꾸란의 첫 장. 무슬림은 하루 다섯 번의 기도 때마다 이 일곱 구절을 외워요.',
      en: 'The first chapter of the Qur\'an. Muslims recite these seven verses in every one of their five daily prayers.',
    },
    intro: {
      ko: [
        '알 파티하는 꾸란을 여는 첫 장이에요. 일곱 구절밖에 되지 않지만, 무슬림이라면 누구나 아랍어로 외우고 있는 장이에요.',
        `무슬림은 기도의 한 단위(라크아)마다 이 장을 외워요. 하루 다섯 번의 의무 기도만 해도 적어도 열일곱 번이에요. ${P_KO}께서는 "알 파티하를 외우지 않은 기도는 기도가 아니다"라고 말씀하셨어요(부카리, 무슬림 전승).`,
        '내용은 하나님을 찬미하는 말로 시작해서, "저희를 곧은 길로 이끌어 주소서"라는 기도로 끝나요. 그래서 "꾸란의 어머니"라고도 불려요.',
      ],
      en: [
        'Al-Fatiha is the opening chapter of the Qur\'an. It is only seven verses long, and almost every Muslim knows it by heart in Arabic.',
        `Muslims recite it in every unit (rak'ah) of every prayer, which means at least seventeen times a day in the five daily prayers alone. The Prophet Muhammad (pbuh) said, "There is no prayer for the one who does not recite the Opening of the Book" (recorded by Bukhari and Muslim).`,
        'It begins with praise of God and ends with a request: "Guide us on the straight path." For this reason it is also called "the Mother of the Book."',
      ],
    },
    after: {
      ko: '다 외운 뒤에는 "아민(그렇게 되게 하소서)"이라고 덧붙여요.',
      en: 'After reciting it, Muslims add "Āmīn" (so be it).',
    },
    related: [{ id: 'prayer', ko: '무슬림은 왜 하루에 다섯 번 기도하나요?', en: 'Why do Muslims pray five times a day?' }],
    verses: [
      BISMILLAH,
      {
        ar: 'ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ',
        koPron: '알함두 릴라히 랍빌 알라민',
        translit: 'Al-ḥamdu lillāhi rabbil-ʿālamīn',
        ko: '모든 찬미는 온 세상의 주님이신 하나님께 있나이다.',
        en: 'All praise belongs to God, Lord of all the worlds,',
      },
      {
        ar: 'ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ',
        koPron: '아르라흐마니 르라힘',
        translit: 'Ar-raḥmānir-raḥīm',
        ko: '가장 자비로우시고 한없이 자애로우신 분,',
        en: 'the Most Merciful, the Most Compassionate,',
      },
      {
        ar: 'مَٰلِكِ يَوۡمِ ٱلدِّينِ',
        koPron: '말리키 야우미딘',
        translit: 'Māliki yawmid-dīn',
        ko: '심판의 날의 주인이시니이다.',
        en: 'Master of the Day of Judgement.',
      },
      {
        ar: 'إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ',
        koPron: '이야카 나으부두 와 이야카 나스타인',
        translit: 'Iyyāka naʿbudu wa iyyāka nastaʿīn',
        ko: '저희는 오직 당신만을 섬기며, 오직 당신께만 도움을 구하나이다.',
        en: 'You alone we worship, and You alone we ask for help.',
      },
      {
        ar: 'ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ',
        koPron: '이흐디나 시라탈 무스타낌',
        translit: 'Ihdinaṣ-ṣirāṭal-mustaqīm',
        ko: '저희를 곧은 길로 이끌어 주소서.',
        en: 'Guide us on the straight path,',
      },
      {
        ar: 'صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ',
        koPron: '시라탈 라지나 안암타 알라이힘, 가이릴 마그두비 알라이힘 왈랏 달린',
        translit: 'Ṣirāṭal-ladhīna anʿamta ʿalayhim, ghayril-maghḍūbi ʿalayhim wa laḍ-ḍāllīn',
        ko: '당신께서 은혜를 베푸신 이들의 길로 이끄소서. 노여움을 산 이들의 길도, 길을 잃은 이들의 길도 아닌 길로.',
        en: 'the path of those You have blessed, not of those who have earned Your anger, nor of those who have gone astray.',
      },
    ],
    reviewed: false,
  },
  {
    slug: 'ikhlas',
    number: 112,
    arName: 'الإخلاص',
    name: { ko: '알 이클라스', en: 'Al-Ikhlas' },
    meaning: { ko: '순수한 믿음', en: 'Sincerity' },
    card: {
      ko: '네 구절로 된 짧은 장. 이슬람이 하나님을 어떻게 이해하는지를 가장 짧게 담고 있어요.',
      en: 'A short chapter of four verses. It is the shortest summary of how Islam understands God.',
    },
    intro: {
      ko: [
        '알 이클라스는 꾸란의 112번째 장으로, 네 구절밖에 되지 않는 아주 짧은 장이에요. 짧아서 아이들이 알 파티하 다음으로 가장 먼저 외우는 장 가운데 하나예요.',
        '이 네 구절에는 이슬람이 하나님을 어떻게 이해하는지가 담겨 있어요. 하나님은 오직 한 분이시고, 누구에게도 기대지 않으시며, 낳지도 태어나지도 않으셨고, 그분과 같은 것은 아무것도 없다는 것이에요.',
        `${P_KO}께서는 이 장이 "꾸란의 삼분의 일과 같다"고 말씀하셨어요(부카리 전승). 그래서 많은 무슬림이 기도할 때, 그리고 잠들기 전에 자주 외워요.`,
      ],
      en: [
        'Al-Ikhlas is the 112th chapter of the Qur\'an, and it is only four verses long. Because it is so short, it is one of the first chapters children learn after Al-Fatiha.',
        'These four verses hold the heart of how Islam understands God: God is One, depends on no one, neither gives birth nor was born, and nothing is like Him.',
        `The Prophet Muhammad (pbuh) said that this chapter "is equal to a third of the Qur'an" (recorded by Bukhari). Many Muslims recite it often, in prayer and before going to sleep.`,
      ],
    },
    related: [{ id: 'allah', ko: '알라는 누구인가요? 다른 신인가요?', en: 'Who is Allah? Is he a different god?' }],
    bismillah: true,
    verses: [
      {
        ar: 'قُلۡ هُوَ ٱللَّهُ أَحَدٌ',
        koPron: '꿀 후왈라후 아하드',
        translit: 'Qul huwal-lāhu aḥad',
        ko: '말하라. 그분은 하나님, 오직 한 분이시니라.',
        en: 'Say: He is God, the One.',
      },
      {
        ar: 'ٱللَّهُ ٱلصَّمَدُ',
        koPron: '알라훗 사마드',
        translit: 'Allāhuṣ-ṣamad',
        ko: '하나님은 아무것도 필요로 하지 않으시며, 모든 것이 그분께 의지하노라.',
        en: 'God, who needs nothing, and on whom all depend.',
      },
      {
        ar: 'لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ',
        koPron: '람 얄리드 와 람 율라드',
        translit: 'Lam yalid wa lam yūlad',
        ko: '그분은 낳지 않으시고 태어나지도 않으셨으며,',
        en: 'He does not give birth, nor was He born,',
      },
      {
        ar: 'وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ',
        koPron: '와 람 야쿨 라후 쿠푸완 아하드',
        translit: 'Wa lam yakun lahū kufuwan aḥad',
        ko: '그분과 견줄 만한 것은 아무것도 없노라.',
        en: 'and there is nothing comparable to Him.',
      },
    ],
    reviewed: false,
  },
];
