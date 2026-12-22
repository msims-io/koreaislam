// The prayer (salah) page at /prayer/: why Muslims pray, each position, what it means and what is said.
//
// The Arabic lines are the standard words of the prayer as recorded in the hadith collections named in
// `src` (they are not Quran text, so they are written in ordinary vowelled Arabic, not Uthmani script).
// koPron (Hangul pronunciation), translit (Latin) and the ko/en meanings are plain renderings made for
// this site, not a published translation. Everything here needs a scholar's check before `REVIEWED` is set.
//
// The words of the prayer itself are shown as they are said, so the honorific that the site adds after
// the Prophet's name in ordinary text is not inserted inside them (same as the shahada on what-is-islam).

export const REVIEWED = false;

type Bi = { ko: string; en: string };

export interface Phrase {
  ar: string;
  koPron: string;
  translit: string;
  ko: string;
  en: string;
  // When or how often it is said.
  when?: Bi;
  src?: Bi;
}

export type Figure = 'takbir' | 'stand' | 'bow' | 'rise' | 'prostrate' | 'sit';

export interface Step {
  id: string;
  fig: Figure;
  name: Bi;
  // Arabic name of the position, in Hangul / Latin letters.
  term: Bi;
  does: Bi;
  means: { ko: string[]; en: string[] };
  says: Phrase[];
  // A highlighted quotation (used for the prostration).
  quote?: { text: Bi; ref: Bi };
  note?: Bi;
}

const P_KO = '예언자 무함마드(그분께 하나님의 평화가 깃들기를)';
const P_EN = 'the Prophet Muhammad (pbuh)';

export const WHY: { ko: string[]; en: string[] } = {
  ko: [
    '이슬람의 기도(아랍어로 "살라")는 소원을 비는 시간이기 전에, 나를 지으신 분 앞에 서는 시간이에요. 하나님과 사람 사이에 성직자도, 형상도, 중개자도 없어요. 한 사람이 자기 주님 앞에 직접 서서 말씀드려요.',
    '꾸란에서 하나님께서는 "나를 기억하기 위해 기도를 바로 세워라"(꾸란 20:14)라고 말씀하세요. 기도의 목적은 바로 이것, 하나님을 기억하는 것이에요. 사람은 쉽게 잊어요. 일과 돈, 걱정과 남의 시선에 하루가 다 가 버리죠. 그래서 새벽, 낮, 오후, 해 질 녘, 밤, 하루 다섯 번 멈춰 서서 내가 누구이고 누구에게 돌아갈 존재인지 다시 떠올려요.',
    `기도는 감사이기도 해요. 숨 쉬는 것부터 가족까지, 받은 것을 주신 분께 감사드리는 가장 직접적인 방법이에요. 그리고 기도는 사람을 바꿔요. 꾸란은 "기도는 부끄러운 일과 악한 일을 멀리하게 한다"(꾸란 29:45)고 말해요. 방금 하나님 앞에 섰던 사람은 남을 속이거나 해치기가 어려워지니까요.`,
    `${P_KO}께서는 기도를 집 앞을 흐르는 강에 비유하셨어요. "집 앞에 강이 있어 하루에 다섯 번 몸을 씻는다면 때가 남아 있겠습니까? 다섯 번의 기도가 그와 같아서, 하나님께서는 그것으로 잘못을 씻어 주십니다."(부카리, 무슬림 전승)`,
    `그리고 기도는 쉼이에요. ${P_KO}께서는 기도 시간이 되면, 사람들을 기도로 부르던 빌랄에게 "빌랄, 기도로 우리를 쉬게 해 주시오"라고 말씀하시곤 했어요(아부 다우드 전승). 많은 무슬림에게 기도는 해야 하는 숙제가 아니라, 바쁜 하루 가운데 돌아가 쉬는 자리예요.`,
  ],
  en: [
    'The Muslim prayer (salah in Arabic) is, before anything else, a time to stand before the One who made you. There is no priest, no image and no go-between. One person stands directly before their Lord and speaks to Him.',
    'In the Qur\'an God says, "Establish prayer to remember Me" (Qur\'an 20:14). That is the purpose of prayer: to remember God. People forget easily. Work, money, worries and what others think can swallow a whole day. So five times a day, at dawn, midday, afternoon, sunset and night, a Muslim stops and remembers who they are and to whom they will return.',
    'Prayer is also thanks. From the breath in our lungs to our families, it is the most direct way to thank the One who gave them. And prayer changes a person. The Qur\'an says, "Prayer keeps one away from shameful and evil deeds" (Qur\'an 29:45). It is hard to cheat or hurt someone when you have just been standing before God.',
    `${P_EN[0].toUpperCase()}${P_EN.slice(1)} compared prayer to a river at your door: "If there were a river at the door of one of you and he bathed in it five times a day, would any dirt be left on him? That is what the five prayers are like. Through them God washes away wrongs." (recorded by Bukhari and Muslim)`,
    `And prayer is rest. When the time for prayer came, ${P_EN} used to say to Bilal, the man who called people to prayer, "Bilal, give us rest with it" (recorded by Abu Dawud). For many Muslims prayer is not a chore to get through. It is the place they come back to in the middle of a busy day.`,
  ],
};

