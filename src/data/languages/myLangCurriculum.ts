// ==========================================
// MYTECH ACADEMY — MYLANG CURRICULUM & LANGUAGES REPO
// Complete data for 8 World Languages (CEFR A1-C2)
// ==========================================

import { LanguageMeta, LanguageCode, MyLangLesson } from '../../types/mylang';

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  {
    code: 'en',
    nameUz: 'Ingliz tili',
    nativeName: 'English',
    flag: '🇬🇧',
    speechCode: 'en-US',
    descriptionUz: 'Xalqaro IT va dasturlash tili. 1.5 milliarddan ortiq so\'zlashuvchi.',
    accentColor: '#3b82f6',
    alphabetName: 'Lotin alifbosi'
  },
  {
    code: 'de',
    nameUz: 'Nemis tili',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    speechCode: 'de-DE',
    descriptionUz: 'Yevropaning eng kuchli iqtisodiyoti va muhandislik tili.',
    accentColor: '#eab308',
    alphabetName: 'Lotin (Umlautlar bilan)'
  },
  {
    code: 'ja',
    nameUz: 'Yapon tili',
    nativeName: '日本語 (Nihongo)',
    flag: '🇯🇵',
    speechCode: 'ja-JP',
    descriptionUz: 'Robototexnika, anime, Three.js va innovatsion texnologiyalar tili.',
    accentColor: '#ef4444',
    alphabetName: 'Hiragana, Katakana & Kanji'
  },
  {
    code: 'ko',
    nameUz: 'Koreys tili',
    nativeName: '한국어 (Hangugeo)',
    flag: '🇰🇷',
    speechCode: 'ko-KR',
    descriptionUz: 'K-Tech, yarimo\'tkazgichlar va zamonaviy IT megapolislari tili.',
    accentColor: '#06b6d4',
    alphabetName: 'Hangul (한글)'
  },
  {
    code: 'fr',
    nameUz: 'Fransuz tili',
    nativeName: 'Français',
    flag: '🇫🇷',
    speechCode: 'fr-FR',
    descriptionUz: 'Diplomatiya, Yevropa Ittifoqi va xalqaro tashkilotlar tili.',
    accentColor: '#6366f1',
    alphabetName: 'Lotin (Aksentlar bilan)'
  },
  {
    code: 'es',
    nameUz: 'Ispan tili',
    nativeName: 'Español',
    flag: '🇪🇸',
    speechCode: 'es-ES',
    descriptionUz: '500+ million so\'zlashuvchi bilan dunyoning eng ommabop tillaridan biri.',
    accentColor: '#f97316',
    alphabetName: 'Lotin alifbosi'
  },
  {
    code: 'ru',
    nameUz: 'Rus tili',
    nativeName: 'Русский',
    flag: '🇷🇺',
    speechCode: 'ru-RU',
    descriptionUz: 'MDH hududidagi yirik IT va ilmiy-texnik adabiyotlar tili.',
    accentColor: '#10b981',
    alphabetName: 'Kirill alifbosi'
  },
  {
    code: 'zh',
    nameUz: 'Xitoy tili',
    nativeName: '中文 (Mandarin)',
    flag: '🇨🇳',
    speechCode: 'zh-CN',
    descriptionUz: 'Dunyoning eng yirik IT ishlab chiqarish va apparat ta\'minoti tili.',
    accentColor: '#ec4899',
    alphabetName: 'Xitoy iyerogliflari (Hanzi) & Pinyin'
  }
];

