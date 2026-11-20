// ==========================================
// MYTECH ACADEMY — INTERACTIVE LESSON CURRICULUM DATA
// 8 Languages (EN, DE, JA, KO, FR, ES, RU, ZH)
// ==========================================

import { LanguageCode, CEFRLevel } from '../../types/mylang';
import { InteractiveLessonPlan } from '../../types/mylangInteractive';

export const INTERACTIVE_LESSONS: Record<LanguageCode, InteractiveLessonPlan[]> = {
  en: [
    {
      id: 'en-a1-food',
      langCode: 'en',
      cefrLevel: 'A1',
      topicTitleUz: 'Oziq-ovqat va Ichimliklar',
      topicTitleTarget: 'Food & Drinks',
      topicIcon: '🍎',
      vocabulary: [
        {
          id: 'en-v1',
          targetWord: 'Apple',
          uzbekTranslation: 'Olma',
          phonetic: '/ˈæp.əl/',
          emoji: '🍎',
          exampleSentenceTarget: 'I like fresh red apples.',
          exampleSentenceUzbek: 'Men barra qizil olmalarni yaxshi ko\'raman.'
        },
        {
          id: 'en-v2',
          targetWord: 'Carrot',
          uzbekTranslation: 'Sabzi',
          phonetic: '/ˈkær.ət/',
          emoji: '🥕',
          exampleSentenceTarget: 'Carrot is healthy and rich in vitamins.',
          exampleSentenceUzbek: 'Sabzi foydali va vitaminlarga boy.'
        },
        {
          id: 'en-v3',
          targetWord: 'Bread',
          uzbekTranslation: 'Non',
          phonetic: '/bred/',
          emoji: '🍞',
          exampleSentenceTarget: 'Hot bread is delicious with butter.',
          exampleSentenceUzbek: 'Issiq non sariyog\' bilan juda mazali.'
        },
        {
          id: 'en-v4',
          targetWord: 'Milk',
          uzbekTranslation: 'Sut',
          phonetic: '/mɪlk/',
          emoji: '🥛',
          exampleSentenceTarget: 'I drink a glass of milk every morning.',
          exampleSentenceUzbek: 'Men har kuni ertalab bir stakan sut ichaman.'
        },
        {
          id: 'en-v5',
          targetWord: 'Water',
          uzbekTranslation: 'Suv',
          phonetic: '/ˈwɔː.tər/',
          emoji: '💧',
          exampleSentenceTarget: 'Clean water is essential for life.',
          exampleSentenceUzbek: 'Toza suv hayot uchun zarurdir.'
        },
        {
          id: 'en-v6',
          targetWord: 'Coffee',
          uzbekTranslation: 'Qahva',
          phonetic: '/ˈkɒf.i/',
          emoji: '☕',
          exampleSentenceTarget: 'I start my day with a cup of hot coffee.',
          exampleSentenceUzbek: 'Kunimni bir finjon issiq qahva bilan boshlayman.'
        }
      ],
      wordBuilderChallenges: [
        {
          id: 'en-wb-1',
          targetWord: 'APPLE',
          uzbekTranslation: 'Olma',
          emoji: '🍎',
          scrambledLetters: ['P', 'L', 'E', 'A', 'P']
        },
        {
          id: 'en-wb-2',
          targetWord: 'BREAD',
          uzbekTranslation: 'Non',
          emoji: '🍞',
          scrambledLetters: ['D', 'E', 'B', 'A', 'R']
        },
        {
          id: 'en-wb-3',
          targetWord: 'WATER',
          uzbekTranslation: 'Suv',
          emoji: '💧',
          scrambledLetters: ['R', 'E', 'T', 'A', 'W']
        }
      ],
      pictureMatchPairs: [
        { id: 'en-pm-1', targetWord: 'Apple', uzbekTranslation: 'Olma', emoji: '🍎' },
        { id: 'en-pm-2', targetWord: 'Carrot', uzbekTranslation: 'Sabzi', emoji: '🥕' },
        { id: 'en-pm-3', targetWord: 'Bread', uzbekTranslation: 'Non', emoji: '🍞' },
        { id: 'en-pm-4', targetWord: 'Milk', uzbekTranslation: 'Sut', emoji: '🥛' }
      ],
      missingLetterChallenges: [
        {
          id: 'en-ml-1',
          fullWord: 'APPLE',
          displayWord: 'A _ P L E',
          missingLetter: 'P',
          options: ['P', 'B', 'T', 'K'],
          uzbekTranslation: 'Olma',
          emoji: '🍎'
        },
        {
          id: 'en-ml-2',
          fullWord: 'WATER',
          displayWord: 'W A _ E R',
          missingLetter: 'T',
          options: ['T', 'D', 'N', 'L'],
          uzbekTranslation: 'Suv',
          emoji: '💧'
        },
        {
          id: 'en-ml-3',
          fullWord: 'BREAD',
          displayWord: 'B R _ A D',
          missingLetter: 'E',
          options: ['E', 'I', 'O', 'U'],
          uzbekTranslation: 'Non',
          emoji: '🍞'
        }
      ],
      sentenceBuilderChallenges: [
        {
          id: 'en-sb-1',
          targetSentence: 'I like apples',
          scrambledWords: ['apples', 'I', 'like'],
          uzbekTranslation: 'Men olmalarni yaxshi ko\'raman'
        },
        {
          id: 'en-sb-2',
          targetSentence: 'I drink fresh milk',
          scrambledWords: ['milk', 'fresh', 'drink', 'I'],
          uzbekTranslation: 'Men yangi sut ichaman'
        }
      ]
    }
  ],

  de: [
    {
      id: 'de-a1-food',
      langCode: 'de',
      cefrLevel: 'A1',
      topicTitleUz: 'Oziq-ovqat va Taomlar',
      topicTitleTarget: 'Essen und Trinken',
      topicIcon: '🥨',
      vocabulary: [
        {
          id: 'de-v1',
          targetWord: 'Apfel',
          uzbekTranslation: 'Olma',
          phonetic: '[ˈapfl̩]',
          emoji: '🍎',
          exampleSentenceTarget: 'Ich esse gern einen Apfel.',
          exampleSentenceUzbek: 'Men olma yeyishni yaxshi ko\'raman.'
        },
        {
          id: 'de-v2',
          targetWord: 'Brot',
          uzbekTranslation: 'Non',
          phonetic: '[bʁoːt]',
          emoji: '🍞',
          exampleSentenceTarget: 'Das Brot ist frisch und lecker.',
          exampleSentenceUzbek: 'Non yangi va juda mazali.'
        },
        {
          id: 'de-v3',
          targetWord: 'Milch',
          uzbekTranslation: 'Sut',
          phonetic: '[mɪlç]',
          emoji: '🥛',
          exampleSentenceTarget: 'Ich trinke morgens Milch.',
          exampleSentenceUzbek: 'Men ertalab sut ichaman.'
        },
        {
          id: 'de-v4',
          targetWord: 'Wasser',
          uzbekTranslation: 'Suv',
          phonetic: '[ˈvasɐ]',
          emoji: '💧',
          exampleSentenceTarget: 'Kaltes Wasser erfrischt.',
          exampleSentenceUzbek: 'Muzdek suv tetiklashtiradi.'
        },
        {
          id: 'de-v5',
          targetWord: 'Kaffee',
          uzbekTranslation: 'Qahva',
          phonetic: '[ˈkafe]',
          emoji: '☕',
          exampleSentenceTarget: 'Ich möchte bitte einen Kaffee.',
          exampleSentenceUzbek: 'Menga bir finjon qahva bering, iltimos.'
        }
      ],
      wordBuilderChallenges: [
        {
          id: 'de-wb-1',
          targetWord: 'BROT',
          uzbekTranslation: 'Non',
          emoji: '🍞',
          scrambledLetters: ['O', 'T', 'B', 'R']
        },
        {
          id: 'de-wb-2',
          targetWord: 'WASSER',
          uzbekTranslation: 'Suv',
          emoji: '💧',
          scrambledLetters: ['S', 'E', 'R', 'W', 'A', 'S']
        }
      ],
      pictureMatchPairs: [
        { id: 'de-pm-1', targetWord: 'Apfel', uzbekTranslation: 'Olma', emoji: '🍎' },
        { id: 'de-pm-2', targetWord: 'Brot', uzbekTranslation: 'Non', emoji: '🍞' },
        { id: 'de-pm-3', targetWord: 'Milch', uzbekTranslation: 'Sut', emoji: '🥛' },
        { id: 'de-pm-4', targetWord: 'Wasser', uzbekTranslation: 'Suv', emoji: '💧' }
      ],
      missingLetterChallenges: [
        {
          id: 'de-ml-1',
          fullWord: 'BROT',
          displayWord: 'B R _ T',
          missingLetter: 'O',
          options: ['O', 'A', 'E', 'U'],
          uzbekTranslation: 'Non',
          emoji: '🍞'
        },
        {
          id: 'de-ml-2',
          fullWord: 'MILCH',
          displayWord: 'M _ L C H',
          missingLetter: 'I',
          options: ['I', 'E', 'A', 'O'],
          uzbekTranslation: 'Sut',
          emoji: '🥛'
        }
      ],
      sentenceBuilderChallenges: [
        {
          id: 'de-sb-1',
          targetSentence: 'Ich trinke Wasser',
          scrambledWords: ['Wasser', 'trinke', 'Ich'],
          uzbekTranslation: 'Men suv ichaman'
        }
      ]
    }
  ],

  ja: [
    {
      id: 'ja-a1-food',
      langCode: 'ja',
      cefrLevel: 'A1',
      topicTitleUz: 'Yapon Taomlari va Ichimliklar',
      topicTitleTarget: 'たべもの と のみもの',
      topicIcon: '🍱',
      vocabulary: [
        {
          id: 'ja-v1',
          targetWord: 'りんご (Ringo)',
          uzbekTranslation: 'Olma',
          phonetic: 'ringo',
          emoji: '🍎',
          exampleSentenceTarget: 'りんごが すきです。',
          exampleSentenceUzbek: 'Men olmani yaxshi ko\'raman.'
        },
        {
          id: 'ja-v2',
          targetWord: 'パン (Pan)',
          uzbekTranslation: 'Non',
          phonetic: 'pan',
          emoji: '🍞',
          exampleSentenceTarget: 'あさ パンを たべます。',
          exampleSentenceUzbek: 'Ertalab non yeyman.'
        },
        {
          id: 'ja-v3',
          targetWord: 'みず (Mizu)',
          uzbekTranslation: 'Suv',
          phonetic: 'mizu',
          emoji: '💧',
          exampleSentenceTarget: 'みずを のみます。',
          exampleSentenceUzbek: 'Suv ichaman.'
        },
        {
          id: 'ja-v4',
          targetWord: 'おちゃ (Ocha)',
          uzbekTranslation: 'Yashil Choy',
          phonetic: 'ocha',
          emoji: '🍵',
          exampleSentenceTarget: 'あたたかい おちゃを どうぞ。',
          exampleSentenceUzbek: 'Issiq choydan oling.'
        },
        {
          id: 'ja-v5',
          targetWord: 'ぎゅうにゅう (Gyuunyuu)',
          uzbekTranslation: 'Sut',
          phonetic: 'gyūnyū',
          emoji: '🥛',
          exampleSentenceTarget: 'ぎゅうにゅうを のみます。',
          exampleSentenceUzbek: 'Sut ichaman.'
        }
      ],
      wordBuilderChallenges: [
        {
          id: 'ja-wb-1',
          targetWord: 'RINGO',
          uzbekTranslation: 'Olma',
          emoji: '🍎',
          scrambledLetters: ['N', 'O', 'R', 'I', 'G']
        },
        {
          id: 'ja-wb-2',
          targetWord: 'MIZU',
          uzbekTranslation: 'Suv',
          emoji: '💧',
          scrambledLetters: ['U', 'Z', 'M', 'I']
        }
      ],
      pictureMatchPairs: [
        { id: 'ja-pm-1', targetWord: 'りんご (Ringo)', uzbekTranslation: 'Olma', emoji: '🍎' },
        { id: 'ja-pm-2', targetWord: 'パン (Pan)', uzbekTranslation: 'Non', emoji: '🍞' },
        { id: 'ja-pm-3', targetWord: 'みず (Mizu)', uzbekTranslation: 'Suv', emoji: '💧' },
        { id: 'ja-pm-4', targetWord: 'おちゃ (Ocha)', uzbekTranslation: 'Choy', emoji: '🍵' }
      ],
      missingLetterChallenges: [
        {
          id: 'ja-ml-1',
          fullWord: 'RINGO',
          displayWord: 'R I N _ O',
          missingLetter: 'G',
          options: ['G', 'K', 'S', 'T'],
          uzbekTranslation: 'Olma (Ringo)',
          emoji: '🍎'
        }
      ],
      sentenceBuilderChallenges: [
        {
          id: 'ja-sb-1',
          targetSentence: 'みず を のみます',
          scrambledWords: ['のみます', 'みず', 'を'],
          uzbekTranslation: 'Suv ichaman'
        }
      ]
    }
  ],

  ko: [
    {
      id: 'ko-a1-food',
      langCode: 'ko',
      cefrLevel: 'A1',
      topicTitleUz: 'Koreys Taomlari va Ichimliklar',
      topicTitleTarget: '음식과 음료',
      topicIcon: '🍚',
      vocabulary: [
        {
          id: 'ko-v1',
          targetWord: '사과 (Sagwa)',
          uzbekTranslation: 'Olma',
          phonetic: 'sagwa',
          emoji: '🍎',
          exampleSentenceTarget: '사과가 아주 달아요.',
          exampleSentenceUzbek: 'Olma juda shirin.'
        },
        {
          id: 'ko-v2',
          targetWord: '빵 (Ppang)',
          uzbekTranslation: 'Non',
          phonetic: 'ppang',
          emoji: '🍞',
          exampleSentenceTarget: '따뜻한 빵을 좋아해요.',
          exampleSentenceUzbek: 'Issiq nonni yaxshi ko\'raman.'
        },
        {
          id: 'ko-v3',
          targetWord: '물 (Mul)',
          uzbekTranslation: 'Suv',
          phonetic: 'mul',
          emoji: '💧',
          exampleSentenceTarget: '물을 마셔요.',
          exampleSentenceUzbek: 'Suv ichaman.'
        },
        {
          id: 'ko-v4',
          targetWord: '우유 (Uyu)',
          uzbekTranslation: 'Sut',
          phonetic: 'uyu',
          emoji: '🥛',
          exampleSentenceTarget: '아침에 우유를 마셔요.',
          exampleSentenceUzbek: 'Ertalab sut ichaman.'
        }
      ],
      wordBuilderChallenges: [
        {
          id: 'ko-wb-1',
          targetWord: 'SAGWA',
          uzbekTranslation: 'Olma',
          emoji: '🍎',
          scrambledLetters: ['W', 'A', 'S', 'G', 'A']
        },
        {
          id: 'ko-wb-2',
          targetWord: 'MUL',
          uzbekTranslation: 'Suv',
          emoji: '💧',
          scrambledLetters: ['L', 'U', 'M']
        }
      ],
      pictureMatchPairs: [
        { id: 'ko-pm-1', targetWord: '사과 (Sagwa)', uzbekTranslation: 'Olma', emoji: '🍎' },
        { id: 'ko-pm-2', targetWord: '빵 (Ppang)', uzbekTranslation: 'Non', emoji: '🍞' },
        { id: 'ko-pm-3', targetWord: '물 (Mul)', uzbekTranslation: 'Suv', emoji: '💧' },
        { id: 'ko-pm-4', targetWord: '우유 (Uyu)', uzbekTranslation: 'Sut', emoji: '🥛' }
      ],
      missingLetterChallenges: [
        {
          id: 'ko-ml-1',
          fullWord: 'SAGWA',
          displayWord: 'S A _ W A',
          missingLetter: 'G',
          options: ['G', 'K', 'M', 'N'],
          uzbekTranslation: 'Olma (Sagwa)',
          emoji: '🍎'
        }
      ],
      sentenceBuilderChallenges: [
        {
          id: 'ko-sb-1',
          targetSentence: '물 을 마셔요',
          scrambledWords: ['마셔요', '물', '을'],
          uzbekTranslation: 'Suv ichaman'
        }
      ]
    }
  ],

  fr: [
    {
      id: 'fr-a1-food',
      langCode: 'fr',
      cefrLevel: 'A1',
      topicTitleUz: 'Taomlar va Ichimliklar',
      topicTitleTarget: 'La Nourriture et les Boissons',
      topicIcon: '🥐',
      vocabulary: [
        {
          id: 'fr-v1',
          targetWord: 'Pomme',
          uzbekTranslation: 'Olma',
          phonetic: '/pɔm/',
          emoji: '🍎',
          exampleSentenceTarget: 'J\'aime manger une pomme rouge.',
          exampleSentenceUzbek: 'Men qizil olma yeyishni yoqtiraman.'
        },
        {
          id: 'fr-v2',
          targetWord: 'Pain',
          uzbekTranslation: 'Non (Baget)',
          phonetic: '/pɛ̃/',
          emoji: '🥖',
          exampleSentenceTarget: 'Le pain français est croustillant.',
          exampleSentenceUzbek: 'Fransuz noni qarsildoq va mazali.'
        },
        {
          id: 'fr-v3',
          targetWord: 'Lait',
          uzbekTranslation: 'Sut',
          phonetic: '/lɛ/',
          emoji: '🥛',
          exampleSentenceTarget: 'Un verre de lait chaud.',
          exampleSentenceUzbek: 'Bir stakan issiq sut.'
        },
        {
          id: 'fr-v4',
          targetWord: 'Eau',
          uzbekTranslation: 'Suv',
          phonetic: '/o/',
          emoji: '💧',
          exampleSentenceTarget: 'Je bois de l\'eau fraîche.',
          exampleSentenceUzbek: 'Men toza salqin suv ichaman.'
        }
      ],
      wordBuilderChallenges: [
        {
          id: 'fr-wb-1',
          targetWord: 'PAIN',
          uzbekTranslation: 'Non',
          emoji: '🥖',
          scrambledLetters: ['N', 'I', 'P', 'A']
        },
        {
          id: 'fr-wb-2',
          targetWord: 'POMME',
          uzbekTranslation: 'Olma',
          emoji: '🍎',
          scrambledLetters: ['E', 'M', 'P', 'O', 'M']
        }
      ],
      pictureMatchPairs: [
        { id: 'fr-pm-1', targetWord: 'Pomme', uzbekTranslation: 'Olma', emoji: '🍎' },
        { id: 'fr-pm-2', targetWord: 'Pain', uzbekTranslation: 'Non', emoji: '🥖' },
        { id: 'fr-pm-3', targetWord: 'Lait', uzbekTranslation: 'Sut', emoji: '🥛' },
        { id: 'fr-pm-4', targetWord: 'Eau', uzbekTranslation: 'Suv', emoji: '💧' }
      ],
      missingLetterChallenges: [
        {
          id: 'fr-ml-1',
          fullWord: 'PAIN',
          displayWord: 'P _ I N',
          missingLetter: 'A',
          options: ['A', 'E', 'O', 'U'],
          uzbekTranslation: 'Non (Pain)',
          emoji: '🥖'
        }
      ],
      sentenceBuilderChallenges: [
        {
          id: 'fr-sb-1',
          targetSentence: 'Je bois de l\'eau',
          scrambledWords: ['l\'eau', 'bois', 'Je', 'de'],
          uzbekTranslation: 'Men suv ichaman'
        }
      ]
    }
  ],

  es: [
    {
      id: 'es-a1-food',
      langCode: 'es',
      cefrLevel: 'A1',
      topicTitleUz: 'Oziq-ovqat va Ichimliklar',
      topicTitleTarget: 'Comida y Bebidas',
      topicIcon: '🥘',
      vocabulary: [
        {
          id: 'es-v1',
          targetWord: 'Manzana',
          uzbekTranslation: 'Olma',
          phonetic: '/manˈθana/',
          emoji: '🍎',
          exampleSentenceTarget: 'Me gusta la manzana dulce.',
          exampleSentenceUzbek: 'Men shirin olmani yoqtiraman.'
        },
        {
          id: 'es-v2',
          targetWord: 'Pan',
          uzbekTranslation: 'Non',
          phonetic: '/pan/',
          emoji: '🍞',
          exampleSentenceTarget: 'Comemos pan todos los días.',
          exampleSentenceUzbek: 'Biz har kuni non yeymiz.'
        },
        {
          id: 'es-v3',
          targetWord: 'Leche',
          uzbekTranslation: 'Sut',
          phonetic: '/ˈlet͡ʃe/',
          emoji: '🥛',
          exampleSentenceTarget: 'Bebo leche por la mañana.',
          exampleSentenceUzbek: 'Men ertalab sut ichaman.'
        },
        {
          id: 'es-v4',
          targetWord: 'Agua',
          uzbekTranslation: 'Suv',
          phonetic: '/ˈaɣwa/',
          emoji: '💧',
          exampleSentenceTarget: 'El agua es muy importante.',
          exampleSentenceUzbek: 'Suv juda muhim.'
        }
      ],
      wordBuilderChallenges: [
        {
          id: 'es-wb-1',
          targetWord: 'AGUA',
          uzbekTranslation: 'Suv',
          emoji: '💧',
          scrambledLetters: ['U', 'A', 'A', 'G']
        },
        {
          id: 'es-wb-2',
          targetWord: 'LECHE',
          uzbekTranslation: 'Sut',
          emoji: '🥛',
          scrambledLetters: ['H', 'E', 'L', 'C', 'E']
        }
      ],
      pictureMatchPairs: [
        { id: 'es-pm-1', targetWord: 'Manzana', uzbekTranslation: 'Olma', emoji: '🍎' },
        { id: 'es-pm-2', targetWord: 'Pan', uzbekTranslation: 'Non', emoji: '🍞' },
        { id: 'es-pm-3', targetWord: 'Leche', uzbekTranslation: 'Sut', emoji: '🥛' },
        { id: 'es-pm-4', targetWord: 'Agua', uzbekTranslation: 'Suv', emoji: '💧' }
      ],
      missingLetterChallenges: [
        {
          id: 'es-ml-1',
          fullWord: 'AGUA',
          displayWord: 'A _ U A',
          missingLetter: 'G',
          options: ['G', 'C', 'B', 'P'],
          uzbekTranslation: 'Suv (Agua)',
          emoji: '💧'
        }
      ],
      sentenceBuilderChallenges: [
        {
          id: 'es-sb-1',
          targetSentence: 'Yo bebo agua',
          scrambledWords: ['agua', 'bebo', 'Yo'],
          uzbekTranslation: 'Men suv ichaman'
        }
      ]
    }
  ],

  ru: [
    {
      id: 'ru-a1-food',
      langCode: 'ru',
      cefrLevel: 'A1',
      topicTitleUz: 'Taomlar va Ichimliklar',
      topicTitleTarget: 'Еда и Напитки',
      topicIcon: '🥞',
      vocabulary: [
        {
          id: 'ru-v1',
          targetWord: 'Яблоко',
          uzbekTranslation: 'Olma',
          phonetic: '[ˈjæbləkə]',
          emoji: '🍎',
          exampleSentenceTarget: 'Я ем спелое яблоко.',
          exampleSentenceUzbek: 'Men pishgan olma yeyapman.'
        },
        {
          id: 'ru-v2',
          targetWord: 'Хлеб',
          uzbekTranslation: 'Non',
          phonetic: '[xlʲep]',
          emoji: '🍞',
          exampleSentenceTarget: 'Свежий хлеб очень ароматный.',
          exampleSentenceUzbek: 'Yangi non juda xushbo\'y.'
        },
        {
          id: 'ru-v3',
          targetWord: 'Молоко',
          uzbekTranslation: 'Sut',
          phonetic: '[məlɐˈko]',
          emoji: '🥛',
          exampleSentenceTarget: 'Я пью стакан молока.',
          exampleSentenceUzbek: 'Men bir stakan sut ichaman.'
        },
        {
          id: 'ru-v4',
          targetWord: 'Вода',
          uzbekTranslation: 'Suv',
          phonetic: '[vɐˈda]',
          emoji: '💧',
          exampleSentenceTarget: 'Чистая вода утоляет жажду.',
          exampleSentenceUzbek: 'Toza suv chanqoqni qondiradi.'
        }
      ],
      wordBuilderChallenges: [
        {
          id: 'ru-wb-1',
          targetWord: 'ХЛЕБ',
          uzbekTranslation: 'Non',
          emoji: '🍞',
          scrambledLetters: ['Е', 'Б', 'Х', 'Л']
        },
        {
          id: 'ru-wb-2',
          targetWord: 'ВОДА',
          uzbekTranslation: 'Suv',
          emoji: '💧',
          scrambledLetters: ['А', 'О', 'В', 'Д']
        }
      ],
      pictureMatchPairs: [
        { id: 'ru-pm-1', targetWord: 'Яблоко', uzbekTranslation: 'Olma', emoji: '🍎' },
        { id: 'ru-pm-2', targetWord: 'Хлеб', uzbekTranslation: 'Non', emoji: '🍞' },
        { id: 'ru-pm-3', targetWord: 'Молоко', uzbekTranslation: 'Sut', emoji: '🥛' },
        { id: 'ru-pm-4', targetWord: 'Вода', uzbekTranslation: 'Suv', emoji: '💧' }
      ],
      missingLetterChallenges: [
        {
          id: 'ru-ml-1',
          fullWord: 'ХЛЕБ',
          displayWord: 'Х Л _ Б',
          missingLetter: 'Е',
          options: ['Е', 'И', 'О', 'А'],
          uzbekTranslation: 'Non',
          emoji: '🍞'
        }
      ],
      sentenceBuilderChallenges: [
        {
          id: 'ru-sb-1',
          targetSentence: 'Я пью воду',
          scrambledWords: ['воду', 'пью', 'Я'],
          uzbekTranslation: 'Men suv ichaman'
        }
      ]
    }
  ],

  zh: [
    {
      id: 'zh-a1-food',
      langCode: 'zh',
      cefrLevel: 'A1',
      topicTitleUz: 'Xitoy Taomlari va Ichimliklar',
      topicTitleTarget: '食物与饮品',
      topicIcon: '🥟',
      vocabulary: [
        {
          id: 'zh-v1',
          targetWord: '苹果 (Píngguǒ)',
          uzbekTranslation: 'Olma',
          phonetic: 'píngguǒ',
          emoji: '🍎',
          exampleSentenceTarget: '我喜欢吃红苹果。',
          exampleSentenceUzbek: 'Men qizil olma yeyishni yaxshi ko\'raman.'
        },
        {
          id: 'zh-v2',
          targetWord: '面包 (Miànbāo)',
          uzbekTranslation: 'Non',
          phonetic: 'miànbāo',
          emoji: '🍞',
          exampleSentenceTarget: '早上面包很好吃。',
          exampleSentenceUzbek: 'Ertalab non juda mazali.'
        },
        {
          id: 'zh-v3',
          targetWord: '水 (Shuǐ)',
          uzbekTranslation: 'Suv',
          phonetic: 'shuǐ',
          emoji: '💧',
          exampleSentenceTarget: '请喝一杯温水。',
          exampleSentenceUzbek: 'Iltimos, bir stakan iliq suv iching.'
        },
        {
          id: 'zh-v4',
          targetWord: '牛奶 (Niúnǎi)',
          uzbekTranslation: 'Sut',
          phonetic: 'niúnǎi',
          emoji: '🥛',
          exampleSentenceTarget: '我每天早上喝牛奶。',
          exampleSentenceUzbek: 'Men har kuni ertalab sut ichaman.'
        }
      ],
      wordBuilderChallenges: [
        {
          id: 'zh-wb-1',
          targetWord: 'SHUI',
          uzbekTranslation: 'Suv (Shuǐ)',
          emoji: '💧',
          scrambledLetters: ['I', 'H', 'S', 'U']
        },
        {
          id: 'zh-wb-2',
          targetWord: 'PING',
          uzbekTranslation: 'Olma (Píng)',
          emoji: '🍎',
          scrambledLetters: ['G', 'N', 'P', 'I']
        }
      ],
      pictureMatchPairs: [
        { id: 'zh-pm-1', targetWord: '苹果 (Píngguǒ)', uzbekTranslation: 'Olma', emoji: '🍎' },
        { id: 'zh-pm-2', targetWord: '面包 (Miànbāo)', uzbekTranslation: 'Non', emoji: '🍞' },
        { id: 'zh-pm-3', targetWord: '水 (Shuǐ)', uzbekTranslation: 'Suv', emoji: '💧' },
        { id: 'zh-pm-4', targetWord: '牛奶 (Niúnǎi)', uzbekTranslation: 'Sut', emoji: '🥛' }
      ],
      missingLetterChallenges: [
        {
          id: 'zh-ml-1',
          fullWord: 'SHUI',
          displayWord: 'S H _ I',
          missingLetter: 'U',
          options: ['U', 'A', 'O', 'E'],
          uzbekTranslation: 'Suv (Shuǐ)',
          emoji: '💧'
        }
      ],
      sentenceBuilderChallenges: [
        {
          id: 'zh-sb-1',
          targetSentence: '我 喝 水',
          scrambledWords: ['水', '喝', '我'],
          uzbekTranslation: 'Men suv ichaman'
        }
      ]
    }
  ]
};