export const BEFORE: { ko: string[]; en: string[] } = {
  ko: [
    '몸을 씻어요(우두). 손, 입, 코, 얼굴, 팔, 머리, 발을 물로 씻어요. 몸을 씻으면서 마음도 준비해요.',
    '깨끗한 자리에 서요. 꼭 성원(모스크)이 아니어도 돼요. 집, 사무실, 공원 어디든 깨끗한 곳이면 기도할 수 있어요. 그래서 작은 깔개를 쓰기도 해요.',
    '메카의 카바 쪽(끼블라)을 향해요. 카바를 숭배하는 것이 아니에요. 전 세계 무슬림이 한 방향을 보고 한 분 하나님께 기도한다는 뜻이에요.',
    '마음속으로 뜻을 세워요(니야). "지금 하나님을 위해 이 기도를 드립니다" 하고 마음으로 정해요.',
  ],
  en: [
    'Wash (wudu). Hands, mouth, nose, face, arms, head and feet are washed with water. While the body is washed, the heart gets ready too.',
    'Stand somewhere clean. It does not have to be a mosque. Home, an office, a park: any clean place will do, which is why many people use a small mat.',
    'Face the Kaaba in Mecca (the qibla). Muslims do not worship the Kaaba. Facing one direction means Muslims all over the world turn together to the one God.',
    'Set the intention in your heart (niyyah): "I am praying this prayer now, for God."',
  ],
};

