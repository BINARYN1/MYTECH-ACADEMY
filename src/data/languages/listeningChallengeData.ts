// ==========================================
// MYLANG — VOCABULARY & LISTENING CHALLENGE TOPICS
// Curated words, visuals, audio prompts, and natural sentences
// ==========================================

import { ChallengeTopic } from '../../types/mylangChallenge';

export const LISTENING_CHALLENGE_TOPICS: ChallengeTopic[] = [
  {
    id: 'food_daily',
    titleUz: 'Oziq-ovqat va Kun Tartibi',
    titleEn: 'Food & Daily Routine',
    descriptionUz: 'Kundalik yeguliklar, mevalar va ovqatlanish odatlari haqidagi so\'zlar va tabiiy jumlalar.',
    level: 'Beginner',
    icon: '🥗',
    words: [
      {
        id: 'w_carrot',
        wordEn: 'carrot',
        wordUz: 'sabzi',
        phonetic: '/ˈkær.ət/',
        partOfSpeech: 'Noun',
        iconVisual: '🥕',
        hintEn: 'An orange root vegetable that is crunchy and healthy.'
      },
      {
        id: 'w_apple',
        wordEn: 'apple',
        wordUz: 'olma',
        phonetic: '/ˈæp.əl/',
        partOfSpeech: 'Noun',
        iconVisual: '🍎',
        hintEn: 'A sweet round fruit that is red, green or yellow.'
      },
      {
        id: 'w_breakfast',
        wordEn: 'breakfast',
        wordUz: 'nonushta',
        phonetic: '/ˈbrek.fəst/',
        partOfSpeech: 'Noun',
        iconVisual: '🍳',
        hintEn: 'The first meal of the day eaten in the morning.'
      },
      {
        id: 'w_water',
        wordEn: 'water',
        wordUz: 'suv',
        phonetic: '/ˈwɔː.tər/',
        partOfSpeech: 'Noun',
        iconVisual: '💧',
        hintEn: 'A clear liquid that all living things need to drink.'
      },
      {
        id: 'w_bread',
        wordEn: 'bread',
        wordUz: 'non',
        phonetic: '/bred/',
        partOfSpeech: 'Noun',
        iconVisual: '🍞',
        hintEn: 'A staple food made of flour and baked in an oven.'
      }
    ],
    sentences: [
      {
        id: 's_food_1',
        sentenceEn: 'I eat fresh carrots every day.',
        sentenceUz: 'Men har kuni yangi sabzilar yeyman.',
        keyWordsUsed: ['carrot'],
        grammarNotesUz: 'Present Simple zamoni: doimiy takrorlanuvchi harakat bo\'lgani uchun fe\'l oddiy "eat" shaklida ishlatilgan ("every day" payt holi).',
        audioVoiceLang: 'en-US'
      },
      {
        id: 's_food_2',
        sentenceEn: 'She drinks fresh water with her breakfast.',
        sentenceUz: 'U nonushtasi bilan birga toza suv ichadi.',
        keyWordsUsed: ['water', 'breakfast'],
        grammarNotesUz: 'Uchinchi shaxs birlikda (She) Present Simple fe\'liga "-s" qo\'shiladi: drinks.',
        audioVoiceLang: 'en-US'
      },
      {
        id: 's_food_3',
        sentenceEn: 'We buy fresh bread and red apples in the morning.',
        sentenceUz: 'Biz ertalab yangi non va qizil olmalar sotib olamiz.',
        keyWordsUsed: ['bread', 'apple'],
        grammarNotesUz: '"In the morning" iborasi har doim "in" predlogi bilan ishlatiladi.',
        audioVoiceLang: 'en-US'
      }
    ]
  },
  {
    id: 'it_coding',
    titleUz: 'Dasturlash va Texnologiya',
    titleEn: 'IT & Software Development',
    descriptionUz: 'Dasturchilar har kuni ishlatadigan asosiy so\'zlar, kod elementlari va amaliy jumlalar.',
    level: 'Elementary',
    icon: '💻',
    words: [
      {
        id: 'w_keyboard',
        wordEn: 'keyboard',
        wordUz: 'klaviatura',
        phonetic: '/ˈkiː.bɔːd/',
        partOfSpeech: 'Noun',
        iconVisual: '⌨️',
        hintEn: 'An input device with keys used to type code into a computer.'
      },
      {
        id: 'w_screen',
        wordEn: 'screen',
        wordUz: 'ekran / monitor',
        phonetic: '/skriːn/',
        partOfSpeech: 'Noun',
        iconVisual: '🖥️',
        hintEn: 'The flat display surface of a monitor or laptop.'
      },
      {
        id: 'w_laptop',
        wordEn: 'laptop',
        wordUz: 'noutbuk',
        phonetic: '/ˈlæp.tɒp/',
        partOfSpeech: 'Noun',
        iconVisual: '💻',
        hintEn: 'A portable personal computer suitable for working anywhere.'
      },
      {
        id: 'w_server',
        wordEn: 'server',
        wordUz: 'server / markaziy kompyuter',
        phonetic: '/ˈsɜː.vər/',
        partOfSpeech: 'Noun',
        iconVisual: '🖧',
        hintEn: 'A powerful computer that stores files and serves websites.'
      },
      {
        id: 'w_bug',
        wordEn: 'bug',
        wordUz: 'xato / nosozlik',
        phonetic: '/bʌɡ/',
        partOfSpeech: 'Noun',
        iconVisual: '🐛',
        hintEn: 'An unexpected mistake or defect in a software program.'
      }
    ],
    sentences: [
      {
        id: 's_it_1',
        sentenceEn: 'The developer found a small bug in the code.',
        sentenceUz: 'Dasturchi kod ichida kichik bir xatoni topdi.',
        keyWordsUsed: ['bug'],
        grammarNotesUz: 'Past Simple zamoni: "find" fe\'lining o\'tgan zamon shakli "found" hisoblanadi.',
        audioVoiceLang: 'en-US'
      },
      {
        id: 's_it_2',
        sentenceEn: 'I need a fast laptop with a bright screen.',
        sentenceUz: 'Menga yorqin ekranli tezkor noutbuk kerak.',
        keyWordsUsed: ['laptop', 'screen'],
        grammarNotesUz: '"with a bright screen" — sifatlash uchun "with" (bilan birga / -li) predlogi ishlatilgan.',
        audioVoiceLang: 'en-US'
      },
      {
        id: 's_it_3',
        sentenceEn: 'The mechanical keyboard is very comfortable for typing.',
        sentenceUz: 'Mexanik klaviatura matn terish uchun juda qulaydir.',
        keyWordsUsed: ['keyboard'],
        grammarNotesUz: '"comfortable for typing" — "for" predlogidan keyin fe\'lga "-ing" qo\'shilib gerundiy hosil qilingan.',
        audioVoiceLang: 'en-US'
      }
    ]
  },
  {
    id: 'travel_city',
    titleUz: 'Sayohat va Shahar Hayoti',
    titleEn: 'Travel & City Life',
    descriptionUz: 'Shahar, aeroport, mehmonxona va sayohat paytidagi muhim so\'zlar va suhbatlar.',
    level: 'Intermediate',
    icon: '✈️',
    words: [
      {
        id: 'w_ticket',
        wordEn: 'ticket',
        wordUz: 'chipta',
        phonetic: '/ˈtɪk.ɪt/',
        partOfSpeech: 'Noun',
        iconVisual: '🎫',
        hintEn: 'A printed or digital pass that allows travel on transport.'
      },
      {
        id: 'w_airport',
        wordEn: 'airport',
        wordUz: 'aeroport',
        phonetic: '/ˈeə.pɔːt/',
        partOfSpeech: 'Noun',
        iconVisual: '🛫',
        hintEn: 'A complex where passenger aircraft take off and land.'
      },
      {
        id: 'w_hotel',
        wordEn: 'hotel',
        wordUz: 'mehmonxona',
        phonetic: '/həʊˈtel/',
        partOfSpeech: 'Noun',
        iconVisual: '🏨',
        hintEn: 'An establishment providing paid lodging on a short-term basis.'
      },
      {
        id: 'w_passport',
        wordEn: 'passport',
        wordUz: 'pasport',
        phonetic: '/ˈpɑːs.pɔːt/',
        partOfSpeech: 'Noun',
        iconVisual: '🛂',
        hintEn: 'An official document certifying your identity and nationality.'
      }
    ],
    sentences: [
      {
        id: 's_travel_1',
        sentenceEn: 'Please show your passport and plane ticket at the gate.',
        sentenceUz: 'Iltimos, darvozada pasportingiz va samolyot chiptangizni ko\'rsating.',
        keyWordsUsed: ['passport', 'ticket'],
        grammarNotesUz: 'Buyruq gap (Imperative sentence): fe\'lning boshlang\'ich shakli bilan boshlanadi ("Please show...").',
        audioVoiceLang: 'en-US'
      },
      {
        id: 's_travel_2',
        sentenceEn: 'We booked a quiet hotel room near the airport.',
        sentenceUz: 'Biz aeroport yaqinidan sokin bir mehmonxona xonasi band qildik.',
        keyWordsUsed: ['hotel', 'airport'],
        grammarNotesUz: '"near the airport" — "near" (yaqinida) predlogi to\'g\'ridan-to\'g\'ri ot bilan ishlatiladi, "to" talab qilmaydi.',
        audioVoiceLang: 'en-US'
      }
    ]
  }
];
