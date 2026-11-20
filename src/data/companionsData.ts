// ==========================================
// MYTECH ACADEMY — 3D COMPANIONS ROSTER & EVOLUTION DATA
// ==========================================

import { CompanionProfile, CompanionId, EvolutionTier } from '../types/companion';

export const COMPANION_EVOLUTION_LEVELS = [
  { tier: 1 as EvolutionTier, rank: 'Rookie', requiredXp: 0, titleUz: 'Boshlang\'ich (Rookie)' },
  { tier: 2 as EvolutionTier, rank: 'Apprentice', requiredXp: 500, titleUz: 'Shogird (Apprentice)' },
  { tier: 3 as EvolutionTier, rank: 'Hunter', requiredXp: 1500, titleUz: 'Ovchi (Hunter)' },
  { tier: 4 as EvolutionTier, rank: 'Phantom', requiredXp: 3500, titleUz: 'Sharpa (Phantom)' },
  { tier: 5 as EvolutionTier, rank: 'Legendary', requiredXp: 7000, titleUz: 'Afsonaviy (Legendary)' }
];

export const COMPANIONS_ROSTER: Record<CompanionId, CompanionProfile> = {
  shadow_ninja: {
    id: 'shadow_ninja',
    name: 'Kage',
    japaneseTitle: '影の忍 (Shadow Shinobi)',
    roleUz: 'Soya Ustasi & Yashirin Kod Qahramoni',
    taglineUz: 'Xatolar soyada yashirinadi, lekin biz ularni bartaraf etamiz!',
    loreUz: 'Qadimiy kibernetik ninjalar klani a\'zosi. Murakkab algoritmlarni bir necha millisekundda shifrlab, xatolarni shuriken kabi tezlikda bartaraf qiladi.',
    voiceStyle: {
      pitch: 0.9,
      rate: 1.05,
      toneUz: "Vazmin, qat'iyatli va do'stona ninjutsu ovozi"
    },
    colors: {
      primary: '#6b21a8',   // Purple 800
      secondary: '#0f172a', // Slate 900
      accent: '#c084fc',    // Purple 400
      glow: '#a855f7'       // Purple 500
    },
    stats: {
      power: 85,
      agility: 98,
      intellect: 88,
      wisdom: 92,
      charisma: 78
    },
    evolutionTiers: [
      {
        tier: 1,
        rank: 'Rookie',
        requiredXp: 0,
        titleUz: 'Boshlang\'ich Shinobi',
        descriptionUz: 'Kompakt shogird libosi, oddiy yashirin niqob va boshlang\'ich soyalar aurasiga ega.',
        visualUpgrades: ['Asosiy ninja libosi', 'Boshlang\'ich ko\'z nuri', 'Yengil suzuvchi harakat'],
        unlockedWardrobes: [
          { id: 'ninja_pal_default', name: 'Binafsharang Tun', category: 'palette', requiredTier: 1, previewColor: '#6b21a8', descriptionUz: 'Klassik ninja rang sxemasi' } as any,
          { id: 'ninja_aura_mist', name: 'Tuman Aurasi', category: 'aura', requiredTier: 1, description: 'Yumshoq binafsha tuman' }
        ]
      },
      {
        tier: 2,
        rank: 'Apprentice',
        requiredXp: 500,
        titleUz: 'Kiber Shogird',
        descriptionUz: 'Kengaytirilgan yelkalar, neon chiziqlar va birinchi chakram pichog\'i.',
        visualUpgrades: ['Neon chiziqli tana', 'Yengil chakra energiyasi', 'Oyoqlarda harakat izlari'],
        unlockedWardrobes: [
          { id: 'ninja_wp_kunai', name: 'Chakra Kunai', category: 'weapon', requiredTier: 2, description: 'Neon energiya pichoqlari' }
        ]
      },
      {
        tier: 3,
        rank: 'Hunter',
        requiredXp: 1500,
        titleUz: 'Soya Ovchisi',
        descriptionUz: 'Orqada kiber katana, qorong\'u shurikenlar va kengaytirilgan ko\'z himoyasi.',
        visualUpgrades: ['Orqaga osilgan Katana', 'Aylanuvchi mini-shurikenlar', 'Soya to\'lqinlari'],
        unlockedWardrobes: [
          { id: 'ninja_wp_katana', name: 'Muramasa Cyber Katana', category: 'weapon', requiredTier: 3, description: 'Yuqori aniqlikdagi lazer katana' },
          { id: 'ninja_head_mask', name: 'Oni Kiber Niqobi', category: 'headgear', requiredTier: 3, description: 'Afsonaviy yapon oni niqobi' }
        ]
      },
      {
        tier: 4,
        rank: 'Phantom',
        requiredXp: 3500,
        titleUz: 'Kvant Sharpa',
        descriptionUz: 'Teleportatsiya chaqmoqlari, suzuvchi 4 ta kiber shuriken va soya qanotlari.',
        visualUpgrades: ['Kvant chaqnash auralari', 'Suzuvchi 4 ta energiya shurikenlari', 'Efir sharpasi tumanli izi'],
        unlockedWardrobes: [
          { id: 'ninja_wings_shadow', name: 'Soya Qanotlari', category: 'wings', requiredTier: 4, description: 'Efir sharpasi qora qanotlari' }
        ]
      },
      {
        tier: 5,
        rank: 'Legendary',
        requiredXp: 7000,
        titleUz: 'Afsonaviy Soya Xudosi',
        descriptionUz: 'Koinot sharpasi, orqa tomonda aylanuvchi ilohiy runik halqa va cheksiz yulduz chaqnashlari.',
        visualUpgrades: ['Ilohiy runik aylanuvchi doira', 'Yulduz changi portlashlari', 'Ikkilamchi lazer katana dueli'],
        unlockedWardrobes: [
          { id: 'ninja_aura_celestial', name: 'Samoviy Soya Aurasi', category: 'aura', requiredTier: 5, description: 'Yulduzlar va qora tuynuk birlashgan aura' }
        ]
      }
    ],
    favoritePhrases: {
      greeting: [
        'Salom, yosh dasturchi! Kod yozish jangiga tayyormisan?',
        'Soyalar bizga yangi bilim olib keldi. Darsni boshlaymizmi?',
        'Kage sening xizmatingda. Bugun qanday cho\'qqilarni zabt etamiz?'
      ],
      success: [
        'Ajoyib zarba! Koding xatosiz va tezkor ishladi!',
        'Haqiqiy ninja aniqligi! Sinovdan bir urinishda o\'tding!',
        'Sening mahorating kundan-kunga charxlanmoqda!'
      ],
      errorHelp: [
        'Tashvishlanma! Hatto eng mohir usta ham qadamida qoqilishi mumkin. Sintaksisni tekshiramiz.',
        'Xato — bu dushmanning zaif nuqtasi. Qatorga e\'tibor qaratamiz!',
        'Nafas ol va xotirjam bo\'l. Muammoni qadamma-qadam yechamiz.'
      ],
      idle: [
        'Kutib turibman... Har bir daqiqa yangi kod o\'rganish uchun imkoniyat.',
        'Sening konsentratsiyang juda yuqori, shunday davom et!'
      ]
    }
  },

  cyber_samurai: {
    id: 'cyber_samurai',
    name: 'Kenji',
    japaneseTitle: 'サイバー侍 (Cyber Samurai)',
    roleUz: 'Sharafli Ronin & Tizim Himoyachisi',
    taglineUz: 'Sharaf, tartib va toza arxitektura — koderning bosh fazilati!',
    loreUz: 'Kelajak Neo-Kyoto megapolisi qo\'riqchisi. Har bir kod qatoriga samuraylik burchi va tartibi bilan yondashadi.',
    voiceStyle: {
      pitch: 0.95,
      rate: 1.0,
      toneUz: 'Mardonavor, ishonchli va samimiy'
    },
    colors: {
      primary: '#0284c7',   // Sky 600
      secondary: '#082f49', // Sky 950
      accent: '#38bdf8',    // Sky 400
      glow: '#00f0ff'       // Cyan Neon
    },
    stats: {
      power: 96,
      agility: 84,
      intellect: 85,
      wisdom: 95,
      charisma: 90
    },
    evolutionTiers: [
      {
        tier: 1,
        rank: 'Rookie',
        requiredXp: 0,
        titleUz: 'Boshlang\'ich Ronin',
        descriptionUz: 'Kiber zirhning asosiy qavati, yelka himoyachilari va neon ko\'zoynak.',
        visualUpgrades: ['Asosiy kibernetik tana', 'Moviy ko\'krak yadrosi', 'Yengil qadam'],
        unlockedWardrobes: [
          { id: 'sam_pal_default', name: 'Neo-Siyan', category: 'palette', requiredTier: 1, previewColor: '#00f0ff', descriptionUz: 'Kiber shahar neon ko\'rinishi' } as any
        ]
      },
      {
        tier: 2,
        rank: 'Apprentice',
        requiredXp: 500,
        titleUz: 'Kiber Jangchi',
        descriptionUz: 'Kuchaytirilgan yelka zirhlari, porlab turuvchi plazma chiziqlari.',
        visualUpgrades: ['Kengaytirilgan yelkalar', 'Yorug\'lik chiziqlari', 'Himoya qalqoni aulasi'],
        unlockedWardrobes: [
          { id: 'sam_aura_plasma', name: 'Plazma Qalqoni', category: 'aura', requiredTier: 2, description: 'Ko\'k plazma quvvati' }
        ]
      },
      {
        tier: 3,
        rank: 'Hunter',
        requiredXp: 1500,
        titleUz: 'Plazma Ritsar',
        descriptionUz: 'Neon qirrali plazma katana va kabuto samuray shlemi.',
        visualUpgrades: ['Plazma Katana', 'Kabuto Kiber Shlemi', 'Energiya to\'lqinlari'],
        unlockedWardrobes: [
          { id: 'sam_wp_blade', name: 'Plazma Katana Ken', category: 'weapon', requiredTier: 3, description: 'Yuqori haroratli yorug\'lik qilichi' },
          { id: 'sam_head_kabuto', name: 'Shogun Kabuto Shlemi', category: 'headgear', requiredTier: 3, description: 'Oltin shoxli kiber shlem' }
        ]
      },
      {
        tier: 4,
        rank: 'Phantom',
        requiredXp: 3500,
        titleUz: 'Shogun Mecha',
        descriptionUz: 'Orqada suzuvchi 3 ta chaqmoq pichoqlari va plazma himoya qanotlari.',
        visualUpgrades: ['Suzuvchi 3 ta rux qilichlari', 'Plazma qanotlari', 'Lazer zarbasi nuri'],
        unlockedWardrobes: [
          { id: 'sam_wings_plasma', name: 'Neo-Tokio Qanotlari', category: 'wings', requiredTier: 4, description: 'Plazma reaktiv qanotlari' }
        ]
      },
      {
        tier: 5,
        rank: 'Legendary',
        requiredXp: 7000,
        titleUz: 'Afsonaviy Oliy Shogun',
        descriptionUz: 'Ilohiy oltin va siyan plazma uyg\'unligi, aylanuvchi ilohiy Quyosh diski va afsonaviy qilichlar.',
        visualUpgrades: ['Quyosh Quyma Diski', 'Oltin qoplangan zirh', 'Doimiy energiya gumbazi'],
        unlockedWardrobes: [
          { id: 'sam_aura_sun', name: 'Oltin Quyosh Diski', category: 'aura', requiredTier: 5, description: 'Sharafli shogun ilohiy aulasi' }
        ]
      }
    ],
    favoritePhrases: {
      greeting: [
        'Koderlik sharafiga salom! Bugun nimalarni barpo etamiz?',
        'Samuray hech qachon taslim bo\'lmaydi. Kod muharririni ochaylik!',
        'Haqiqiy kuch intizomda. Men sening yoningdaman.'
      ],
      success: [
        'G\'alaba bizniki! Kod benuqson va chiroyli yozildi!',
        'Qilichdek o\'tkir aql! Shunday qat\'iyat bilan davom et!',
        'Sen haqiqiy koderlik jangchisisan!'
      ],
      errorHelp: [
        'Sabr, yosh do\'stim. Xatolarni to\'g\'rilash — saboqning eng qimmatli qismi.',
        'Keling, kodni boshidan ko\'zdan kechiramiz. Shoshilmasdan tartibga keltiramiz.',
        'Birinchi jangda yiqilish sharmandalik emas, taslim bo\'lish sharmandalik!'
      ],
      idle: [
        'Tinchlik vaqtida ham hushyorlikni yo\'qotmaslik kerak.',
        'Mantiq har doim tartibni talab qiladi.'
      ]
    }
  },

  tech_hacker: {
    id: 'tech_hacker',
    name: 'Zero',
    japaneseTitle: 'サイバーハッカー (Zero Cypher)',
    roleUz: 'Kiber Xaker & Sun\'iy Intellekt Muhandisi',
    taglineUz: 'Dunyoni qatorlar bilan qayta yozamiz! Cheklovlar yo\'q!',
    loreUz: 'Kiber makonning erkin daho xakeri. Terminal, tarmoq protokollari va neyron tarmoqlar uning tug\'ilgan uyidir.',
    voiceStyle: {
      pitch: 1.1,
      rate: 1.1,
      toneUz: 'Tirik, shiddatli, quvnoq va zamonaviy'
    },
    colors: {
      primary: '#15803d',   // Green 700
      secondary: '#052e16', // Green 950
      accent: '#4ade80',    // Green 400
      glow: '#00ff66'       // Acid Green
    },
    stats: {
      power: 80,
      agility: 92,
      intellect: 99,
      wisdom: 82,
      charisma: 94
    },
    evolutionTiers: [
      {
        tier: 1,
        rank: 'Rookie',
        requiredXp: 0,
        titleUz: 'Boshlang\'ich Skriptchi',
        descriptionUz: 'Kiber xudi, yashil ko\'zoynak va kichik kod auralari.',
        visualUpgrades: ['Kiber xudi libosi', 'Gologramma ko\'zoynak', 'Yashil bitlar'],
        unlockedWardrobes: [
          { id: 'zero_pal_matrix', name: 'Matritsa Yashil', category: 'palette', requiredTier: 1, previewColor: '#00ff66', descriptionUz: 'Klassik matritsa uslubi' } as any
        ]
      },
      {
        tier: 2,
        rank: 'Apprentice',
        requiredXp: 500,
        titleUz: 'Tarmoq Penetranti',
        descriptionUz: 'Orqada kiber noutbuk va ko\'krakda yonuvchi terminal terminali.',
        visualUpgrades: ['Terminal ko\'kragi', 'Orqa portlar', '0 va 1 lar oqimi'],
        unlockedWardrobes: [
          { id: 'zero_aura_binary', name: 'Binar Kod Sel', category: 'aura', requiredTier: 2, description: 'Yashil 0 va 1 lar oqimi' }
        ]
      },
      {
        tier: 3,
        rank: 'Hunter',
        requiredXp: 1500,
        titleUz: 'Kiber Koder',
        descriptionUz: 'Yoningda suzuvchi AI Dron «Byte» va golografik interfeys klaviaturasi.',
        visualUpgrades: ['Suzuvchi AI Dron Byte', 'Golografik qo\'l klaviaturasi', 'Tarmoq signallari'],
        unlockedWardrobes: [
          { id: 'zero_wp_drone', name: 'Byte AI Droni', category: 'weapon', requiredTier: 3, description: 'Yoningda aylanuvchi yordamchi dron' },
          { id: 'zero_head_hud', name: 'Cyber HUD Visor', category: 'headgear', requiredTier: 3, description: 'AR ma\'lumotlar ko\'zoynagi' }
        ]
      },
      {
        tier: 4,
        rank: 'Phantom',
        requiredXp: 3500,
        titleUz: 'Kvant Arxitektor',
        descriptionUz: 'Kvant hisoblash yadrosi, neyron tarmoq qanotlari va 2 ta quvvat droni.',
        visualUpgrades: ['Neyron shoxchalari qanotlari', 'Ikkita yordamchi dron', 'Kvant kod portlashlari'],
        unlockedWardrobes: [
          { id: 'zero_wings_cyber', name: 'Kvant Ma\'lumot Qanotlari', category: 'wings', requiredTier: 4, description: 'Optik tolali nurli qanotlar' }
        ]
      },
      {
        tier: 5,
        rank: 'Legendary',
        requiredXp: 7000,
        titleUz: 'Singulyarlik Xak-Lordi',
        descriptionUz: 'Butun tizimni boshqaruvchi Matritsa Qahramoni, cheksiz ma\'lumotlar girdobi va ilohiy neyro-halqa.',
        visualUpgrades: ['Cheksiz Matritsa Halqasi', 'Raqamli o\'lchov portali', 'O\'ta yuqori chastotali yashil chaqmoqlar'],
        unlockedWardrobes: [
          { id: 'zero_aura_singularity', name: 'Neyron Singulyarlik Aurasi', category: 'aura', requiredTier: 5, description: 'Raqamli olam yuragi' }
        ]
      }
    ],
    favoritePhrases: {
      greeting: [
        'Hey hacker! Yangi tizimni buzib (yozib) kirishga tayyormisan?',
        'Terminal faol, protokollar tayyor. Bugungi kodimiz super tez bo\'ladi!',
        'Zero onlayn! Kel, internetni yaxshiroq kod bilan to\'ldiramiz!'
      ],
      success: [
        'Access Granted! Kod 100% to\'g\'ri kompilyatsiya bo\'ldi!',
        'Wow! Sen hatto eng qiyin mantiqni ham buzib tashlading!',
        'Serverlar senga qarsak chalmoqda! +XP yuklandi!'
      ],
      errorHelp: [
        'Bug detected! Lekin vahimaga o\'rin yo\'q, xatolar bizni o\'rgatadi.',
        'Terminaldagi qizil xabarga qara — u senga qayerda xato qilganingni aniq aytyapti.',
        'Qavslar, nuqtalar va harf kattaligini birga skanerlaymiz!'
      ],
      idle: [
        'Protsessorim bo\'sh turibdi, qani yangi kod yozaylik!',
        'Kofe ichib oldingmi? Dasturlashga sho\'ng\'iymiz!'
      ]
    }
  },

  space_warrior: {
    id: 'space_warrior',
    name: 'Astra',
    japaneseTitle: '星間戦士 (Astra Vanguard)',
    roleUz: 'Galaktika Qo\'mondoni & Yulduz Kashfiyotchisi',
    taglineUz: 'Koinot keng, koderlik imkoniyatlari esa cheksizdir!',
    loreUz: 'Andromeda yulduzlar tizimi ekspeditsiyasi rahbari. Ekzotik kvant dvigatellari va kosmik tizimlarni boshqaradi.',
    voiceStyle: {
      pitch: 1.0,
      rate: 1.0,
      toneUz: 'Ilhomlantiruvchi, yorqin va qat\'iy'
    },
    colors: {
      primary: '#1d4ed8',   // Blue 700
      secondary: '#172554', // Blue 950
      accent: '#60a5fa',    // Blue 400
      glow: '#3b82f6'       // Neon Blue
    },
    stats: {
      power: 95,
      agility: 88,
      intellect: 90,
      wisdom: 86,
      charisma: 97
    },
    evolutionTiers: [
      {
        tier: 1,
        rank: 'Rookie',
        requiredXp: 0,
        titleUz: 'Kosmik Kadet',
        descriptionUz: 'Astronavt ekzo-skeleti, himoya skafandri va ko\'krak nuri.',
        visualUpgrades: ['Kosmik skafandr', 'Yulduz nuri yadrosi', 'Yumshoq tortishish harakati'],
        unlockedWardrobes: [
          { id: 'astra_pal_default', name: 'Kosmik Moviy', category: 'palette', requiredTier: 1, previewColor: '#3b82f6', descriptionUz: 'Chuqur kosmos rangi' } as any
        ]
      },
      {
        tier: 2,
        rank: 'Apprentice',
        requiredXp: 500,
        titleUz: 'Orbita Qo\'riqchisi',
        descriptionUz: 'Ion reaktiv orqa dvigatellari va kosmik shisha shlem.',
        visualUpgrades: ['Ion dvigatel olovi', 'Yulduzli ko\'zoynak', 'Yengil gravitatsiya'],
        unlockedWardrobes: [
          { id: 'astra_aura_ion', name: 'Ion Oqimi Aurasi', category: 'aura', requiredTier: 2, description: 'Reaktiv harakat aulasi' }
        ]
      },
      {
        tier: 3,
        rank: 'Hunter',
        requiredXp: 1500,
        titleUz: 'Yulduz Jangchisi',
        descriptionUz: 'Foton quroli va yulduz toshli plazma yelka qalqonlari.',
        visualUpgrades: ['Foton Quroli', 'Galaktika Shlemi', 'Gravitatsion to\'lqinlar'],
        unlockedWardrobes: [
          { id: 'astra_wp_cannon', name: 'Foton Plazma Quroli', category: 'weapon', requiredTier: 3, description: 'Yulduz energiyasi to\'pi' },
          { id: 'astra_head_helm', name: 'Galaktika Komandiri Shlemi', category: 'headgear', requiredTier: 3, description: 'Yulduzli aks ettiruvchi shlem' }
        ]
      },
      {
        tier: 4,
        rank: 'Phantom',
        requiredXp: 3500,
        titleUz: 'Galaktik Admiral',
        descriptionUz: 'Supernova qanotlari, yulduzlararo portativ reaktor va 2 ta orbita sun\'iy yo\'ldoshi.',
        visualUpgrades: ['Supernova ion qanotlari', 'Orbital yo\'ldoshlar', 'Gravitatsiya girdobi'],
        unlockedWardrobes: [
          { id: 'astra_wings_supernova', name: 'Supernova Qanotlari', category: 'wings', requiredTier: 4, description: 'Ko\'k plazma yulduz qanotlari' }
        ]
      },
      {
        tier: 5,
        rank: 'Legendary',
        requiredXp: 7000,
        titleUz: 'Afsonaviy Yulduzlar Sayyidi',
        descriptionUz: 'Butun galaktikani qamrab oluvchi ilohiy yulduz aulasi, aylanuvchi sayyoralar halqasi.',
        visualUpgrades: ['Sayyoralar va yulduzlar aylanuvchi halqa', 'Kosmik nur tojlari', 'Cheksiz fazo portali'],
        unlockedWardrobes: [
          { id: 'astra_aura_galaxy', name: 'Galaktik Girdob Aurasi', category: 'aura', requiredTier: 5, description: 'Aylanuvchi yulduzlar tizimi' }
        ]
      }
    ],
    favoritePhrases: {
      greeting: [
        'Galaktika kemamiz yangi darsga shay! Uchishga tayyormisan?',
        'Koinot sening bilimlaring oldida kengayadi. Kod yozamiz!',
        'Astra hisobot beradi: barcha tizimlar normal. Olg\'a!'
      ],
      success: [
        'Kosmik darajadagi natija! Vazifa 100% muvaffaqiyat bilan bajarildi!',
        'Supernova kabi yorqin yechim! Zo\'r natija!',
        'Yangi orbital balandlikka ko\'tarilding!'
      ],
      errorHelp: [
        'Orbital trayektoriyadan biroz og\'ishdik. Parametrlarni qayta tekshiramiz.',
        'Gravitatsiya bizni to\'xtata olmaydi. Sintaksisni to\'g\'rilab yana uchamiz!',
        'Astronavtlar hech qachon taslim bo\'lmaydi!'
      ],
      idle: [
        'Yulduzlarga qarab, navbatdagi maqsadimizni rejalashtiryapman.',
        'Koinot seni kutmoqda!'
      ]
    }
  },

  dark_mage: {
    id: 'dark_mage',
    name: 'Vesper',
    japaneseTitle: '冥府の魔導士 (Vesper Archmage)',
    roleUz: 'Qora Arximage & Algoritm Sehrgari',
    taglineUz: 'Eng chuqur algoritmlar eng yuksak sehr kabi sirlidir!',
    loreUz: 'Qadimiy kibernetik sehr maktabining buyuk donishmandi. Ma\'lumotlar bazasi va murakkab hisob-kitoblarni tilsim kabi boshqaradi.',
    voiceStyle: {
      pitch: 0.85,
      rate: 0.95,
      toneUz: 'Sirlari chuqur, donishmand va sokin'
    },
    colors: {
      primary: '#991b1b',   // Red 800
      secondary: '#450a0a', // Red 950
      accent: '#f87171',    // Red 400
      glow: '#ff0055'       // Crimson / Magenta
    },
    stats: {
      power: 99,
      agility: 76,
      intellect: 97,
      wisdom: 98,
      charisma: 88
    },
    evolutionTiers: [
      {
        tier: 1,
        rank: 'Rookie',
        requiredXp: 0,
        titleUz: 'Sehrgar Shogirdi',
        descriptionUz: 'Qizil mantiyaning dastlabki qavati, sirli yorug\'lik ko\'zlari.',
        visualUpgrades: ['Sehrgar mantiya libosi', 'Sehrli qizil ko\'zlar', 'Suzuvchi sirli aura'],
        unlockedWardrobes: [
          { id: 'vesper_pal_crimson', name: 'Qonli Alvon', category: 'palette', requiredTier: 1, previewColor: '#ff0055', descriptionUz: 'Klassik qon qizil arximage libosi' } as any
        ]
      },
      {
        tier: 2,
        rank: 'Apprentice',
        requiredXp: 500,
        titleUz: 'Runa Tilsimchisi',
        descriptionUz: 'Mantiyada yonuvchi runalar va sirli qizil tutun to\'lqinlari.',
        visualUpgrades: ['Yorug\'lik runalari', 'Sehrli kapyushon', 'Efir tutuni'],
        unlockedWardrobes: [
          { id: 'vesper_aura_smoke', name: 'Sirli Efir Tutuni', category: 'aura', requiredTier: 2, description: 'Alvon efir tutun aulasi' }
        ]
      },
      {
        tier: 3,
        rank: 'Hunter',
        requiredXp: 1500,
        titleUz: 'Soyalar Qori',
        descriptionUz: 'Havoda erkin suzuvchi tilsim kitobi (Grimoire) va arximage tayog\'i.',
        visualUpgrades: ['Suzuvchi Sehr Kitobi Grimoire', 'Sehrli Ko\'zoynak / Toj', 'Grimoire atrofidagi runalar'],
        unlockedWardrobes: [
          { id: 'vesper_wp_staff', name: 'Arximage Kristall Tayog\'i', category: 'weapon', requiredTier: 3, description: 'Yuqori kuchlanishli sehrli tayoq' },
          { id: 'vesper_head_crown', name: 'Qadimiy Runa Toji', category: 'headgear', requiredTier: 3, description: 'Algoritmlar donishmandligi toji' }
        ]
      },
      {
        tier: 4,
        rank: 'Phantom',
        requiredXp: 3500,
        titleUz: 'Qora Xaos Ustasi',
        descriptionUz: 'Havoda aylanuvchi 3 ta qora tuynuk orblari va qanotli efir mantiyasi.',
        visualUpgrades: ['3 ta suzuvchi qora tuynuk orblari', 'Qora qanotlar mantiyasi', 'Alvon chaqmoqlar'],
        unlockedWardrobes: [
          { id: 'vesper_wings_chaos', name: 'Xaos Qanotlari', category: 'wings', requiredTier: 4, description: 'Alvon va qora efir qanotlari' }
        ]
      },
      {
        tier: 5,
        rank: 'Legendary',
        requiredXp: 7000,
        titleUz: 'Cheksizlik Lordi',
        descriptionUz: 'Afsonaviy Oliy Sehrgar — butun olam sirlarini ochuvchi aylanuvchi Pentagramma Runalari doirasi.',
        visualUpgrades: ['Ilohiy Qadimiy Runik Pentagramma', 'Cheksiz qizil plazma nurlari', 'Yulduzlararo portallar'],
        unlockedWardrobes: [
          { id: 'vesper_aura_pentagram', name: 'Ilohiy Runa Pentagrammasi', category: 'aura', requiredTier: 5, description: 'Oliy sehrgar qudrati' }
        ]
      }
    ],
    favoritePhrases: {
      greeting: [
        'Sirlar olamiga xush kelibsan. Qaysi sirli kodni yechamiz?',
        'Algoritmlar — bu zamonamizning eng sof sehridir. Boshlaymiz.',
        'Vesper uyg\'ondi. Sening bilimlaring bugun yangi darajaga ko\'tariladi.'
      ],
      success: [
        'Sehr mukammal ishladi! Mantiq benuqson!',
        'Qadimiy formulalarni muvaffaqiyat bilan zabt etding!',
        'Sening tafakkuring juda chuqur va aniq!'
      ],
      errorHelp: [
        'Sehrli formulada bitta belgi adashgan ko\'rinadi. Tilsimni qayta o\'qiymiz.',
        'Xato qilish — bu ilm yo\'lidagi sinov. Qatorni birga ko\'ramiz.',
        'Sabr qil, buyuk sehrlar shoshilmasdan barpo etiladi.'
      ],
      idle: [
        'Kutubxonamda yangi kod kitoblarini o\'rganyapman...',
        'Tayyor bo\'lsang, sehrni davom ettiramiz.'
      ]
    }
  }
};