export const STEPS: Step[] = [
  {
    id: 'takbir',
    fig: 'takbir',
    name: { ko: '기도를 여는 말', en: 'Opening the prayer' },
    term: { ko: '타크비르', en: 'Takbir' },
    does: {
      ko: '똑바로 서서 두 손을 귀 높이(또는 어깨 높이)까지 들어 올리며 말해요.',
      en: 'Standing upright, raise both hands to the level of the ears (or shoulders) and say:',
    },
    means: {
      ko: [
        '"하나님은 가장 위대하시다"는 이 한마디로 기도가 시작돼요. 지금 내 머릿속을 차지한 일, 걱정, 사람들보다 하나님이 더 크시다는 고백이에요.',
        '손을 들어 올리는 동작은 세상일을 등 뒤로 넘기는 것과 같아요. 이 순간부터 기도가 끝날 때까지는 다른 말도, 다른 일도 하지 않아요. 자세를 바꿀 때마다 이 말을 다시 해요.',
      ],
      en: [
        'The prayer begins with one sentence: "God is greater." Greater than the work, the worries and the people filling your head right now.',
        'Raising the hands is like putting the world behind your back. From this moment until the prayer ends, nothing else is said or done. The same words are repeated at each change of position.',
      ],
    },
    says: [
      {
        ar: 'اللَّهُ أَكْبَرُ',
        koPron: '알라후 아크바르',
        translit: 'Allāhu akbar',
        ko: '하나님은 가장 위대하시다.',
        en: 'God is greater (than everything).',
      },
    ],
  },
  {
    id: 'qiyam',
    fig: 'stand',
    name: { ko: '서기', en: 'Standing' },
    term: { ko: '끼얌', en: 'Qiyam' },
    does: {
      ko: '두 손을 앞에 모으고 서서, 시선은 이마가 닿을 자리에 둬요. 꾸란의 첫 장 알 파티하를 외우고, 이어서 꾸란의 다른 구절을 조금 더 외워요.',
      en: 'Stand with the hands folded in front, eyes resting on the spot where the forehead will touch the ground. Recite Al-Fatiha, the first chapter of the Qur\'an, and then a few more verses from elsewhere in the Qur\'an.',
    },
    means: {
      ko: [
        '왕 앞에 선 사람처럼, 조용하고 단정하게 서요. 두리번거리지 않고, 손을 모으고, 고개를 낮춰요. 종이 주인 앞에 서는 자세예요.',
        `서서 외우는 알 파티하는 하나님과 나누는 대화예요. ${P_KO}께서 전하신 말씀에 따르면, 종이 "모든 찬미는 온 세상의 주님이신 하나님께 있습니다"라고 하면 하나님께서 "내 종이 나를 찬미하였다"고 답하시고, "저희를 곧은 길로 이끌어 주소서"라고 하면 "이것은 내 종의 것이니, 내 종이 구한 것을 얻으리라"고 답하신다고 해요(무슬림 전승).`,
      ],
      en: [
        'You stand the way a person stands before a king: still and composed, not looking around, hands folded, head lowered. It is the posture of a servant before their Master.',
        `Al-Fatiha, recited while standing, is a conversation with God. ${P_EN[0].toUpperCase()}${P_EN.slice(1)} reported that when the servant says, "All praise belongs to God, Lord of all the worlds," God answers, "My servant has praised Me," and when the servant says, "Guide us on the straight path," God answers, "This is for My servant, and My servant shall have what he asked for." (recorded by Muslim)`,
      ],
    },
    says: [
      {
        ar: 'ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ',
        koPron: '알함두 릴라히 랍빌 알라민',
        translit: 'Al-ḥamdu lillāhi rabbil-ʿālamīn',
        ko: '모든 찬미는 온 세상의 주님이신 하나님께 있나이다.',
        en: 'All praise belongs to God, Lord of all the worlds.',
        when: { ko: '알 파티하의 둘째 구절. 일곱 구절 전체를 외워요.', en: 'The second verse of Al-Fatiha. All seven verses are recited.' },
        src: { ko: '꾸란 1:2', en: 'Qur\'an 1:2' },
      },
    ],
    note: {
      ko: '알 파티하 일곱 구절 전체는 아랍어 원문, 읽는 법, 뜻과 함께 따로 볼 수 있어요.',
      en: 'All seven verses of Al-Fatiha are on their own page, in Arabic with pronunciation and meaning.',
    },
  },
  {
    id: 'ruku',
    fig: 'bow',
    name: { ko: '허리 굽혀 절하기', en: 'Bowing' },
    term: { ko: '루쿠', en: 'Ruku' },
    does: {
      ko: '"알라후 아크바르"라고 말하며 허리를 굽혀요. 등을 평평하게 하고 두 손으로 무릎을 짚은 채, 낮은 소리로 세 번 말해요.',
      en: 'Saying "Allāhu akbar", bow from the waist with the back flat and the hands on the knees, and say quietly three times:',
    },
    means: {
      ko: [
        '서서 말로 찬미했다면, 이제는 몸으로 찬미해요. 허리를 굽히는 것은 "위대하신 분은 제가 아니라 당신이십니다"라는 뜻이에요.',
        '사람은 스스로를 높이고 싶어 해요. 루쿠는 그 마음을 하루에 여러 번 내려놓는 연습이에요.',
      ],
      en: [
        'Standing, you praised God with words. Now you praise Him with your body. To bow is to say, "You are the great one, not me."',
        'People like to make themselves big. Bowing is practice, several times a day, in putting that down.',
      ],
    },
    says: [
      {
        ar: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
        koPron: '수브하나 랍비얄 아딤',
        translit: 'Subḥāna rabbiyal-ʿaẓīm',
        ko: '위대하신 나의 주님께 영광을.',
        en: 'Glory be to my Lord, the Magnificent.',
        when: { ko: '세 번', en: 'Three times' },
        src: { ko: '무슬림 전승', en: 'Recorded by Muslim' },
      },
    ],
  },
  {
    id: 'itidal',
    fig: 'rise',
    name: { ko: '다시 일어서기', en: 'Rising from the bow' },
    term: { ko: '이으티달', en: "I'tidal" },
    does: {
      ko: '허리를 펴고 일어나면서 첫 말을 하고, 똑바로 선 뒤 둘째 말을 해요.',
      en: 'Say the first line while straightening up, and the second once standing upright.',
    },
    means: {
      ko: [
        '"하나님께서는 당신을 찬미하는 이의 말을 들으신다." 내 기도가 허공에 흩어지는 것이 아니라, 듣는 분이 계시다는 확신이에요. 그래서 바로 이어서 감사의 말을 드려요.',
      ],
      en: [
        '"God hears the one who praises Him." Your words are not lost in the air. Someone is listening. So the very next thing said is thanks.',
      ],
    },
    says: [
      {
        ar: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
        koPron: '사미알라후 리만 하미다',
        translit: 'Samiʿallāhu liman ḥamidah',
        ko: '하나님께서는 당신을 찬미하는 이의 말을 들으십니다.',
        en: 'God hears the one who praises Him.',
        when: { ko: '일어나면서', en: 'While rising' },
        src: { ko: '부카리, 무슬림 전승', en: 'Recorded by Bukhari and Muslim' },
      },
      {
        ar: 'رَبَّنَا وَلَكَ الْحَمْدُ',
        koPron: '랍바나 와 라칼 함드',
        translit: 'Rabbanā wa lakal-ḥamd',
        ko: '저희의 주님, 모든 찬미는 당신의 것입니다.',
        en: 'Our Lord, all praise is Yours.',
        when: { ko: '똑바로 선 뒤', en: 'Once upright' },
      },
    ],
  },
  {
    id: 'sujood',
    fig: 'prostrate',
    name: { ko: '엎드려 절하기', en: 'Prostration' },
    term: { ko: '수주드', en: 'Sujood' },
    does: {
      ko: '"알라후 아크바르"라고 말하며 엎드려요. 이마와 코, 두 손바닥, 두 무릎, 두 발끝이 땅에 닿아요. 그 자세로 낮은 소리로 세 번 말해요.',
      en: 'Saying "Allāhu akbar", go down to the ground. The forehead and nose, both palms, both knees and the toes of both feet touch the ground. In that position say quietly three times:',
    },
    means: {
      ko: [
        '기도의 중심이에요. 사람이 가장 높이 치켜드는 곳, 이마를 가장 낮은 곳인 땅에 대요. 그리고 가장 낮아진 그 자리에서 "가장 높으신 나의 주님께 영광을"이라고 말해요.',
        '무슬림이 이렇게 엎드리는 대상은 오직 한 분, 온 세상의 주님이시며 모든 것의 참된 왕이신 하나님이에요(꾸란 1:2, 20:114). 이슬람에서 이 가장 깊은 절은 하나님께만 드려요. 그래서 수주드는 겸손이면서 동시에 자유예요. 하나님 앞에 엎드린 사람은 돈이나 권력, 남의 시선 앞에서는 엎드리지 않아도 되니까요.',
        `겉으로는 가장 낮은 자세지만, ${P_KO}께서는 이때가 하나님과 가장 가까운 순간이라고 가르치셨어요. 꾸란도 "엎드려 절하고, 가까이 오라"(꾸란 96:19)고 말해요. 그래서 무슬림은 이 자세에서 가장 간절한 기도를 드려요. 무슬림들은 흔히 이렇게 말해요. "땅에 대고 속삭인 말이 하늘에서 들린다."`,
      ],
      en: [
        'This is the heart of the prayer. The forehead, the part of ourselves we hold highest, is placed on the ground, the lowest place there is. And from that lowest place the worshipper says, "Glory be to my Lord, the Most High."',
        'A Muslim goes down like this before One alone: God, the Lord of all the worlds and the true King of everything that exists (Qur\'an 1:2, 20:114). In Islam this deepest bow is kept for God only. That makes prostration both humility and freedom. Someone who has bowed down before God does not have to bow down before money, power or what other people think.',
        `It looks like the lowest position, yet ${P_EN} taught that it is the moment a person is nearest to God. The Qur'an says the same: "Prostrate, and draw near" (Qur'an 96:19). So this is where Muslims make their most heartfelt requests. Muslims often put it this way: "What you whisper to the ground is heard in the heavens."`,
      ],
    },
    quote: {
      text: {
        ko: '종이 자기 주님과 가장 가까이 있는 때는 엎드려 절할 때입니다. 그러니 그때 많이 간구하십시오.',
        en: 'The closest a servant comes to his Lord is when he is prostrating, so make plenty of supplication then.',
      },
      ref: {
        ko: `${P_KO}의 말씀 · 사히흐 무슬림 482`,
        en: 'The Prophet Muhammad (pbuh) · Sahih Muslim 482',
      },
    },
    says: [
      {
        ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
        koPron: '수브하나 랍비얄 아을라',
        translit: 'Subḥāna rabbiyal-aʿlā',
        ko: '가장 높으신 나의 주님께 영광을.',
        en: 'Glory be to my Lord, the Most High.',
        when: { ko: '세 번', en: 'Three times' },
        src: { ko: '무슬림 전승', en: 'Recorded by Muslim' },
      },
    ],
  },
  {
    id: 'jalsa',
    fig: 'sit',
    name: { ko: '두 절 사이에 앉기', en: 'Sitting between the two prostrations' },
    term: { ko: '잘사', en: 'Jalsa' },
    does: {
      ko: '"알라후 아크바르"라고 말하며 일어나 무릎을 꿇고 앉아요. 두 손은 허벅지 위에 올려요. 잠시 고요히 앉아 말한 뒤, 같은 방법으로 한 번 더 엎드려 절해요.',
      en: 'Saying "Allāhu akbar", rise and sit on the knees with the hands resting on the thighs. Sit still for a moment and say the words below, then prostrate once more in the same way.',
    },
    means: {
      ko: [
        '방금 왕 앞에 엎드렸던 사람이 고개를 들고 가장 먼저 구하는 것은 용서예요. 사람은 누구나 잘못을 해요. 이슬람에서는 그 용서를 다른 누구를 거치지 않고 하나님께 직접 구해요.',
        '한 번 엎드린 뒤 다시 한 번 엎드려요. 가장 가까운 자리로 한 번 더 돌아가는 거예요.',
      ],
      en: [
        'The first thing a person asks for on lifting their head from before the King is forgiveness. Everyone does wrong. In Islam you ask God for forgiveness directly, with no one in between.',
        'After one prostration comes a second. You go back once more to the nearest place.',
      ],
    },
    says: [
      {
        ar: 'رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي',
        koPron: '랍빅피르 리, 랍빅피르 리',
        translit: 'Rabbighfir lī, rabbighfir lī',
        ko: '주님, 저를 용서해 주소서. 주님, 저를 용서해 주소서.',
        en: 'My Lord, forgive me. My Lord, forgive me.',
        src: { ko: '아부 다우드, 이븐 마자 전승', en: 'Recorded by Abu Dawud and Ibn Majah' },
      },
    ],
    note: {
      ko: '여기까지가 한 "라크아"(기도의 한 단위)예요. 다시 일어서서 같은 순서로 다음 라크아를 드려요.',
      en: "That completes one rak'ah, one unit of prayer. You stand up again and pray the next rak'ah in the same order.",
    },
  },
  {
    id: 'tashahhud',
    fig: 'sit',
    name: { ko: '앉아서 드리는 증언', en: 'The sitting testimony' },
    term: { ko: '타샤후드', en: 'Tashahhud' },
    does: {
      ko: '두 번째 라크아의 두 번째 절을 마친 뒤, 그리고 기도의 맨 마지막에 무릎을 꿇고 앉아서 외워요. 증언의 말을 할 때 오른손 집게손가락을 들어 하나님은 한 분이심을 나타내요.',
      en: "Recited while sitting, after the second prostration of the second rak'ah and again at the very end of the prayer. At the words of testimony the right index finger is raised, a sign that God is One.",
    },
    means: {
      ko: [
        '먼저 하나님께 인사와 찬미를 드리고, 예언자 무함마드(그분께 하나님의 평화가 깃들기를)께 평화를 빌고, 나 자신과 하나님의 모든 선한 종들에게 평화를 빌어요. 혼자 기도하고 있어도, 이 말을 하는 순간 세상의 모든 선한 사람을 위해 기도하는 거예요.',
        '그리고 이슬람의 중심이 되는 증언으로 끝나요. 하나님 외에는 섬길 분이 없다는 것, 그리고 무함마드(그분께 하나님의 평화가 깃들기를)는 그분의 종이며 사도라는 것. "종"이라는 말이 먼저 나와요. 무슬림은 예언자(그분께 하나님의 평화가 깃들기를)를 깊이 사랑하고 따르지만, 숭배하지는 않아요.',
      ],
      en: [
        'First come greetings and praise to God, then a prayer of peace for the Prophet Muhammad (pbuh), then peace for yourself and for all of God\'s righteous servants. Even when praying alone, at this moment you are praying for every good person on earth.',
        'It ends with the testimony at the centre of Islam: that none is worthy of worship but God, and that Muhammad (pbuh) is His servant and messenger. The word "servant" comes first. Muslims love and follow the Prophet (pbuh) deeply, but they do not worship him.',
      ],
    },
    says: [
      {
        ar: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        koPron: '앗타히야투 릴라히 왓살라와투 왓타이이바트. 앗살라무 알라이카 아이유한 나비유 와 라흐마툴라히 와 바라카투. 앗살라무 알라이나 와 알라 이바딜라힛 살리힌. 아슈하두 알 라 일라하 일랄라, 와 아슈하두 안나 무함마단 압두후 와 라술루.',
        translit: 'At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt. As-salāmu ʿalayka ayyuhan-nabiyyu wa raḥmatullāhi wa barakātuh. As-salāmu ʿalaynā wa ʿalā ʿibādillāhiṣ-ṣāliḥīn. Ashhadu an lā ilāha illallāh, wa ashhadu anna Muḥammadan ʿabduhū wa rasūluh.',
        ko: '모든 인사와 기도와 좋은 것은 하나님의 것입니다. 예언자여, 당신께 평화와 하나님의 자비와 축복이 있기를. 저희에게, 그리고 하나님의 선한 종들에게 평화가 있기를. 저는 하나님 외에 섬길 분이 없음을 증언하며, 무함마드는 그분의 종이며 사도임을 증언합니다.',
        en: 'All greetings, prayers and good things belong to God. Peace be upon you, O Prophet, and the mercy of God and His blessings. Peace be upon us and upon the righteous servants of God. I bear witness that there is none worthy of worship but God, and I bear witness that Muhammad is His servant and messenger.',
        src: { ko: '부카리, 무슬림 전승', en: 'Recorded by Bukhari and Muslim' },
      },
      {
        ar: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
        koPron: '알라훔마 살리 알라 무함마딘 와 알라 알리 무함마드, 카마 살라이타 알라 이브라히마 와 알라 알리 이브라힘, 인나카 하미둠 마지드. 알라훔마 바리크 알라 무함마딘 와 알라 알리 무함마드, 카마 바라크타 알라 이브라히마 와 알라 알리 이브라힘, 인나카 하미둠 마지드.',
        translit: 'Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka ḥamīdun majīd. Allāhumma bārik ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā bārakta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka ḥamīdun majīd.',
        ko: '하나님, 아브라함과 아브라함의 가족에게 은총을 내리셨듯이 무함마드와 무함마드의 가족에게 은총을 내려 주소서. 참으로 당신은 찬미받으실 분, 영광스러우신 분입니다. 하나님, 아브라함과 아브라함의 가족에게 복을 내리셨듯이 무함마드와 무함마드의 가족에게 복을 내려 주소서. 참으로 당신은 찬미받으실 분, 영광스러우신 분입니다.',
        en: 'O God, send Your grace upon Muhammad and the family of Muhammad, as You sent Your grace upon Abraham and the family of Abraham. You are truly worthy of praise, full of glory. O God, bless Muhammad and the family of Muhammad, as You blessed Abraham and the family of Abraham. You are truly worthy of praise, full of glory.',
        when: { ko: '마지막 앉은 자리에서, 증언에 이어서', en: 'In the final sitting, after the testimony' },
        src: { ko: '부카리 전승', en: 'Recorded by Bukhari' },
      },
    ],
    note: {
      ko: '이 기도에는 아브라함의 이름이 나와요. 무슬림은 하루 다섯 번 기도할 때마다 아브라함과 그 가족을 기억해요. 이슬람이 아브라함, 모세, 예수로 이어지는 같은 믿음의 길 위에 있다고 믿기 때문이에요.',
      en: 'Abraham is named in this prayer. In every one of the five daily prayers Muslims remember Abraham and his family, because Islam sees itself as the same path of faith that runs through Abraham, Moses and Jesus.',
    },
  },
  {
    id: 'taslim',
    fig: 'sit',
    name: { ko: '평화의 인사로 마치기', en: 'Closing with peace' },
    term: { ko: '타슬림', en: 'Taslim' },
    does: {
      ko: '앉은 채로 고개를 오른쪽으로 돌려 말하고, 다시 왼쪽으로 돌려 한 번 더 말해요. 이것으로 기도가 끝나요.',
      en: 'Still sitting, turn the head to the right and say the words below, then to the left and say them again. With this the prayer ends.',
    },
    means: {
      ko: [
        '"하나님은 가장 위대하시다"로 시작한 기도는 "평화"로 끝나요. 하나님 앞에 섰다가 세상으로 돌아오면서 가장 먼저 하는 말이 양옆에 있는 이들에게 건네는 평화의 인사예요.',
        '기도에서 얻은 평안을 가지고 일상으로 돌아가, 만나는 사람들에게 평화가 되라는 뜻이기도 해요.',
      ],
      en: [
        'The prayer that began with "God is greater" ends with "peace". Coming back to the world from standing before God, the first thing you say is a greeting of peace to those on either side of you.',
        'It is also a reminder to carry the calm of the prayer back into ordinary life, and to be a source of peace for the people you meet.',
      ],
    },
    says: [
      {
        ar: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        koPron: '앗살라무 알라이쿰 와 라흐마툴라',
        translit: 'As-salāmu ʿalaykum wa raḥmatullāh',
        ko: '여러분에게 평화와 하나님의 자비가 있기를.',
        en: 'Peace be upon you, and the mercy of God.',
        when: { ko: '오른쪽으로 한 번, 왼쪽으로 한 번', en: 'Once to the right, once to the left' },
        src: { ko: '무슬림, 아부 다우드 전승', en: 'Recorded by Muslim and Abu Dawud' },
      },
    ],
  },
];