export const MYLANG_LESSONS: Record<LanguageCode, MyLangLesson[]> = {
  // ==========================================
  // 1. INGLIZ TILI (ENGLISH)
  // ==========================================
  en: [
    {
      id: 'en-a1-01',
      langCode: 'en',
      cefrLevel: 'A1',
      lessonOrder: 1,
      titleUz: '1-Dars: Salomlashish & O\'zini tanishtirish',
      titleTarget: 'Greetings & Self-Introduction',
      overviewUz: 'Ingliz tilida ilk qadamlar: samimiy salomlashish, ismni aytish va oddiy suhbatni boshlash.',
      vocabulary: [
        {
          id: 'en_v1',
          term: 'Hello',
          phonetic: '/həˈloʊ/',
          uzbekTranslation: 'Salom, assalomu alaykum',
          partOfSpeech: 'Interjection',
          exampleTarget: 'Hello, world!',
          exampleUzbek: 'Salom, dunyo!'
        },
        {
          id: 'en_v2',
          term: 'My name is...',
          phonetic: '/maɪ neɪm ɪz/',
          uzbekTranslation: 'Mening ismim...',
          partOfSpeech: 'Phrase',
          exampleTarget: 'My name is Alex.',
          exampleUzbek: 'Mening ismim Aleks.'
        },
        {
          id: 'en_v3',
          term: 'Developer',
          phonetic: '/dɪˈvel.ə.pər/',
          uzbekTranslation: 'Dasturchi / Ishlab chiquvchi',
          partOfSpeech: 'Noun',
          exampleTarget: 'I am a web developer.',
          exampleUzbek: 'Men veb-dasturchiman.'
        },
        {
          id: 'en_v4',
          term: 'Nice to meet you',
          phonetic: '/naɪs tuː miːt juː/',
          uzbekTranslation: 'Siz bilan tanishganimdan xursandman',
          partOfSpeech: 'Phrase',
          exampleTarget: 'Nice to meet you, teacher!',
          exampleUzbek: 'Tanishganimdan xursandman, ustoz!'
        },
        {
          id: 'en_v5',
          term: 'Code',
          phonetic: '/koʊd/',
          uzbekTranslation: 'Kod / Dastur kodi',
          partOfSpeech: 'Noun / Verb',
          exampleTarget: 'I write clean code every day.',
          exampleUzbek: 'Men har kuni toza kod yozaman.'
        }
      ],
      grammar: [
        {
          id: 'en_g1',
          titleUz: '"To be" fe\'lining hozirgi zamon shakli (am / is / are)',
          ruleExplanationUz: 'Ingliz tilida ega va uning holati yoki kasbi orasida "to be" fe\'li qo\'yilishi shart. O\'zbek tilidagi "-man, -san, -dir" qo\'shimchalari o\'rnini bosadi.',
          formula: 'Subject + am / is / are + Complement',
          examples: [
            { target: 'I am a developer.', uzbek: 'Men dasturchiman.' },
            { target: 'You are smart.', uzbek: 'Sen aqllisan.' },
            { target: 'Python is great.', uzbek: 'Python ajoyibdir.' }
          ]
        }
      ],
      pronunciationChallenges: [
        {
          id: 'en_p1',
          sentenceTarget: 'Hello! I am learning to code.',
          phonetic: '/həˈloʊ! aɪ æm ˈlɜːrnɪŋ tuː koʊd/',
          uzbekTranslation: 'Salom! Men kod yozishni o\'rganyapman.',
          targetAudioLang: 'en-US',
          difficulty: 'easy'
        },
        {
          id: 'en_p2',
          sentenceTarget: 'Nice to meet you. My name is Rustam.',
          phonetic: '/naɪs tuː miːt juː. maɪ neɪm ɪz rʊstæm/',
          uzbekTranslation: 'Tanishganimdan xursandman. Mening ismim Rustam.',
          targetAudioLang: 'en-US',
          difficulty: 'medium'
        }
      ],
      dialogue: [
        { speaker: 'companion', textTarget: 'Hello, young developer! What is your name?', phonetic: '/həˈloʊ, jʌŋ dɪˈvɛləpər! wʌt ɪz jʊər neɪm?/', textUzbek: 'Salom yosh dasturchi! Isming nima?' },
        { speaker: 'user', textTarget: 'Hello! My name is Shoxruh. I want to build websites.', phonetic: '/həˈloʊ! maɪ neɪm ɪz ʃɒxrʊx.../', textUzbek: 'Salom! Mening ismim Shoxruh. Men veb-saytlar yaratmoqchiman.' },
        { speaker: 'companion', textTarget: 'Welcome to MYTECH ACADEMY! Let\'s begin our journey.', phonetic: '/ˈwɛlkəm tuː maɪtɛk əˈkædəmi!/', textUzbek: 'MYTECH ACADEMY ga xush kelibsan! Sayohatimizni boshlaymiz.' }
      ]
    }
  ],

  // ==========================================
  // 2. NEMIS TILI (DEUTSCH)
  // ==========================================
  de: [
    {
      id: 'de-a1-01',
      langCode: 'de',
      cefrLevel: 'A1',
      lessonOrder: 1,
      titleUz: '1-Dars: Begrüßung (Salomlashish & Tanishuv)',
      titleTarget: 'Begrüßung und Kennenlernen',
      overviewUz: 'Nemis tilida odobli salomlashish va ismni aytishni o\'rganamiz.',
      vocabulary: [
        {
          id: 'de_v1',
          term: 'Guten Tag',
          phonetic: '[ˈɡuːtn̩ ˈtaːk]',
          uzbekTranslation: 'Xayrli kun',
          partOfSpeech: 'Salutation',
          exampleTarget: 'Guten Tag! Wie geht es Ihnen?',
          exampleUzbek: 'Xayrli kun! Ahvollaringiz qanday?'
        },
        {
          id: 'de_v2',
          term: 'Hallo',
          phonetic: '[ˈhalo]',
          uzbekTranslation: 'Salom (norasmiy)',
          partOfSpeech: 'Interjection',
          exampleTarget: 'Hallo, ich bin Programmierer.',
          exampleUzbek: 'Salom, men dasturchiman.'
        },
        {
          id: 'de_v3',
          term: 'Ich heiße...',
          phonetic: '[ɪç ˈhaɪsə]',
          uzbekTranslation: 'Mening ismim...',
          partOfSpeech: 'Phrase',
          exampleTarget: 'Ich heiße Timur.',
          exampleUzbek: 'Mening ismim Temur.'
        },
        {
          id: 'de_v4',
          term: 'Danke schön',
          phonetic: '[ˈdaŋkə ʃøːn]',
          uzbekTranslation: 'Katta rahmat',
          partOfSpeech: 'Phrase',
          exampleTarget: 'Vielen Dank für die Hilfe!',
          exampleUzbek: 'Yordamingiz uchun katta rahmat!'
        }
      ],
      grammar: [
        {
          id: 'de_g1',
          titleUz: 'Fe\'llarning "sein" (bo\'lmoq) tuslanishi',
          ruleExplanationUz: 'Nemis tilida "sein" fe\'li eng muhim fe\'l hisoblanadi: ich bin (menman), du bist (sensan), er/sie/es ist (u-dir).',
          formula: 'ich bin / du bist / er,sie,es ist',
          examples: [
            { target: 'Ich bin Entwickler.', uzbek: 'Men dasturchiman.' },
            { target: 'Das ist wunderbar.', uzbek: 'Bu ajoyibdir.' }
          ]
        }
      ],
      pronunciationChallenges: [
        {
          id: 'de_p1',
          sentenceTarget: 'Guten Tag! Ich lerne heute Deutsch.',
          phonetic: '[ˈɡuːtn̩ ˈtaːk! ɪç ˈlɛrnə ˈhɔʏtə dɔʏtʃ]',
          uzbekTranslation: 'Xayrli kun! Men bugun nemis tilini o\'rganyapman.',
          targetAudioLang: 'de-DE',
          difficulty: 'easy'
        }
      ],
      dialogue: [
        { speaker: 'companion', textTarget: 'Hallo! Wie heißt du?', phonetic: '[ˈhalo! viː haɪst duː?]', textUzbek: 'Salom! Isming nima?' },
        { speaker: 'user', textTarget: 'Guten Tag! Ich heiße Anvar. Freut mich!', phonetic: '[ɡuːtn̩ taːk! ɪç haɪsə anvar...]', textUzbek: 'Xayrli kun! Ismim Anvar. Tanishganimdan xursandman!' }
      ]
    }
  ],

  // ==========================================
  // 3. YAPON TILI (NIHONGO)
  // ==========================================
  ja: [
    {
      id: 'ja-a1-01',
      langCode: 'ja',
      cefrLevel: 'A1',
      lessonOrder: 1,
      titleUz: '1-Dars: Hajimemashite (Ilk Tanishuv & Konnichiwa)',
      titleTarget: 'はじめまして (Hajimemashite)',
      overviewUz: 'Yapon tili odob-axloqi: birinchi marta uchrashganda bosh egish va o\'zini tanishtirish.',
      vocabulary: [
        {
          id: 'ja_v1',
          term: 'こんにちは (Konnichiwa)',
          phonetic: '[kon-nee-chee-wah]',
          uzbekTranslation: 'Salom / Xayrli kun',
          partOfSpeech: 'Greeting',
          exampleTarget: '皆さん、こんにちは！ (Minasan, konnichiwa!)',
          exampleUzbek: 'Barchaga salom!'
        },
        {
          id: 'ja_v2',
          term: 'はじめまして (Hajimemashite)',
          phonetic: '[ha-jee-me-mash-te]',
          uzbekTranslation: 'Tanishganimdan juda xursandman (birinchi uchrashuvda)',
          partOfSpeech: 'Expression',
          exampleTarget: 'はじめまして、カゲです。(Hajimemashite, Kage desu.)',
          exampleUzbek: 'Tanishganimdan mamnunman, men Kageman.'
        },
        {
          id: 'ja_v3',
          term: '私 (Watashi)',
          phonetic: '[wah-tah-shee]',
          uzbekTranslation: 'Men (kishilik olmoshi)',
          partOfSpeech: 'Pronoun',
          exampleTarget: '私はエンジニアです。(Watashi wa enjinia desu.)',
          exampleUzbek: 'Men muhandisman.'
        },
        {
          id: 'ja_v4',
          term: 'よろしくお願いします (Yoroshiku onegaishimasu)',
          phonetic: '[yo-ro-shee-ku o-ne-gai-shee-mas]',
          uzbekTranslation: 'Iltimos, menga g\'amxo\'rlik qiling / Hamkorligimizdan mamnun bo\'laman',
          partOfSpeech: 'Polite Phrase',
          exampleTarget: 'どうぞよろしくお願いします。(Douzo yoroshiku onegaishimasu.)',
          exampleUzbek: 'Marhamat, hamkorlik qilishdan bag\'oyat mamnunman.'
        }
      ],
      grammar: [
        {
          id: 'ja_g1',
          titleUz: 'A wa B desu (A — bu B dir) qoidasi',
          ruleExplanationUz: 'Yapon tilida gap tuzish qolipi: Ega + は (wa yuklamasi) + Ot + です (desu - tasdiq bog\'lovchisi).',
          formula: 'A は B です (A wa B desu)',
          examples: [
            { target: '私はプログラマーです。(Watashi wa puroguramaa desu.)', uzbek: 'Men dasturchiman.' },
            { target: 'これは本です。(Kore wa hon desu.)', uzbek: 'Bu kitobdir.' }
          ]
        }
      ],
      pronunciationChallenges: [
        {
          id: 'ja_p1',
          sentenceTarget: 'はじめまして！ 私は学生です。',
          phonetic: 'Hajimemashite! Watashi wa gakusei desu.',
          uzbekTranslation: 'Tanishganimdan xursandman! Men talabaman.',
          targetAudioLang: 'ja-JP',
          difficulty: 'medium'
        }
      ],
      dialogue: [
        { speaker: 'companion', textTarget: 'こんにちは！はじめまして。(Konnichiwa! Hajimemashite.)', phonetic: 'Konnichiwa! Hajimemashite.', textUzbek: 'Salom! Tanishganimdan xursandman.' },
        { speaker: 'user', textTarget: 'はじめまして、よろしくお願いします！', phonetic: 'Hajimemashite, yoroshiku onegaishimasu!', textUzbek: 'Tanishganimdan mamnunman, hamkorligimizdan xursandman!' }
      ]
    }
  ],

  // ==========================================
  // 4. KOREYS TILI (HANGUGEO)
  // ==========================================
  ko: [
    {
      id: 'ko-a1-01',
      langCode: 'ko',
      cefrLevel: 'A1',
      lessonOrder: 1,
      titleUz: '1-Dars: Annyeonghaseyo (Salomlashish & Hangul asoslari)',
      titleTarget: '안녕하세요 (Annyeonghaseyo)',
      overviewUz: 'Koreys tilida muloyim salomlashish va ismni Hangul alifbosida ifodalash.',
      vocabulary: [
        {
          id: 'ko_v1',
          term: '안녕하세요 (Annyeonghaseyo)',
          phonetic: '[an-nyeong-ha-se-yo]',
          uzbekTranslation: 'Assalomu alaykum / Salom',
          partOfSpeech: 'Greeting',
          exampleTarget: '선생님, 안녕하세요! (Seonsaengnim, annyeonghaseyo!)',
          exampleUzbek: 'Ustoz, assalomu alaykum!'
        },
        {
          id: 'ko_v2',
          term: '감사합니다 (Gamsahamnida)',
          phonetic: '[gam-sa-ham-ni-da]',
          uzbekTranslation: 'Katta rahmat',
          partOfSpeech: 'Phrase',
          exampleTarget: '도와주셔서 감사합니다. (Dowajusyeoseo gamsahamnida.)',
          exampleUzbek: 'Yordamingiz uchun rahmat.'
        },
        {
          id: 'ko_v3',
          term: '개발자 (Gaebalja)',
          phonetic: '[gae-bal-ja]',
          uzbekTranslation: 'Dasturchi (Developer)',
          partOfSpeech: 'Noun',
          exampleTarget: '저는 웹 개발자입니다. (Jeoneun web gaebalja-imnida.)',
          exampleUzbek: 'Men veb dasturchiman.'
        }
      ],
      grammar: [
        {
          id: 'ko_g1',
          titleUz: '저는 ~입니다 (Men ~man) iborasi',
          ruleExplanationUz: 'Muloyim rasmiy uslubda o\'zini tanishtirish formulasi: 저 (Je - men) + 는 (neun - mavzu yuklamasi) + Ism/Kasb + 입니다 (imnida - dir/man).',
          formula: '저는 [Ot]입니다 (Jeoneun ... imnida)',
          examples: [
            { target: '저는 학생입니다. (Jeoneun haksaeng-imnida.)', uzbek: 'Men talabaman.' },
            { target: '저는 개발자입니다. (Jeoneun gaebalja-imnida.)', uzbek: 'Men dasturchiman.' }
          ]
        }
      ],
      pronunciationChallenges: [
        {
          id: 'ko_p1',
          sentenceTarget: '안녕하세요! 만나서 반갑습니다.',
          phonetic: 'Annyeonghaseyo! Mannaseo bangapsumnida.',
          uzbekTranslation: 'Assalomu alaykum! Ko\'rishganimdan judayam xursandman.',
          targetAudioLang: 'ko-KR',
          difficulty: 'medium'
        }
      ],
      dialogue: [
        { speaker: 'companion', textTarget: '안녕하세요! 코딩을 시작해볼까요?', phonetic: 'Annyeonghaseyo! Koding-eul sijak-haebolkkayo?', textUzbek: 'Salom! Kod yozishni boshlaymizmi?' },
        { speaker: 'user', textTarget: '네, 준비되었습니다. 감사합니다!', phonetic: 'Ne, junbi-doe-eotsumnida. Gamsahamnida!', textUzbek: 'Ha, tayyorman. Rahmat!' }
      ]
    }
  ],

  // ==========================================
  // 5. FRANSUZ TILI (FRANÇAIS)
  // ==========================================
  fr: [
    {
      id: 'fr-a1-01',
      langCode: 'fr',
      cefrLevel: 'A1',
      lessonOrder: 1,
      titleUz: '1-Dars: Bonjour (Salomlashish & Tanishuv)',
      titleTarget: 'Bonjour et Présentations',
      overviewUz: 'Fransuz tili jozibasi: "Bonjour" bilan salomlashish va ismni bildirish.',
      vocabulary: [
        {
          id: 'fr_v1',
          term: 'Bonjour',
          phonetic: '[bɔ̃.ʒuʁ]',
          uzbekTranslation: 'Xayrli kun / Salom',
          partOfSpeech: 'Greeting',
          exampleTarget: 'Bonjour tout le monde !',
          exampleUzbek: 'Barchaga xayrli kun!'
        },
        {
          id: 'fr_v2',
          term: 'Je m\'appelle...',
          phonetic: '[ʒə ma.pɛl]',
          uzbekTranslation: 'Mening ismim...',
          partOfSpeech: 'Phrase',
          exampleTarget: 'Je m\'appelle Julien.',
          exampleUzbek: 'Mening ismim Jyulyen.'
        },
        {
          id: 'fr_v3',
          term: 'Merci beaucoup',
          phonetic: '[mɛʁ.si bo.ku]',
          uzbekTranslation: 'Katta rahmat',
          partOfSpeech: 'Phrase',
          exampleTarget: 'Merci beaucoup pour votre code !',
          exampleUzbek: 'Kodingiz uchun katta rahmat!'
        }
      ],
      grammar: [
        {
          id: 'fr_g1',
          titleUz: '"Être" (bo\'lmoq) fe\'lining hozirgi zamoni',
          ruleExplanationUz: 'Je suis (menman), tu es (sensan), il/elle est (u-dir).',
          formula: 'Je suis + Kasb/Sifat',
          examples: [
            { target: 'Je suis développeur.', uzbek: 'Men dasturchiman.' },
            { target: 'C\'est fantastique.', uzbek: 'Bu ajoyibdir.' }
          ]
        }
      ],
      pronunciationChallenges: [
        {
          id: 'fr_p1',
          sentenceTarget: 'Bonjour ! Je m\'appelle Sophie et je suis développeuse.',
          phonetic: '[bɔ̃.ʒuʁ! ʒə ma.pɛl sɔ.fi e ʒə sɥi de.vlɔ.pøz]',
          uzbekTranslation: 'Salom! Mening ismim Sofi va men dasturchiman.',
          targetAudioLang: 'fr-FR',
          difficulty: 'medium'
        }
      ],
      dialogue: [
        { speaker: 'companion', textTarget: 'Bonjour ! Comment vous appelez-vous ?', phonetic: '[bɔ̃.ʒuʁ! kɔ.mɑ̃ vu.za.ple vu?]', textUzbek: 'Salom! Ismingiz nima?' },
        { speaker: 'user', textTarget: 'Bonjour ! Je m\'appelle Alisher. Enchanté !', phonetic: '[bɔ̃.ʒuʁ! ʒə ma.pɛl aliʃɛʁ. ɑ̃.ʃɑ̃.te!]', textUzbek: 'Salom! Mening ismim Alisher. Tanishganimdan xursandman!' }
      ]
    }
  ],

  // ==========================================
  // 6. ISPAN TILI (ESPAÑOL)
  // ==========================================
  es: [
    {
      id: 'es-a1-01',
      langCode: 'es',
      cefrLevel: 'A1',
      lessonOrder: 1,
      titleUz: '1-Dars: ¡Hola! (Salomlashish & Tanishuv)',
      titleTarget: '¡Hola y Bienvenidos!',
      overviewUz: 'Ispancha samimiy salomlashish: ¡Hola!, ¿Cómo te llamas? va o\'zini tanishtirish.',
      vocabulary: [
        {
          id: 'es_v1',
          term: '¡Hola!',
          phonetic: '[ˈo.la]',
          uzbekTranslation: 'Salom!',
          partOfSpeech: 'Greeting',
          exampleTarget: '¡Hola a todos los programadores!',
          exampleUzbek: 'Barcha dasturchilarga salom!'
        },
        {
          id: 'es_v2',
          term: 'Me llamo...',
          phonetic: '[me ˈʝa.mo]',
          uzbekTranslation: 'Mening ismim...',
          partOfSpeech: 'Phrase',
          exampleTarget: 'Me llamo Carlos.',
          exampleUzbek: 'Mening ismim Karlos.'
        },
        {
          id: 'es_v3',
          term: 'Mucho gusto',
          phonetic: '[ˈmu.t͡ʃo ˈɣus.to]',
          uzbekTranslation: 'Tanishganimdan juda xursandman',
          partOfSpeech: 'Expression',
          exampleTarget: 'Mucho gusto en conocerte.',
          exampleUzbek: 'Siz bilan tanishganimdan mamnunman.'
        }
      ],
      grammar: [
        {
          id: 'es_g1',
          titleUz: '"Ser" (bo\'lmoq) fe\'li',
          ruleExplanationUz: 'Shaxsiyat, kasb va doimiy xususiyatlar uchun "ser" ishlatiladi: yo soy (menman), tú eres (sensan), él/ella es (u-dir).',
          formula: 'Yo soy + Kasb/Holat',
          examples: [
            { target: 'Yo soy programador.', uzbek: 'Men dasturchiman.' },
            { target: 'El código es excelente.', uzbek: 'Kod ajoyibdir.' }
          ]
        }
      ],
      pronunciationChallenges: [
        {
          id: 'es_p1',
          sentenceTarget: '¡Hola! Me llamo David y soy desarrollador web.',
          phonetic: '[ˈo.la! me ˈʝa.mo daˈβið i soi de.sa.ro.ʝaˈðoɾ weβ]',
          uzbekTranslation: 'Salom! Mening ismim Devid va men veb dasturchiman.',
          targetAudioLang: 'es-ES',
          difficulty: 'easy'
        }
      ],
      dialogue: [
        { speaker: 'companion', textTarget: '¡Hola amigo! ¿Estás listo para programar hoy?', phonetic: '[ˈo.la aˈmi.ɣo!]', textUzbek: 'Salom do\'stim! Bugun dasturlashga tayyormisan?' },
        { speaker: 'user', textTarget: '¡Sí, totalmente listo! ¡Vamos con todo!', phonetic: '[si to.talˈmen.te ˈlis.to!]', textUzbek: 'Ha, mutlaqo tayyorman! Olg\'a boramiz!' }
      ]
    }
  ],

  // ==========================================
  // 7. RUS TILI (РУССКИЙ)
  // ==========================================
  ru: [
    {
      id: 'ru-a1-01',
      langCode: 'ru',
      cefrLevel: 'A1',
      lessonOrder: 1,
      titleUz: '1-Dars: Знакомство (Salomlashish & Tanishuv)',
      titleTarget: 'Приветствие и Знакомство',
      overviewUz: 'Rus tilida rasmiy va norasmiy salomlashish qoidalari hamda ismni aytish.',
      vocabulary: [
        {
          id: 'ru_v1',
          term: 'Здравствуйте',
          phonetic: '[ˈzdrastvujtʲe]',
          uzbekTranslation: 'Assalomu alaykum / Salom (hurmatli/rasmiy)',
          partOfSpeech: 'Greeting',
          exampleTarget: 'Здравствуйте, уважаемый учитель!',
          exampleUzbek: 'Assalomu alaykum, hurmatli ustoz!'
        },
        {
          id: 'ru_v2',
          term: 'Привет',
          phonetic: '[prʲɪˈvʲet]',
          uzbekTranslation: 'Salom (do\'stona)',
          partOfSpeech: 'Interjection',
          exampleTarget: 'Привет, мир кода!',
          exampleUzbek: 'Salom, kod dunyosi!'
        },
        {
          id: 'ru_v3',
          term: 'Меня зовут...',
          phonetic: '[mʲɪˈnʲa zɐˈvut]',
          uzbekTranslation: 'Mening ismim...',
          partOfSpeech: 'Phrase',
          exampleTarget: 'Меня зовут Сардор.',
          exampleUzbek: 'Mening ismim Sardor.'
        },
        {
          id: 'ru_v4',
          term: 'Очень приятно',
          phonetic: '[ˈotɕɪnʲ prʲɪˈjatnə]',
          uzbekTranslation: 'Juda yoqimli / Tanishganimdan xursandman',
          partOfSpeech: 'Expression',
          exampleTarget: 'Очень приятно познакомиться!',
          exampleUzbek: 'Tanishganimdan juda xursandman!'
        }
      ],
      grammar: [
        {
          id: 'ru_g1',
          titleUz: 'Ega va kasb (bog\'lovchisiz hozirgi zamon)',
          ruleExplanationUz: 'Rus tilida hozirgi zamonda "to be" fe\'li aytilmaydi: "Я программист" (Men dasturchiman). Tire belgisi qo\'yilishi mumkin.',
          formula: 'Я + Kasb / Ism',
          examples: [
            { target: 'Я программист.', uzbek: 'Men dasturchiman.' },
            { target: 'Этот код правильный.', uzbek: 'Bu kod to\'g\'ridir.' }
          ]
        }
      ],
      pronunciationChallenges: [
        {
          id: 'ru_p1',
          sentenceTarget: 'Здравствуйте! Меня зовут Азиз, я изучаю веб-разработку.',
          phonetic: '[ˈzdrastvujtʲe! mʲɪˈnʲa zɐˈvut ɐˈzʲis...]',
          uzbekTranslation: 'Assalomu alaykum! Mening ismim Aziz, men veb-dasturlashni o\'rganyapman.',
          targetAudioLang: 'ru-RU',
          difficulty: 'medium'
        }
      ],
      dialogue: [
        { speaker: 'companion', textTarget: 'Привет! Добро пожаловать в Академию MYTECH!', phonetic: '[prʲɪˈvʲet! dɐˈbro pɐˈʐaləvətʲ...]', textUzbek: 'Salom! MYTECH Akademiyasiga xush kelibsan!' },
        { speaker: 'user', textTarget: 'Спасибо! Я готов учиться каждый день.', phonetic: '[spɐˈsʲibə! ja ɡɐˈtof ʊˈtɕit͡sə...]', textUzbek: 'Rahmat! Men har kuni o\'rganishga tayyorman.' }
      ]
    }
  ],

  // ==========================================
  // 8. XITOY TILI (ZHONGWEN)
  // ==========================================
  zh: [
    {
      id: 'zh-a1-01',
      langCode: 'zh',
      cefrLevel: 'A1',
      lessonOrder: 1,
      titleUz: '1-Dars: Ni Hao (Salomlashish & Pinyin Ohanglari)',
      titleTarget: '你好 (Nǐ hǎo)',
      overviewUz: 'Xitoy tili pinyin transkripsiyasi, 4 ta asosiy ohang va samimiy salomlashish.',
      vocabulary: [
        {
          id: 'zh_v1',
          term: '你好 (Nǐ hǎo)',
          phonetic: '[nee-how]',
          uzbekTranslation: 'Salom / Assalomu alaykum',
          partOfSpeech: 'Greeting',
          exampleTarget: '你好，世界！ (Nǐ hǎo, shìjiè!)',
          exampleUzbek: 'Salom, dunyo!'
        },
        {
          id: 'zh_v2',
          term: '我叫... (Wǒ jiào...)',
          phonetic: '[waw-jiao]',
          uzbekTranslation: 'Mening ismim...',
          partOfSpeech: 'Phrase',
          exampleTarget: '我叫李雷。(Wǒ jiào Lǐ Léi.)',
          exampleUzbek: 'Mening ismim Li Ley.'
        },
        {
          id: 'zh_v3',
          term: '谢谢 (Xièxie)',
          phonetic: '[shye-shye]',
          uzbekTranslation: 'Rahmat',
          partOfSpeech: 'Expression',
          exampleTarget: '非常感谢！ (Fēicháng gǎnxiè!)',
          exampleUzbek: 'Cheksiz minnatdorman!'
        },
        {
          id: 'zh_v4',
          term: '很高兴认识你 (Hěn gāoxìng rènshí nǐ)',
          phonetic: '[hen gao-shing ren-shi nee]',
          uzbekTranslation: 'Siz bilan tanishganimdan juda xursandman',
          partOfSpeech: 'Phrase',
          exampleTarget: '认识你很高兴！ (Rènshí nǐ hěn gāoxìng!)',
          exampleUzbek: 'Sizni uchratganimdan judayam xursandman!'
        }
      ],
      grammar: [
        {
          id: 'zh_g1',
          titleUz: '是 (shì) — bo\'lmoq bog\'lovchisi',
          ruleExplanationUz: 'Xitoy tilida "men ...man" deyish uchun 是 (shì) ishlatiladi: 我是程序员 (Wǒ shì chéngxùyuán - Men dasturchiman).',
          formula: '我 + 是 + Kasb / Ega',
          examples: [
            { target: '我是程序员。(Wǒ shì chéngxùyuán.)', uzbek: 'Men dasturchiman.' },
            { target: '我是学生。(Wǒ shì xuésheng.)', uzbek: 'Men talabaman.' }
          ]
        }
      ],
      pronunciationChallenges: [
        {
          id: 'zh_p1',
          sentenceTarget: '你好！很高兴认识你。',
          phonetic: 'Nǐ hǎo! Hěn gāoxìng rènshí nǐ.',
          uzbekTranslation: 'Salom! Siz bilan tanishganimdan judayam xursandman.',
          targetAudioLang: 'zh-CN',
          difficulty: 'hard'
        }
      ],
      dialogue: [
        { speaker: 'companion', textTarget: '你好！欢迎来到中文课程！ (Nǐ hǎo! Huānyíng lái dào zhōngwén kèchéng!)', phonetic: 'Nǐ hǎo! Huānyíng...', textUzbek: 'Salom! Xitoy tili darsiga xush kelibsan!' },
        { speaker: 'user', textTarget: '你好！谢谢你，我们开始吧。(Nǐ hǎo! Xièxie nǐ, wǒmen kāishǐ ba.)', phonetic: 'Nǐ hǎo! Xièxie nǐ...', textUzbek: 'Salom! Rahmat senga, boshladik.' }
      ]
    }
  ]
};