// Number of units (rak'ah) in each of the five obligatory prayers.
export const DAILY: { name: Bi; time: Bi; rakah: number }[] = [
  { name: { ko: '파즈르', en: 'Fajr' }, time: { ko: '새벽, 해 뜨기 전', en: 'Dawn, before sunrise' }, rakah: 2 },
  { name: { ko: '두흐르', en: 'Dhuhr' }, time: { ko: '정오가 조금 지나서', en: 'Just after midday' }, rakah: 4 },
  { name: { ko: '아스르', en: 'Asr' }, time: { ko: '오후', en: 'Afternoon' }, rakah: 4 },
  { name: { ko: '마그립', en: 'Maghrib' }, time: { ko: '해가 진 직후', en: 'Just after sunset' }, rakah: 3 },
  { name: { ko: '이샤', en: 'Isha' }, time: { ko: '밤', en: 'Night' }, rakah: 4 },
];

export const WHOLE: { ko: string[]; en: string[] } = {
  ko: [
    '기도는 "라크아"라는 단위로 이루어져요. 서기, 허리 굽혀 절하기, 다시 일어서기, 엎드려 절하기, 앉기, 다시 엎드려 절하기까지가 한 라크아예요.',
    '두 번째 라크아를 마치면 앉아서 타샤후드를 외워요. 두 라크아짜리 기도는 거기서 평화의 인사로 끝나고, 세 라크아나 네 라크아짜리 기도는 다시 일어서서 나머지를 드린 뒤 마지막에 한 번 더 앉아 타샤후드를 외우고 끝내요.',
    '의무 기도만 하루에 열일곱 라크아예요. 그러니 무슬림은 매일 적어도 서른네 번, 이마를 땅에 대고 "가장 높으신 나의 주님께 영광을"이라고 말하는 셈이에요.',
  ],
  en: [
    "The prayer is built from units called rak'ah. One rak'ah is: standing, bowing, rising, prostrating, sitting, and prostrating again.",
    "After the second rak'ah you sit and recite the tashahhud. A two-rak'ah prayer ends there with the greeting of peace. In a three- or four-rak'ah prayer you stand up again, complete the rest, then sit once more at the end for the tashahhud and close.",
    "The obligatory prayers alone add up to seventeen rak'ahs a day. So every day a Muslim puts their forehead on the ground at least thirty-four times and says, \"Glory be to my Lord, the Most High.\"",
  ],
};

export const NOTES: { ko: string[]; en: string[] } = {
  ko: [
    `서울에서도, 이스탄불에서도, 자카르타에서도 무슬림은 같은 동작과 같은 아랍어 말로 기도해요. ${P_KO}께서 "내가 기도하는 것을 본 그대로 기도하십시오"(부카리 전승)라고 가르치셨기 때문이에요. 그래서 처음 가 보는 나라의 성원에서도 낯선 사람들과 어깨를 나란히 하고 함께 기도할 수 있어요.`,
    '기도의 말은 아랍어로 외우지만, 그 뜻을 알고 마음을 담는 것이 중요해요. 기도가 끝난 뒤에는 한국어든 어떤 말이든 자기 말로 하나님께 구할 수 있어요(두아).',
    '손을 모으는 위치 같은 작은 부분은 이슬람 법학파에 따라 조금씩 달라요. 이 페이지는 모두에게 공통된 뼈대를 소개해요.',
  ],
  en: [
    `In Seoul, Istanbul or Jakarta, Muslims pray with the same movements and the same Arabic words, because ${P_EN} taught, "Pray as you have seen me pray" (recorded by Bukhari). That is why a Muslim can walk into a mosque in a country they have never visited and pray shoulder to shoulder with strangers.`,
    'The words of the prayer are said in Arabic, but what matters is knowing what they mean and meaning them. After the prayer, anyone can ask God for whatever they need in Korean or any other language (du\'a).',
    'Small details, such as where the hands are placed, differ a little between the schools of Islamic law. This page shows the core that all of them share.',
  ],
};

export const SOURCES: Bi[] = [
  { ko: '꾸란 1:2, 1:5, 2:152, 2:153, 2:163, 2:186, 6:162, 13:28, 20:14, 20:114, 29:45, 30:26, 39:29, 96:19', en: 'Qur\'an 1:2, 1:5, 2:152, 2:153, 2:163, 2:186, 6:162, 13:28, 20:14, 20:114, 29:45, 30:26, 39:29, 96:19' },
  { ko: '사히흐 무슬림 482 (엎드려 절할 때 주님과 가장 가깝다)', en: 'Sahih Muslim 482 (closest to the Lord in prostration)' },
  { ko: '사히흐 부카리 528, 사히흐 무슬림 667 (다섯 번의 기도와 강의 비유)', en: 'Sahih al-Bukhari 528, Sahih Muslim 667 (the five prayers and the river)' },
  { ko: '사히흐 무슬림 395 (알 파티하는 하나님과 종의 대화)', en: 'Sahih Muslim 395 (Al-Fatiha as a conversation between God and the servant)' },
  { ko: '사히흐 무슬림 772 (루쿠와 수주드에서 하는 말)', en: 'Sahih Muslim 772 (the words of bowing and prostration)' },
  { ko: '사히흐 부카리 789, 796 (루쿠에서 일어날 때 하는 말)', en: 'Sahih al-Bukhari 789, 796 (the words on rising from bowing)' },
  { ko: '사히흐 부카리 812, 사히흐 무슬림 490 (땅에 닿는 일곱 부위)', en: 'Sahih al-Bukhari 812, Sahih Muslim 490 (the seven parts that touch the ground)' },
  { ko: '수난 아부 다우드 874, 수난 이븐 마자 897 (두 절 사이에 하는 말)', en: 'Sunan Abi Dawud 874, Sunan Ibn Majah 897 (the words between the two prostrations)' },
  { ko: '사히흐 부카리 831, 사히흐 무슬림 402 (타샤후드)', en: 'Sahih al-Bukhari 831, Sahih Muslim 402 (the tashahhud)' },
  { ko: '사히흐 부카리 3370 (아브라함의 기도)', en: 'Sahih al-Bukhari 3370 (the Abrahamic prayer)' },
  { ko: '사히흐 무슬림 582, 수난 아부 다우드 996 (평화의 인사)', en: 'Sahih Muslim 582, Sunan Abi Dawud 996 (the closing greeting)' },
  { ko: '사히흐 부카리 631 ("내가 기도하는 것을 본 그대로 기도하십시오")', en: 'Sahih al-Bukhari 631 ("Pray as you have seen me pray")' },
  { ko: '수난 아부 다우드 4985 ("빌랄, 기도로 우리를 쉬게 해 주시오")', en: 'Sunan Abi Dawud 4985 ("Bilal, give us rest with it")' },
  { ko: '수난 안 나사이 3940 ("내 눈의 기쁨은 기도 안에 있습니다")', en: "Sunan al-Nasa'i 3940 (\"The delight of my eyes has been placed in prayer\")" },
  { ko: '사히흐 부카리 7405, 사히흐 무슬림 2675 ("그가 걸어오면 나는 달려가노라")', en: 'Sahih al-Bukhari 7405, Sahih Muslim 2675 ("If he comes to Me walking, I come to him running")' },
];

// Quotations shown in two groups near the end of the page. `by` is shown under the quote.
// Renderings of verses that also appear in verses.ts use the same wording as there.
const SAYING: Bi = { ko: `${P_KO}의 말씀`, en: 'The Prophet Muhammad (pbuh)' };

export const QUOTES: { id: string; title: Bi; sub: Bi; items: { ko: string; en: string; by: Bi }[] }[] = [
  {
    id: 'peace',
    title: { ko: '기도가 주는 평안', en: 'The peace of prayer' },
    sub: { ko: '꾸란과 예언자 무함마드(그분께 하나님의 평화가 깃들기를)의 말씀이 전하는 기도의 고요함', en: 'What the Qur\'an and the Prophet Muhammad (pbuh) say about the stillness prayer brings' },
    items: [
      {
        ko: '진실로 하나님을 기억할 때 마음은 평안을 얻노라.',
        en: 'Surely it is in the remembrance of God that hearts find rest.',
        by: { ko: '꾸란 13:28', en: 'Qur\'an 13:28' },
      },
      {
        ko: '그러니 나를 기억하라. 나도 너희를 기억하리라.',
        en: 'So remember Me, and I will remember you.',
        by: { ko: '꾸란 2:152', en: 'Qur\'an 2:152' },
      },
      {
        ko: '내 눈의 기쁨은 기도 안에 있습니다.',
        en: 'The delight of my eyes has been placed in prayer.',
        by: { ko: `${SAYING.ko} · 나사이 전승`, en: `${SAYING.en} · recorded by al-Nasa'i` },
      },
      {
        ko: '나의 종들이 나에 대해 그대에게 묻거든, 나는 가까이 있노라. 나를 부르는 이가 나를 부를 때 나는 그 부름에 답하노라.',
        en: 'When My servants ask you about Me, I am near. I answer the call of the one who calls, whenever he calls on Me.',
        by: { ko: '꾸란 2:186', en: 'Qur\'an 2:186' },
      },
      {
        ko: '믿는 이들이여, 인내와 기도로 도움을 구하라. 진실로 하나님께서는 인내하는 이들과 함께 계시노라.',
        en: 'You who believe, seek help through patience and prayer. Surely God is with those who are patient.',
        by: { ko: '꾸란 2:153', en: 'Qur\'an 2:153' },
      },
      {
        ko: '내 종이 나에게 한 뼘 다가오면 나는 그에게 한 팔 길이만큼 다가가고, 그가 나에게 걸어오면 나는 그에게 달려가노라.',
        en: "If My servant draws near to Me by a hand's span, I draw near to him by an arm's length. And if he comes to Me walking, I come to him running.",
        by: {
          ko: `${P_KO}께서 전하신 하나님의 말씀 · 부카리, 무슬림 전승`,
          en: 'Words of God reported by the Prophet Muhammad (pbuh) · recorded by Bukhari and Muslim',
        },
      },
    ],
  },
  {
    id: 'one',
    title: { ko: '한 분만을 섬기는 아름다움', en: 'The beauty of worshipping the One' },
    sub: { ko: '여러 주인이 아니라 오직 한 분께 마음을 드린다는 것', en: 'What it means to give the heart to One, not to many masters' },
    items: [
      {
        ko: '저희는 오직 당신만을 섬기며, 오직 당신께만 도움을 구하나이다.',
        en: 'You alone we worship, and You alone we ask for help.',
        by: { ko: '꾸란 1:5 · 기도할 때마다 서서 외우는 구절', en: 'Qur\'an 1:5 · recited standing in every prayer' },
      },
      {
        ko: '말하라. 나의 기도와 나의 헌신, 나의 삶과 나의 죽음은 모두 온 세상의 주님이신 하나님을 위한 것이라.',
        en: 'Say: my prayer and my devotion, my living and my dying, are all for God, Lord of all the worlds.',
        by: { ko: '꾸란 6:162', en: 'Qur\'an 6:162' },
      },
      {
        ko: '하나님께서 비유를 드시노라. 서로 다투는 여러 주인에게 매인 사람과 오직 한 주인에게만 속한 사람, 이 둘이 같겠느냐?',
        en: 'God puts forward an example: a man who belongs to several masters at odds with one another, and a man who belongs wholly to one. Are the two alike?',
        by: { ko: '꾸란 39:29', en: 'Qur\'an 39:29' },
      },
      {
        ko: '너희의 하나님은 한 분 하나님이시라. 그분 외에 신은 없으니, 가장 자비로우시고 한없이 자애로우신 분이시라.',
        en: 'Your God is one God. There is no god but Him, the Most Merciful, the Most Compassionate.',
        by: { ko: '꾸란 2:163', en: 'Qur\'an 2:163' },
      },
      {
        ko: '진실로 내가 하나님이라. 나 외에 신은 없으니 나를 섬기고, 나를 기억하기 위해 기도를 바로 세워라.',
        en: 'Truly I am God. There is no god but Me, so worship Me and establish prayer to remember Me.',
        by: { ko: '꾸란 20:14', en: 'Qur\'an 20:14' },
      },
      {
        ko: '하늘과 땅에 있는 모든 것이 그분께 속하며, 모든 것이 그분께 순종하노라.',
        en: 'Everything in the heavens and the earth belongs to Him. All things obey Him.',
        by: { ko: '꾸란 30:26', en: 'Qur\'an 30:26' },
      },
    ],
  },
];
