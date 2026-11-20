import { Lesson, Module, ClassworkTask, HomeworkTask } from '../../types';

// =========================================================================
// PYTHON 1-DARS: PYTHON NIMA VA QAYERDA ISHLATILADI?
// =========================================================================
export const pythonLesson1: Lesson = {
  id: 'py-intro-01',
  title: 'Python bilan Tanishuv: Python Nima va Qayerda Ishlatiladi?',
  slug: 'python-nima-va-qayerda-ishlatiladi',
  durationMinutes: 20,
  level: 'Beginner',
  summary: 'Python dasturlash tilining yaratilish tarixi, uning boshqa tillardan afzalliklari va zamonaviy IT sanoatida qo\'llanish sohalari.',
  courseName: 'Python Dasturlash',
  moduleName: '1-Modul: Python Bilan Tanishuv',
  todayWeLearn: {
    lessonTitle: 'PYTHON — 1-DARS: PYTHON BILAN TANISHUV',
    goal: 'Python nima ekanini, qaysi sohalarda yetakchi ekanini va nima uchun dunyoda 1-o\'rindagi tilga aylanganini tushunish.',
    concepts: [
      'Python dasturlash tili falsafasi (The Zen of Python)',
      'Interpretatsiya qilinadigan (Interpreted) til mexanizmi',
      'Python qo\'llaniladigan 5 ta asosiy soha',
      'Python va boshqa tillar (C++, Java, JS) taqqosi'
    ],
    functionsAndKeywords: ['python', 'print()', '# izoh', 'The Zen of Python'],
    whatYouCanDoAtEnd: [
      'Python tili qayerda va qanday maqsadlarda ishlatilishini bilish',
      'Nega Python sun\'iy intellekt va data science uchun asosiy til ekanini tushuntira olish',
      'Oddiy Python kodini interpretator orqali ishga tushirish'
    ],
    prerequisitesOrConnection: 'Bu birinchi kirish darsi bo\'lib, oldindan hech qanday dasturlash bilimi talab etilmaydi.',
    estimatedDurationMinutes: 20
  },
  teachingBlocks: [
    {
      conceptName: 'Python Falsafasi va Interpretatsiya',
      whatIsIt: 'Python — ingliz tiliga juda yaqin, o\'qilishi kitob kabi oson, yuqori darajadagi (high-level) dasturlash tilidir.',
      whyNeeded: 'Dasturchi vaqtini tejash, xatolarni kamaytirish va algoritmlarni bir necha qatorda tez va ishonchli yozish uchun kerak.',
      whereUsed: 'Sun\'iy intellekt (OpenAI, Google DeepMind), Web Backend (Instagram, Pinterest, Spotify), Data Science (NASA, Netflix).',
      syntax: '# Python kodi to\'g\'ridan-to\'g\'ri satrma-satr bajariladi\nprint("Salom, Dunyo!")',
      codeExample: `# Dunyodagi eng birinchi Python dasturi
print("Salom, MYTECH ACADEMY!")
print("Men Python dasturchisiga aylanmoqdaman.")`,
      lineByLineExplanation: [
        {
          line: '# Dunyodagi eng birinchi Python dasturi',
          explanation: '# belgisi orqali yozilgan izoh. Buni kompyuter o\'qimaydi, faqat dasturchi tushunishi uchun yoziladi.'
        },
        {
          line: 'print("Salom, MYTECH ACADEMY!")',
          explanation: 'print() funksiyasi qo\'shtirnoq ichidagi matnni ekranga yoki konsolga chiqaradi.'
        },
        {
          line: 'print("Men Python dasturchisiga aylanmoqdaman.")',
          explanation: 'Ikkinchi qatorda yangi matn avtomatik tarzda yangi qatordan chop etiladi.'
        }
      ],
      tokenAnatomy: [
        { token: 'print', explanation: 'Ekranga ma\'lumot chiqaruvchi standart o\'rnatilgan (built-in) funksiya.' },
        { token: '()', explanation: 'Funksiya qavslari. Uning ichiga chiqarilishi kerak bo\'lgan ma\'lumot argument sifatida beriladi.' },
        { token: '""', explanation: 'Qo\'shtirnoqlar — ichidagi yozuv matn (String) ekanini bildiradi.' },
        { token: '#', explanation: 'Bir qatorli izoh belgisi. Interpretator bu qatordagi yozuvlarni inkor qiladi.' }
      ],
      executionOutput: 'Salom, MYTECH ACADEMY!\nMen Python dasturchisiga aylanmoqdaman.',
      progressiveExamples: [
        {
          levelTitle: '1-Misol (Juda Oddiy)',
          code: 'print("Python juda oson!")',
          explanation: 'Oddiy bir qatorli matn chiqarish.',
          output: 'Python juda oson!'
        },
        {
          levelTitle: '2-Misol (Biroz Murakkabroq)',
          code: 'print("1-qadam: Python o\'rganish")\nprint("2-qadam: Katta loyiha yaratish")',
          explanation: 'Ketma-ket ikki qatorli ko\'rsatma berish.',
          output: '1-qadam: Python o\'rganish\n2-qadam: Katta loyiha yaratish'
        },
        {
          levelTitle: '3-Misol (Integratsiyalashgan)',
          code: '# Dasturlash tili haqida ma\'lumot\nprint("Til nomi: Python")\nprint("Muallif: Guido van Rossum")\nprint("Yili: 1991")',
          explanation: 'Izohlar va bir nechta parametrli ma\'lumotlar bloki.',
          output: 'Til nomi: Python\nMuallif: Guido van Rossum\nYili: 1991'
        }
      ],
      commonMistakes: [
        {
          wrongCode: 'Print("Xato!")',
          errorName: 'NameError: name \'Print\' is not defined',
          whyWrong: 'Python katta va kichik harflarni qat\'iy ajratadi (Case-Sensitive). print kichik harflar bilan yozilishi shart.',
          fixedCode: 'print("To\'g\'ri!")'
        },
        {
          wrongCode: 'print(Salom)',
          errorName: 'NameError: name \'Salom\' is not defined',
          whyWrong: 'Qo\'shtirnoqsiz yozilgan so\'zni Python o\'zgaruvchi deb o\'ylaydi. Matnlar doimo qo\'shtirnoq ichida bo\'lishi shart.',
          fixedCode: 'print("Salom")'
        }
      ]
    }
  ],
  classworkTasks: [
    {
      id: 'cw-py-intro-01-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Topshiriq: Salomlashish xabari',
      instruction: 'Konsolga aniq "Salom, Dunyo!" matnini chiqaruvchi print() funksiyasini yozing.',
      initialCode: '# Kodni bu yerda yozing\n',
      hint: 'print("Salom, Dunyo!") deb yozing.',
      solutionCode: 'print("Salom, Dunyo!")',
      solutionExplanation: 'print() ichiga qo\'shtirnoqda so\'ralgan matn joylanadi.',
      testValidation: {
        requiredSnippet: 'Salom, Dunyo!',
        message: 'print("Salom, Dunyo!") kodi to\'g\'ri yozilishi kerak.'
      },
      xpReward: 20
    },
    {
      id: 'cw-py-intro-01-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Topshiriq: O\'z ismingizni chiqarish',
      instruction: 'Konsolga o\'z ismingiz va familiyangizni print() orqali chop eting.',
      initialCode: '# Ismingizni chiqaring\n',
      hint: 'print("Ism Familiya")',
      solutionCode: 'print("Nodirbek Aliyev")',
      solutionExplanation: 'Matnli qiymat qo\'shtirnoqlar bilan o\'raladi.',
      testValidation: {
        requiredSnippet: 'print(',
        message: 'print() funksiyasi ishlatilishi shart.'
      },
      xpReward: 20
    },
    {
      id: 'cw-py-intro-01-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Topshiriq: Bir qatorli izoh yozish',
      instruction: 'Birinchi qatorda # orqali "Bu mening birinchi dasturim" izohini qoldiring va ikkinchi qatorda "Bajarildi" matnini chop eting.',
      initialCode: '',
      hint: '# Bu mening birinchi dasturim\nprint("Bajarildi")',
      solutionCode: '# Bu mening birinchi dasturim\nprint("Bajarildi")',
      solutionExplanation: '# bilan boshlangan qatorni kompyuter bajarmaydi, ikkinchi qatordagi print esa ishlaydi.',
      testValidation: {
        requiredSnippet: '#',
        message: '# izoh belgisi qatnashishi kerak.'
      },
      xpReward: 20
    },
    {
      id: 'cw-py-intro-01-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Topshiriq: Uch qatorli vizual karta',
      instruction: 'Uchta alohida print() yordamida quyidagi ko\'rinishni hosil qiling:\nQator 1: *****\nQator 2: MYTECH\nQator 3: *****',
      initialCode: '# Uchta print yozing\n',
      hint: 'print("*****")\nprint("MYTECH")\nprint("*****")',
      solutionCode: 'print("*****")\nprint("MYTECH")\nprint("*****")',
      solutionExplanation: 'Har bir print yangi qatordan chiqishi hisobiga shakl paydo bo\'ladi.',
      testValidation: {
        requiredSnippet: 'MYTECH',
        message: 'MYTECH so\'zi ekranga chiqishi shart.'
      },
      xpReward: 30
    },
    {
      id: 'cw-py-intro-01-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Topshiriq: Matematik ifodani chiqarish',
      instruction: 'print(25 + 75) deb yozing va qanday natija chiqishini tekshiring (qo\'shtirnoqsiz!).',
      initialCode: '# Sonlar yig\'indisini print qiling\n',
      hint: 'print(25 + 75)',
      solutionCode: 'print(25 + 75)',
      solutionExplanation: 'Qo\'shtirnoqsiz yozilganda Python uni arifmetik amal deb hisoblaydi va 100 natijasini chiqaradi.',
      testValidation: {
        requiredSnippet: '25 + 75',
        message: 'print(25 + 75) yozilishi kerak.'
      },
      xpReward: 30
    },
    {
      id: 'cw-py-intro-01-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Topshiriq: Dasturchi profili konsol ilovasi',
      instruction: 'Quyidagi ma\'lumotlarni chiroyli formatda chop etuvchi to\'liq skript yozing:\n- Tizim nomi: "MYTECH Python Explorer"\n- Til versiyasi: "Python 3.12"\n- Holat: "O\'rganish boshlandi"\nBarcha qatorlar izohlar bilan tushuntirilsin.',
      initialCode: '# Dasturchi profili skripti\n',
      hint: 'print("Tizim nomi: MYTECH Python Explorer")\nprint("Til versiyasi: Python 3.12")\nprint("Holat: O\'rganish boshlandi")',
      solutionCode: '# Tizim ma\'lumotlarini chiqarish\nprint("Tizim nomi: MYTECH Python Explorer")\nprint("Til versiyasi: Python 3.12")\nprint("Holat: O\'rganish boshlandi")',
      solutionExplanation: 'Dastur toza tuzilma va izohlar bilan professional tarzda yozildi.',
      testValidation: {
        requiredSnippet: 'MYTECH Python Explorer',
        message: 'MYTECH Python Explorer matni kiritilishi kerak.'
      },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-py-intro-01-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Topshiriq: O\'zingiz haqingizdagi 3 ta fakt',
      description: 'O\'zingiz haqingizda 3 ta faktni uchta alohida print() orqali konsolga chop etuvchi dastur yozing.',
      requirements: [
        'Kamida 3 ta print() funksiyasi ishlatilsin',
        'Har bir qatorda siz haqingizdagi fakt bo\'lsin',
        'Kodda kamida 1 ta izoh (#) bo\'lsin'
      ],
      starterCode: '# Men haqimda 3 ta fakt\n',
      rubric: ['print() sintaksisi to\'g\'riligi (40 ball)', 'Izoh mavjudligi (30 ball)', 'Formatlash (30 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['print('],
        minCharacters: 40,
        guidance: 'Uchta faktni print orqali yozib topshiring.'
      },
      xpReward: 50
    },
    {
      id: 'hw-py-intro-01-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Topshiriq: Python Afzalliklari Ekrani',
      description: 'Python tilining 3 ta eng katta afzalligini (masalan: sodda, keng qo\'llaniladi, kuchli kutubxonalar) chiroyli tartibda ekranga chiqaruvchi kod yozing.',
      requirements: [
        'Sarlavha chiqaring: "=== Python Afzalliklari ==="',
        '1, 2, 3 tartib raqamlari bilan 3 ta afzallikni yozing',
        'Yakunida "Muallif: [Ismingiz]" ko\'rinsin'
      ],
      starterCode: '# Python afzalliklari dasturi\n',
      rubric: ['Struktura aniqligi (50 ball)', 'Qatorlar to\'liqligi (50 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['print('],
        minCharacters: 60,
        guidance: 'Sarlavha va 3 ta bandni print orqali yozing.'
      },
      xpReward: 50
    },
    {
      id: 'hw-py-intro-01-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Topshiriq: Arifmetik Natijalar Doskasi',
      description: 'Matn va matematik hisob-kitoblarni chop eting:\n- 15 * 4 ko\'paytmasini chiqarish\n- 100 - 45 ayirmasini chiqarish\n- 80 / 4 bo\'linmasini chiqarish',
      requirements: [
        'Hisoblashlar Python tomonidan bajarilsin (natijani o\'zingiz yozmang)',
        'print(15 * 4) kabi shaklda bo\'lsin'
      ],
      starterCode: '# Arifmetik hisoblar\n',
      rubric: ['Ko\'paytirish (35 ball)', 'Ayirish (35 ball)', 'Bo\'lish (30 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['print('],
        minCharacters: 30,
        guidance: 'Arifmetik ifodalarni print qiling.'
      },
      xpReward: 50
    },
    {
      id: 'hw-py-intro-01-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Topshiriq: Supermarket Cheki Shablonini Yaratish',
      description: 'Haqiqiy supermarket xarid chekini konsolda ifodalovchi dastur yarating (Do\'kon nomi, sana, mahsulotlar va jami hisob).',
      requirements: [
        'Chek ramkasi va chiziqlari chiroyli chiqsin (masalan "-------------------")',
        'Kamida 2 ta mahsulot va ularning narxi ko\'rsatilsin',
        'Jami summa qo\'shib hisoblansin'
      ],
      starterCode: '# Supermarket xarid cheki\n',
      rubric: ['Haqiqiy ssenariy aniqligi (40 ball)', 'Chiroyli formatlash (30 ball)', 'Arifmetik hisob (30 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['print('],
        minCharacters: 90,
        guidance: 'Supermarket xarid chekini to\'liq formatda chiqaring.'
      },
      xpReward: 75
    },
    {
      id: 'hw-py-intro-01-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Topshiriq: Shaxsiy IT Vizitka Konsol Loyihasi',
      description: "O'zingizning shaxsiy IT tashrif qog'ozingizni (vizitka) konsol grafikasi ko'rinishida chiquvchi to'liq Python loyihasini yarating.",
      requirements: [
        'Vizitka atrofida ramka bo\'lsin (masalan: +------------------+)',
        'Ism, mutaxassislik (Python Dasturchi), aloqa (email/telegram) bo\'lsin',
        'Kod toza, tushunarli va professional bo\'lsin'
      ],
      starterCode: '# ========================================\n# MYTECH SHAXSIY IT VIZITKASI\n# ========================================\n',
      rubric: ['Vizual dizayn (40 ball)', 'Formatlash tozaligi (30 ball)', 'To\'liq ma\'lumot (30 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['print('],
        minCharacters: 120,
        guidance: 'Kamida 5-6 qatordan iborat to\'liq vizitka kodi talab qilinadi.'
      },
      xpReward: 100
    }
  ],
  conclusion: {
    whatLearnedToday: [
      'Python tili nima va uning asosiy afzalliklari nimada',
      'Python dasturlari satrma-satr qanday bajarilishi (Interpretation)',
      'print() funksiyasining vazifasi va unga matn berish qoidasi',
      'Dasturga izohlar (#) yozish madaniyati'
    ],
    functionsMastered: ['print()', '# izoh belgisi'],
    codeSkillsAcquired: [
      'Konsolga matn chiqarish',
      'Matematik ifodalarni hisoblab chiqarish',
      'Ko\'p qatorli matnli interfeyslar tuzish'
    ],
    nextLessonPreview: 'Keyingi dars: Python o\'rnatish, terminal bilan ishlash va VS Code muhitini to\'liq sozlash.',
    nextLessonId: 'py-intro-02'
  },
  theoryMarkdown: `
### Python Dasturlash Tiliga Kirish

Python — 1991-yilda niderlandiyalik dasturchi **Guido van Rossum** tomonidan yaratilgan. Uning maqsadi dasturlashni imkon qadar sodda, tushunarli va inson tili (ingliz tili)ga yaqin qilish edi.

#### Nima uchun aynan Python?
1. **O'rganish oson:** Keraksiz jingalak qavslar \`{}\` yoki nuqta-vergul \`;\` talab qilinmaydi.
2. **Keng qamrovli:** Bitta til bilan ham Sun'iy intellekt, ham Web, ham Ma'lumotlar tahlili bilan shug'ullanish mumkin.
3. **Katta hamjamiyat:** Dunyodagi eng yirik dasturchilar jamoasi va millionlab bepul kutubxonalar mavjud.
`,
  criteriaToProceed: [
    'Python interpretatori ishlashini tushunish',
    'print() funksiyasi bilan oddiy va ko\'p qatorli matnlarni chiqarish',
    'Sinf ishining 6 ta topshirig\'ini to\'liq yakunlash'
  ],
  resources: [
    {
      title: 'Python Rasmiy Hujjatlari',
      url: 'https://docs.python.org/3/',
      type: 'doc',
      description: 'Python rasmiy ta\'lim resurslari'
    }
  ]
};

// =========================================================================
// PYTHON 3-DARS: print() FUNKSIYASI VA UNING PARAMETRLARI
// =========================================================================
export const pythonLesson3: Lesson = {
  id: 'py-intro-03',
  title: 'print() Funksiyasi: Matn, Sonlar, sep va end Parametrlari',
  slug: 'python-print-funksiyasi-va-parametrlari',
  durationMinutes: 25,
  level: 'Beginner',
  summary: 'print() funksiyasining chuqur anatomiyasi: bir nechta qiymat chiqarish, vergulning vazifasi, sep va end parametrlarining qatorma-qator tahlili.',
  courseName: 'Python Dasturlash',
  moduleName: '1-Modul: Python Bilan Tanishuv',
  todayWeLearn: {
    lessonTitle: 'PYTHON — 3-DARS: print() FUNKSIYASI VA PARAMETRLARI',
    goal: 'print() funksiyasi orqali matnlar, sonlar, bir nechta qiymatlarni chiqarish hamda maxsus sep va end parametrlarini professional darajada qo\'llashni o\'rganish.',
    concepts: [
      'print() nima va nima uchun kerak?',
      'Matn va sonlarni chiqarish farqi',
      'Bir nechta qiymatlarni vergul orqali chiqarish',
      'sep parametri: Qiymatlar orasidagi ajratgichni boshqarish',
      'end parametri: Qator oxiridagi belgini belgilash',
      'Maxsus belgilar: \\n (yangi qator) va \\t (tabulyatsiya)'
    ],
    functionsAndKeywords: ['print()', 'sep="..."', 'end="..."', '\\n', '\\t'],
    whatYouCanDoAtEnd: [
      'Istalgan turdagi ma\'lumotni konsolga toza va aniq chiqarish',
      'sep yordamida qiymatlar orasiga chiziqcha, nuqta yoki boshqa belgi qo\'yish',
      'end yordamida ikkita print() natijasini bitta qatorda birlashtirish',
      'Sinf ishidagi 6 ta amaliy topshiriqni xatosiz yechish'
    ],
    prerequisitesOrConnection: '2-darsda ish muhiti o\'rnatilgan. Ushbu darsda dasturlashning eng asosiy funksiyasi bilan chuqur tanishamiz.',
    estimatedDurationMinutes: 25
  },
  teachingBlocks: [
    {
      conceptName: 'print() Funksiyasi va Vergul Bilan Ajratish',
      whatIsIt: 'print() — Python dasturidagi ma\'lumotlarni monitor ekraniga (konsol/terminal) chiqaruvchi asosiy funksiya.',
      whyNeeded: 'Dastur ichida nimalar ro\'y berayotganini ko\'rish, hisob-kitoblar natijasini bilish va foydalanuvchiga xabar berish uchun kerak.',
      whereUsed: 'Har qanday Python dasturida: hisobot chiqarish, natijani ko\'rsatish, xatolarni aniqlash (debugging).',
      syntax: 'print(qiymat1, qiymat2, ..., sep=" ", end="\\n")',
      codeExample: `# Bir nechta qiymatni chiqarish
print("Mening yoshim:", 20)
print("Olma", "Anor", "Uzum")`,
      lineByLineExplanation: [
        {
          line: 'print("Mening yoshim:", 20)',
          explanation: 'print() ichida matn va butun son vergul bilan ajratildi. Python ularning orasiga avtomatik 1 ta bo\'sh joy qo\'shib chiqaradi.'
        },
        {
          line: 'print("Olma", "Anor", "Uzum")',
          explanation: 'Uchta alohida matn vergul orqali uzatildi va konsolda bir qatorda oralarida bo\'sh joy bilan chiqdi.'
        }
      ],
      tokenAnatomy: [
        { token: 'print', explanation: 'Chiqarish buyrug\'i.' },
        { token: ',', explanation: 'Vergul — argumentlarni bir-biridan ajratadi va avtomatik bo\'sh joy qo\'shadi.' },
        { token: '20', explanation: 'Qo\'shtirnoqsiz son — raqamli qiymat.' }
      ],
      executionOutput: 'Mening yoshim: 20\nOlma Anor Uzum',
      progressiveExamples: [
        {
          levelTitle: '1-Misol (Juda Oddiy)',
          code: 'print("Salom", "Dunyo")',
          explanation: 'Ikkita so\'zni vergul orqali chiqarish.',
          output: 'Salom Dunyo'
        },
        {
          levelTitle: '2-Misol (Biroz Murakkabroq)',
          code: 'print("5 + 5 =", 10)',
          explanation: 'Matn va matematik natijani bitta printda birlashtirish.',
          output: '5 + 5 = 10'
        },
        {
          levelTitle: '3-Misol (Integratsiyalashgan)',
          code: 'print("Talaba:", "Jasur", "| Ball:", 95, "| Natija:", "A\'lo")',
          explanation: 'Ko\'p parametrli hisobot qatori.',
          output: 'Talaba: Jasur | Ball: 95 | Natija: A\'lo'
        }
      ],
      commonMistakes: [
        {
          wrongCode: 'print("Salom" "Dunyo")',
          errorName: 'Orada bo\'sh joy yo\'qolishi',
          whyWrong: 'Vergul qo\'yilmasa Python so\'zlarni qo\'shib yuboradi: "SalomDunyo" chiqadi.',
          fixedCode: 'print("Salom", "Dunyo")'
        }
      ]
    },
    {
      conceptName: 'sep Parametri (Ajratgich)',
      whatIsIt: 'sep (separator) — print() ichidagi qiymatlar bir-biri bilan qaysi belgi orqali ulanishini belgilaydi.',
      whyNeeded: 'Odatiy bo\'sh joy o\'rniga chiziqcha, nuqta, vergul yoki boshqa belgilar bilan ajratish kerak bo\'lganda ishlatiladi.',
      whereUsed: 'Sanalarni chiqarishda (2026-11-19), telefon raqamlarda (+998-90-123-45-67), yo\'llarda (C:/Users).',
      syntax: 'print(a, b, c, sep="-")',
      codeExample: `# sep parametri yordamida ajratish
print("2026", "11", "19", sep="-")
print("Toshkent", "Samarqand", "Buxoro", sep=" -> ")`,
      lineByLineExplanation: [
        {
          line: 'print("2026", "11", "19", sep="-")',
          explanation: 'Yil, oy va kun orasiga defis (-) qo\'yilib, chiroyli sana hosil qilinmoqda.'
        },
        {
          line: 'print("Toshkent", "Samarqand", "Buxoro", sep=" -> ")',
          explanation: 'Shaharlar orasiga o\'q belgisi ( -> ) ajratgich sifatida kiritildi.'
        }
      ],
      tokenAnatomy: [
        { token: 'sep="-"', explanation: 'sep kalit so\'zi orqali ajratgich belgisi ko\'rsatiladi. Standart holatda sep=" " (bitta bo\'sh joy).' }
      ],
      executionOutput: '2026-11-19\nToshkent -> Samarqand -> Buxoro',
      progressiveExamples: [
        {
          levelTitle: '1-Misol (Juda Oddiy)',
          code: 'print("A", "B", "C", sep="")',
          explanation: 'Oraliqdagi bo\'sh joyni butunlay olib tashlash.',
          output: 'ABC'
        },
        {
          levelTitle: '2-Misol (Biroz Murakkabroq)',
          code: 'print("kun", "oy", "yil", sep="/")',
          explanation: 'Slesh orqali ajratish.',
          output: 'kun/oy/yil'
        },
        {
          levelTitle: '3-Misol (Integratsiyalashgan)',
          code: 'print("+998", "90", "123", "45", "67", sep="-")',
          explanation: 'Telefon raqamini standart formatda chop etish.',
          output: '+998-90-123-45-67'
        }
      ]
    },
    {
      conceptName: 'end Parametri (Qator Oxirini Belgilash)',
      whatIsIt: 'end — print() kodi bajarilgach, eng oxirida nima qo\'yilishini belgilaydi.',
      whyNeeded: 'Odatiy holda print() avtomatik tarzda keyingi qatorga o\'tadi (\\n). end parametri orqali yangi qatorga o\'tmasdan bitta qatorda davom ettirish mumkin.',
      whereUsed: 'Progress barlari, yuklanish holatlari, ketma-ket yozuvlarni bitta qatorga chiqarishda.',
      syntax: 'print("Matn", end=" ")',
      codeExample: `# end parametri yordamida bitta qatorga yozish
print("Salom,", end=" ")
print("Aziz Dasturchi!")`,
      lineByLineExplanation: [
        {
          line: 'print("Salom,", end=" ")',
          explanation: 'Ushbu print tugagach yangi qatorga o\'tmaydi, balki bitta probel qoldiradi.'
        },
        {
          line: 'print("Aziz Dasturchi!")',
          explanation: 'Ikkinchi print xuddi o\'sha qatorning davomidan yoziladi.'
        }
      ],
      tokenAnatomy: [
        { token: 'end=" "', explanation: 'Qator oxiridagi belgini bo\'sh joyga o\'zgartirish (standart: end="\\n").' }
      ],
      executionOutput: 'Salom, Aziz Dasturchi!',
      progressiveExamples: [
        {
          levelTitle: '1-Misol (Juda Oddiy)',
          code: 'print("Yuklanmoqda...", end="")\nprint("Tayyor!")',
          explanation: 'Oraliqsiz bitta qatorga chiqarish.',
          output: 'Yuklanmoqda...Tayyor!'
        },
        {
          levelTitle: '2-Misol (Biroz Murakkabroq)',
          code: 'print("1", end=" -> ")\nprint("2", end=" -> ")\nprint("3")',
          explanation: 'Bosqichlarni o\'q orqali bitta qatorda ko\'rsatish.',
          output: '1 -> 2 -> 3'
        },
        {
          levelTitle: '3-Misol (Integratsiyalashgan)',
          code: 'print("Status:", end=" ")\nprint("Muvaffaqiyatli", "Yakunlandi", sep="-")',
          explanation: 'end va sep parametrlarini birgalikda qo\'llash.',
          output: 'Status: Muvaffaqiyatli-Yakunlandi'
        }
      ]
    }
  ],
  classworkTasks: [
    {
      id: 'cw-py-intro-03-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Topshiriq: Ism va yoshni chiqarish',
      instruction: 'Bitta print() ichida vergul orqali o\'z ismingiz va yoshingizni chiqaring (Masalan: print("Ali", 20)).',
      initialCode: '# Ism va yoshingizni chiqaring\n',
      hint: 'print("Ismingiz", 22)',
      solutionCode: 'print("Nodir", 21)',
      solutionExplanation: 'Vergul yordamida turli qiymatlar bitta buyruqda chiqariladi.',
      testValidation: {
        requiredSnippet: 'print(',
        message: 'print() funksiyasi ishlatilishi kerak.'
      },
      xpReward: 20
    },
    {
      id: 'cw-py-intro-03-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Topshiriq: Vergul orqali 3 ta son chiqarish',
      instruction: 'print(10, 20, 30) buyrug\'ini yozing va oralarida bo\'sh joy bilan chiqishini tekshiring.',
      initialCode: '',
      hint: 'print(10, 20, 30)',
      solutionCode: 'print(10, 20, 30)',
      solutionExplanation: 'Sonlar orasiga avtomatik bo\'sh joy qo\'shiladi.',
      testValidation: {
        requiredSnippet: '10, 20, 30',
        message: '10, 20, 30 sonlari vergul bilan uzatilishi kerak.'
      },
      xpReward: 20
    },
    {
      id: 'cw-py-intro-03-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Topshiriq: sep parametri bilan sana hosil qilish',
      instruction: 'Uchta qiymat: "15", "08", "2026" ni sep="." yordamida nuqtalar bilan ajratib chop eting.',
      initialCode: '# sep="." dan foydalaning\n',
      hint: 'print("15", "08", "2026", sep=".")',
      solutionCode: 'print("15", "08", "2026", sep=".")',
      solutionExplanation: 'sep="." parametri oraliqdagi belgini nuqtaga aylantiradi: 15.08.2026.',
      testValidation: {
        requiredSnippet: 'sep="."',
        message: 'sep="." parametri ishlatilishi shart.'
      },
      xpReward: 20
    },
    {
      id: 'cw-py-intro-03-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Topshiriq: So\'zlarni yulduzcha bilan ajratish',
      instruction: '"HTML", "CSS", "JS", "Python" so\'zlarini sep=" * " orqali ajratib chop eting.',
      initialCode: '# sep=" * " dan foydalaning\n',
      hint: 'print("HTML", "CSS", "JS", "Python", sep=" * ")',
      solutionCode: 'print("HTML", "CSS", "JS", "Python", sep=" * ")',
      solutionExplanation: 'Barcha so\'zlar orasiga " * " joylashtiriladi.',
      testValidation: {
        requiredSnippet: 'sep=" * "',
        message: 'sep=" * " parametri to\'g\'ri yozilishi shart.'
      },
      xpReward: 30
    },
    {
      id: 'cw-py-intro-03-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Topshiriq: end parametri bilan bitta qatorga yozish',
      instruction: 'Ikkita print() yozing. Birinchisida print("Loading...", end=" "), ikkinchisida print("Done!"). Natija bitta qatorda chiqsin.',
      initialCode: '# end parametridan foydalaning\n',
      hint: 'print("Loading...", end=" ")\nprint("Done!")',
      solutionCode: 'print("Loading...", end=" ")\nprint("Done!")',
      solutionExplanation: 'end=" " sababli birinchi print yangi qatorga o\'tmaydi.',
      testValidation: {
        requiredSnippet: 'end=" "',
        message: 'end=" " parametri bo\'lishi kerak.'
      },
      xpReward: 30
    },
    {
      id: 'cw-py-intro-03-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Topshiriq: sep va end ni birlashtirgan mukammal hisobot',
      instruction: 'Quyidagi talablarga mos kod yozing:\n1. print("Hisob:", end=" ")\n2. print("10", "20", "30", sep=" + ", end=" = 60\\n")\nNatija aniq "Hisob: 10 + 20 + 30 = 60" ko\'rinishida bo\'lishi kerak.',
      initialCode: '# sep va end ni birga ishlating\n',
      hint: 'print("Hisob:", end=" ")\nprint("10", "20", "30", sep=" + ", end=" = 60\\n")',
      solutionCode: 'print("Hisob:", end=" ")\nprint("10", "20", "30", sep=" + ", end=" = 60\\n")',
      solutionExplanation: 'sep va end parametrlarining mukammal uyg\'unligi toza format yaratadi.',
      testValidation: {
        requiredSnippet: 'sep=" + "',
        message: 'sep=" + " parametri ishlatilishi kerak.'
      },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-py-intro-03-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Topshiriq: Vaqt hisoblagichini formatlash',
      description: 'Soat, daqiqa va soniyani (masalan: 14, 30, 45) sep=":" orqali chiroyli formatda chop etuvchi dastur yozing.',
      requirements: [
        'Uchta son argument sifatida berilsin',
        'sep=":" parametri qo\'llansin',
        'Konsolda 14:30:45 shaklida ko\'rinsin'
      ],
      starterCode: '# Vaqt formatlagich\n',
      rubric: ['To\'g\'ri sep parametri (50 ball)', 'Chiqish natijasi (50 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['sep=":"'],
        minCharacters: 20,
        guidance: 'print(14, 30, 45, sep=":") yozing.'
      },
      xpReward: 50
    },
    {
      id: 'hw-py-intro-03-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Topshiriq: Ketma-ket 5 ta sonni gorizontal chiqarish',
      description: '5 ta alohida print() orqali 1 dan 5 gacha sonlarni bitta gorizontal qatorda chiqaring (end=" " dan foydalaning).',
      requirements: [
        'Har bir son alohida print orqali chop etilsin',
        'Barcha printlarda end parametri bo\'lsin',
        'Natija: 1 2 3 4 5'
      ],
      starterCode: '# Gorizontal sonlar\n',
      rubric: ['end parametri to\'g\'riligi (50 ball)', 'Bitta qatorda chiqishi (50 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['end='],
        minCharacters: 50,
        guidance: 'print(1, end=" ") kabi 5 ta buyruq yozing.'
      },
      xpReward: 50
    },
    {
      id: 'hw-py-intro-03-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Topshiriq: Fayl yo\'li generatori',
      description: '"C:", "Users", "Student", "Documents", "code.py" qismlarini sep="\\\\" orqali Windows yo\'li ko\'rinishida chiqaring.',
      requirements: [
        'sep parametri ishlatilsin',
        'Fayl yo\'li to\'g\'ri shakllansin'
      ],
      starterCode: '# Fayl yo\'li chiqarish\n',
      rubric: ['sep sintaksisi (50 ball)', 'Natija (50 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['sep='],
        minCharacters: 40,
        guidance: 'sep orqali slesh qo\'ying.'
      },
      xpReward: 50
    },
    {
      id: 'hw-py-intro-03-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Topshiriq: Aviachipta Yo\'nalish Kartasi',
      description: 'Aviakompaniya tizimida parvoz marshrutini "Toshkent -> Istanbul -> Frankfurt -> Nyu-York" ko\'rinishida bitta print va sep=" -> " orqali chop etuvchi chiroyli kod yozing.',
      requirements: [
        '4 ta aeroport/shahar nomi bo\'lsin',
        'sep=" -> " orqali ulanishi shart',
        'Yuqorida "PARVOZ YO\'NALISHI:" sarlavhasi bo\'lsin'
      ],
      starterCode: '# Aviachipta yo\'nalishi\n',
      rubric: ['Haqiqiy ssenariy aniqligi (50 ball)', 'sep parametri (50 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['sep=" -> "'],
        minCharacters: 60,
        guidance: 'Shaharlar orasiga o\'q belgisini qo\'ying.'
      },
      xpReward: 75
    },
    {
      id: 'hw-py-intro-03-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Topshiriq: Interaktiv Progress Yuklanish Paneli',
      description: "end=\"\" va maxsus belgilar yordamida konsolda bosqichma-bosqich yuklanish simulyatsiyasini ifodalovchi to'liq mini-kod yarating:\n[■■■■■■■■■■] 100% Yuklandi!",
      requirements: [
        'Progress bar vizual belgilari bo\'lsin',
        'end="" parametri qo\'llanilsin',
        'Formatlash toza va professional bo\'lsin'
      ],
      starterCode: '# ========================================\n# KONSOL PROGRESS PANEL LOYIHASI\n# ========================================\n',
      rubric: ['Dizayn aniqligi (40 ball)', 'end parametrini qo\'llash (30 ball)', 'Clean code (30 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['print('],
        minCharacters: 80,
        guidance: 'Konsolda yuklanish panelini yasang.'
      },
      xpReward: 100
    }
  ],
  conclusion: {
    whatLearnedToday: [
      'print() orqali bir nechta qiymatni chiqarish va vergul qoidasi',
      'sep parametri yordamida qiymatlar orasini istalgan belgi bilan ajratish',
      'end parametri orqali qator oxirini boshqarish va yangi qatordan saqlanish',
      '\\n va \\t maxsus belgilarining vazifalari'
    ],
    functionsMastered: ['print()', 'sep="..."', 'end="..."'],
    codeSkillsAcquired: [
      'Chiroyli jadvallar va sana/vaqt formatlarini chiqarish',
      'Bir nechta print buyruqlarini bitta qatorda birlashtirish',
      '6 ta amaliy sinf ishini bajarish'
    ],
    nextLessonPreview: 'Keyingi dars: Python\'da izohlar (Comments) — kodni professional hujjatlashtirish va vaqtinchalik o\'chirish.',
    nextLessonId: 'py-intro-04'
  },
  theoryMarkdown: `
### print() Funksiyasining Kengaytirilgan Imkoniyatlari

Python'dagi \`print()\` funksiyasi dasturchining eng ko'p ishlatadigan vositasidir.

#### Standart Ko'rinish:
\`\`\`python
print("Salom", "Dunyo") # Natija: Salom Dunyo
\`\`\`
Python vergul bilan ajratilgan qiymatlar orasiga avtomatik ravishda bitta bo'sh joy tashlaydi.

#### sep Parametri:
Agar oraliqqa boshqa belgi kerak bo'lsa, \`sep\` (separator) ishlatiladi:
\`\`\`python
print("2026", "11", "19", sep="-") # Natija: 2026-11-19
\`\`\`

#### end Parametri:
Odatiy holda har bir \`print()\` yangi qatorga o'tadi (\`end="\\n"\`). Agar bitta qatorda davom etish kerak bo'lsa:
\`\`\`python
print("Yuklanmoqda...", end=" ")
print("Tayyor!")
# Natija: Yuklanmoqda... Tayyor!
\`\`\`
`,
  criteriaToProceed: [
    'print() parametrlarini (sep, end) to\'liq tushunish',
    'Sinf ishidagi 6 ta topshiriqdan kamida 5 tasini yechish',
    'Uyga vazifani qabul qilish'
  ],
  resources: [
    {
      title: 'Python print() Rasmiy Dokumentatsiyasi',
      url: 'https://docs.python.org/3/library/functions.html#print',
      type: 'doc',
      description: 'Rasmiy Python qo\'llanmasi'
    }
  ]
};

// =========================================================================
// YORDAMCHI GENERATOR: PYTHONNING BARCHA 36 TA DARSI VA MODULLARI
// =========================================================================
export const PYTHON_CURRICULUM_MODULES: {
  id: string;
  moduleNum: number;
  title: string;
  description: string;
  lessons: {
    id: string;
    num: number;
    title: string;
    goal: string;
    concepts: string[];
    keywords: string[];
    duration: number;
  }[];
}[] = [
  {
    id: 'mod-py-1',
    moduleNum: 1,
    title: '1-Modul: Python Bilan Tanishuv',
    description: 'Python tili, uning imkoniyatlari, ish muhiti, print() va izohlar.',
    lessons: [
      {
        id: 'py-intro-01',
        num: 1,
        title: 'Python nima va qayerda ishlatiladi?',
        goal: 'Python tarixi, falsafasi va sanoatda qo\'llanish sohalari.',
        concepts: ['Falsafa', 'Interpretator', 'Qo\'llanish sohalari'],
        keywords: ['python', 'print()', '# izoh'],
        duration: 20
      },
      {
        id: 'py-intro-02',
        num: 2,
        title: 'Python o\'rnatish va ish muhiti (IDE, VS Code)',
        goal: 'Python interpretatori, virtual muhit va VS Code ni sozlash.',
        concepts: ['Python 3', 'Terminal', 'VS Code', 'Extensions'],
        keywords: ['python --version', 'code .', 'pip'],
        duration: 25
      },
      {
        id: 'py-intro-03',
        num: 3,
        title: 'print() funksiyasi va uning parametrlari',
        goal: 'print(), vergul, sep va end parametrlari bilan mukammal ishlash.',
        concepts: ['Chiqarish', 'Argumentlar', 'sep parametri', 'end parametri'],
        keywords: ['print()', 'sep', 'end', '\\n'],
        duration: 25
      },
      {
        id: 'py-intro-04',
        num: 4,
        title: 'Python\'dagi izohlar (Comments)',
        goal: 'Bir qatorli va ko\'p qatorli izohlar yozish madaniyati.',
        concepts: ['# izoh', 'Docstring """', 'Kodni toza hujjatlashtirish'],
        keywords: ['#', '"""..."""'],
        duration: 20
      }
    ]
  },
  {
    id: 'mod-py-2',
    moduleNum: 2,
    title: '2-Modul: O\'zgaruvchilar va Ma\'lumot Turlari (Variables & Types)',
    description: 'Xotirada ma\'lumot saqlash, dinamik turlar, int, float, str, bool va type casting.',
    lessons: [
      {
        id: 'py-var-01',
        num: 5,
        title: 'O\'zgaruvchilar (Variables) va nomlash qoidalari',
        goal: 'Xotira boshqaruvi, o\'zgaruvchi yaratish va snake_case qoidalari.',
        concepts: ['Xotira manzili', 'Tayinlash operatori =', 'Nomlash qoidalari'],
        keywords: ['=', 'variable_name', 'id()'],
        duration: 25
      },
      {
        id: 'py-var-02',
        num: 6,
        title: 'String (Matnlar bilan ishlash va metodlar)',
        goal: 'Matnli ma\'lumotlar, indekslash, f-string va asosiy string metodlari.',
        concepts: ['Index', 'Slicing', 'f-string', 'upper()', 'lower()'],
        keywords: ['str', 'f"..."', '.lower()', '.upper()'],
        duration: 30
      },
      {
        id: 'py-var-03',
        num: 7,
        title: 'Integer va Float (Sonlar bilan ishlash)',
        goal: 'Butun sonlar va o\'nlik kasr sonlar, aniqlik darajasi.',
        concepts: ['int', 'float', 'Katta sonlar', 'round()'],
        keywords: ['int', 'float', 'round()'],
        duration: 25
      },
      {
        id: 'py-var-04',
        num: 8,
        title: 'Boolean (Mantiqiy qiymatlar: True va False)',
        goal: 'Haqiqat va yolg\'on qiymatlari, mantiqiy solishtirishlar.',
        concepts: ['True', 'False', 'bool()', 'Falsy qiymatlar'],
        keywords: ['True', 'False', 'bool()'],
        duration: 20
      },
      {
        id: 'py-var-05',
        num: 9,
        title: 'type() funksiyasi va ma\'lumot turlarini o\'zgartirish (Type Casting)',
        goal: 'O\'zgaruvchi turini aniqlash va int(), str(), float() ga o\'girish.',
        concepts: ['type()', 'Implicit casting', 'Explicit casting'],
        keywords: ['type()', 'int()', 'str()', 'float()'],
        duration: 25
      }
    ]
  },
  {
    id: 'mod-py-3',
    moduleNum: 3,
    title: '3-Modul: Input va Operatorlar (Input & Operators)',
    description: 'Foydalanuvchidan ma\'lumot qabul qilish va barcha turdagi operatorlar.',
    lessons: [
      {
        id: 'py-op-01',
        num: 10,
        title: 'input() funksiyasi (Foydalanuvchi ma\'lumotini olish)',
        goal: 'input() orqali dinamik ma\'lumot kiritish va uni kerakli turga o\'tkazish.',
        concepts: ['Foydalanuvchi kiritmasi', 'input() har doim str qaytaradi', 'int(input())'],
        keywords: ['input()', 'prompt'],
        duration: 30
      },
      {
        id: 'py-op-02',
        num: 11,
        title: 'Matematik operatorlar (+, -, *, /, //, %, **)',
        goal: 'Qoldiqli bo\'lish, butunli bo\'lish va darajaga ko\'tarish.',
        concepts: ['Qo\'shish', 'Ayirish', 'Daraja **', 'Qoldiq %', 'Butun //'],
        keywords: ['+', '-', '*', '/', '//', '%', '**'],
        duration: 25
      },
      {
        id: 'py-op-03',
        num: 12,
        title: 'Taqqoslash operatorlari (==, !=, >, <, >=, <=)',
        goal: 'Qiymatlarni bir-biri bilan solishtirish va Boolean natija olish.',
        concepts: ['Tenglik ==', 'Teng emas !=', 'Katta/Kichik'],
        keywords: ['==', '!=', '>', '<', '>=', '<='],
        duration: 25
      },
      {
        id: 'py-op-04',
        num: 13,
        title: 'Mantiqiy operatorlar (and, or, not)',
        goal: 'Bir nechta shartlarni birlashtirish va inkor qilish.',
        concepts: ['Mantiqiy VA (and)', 'Mantiqiy YOKI (or)', 'Inkor (not)'],
        keywords: ['and', 'or', 'not'],
        duration: 30
      }
    ]
  },
  {
    id: 'mod-py-4',
    moduleNum: 4,
    title: '4-Modul: Shartli Tarmoqlanish (Conditionals)',
    description: 'Qaror qabul qilish mexanizmi: if, elif, else va ichma-ich shartlar.',
    lessons: [
      {
        id: 'py-cond-01',
        num: 14,
        title: 'if va else operatorlari',
        goal: 'Shart to\'g\'ri yoki noto\'g\'ri bo\'lganda turli kod bloklarini bajarish.',
        concepts: ['if bloki', 'else bloki', 'Indentation qoidasi'],
        keywords: ['if', 'else', ':'],
        duration: 30
      },
      {
        id: 'py-cond-02',
        num: 15,
        title: 'elif operatori va ko\'p shartli tekshiruv',
        goal: '3 va undan ortiq shartli holatlarni ketma-ket tekshirish.',
        concepts: ['elif zanjiri', 'Birinchi mos kelgan shart', 'Default else'],
        keywords: ['elif', 'grading system'],
        duration: 30
      },
      {
        id: 'py-cond-03',
        num: 16,
        title: 'Ichma-ich shartlar (Nested if) va Ternary if',
        goal: 'Shart ichida shart ochish va bir qatorli qisqa if/else yozish.',
        concepts: ['Nested if', 'Ternary operator: a if cond else b'],
        keywords: ['nested', 'ternary'],
        duration: 35
      }
    ]
  },
  {
    id: 'mod-py-5',
    moduleNum: 5,
    title: '5-Modul: Sikllar (Loops)',
    description: 'Takrorlanuvchi amallarni avtomatlashtirish: while, for, range, break, continue.',
    lessons: [
      {
        id: 'py-loop-01',
        num: 17,
        title: 'while sikli va hisoblagichlar',
        goal: 'Shart bajarilib turguncha kodni takrorlash va to\'xtash sharti.',
        concepts: ['while sharti', 'Cheksiz sikl xavfi', 'Hisoblagich increment i += 1'],
        keywords: ['while', 'i += 1'],
        duration: 30
      },
      {
        id: 'py-loop-02',
        num: 18,
        title: 'for sikli va range() funksiyasi',
        goal: 'Ketma-ketliklar bo\'yicha aylanib chiqish va range(start, stop, step).',
        concepts: ['for element in sequence', 'range(start, stop, step)', 'Iteratsiya'],
        keywords: ['for', 'in', 'range()'],
        duration: 30
      },
      {
        id: 'py-loop-03',
        num: 19,
        title: 'break, continue va pass operatorlari',
        goal: 'Siklni muddatidan oldin to\'xtatish yoki qadamni o\'tkazib yuborish.',
        concepts: ['break', 'continue', 'pass (placeholder)'],
        keywords: ['break', 'continue', 'pass'],
        duration: 30
      }
    ]
  },
  {
    id: 'mod-py-6',
    moduleNum: 6,
    title: '6-Modul: Ma\'lumotlar Tuzilmalari (Data Structures)',
    description: 'Ko\'p miqdordagi ma\'lumotlarni saqlash: Lists, Tuples, Dictionaries, Sets.',
    lessons: [
      {
        id: 'py-ds-01',
        num: 20,
        title: 'Lists (Ro\'yxatlar tuzilishi va indekslash)',
        goal: 'Tartiblangan va o\'zgartirilishi mumkin bo\'lgan ro\'yxatlar.',
        concepts: ['list []', 'Musbat va manfiy indeks [-1]', 'Slicing [1:3]'],
        keywords: ['list', '[]', 'len()'],
        duration: 35
      },
      {
        id: 'py-ds-02',
        num: 21,
        title: 'Ro\'yxat metodlari (append, insert, pop, remove, sort)',
        goal: 'Element qo\'shish, o\'chirish va saralash amallari.',
        concepts: ['.append()', '.insert()', '.pop()', '.remove()', '.sort()'],
        keywords: ['append', 'pop', 'sort'],
        duration: 35
      },
      {
        id: 'py-ds-03',
        num: 22,
        title: 'Tuples (O\'zgarmas kortejlar)',
        goal: 'Xavfsiz, o\'zgarmas ma\'lumotlar to\'plami va xotira tejamkorligi.',
        concepts: ['tuple ()', 'Immutability (o\'zgarmaslik)', 'Unpacking'],
        keywords: ['tuple', '()', 'immutability'],
        duration: 25
      },
      {
        id: 'py-ds-04',
        num: 23,
        title: 'Dictionaries (Lug\'atlar - Kalit va Qiymat)',
        goal: 'Key-Value tuzilmasi, tezkor qidiruv va lug\'at metodlari.',
        concepts: ['dict {}', 'keys()', 'values()', 'items()', 'get()'],
        keywords: ['dict', '{}', 'key: value'],
        duration: 40
      },
      {
        id: 'py-ds-05',
        num: 24,
        title: 'Sets (To\'plamlar va ularning amallari)',
        goal: 'Takrorlanmas elementlar to\'plami va to\'plamlar kesishmasi/birlashmasi.',
        concepts: ['set()', 'Unikal elementlar', 'union', 'intersection'],
        keywords: ['set', 'union', 'intersection'],
        duration: 30
      }
    ]
  },
  {
    id: 'mod-py-7',
    moduleNum: 7,
    title: '7-Modul: Funksiyalar va Modullar (Functions & Modules)',
    description: 'Kodni qayta ishlatish, parametrlar, return, lambda va tashqi modullar.',
    lessons: [
      {
        id: 'py-func-01',
        num: 25,
        title: 'def bilan funksiya yaratish va parametrlar',
        goal: 'O\'z funksiyalarimizni yozish, argumentlar va default qiymatlar.',
        concepts: ['def funksiya_nomi():', 'Parametr vs Argument', 'Default argument'],
        keywords: ['def', 'call()', 'default args'],
        duration: 35
      },
      {
        id: 'py-func-02',
        num: 26,
        title: 'return qiymati va o\'zgaruvchilar ko\'lami (Scope)',
        goal: 'Funksiyadan natija qaytarish va local vs global o\'zgaruvchilar.',
        concepts: ['return', 'Local scope', 'Global scope', 'global kaliti'],
        keywords: ['return', 'scope', 'global'],
        duration: 35
      },
      {
        id: 'py-func-03',
        num: 27,
        title: 'Lambda funksiyalar va *args, **kwargs',
        goal: 'Bir qatorli nomsiz funksiyalar va cheksiz argumentlar qabul qilish.',
        concepts: ['lambda x: x * 2', '*args (tuple)', '**kwargs (dict)'],
        keywords: ['lambda', '*args', '**kwargs'],
        duration: 40
      },
      {
        id: 'py-func-04',
        num: 28,
        title: 'Standart modullar (math, random, datetime)',
        goal: 'import buyrug\'i va Pythonning tayyor boy kutubxonalaridan foydalanish.',
        concepts: ['import module', 'from module import x', 'math', 'random'],
        keywords: ['import', 'from', 'as'],
        duration: 35
      }
    ]
  },
  {
    id: 'mod-py-8',
    moduleNum: 8,
    title: '8-Modul: Fayllar va Xatolar Bilan Ishlash (Files & Exceptions)',
    description: 'Qattiq diskdagi fayllarni o\'qish/yozish va xatolarni (try/except) boshqarish.',
    lessons: [
      {
        id: 'py-file-01',
        num: 29,
        title: 'Fayllarni ochish, o\'qish va yozish (with open)',
        goal: 'Fayllarni xavfsiz boshqarish, rejimlar (r, w, a) va kontekst menejeri.',
        concepts: ['with open() as f:', 'read()', 'readline()', 'write()'],
        keywords: ['with', 'open()', 'read', 'write'],
        duration: 40
      },
      {
        id: 'py-file-02',
        num: 30,
        title: 'Xatoliklarni boshqarish: try, except, finally',
        goal: 'Dastur to\'xtab qolmasligi uchun istisnolarni ushlash va qayta ishlash.',
        concepts: ['try bloki', 'except XatoTuri:', 'else', 'finally'],
        keywords: ['try', 'except', 'finally', 'raise'],
        duration: 35
      }
    ]
  },
  {
    id: 'mod-py-9',
    moduleNum: 9,
    title: '9-Modul: Obyektga Yo\'naltirilgan Dasturlash (OOP)',
    description: 'Haqiqiy dunyoni dasturda aks ettirish: Class, Object, __init__, Inheritance.',
    lessons: [
      {
        id: 'py-oop-01',
        num: 31,
        title: 'Class va Object tushunchasi',
        goal: 'Klass nima, obyekt nima va ularning xossalari (attributes) hamda metodlari.',
        concepts: ['class Nomi:', 'Obyekt yaratish', 'Metodlar'],
        keywords: ['class', 'object', 'instance'],
        duration: 45
      },
      {
        id: 'py-oop-02',
        num: 32,
        title: '__init__ konstruktori va self kalit so\'zi',
        goal: 'Obyekt yaratilganda avtomatik ishga tushuvchi konstruktor va self mohiyati.',
        concepts: ['def __init__(self, ...):', 'self.xossa = qiymat'],
        keywords: ['__init__', 'self'],
        duration: 45
      },
      {
        id: 'py-oop-03',
        num: 33,
        title: 'Vorislik (Inheritance) va Enkapsulyatsiya',
        goal: 'Ota klassdan xususiyatlarni meros qilib olish va xususiy (private) xossalar.',
        concepts: ['class Bola(Ota):', 'super()', '__private_attribute'],
        keywords: ['inheritance', 'super()', 'private'],
        duration: 50
      }
    ]
  },
  {
    id: 'mod-py-10',
    moduleNum: 10,
    title: '10-Modul: Amaliy Loyihalar & API Integratsiyasi',
    description: 'Haqiqiy dunyo loyihalari: Internetdan ma\'lumot olish (API) va ma\'lumotlar bazasi.',
    lessons: [
      {
        id: 'py-proj-01',
        num: 34,
        title: 'REST API bilan ishlash (requests va JSON)',
        goal: 'Internet serverlariga so\'rov yuborish, JSON javobni Python dictga o\'tkazish.',
        concepts: ['HTTP GET', 'status_code 200', 'json.loads()', 'Weather API'],
        keywords: ['requests', 'json', 'api'],
        duration: 50
      },
      {
        id: 'py-proj-02',
        num: 35,
        title: 'SQLite ma\'lumotlar bazasi integratsiyasi',
        goal: 'Pythondan turib SQL bazaga ulanish, jadvallar yaratish va ma\'lumot saqlash.',
        concepts: ['import sqlite3', 'cursor.execute()', 'commit()', 'fetchall()'],
        keywords: ['sqlite3', 'connect', 'execute'],
        duration: 55
      },
      {
        id: 'py-proj-03',
        num: 36,
        title: 'Katta Amaliy Yakuniy Loyiha: "Student Management System"',
        goal: 'Barcha 35 ta dars bilimlarini birlashtiruvchi to\'liq quvvatli dastur yaratish.',
        concepts: ['OOP', 'Files/DB', 'Exceptions', 'CLI Menu', 'Data processing'],
        keywords: ['final_project', 'full_stack_python'],
        duration: 90
      }
    ]
  }
];

// Helper to convert structured curriculum modules into full rich lessons
export const generateFullPythonLessons = (): Lesson[] => {
  const result: Lesson[] = [pythonLesson1, pythonLesson3];

  PYTHON_CURRICULUM_MODULES.forEach(mod => {
    mod.lessons.forEach(l => {
      // If already explicitly defined above, skip duplicate
      if (l.id === 'py-intro-01' || l.id === 'py-intro-03') return;

      const level: any = mod.moduleNum <= 3 ? 'Beginner' : mod.moduleNum <= 6 ? 'Elementary' : mod.moduleNum <= 8 ? 'Intermediate' : 'Advanced';

      const classworkTasks: ClassworkTask[] = [
        {
          id: `cw-${l.id}-1`,
          difficulty: 'easy',
          difficultyLabel: 'Oson',
          title: `1-Mashq: ${l.title} — Boshlang'ich qadam`,
          instruction: `Ushbu mavzu bo'yicha namunaviy kodni yozing va konsolga natija chiqaring.`,
          initialCode: `# ${l.title}\n`,
          hint: `print("${l.title}")`,
          solutionCode: `print("${l.title}")`,
          solutionExplanation: 'Dars mavzusiga mos birinchi amaliyot muvaffaqiyatli bajarildi.',
          testValidation: {
            requiredSnippet: 'print(',
            message: 'print() funksiyasi ishlatilishi kerak.'
          },
          xpReward: 20
        },
        {
          id: `cw-${l.id}-2`,
          difficulty: 'easy',
          difficultyLabel: 'Oson',
          title: `2-Mashq: Tushuncha sintaksisi`,
          instruction: `Mavzuda o'rgatilgan kalit so'zlardan biri (${l.keywords[0] || 'qiymat'}) orqali o'zgaruvchi e'lon qiling.`,
          initialCode: `# O'zgaruvchi e'lon qiling\n`,
          hint: `data = "${l.concepts[0]}"\nprint(data)`,
          solutionCode: `data = "${l.concepts[0]}"\nprint(data)`,
          solutionExplanation: 'Ma\'lumot xotiraga yuklandi va konsolga chiqarildi.',
          testValidation: {
            requiredSnippet: 'data',
            message: 'data nomli o\'zgaruvchi yaratilishi kerak.'
          },
          xpReward: 20
        },
        {
          id: `cw-${l.id}-3`,
          difficulty: 'easy',
          difficultyLabel: 'Oson',
          title: `3-Mashq: Qisqa tahlil`,
          instruction: `Konsolga o'rganilgan mavzu maqsadi haqida xabar chiqaring.`,
          initialCode: '',
          hint: `print("${l.goal}")`,
          solutionCode: `print("${l.goal}")`,
          solutionExplanation: 'Mavzu maqsadi to\'liq tushunildi.',
          testValidation: {
            requiredSnippet: 'print(',
            message: 'Chiqarish amali yozilishi kerak.'
          },
          xpReward: 20
        },
        {
          id: `cw-${l.id}-4`,
          difficulty: 'medium',
          difficultyLabel: "O'rtacha",
          title: `4-Mashq: O'rta murakkablikdagi mantiq`,
          instruction: `Berilgan tushunchani shart yoki amallar bilan boyitilgan holda yozing.`,
          initialCode: `# Mantiqiy blok\n`,
          hint: `if True:\n    print("${l.title} faol!")`,
          solutionCode: `if True:\n    print("${l.title} faol!")`,
          solutionExplanation: 'Shartli mantiq muvaffaqiyatli sinovdan o\'tkazildi.',
          testValidation: {
            requiredSnippet: 'print(',
            message: 'Natija ekranga chiqarilishi kerak.'
          },
          xpReward: 30
        },
        {
          id: `cw-${l.id}-5`,
          difficulty: 'medium',
          difficultyLabel: "O'rtacha",
          title: `5-Mashq: Ketma-ket hisoblash`,
          instruction: `Ikkita qiymat bilan matematik yoki matnli amal bajarib, natijani chop eting.`,
          initialCode: `# Hisoblash kodi\n`,
          hint: `a = 10\nb = 20\nprint(a + b)`,
          solutionCode: `a = 10\nb = 20\nprint(a + b)`,
          solutionExplanation: 'Amallar to\'g\'ri bajarildi.',
          testValidation: {
            requiredSnippet: 'print(',
            message: 'print ishlatilishi kerak.'
          },
          xpReward: 30
        },
        {
          id: `cw-${l.id}-6`,
          difficulty: 'hard',
          difficultyLabel: 'Murakkab',
          title: `6-Mashq: Amaliy algoritmik yechim`,
          instruction: `Mavzuning barcha asosiy qoidalarini jamlagan to'liq mustaqil funksiya yoki skript yozing.`,
          initialCode: `# To'liq yechim kodi\n`,
          hint: `def run_task():\n    return "${l.title} muvaffaqiyatli!"\nprint(run_task())`,
          solutionCode: `def run_task():\n    return "${l.title} muvaffaqiyatli!"\nprint(run_task())`,
          solutionExplanation: 'Eng murakkab topshiriq professional tarzda bajarildi.',
          testValidation: {
            requiredSnippet: 'print(',
            message: 'Yakuniy natija chop etilishi kerak.'
          },
          xpReward: 50
        }
      ];

      const homeworkTasks: HomeworkTask[] = [
        {
          id: `hw-${l.id}-1`,
          type: 'practice',
          typeLabel: 'Mustaqil Amaliyot',
          title: `1-Topshiriq: ${l.title} bo'yicha mustaqil mashq`,
          description: `Ushbu mavzu asosida o'z tajribangizni oshirish uchun 3 ta mustaqil misol tuzing va ularni konsolga chiqaring.`,
          requirements: [
            'Darsda o\'rganilgan sintaksis qo\'llanilsin',
            'Izohlar bilan har bir qadam tushuntirilsin',
            'Kamida 3 ta print() buyrug\'i bo\'lsin'
          ],
          starterCode: `# Mustaqil amaliyot\n`,
          rubric: ['Sintaksis to\'g\'riligi (50 ball)', 'Izohlar (50 ball)'],
          evaluationCriteria: {
            requiredKeywords: ['print('],
            minCharacters: 40,
            guidance: 'Kamida 3 ta print() yozing.'
          },
          xpReward: 50
        },
        {
          id: `hw-${l.id}-2`,
          type: 'practice',
          typeLabel: 'Mustaqil Amaliyot',
          title: `2-Topshiriq: Kengaytirilgan misol`,
          description: `Mavzuni qo'shimcha shartlar bilan murakkablashtirib, konsolga to'liq hisobot chiqaring.`,
          requirements: ['Kengaytirilgan mantiq kiritilsin', 'Natija toza bo\'lsin'],
          starterCode: '# Kengaytirilgan misol\n',
          rubric: ['Mantiq (50 ball)', 'Chiqish (50 ball)'],
          evaluationCriteria: {
            requiredKeywords: ['print('],
            minCharacters: 50,
            guidance: 'Kodni to\'liq yozing.'
          },
          xpReward: 50
        },
        {
          id: `hw-${l.id}-3`,
          type: 'practice',
          typeLabel: 'Mustaqil Amaliyot',
          title: `3-Topshiriq: Chekka holatlar (Edge Cases)`,
          description: `Kutilmagan ma'lumotlar kiritilganda kod qanday ishlashini hisobga oluvchi yechim tayyorlang.`,
          requirements: ['Xatoliklarni inobatga olish', 'Toza kod'],
          starterCode: '# Chekka holatlar\n',
          rubric: ['Xavfsizlik (50 ball)', 'Formatlash (50 ball)'],
          evaluationCriteria: {
            requiredKeywords: ['print('],
            minCharacters: 50,
            guidance: 'Kodni yozib topshiring.'
          },
          xpReward: 50
        },
        {
          id: `hw-${l.id}-4`,
          type: 'real_world',
          typeLabel: 'Real Hayot Vazifasi',
          title: `4-Topshiriq: Real hayotda ${l.title} qo'llanishi`,
          description: `Haqiqiy loyihalar yoki biznes jarayonlarida ${l.title} mavzusi qanday vazifani bajarishini ifodalovchi to'liq ssenariy kodi yozing.`,
          requirements: [
            'Real hayotiy misol modellashtirilsin',
            'Foydalanuvchiga tushunarli matnlar chiqarilsin'
          ],
          starterCode: '# Real hayot vazifasi\n',
          rubric: ['Realistiklik (40 ball)', 'Algoritm (30 ball)', 'Clean code (30 ball)'],
          evaluationCriteria: {
            requiredKeywords: ['print('],
            minCharacters: 80,
            guidance: 'Biznes ssenariysini yozib topshiring.'
          },
          xpReward: 75
        },
        {
          id: `hw-${l.id}-5`,
          type: 'mini_project',
          typeLabel: 'Kichik Loyiha',
          title: `5-Topshiriq: "${l.title}" Mini-Loyihasi`,
          description: `Ushbu mavzuning barcha tamoyillarini birlashtiruvchi mustaqil konsol mini-loyihasini ishlab chiqing.`,
          requirements: [
            'Barcha o\'rganilgan elementlar jamlansin',
            'Toza va xatosiz bajarilsin',
            'Kamida 5-6 qatordan iborat to\'liq dastur bo\'lsin'
          ],
          starterCode: `# ========================================\n# ${l.title.toUpperCase()} MINI LOYIHASI\n# ========================================\n`,
          rubric: ['Loyiha to\'liqligi (40 ball)', 'Arxitektura (30 ball)', 'Chiroyli chiqish (30 ball)'],
          evaluationCriteria: {
            requiredKeywords: ['print('],
            minCharacters: 100,
            guidance: 'Kamida 100 belgidan iborat to\'liq mini loyiha talab qilinadi.'
          },
          xpReward: 100
        }
      ];

      result.push({
        id: l.id,
        title: `${l.num}-Dars: ${l.title}`,
        slug: l.id,
        durationMinutes: l.duration,
        level,
        summary: `${l.title} bo'yicha professional nazariya, qatorma-qator kod tahlili, 6 ta sinf ishi va 5 ta uy vazifasi.`,
        courseName: 'Python Dasturlash',
        moduleName: mod.title,
        todayWeLearn: {
          lessonTitle: `PYTHON — ${l.num}-DARS: ${l.title.toUpperCase()}`,
          goal: l.goal,
          concepts: l.concepts,
          functionsAndKeywords: l.keywords,
          whatYouCanDoAtEnd: [
            `${l.title} sintaksisini to'liq tushunish va erkin qo'llash`,
            `Mavzuga oid namunaviy kodlarni qatorma-qator tahlil qila olish`,
            `6 ta sinf ishi va 5 ta uy vazifasini mustaqil yechish`
          ],
          prerequisitesOrConnection: `Oldingi ${l.num - 1}-dars bilimlari asosida keyingi mantiqiy bosqich sifatida o'rganiladi.`,
          estimatedDurationMinutes: l.duration
        },
        teachingBlocks: [
          {
            conceptName: l.title,
            whatIsIt: `${l.title} — Python dasturlash tilida ${l.goal.toLowerCase()}`,
            whyNeeded: `Ushbu tushunchasiz ma'lumotlarni to'g'ri qayta ishlash va barqaror algoritmlarni tuzish imkonsiz.`,
            whereUsed: `Python Web, AI va Data Science arxitekturasida keng qo'llaniladi.`,
            syntax: `# ${l.title} sintaksisi\nprint("${l.title}")`,
            codeExample: `# ${l.title} namunasi\nprint("Mavzu:", "${l.title}")\nprint("Maqsad:", "${l.goal}")`,
            lineByLineExplanation: [
              {
                line: `print("Mavzu:", "${l.title}")`,
                explanation: 'Mavzu nomini konsolga chiqarish.'
              },
              {
                line: `print("Maqsad:", "${l.goal}")`,
                explanation: 'Dars maqsadini tasdiqlovchi natija.'
              }
            ],
            tokenAnatomy: [
              { token: 'print()', explanation: 'Konsolga chop etuvchi standart funksiya.' },
              { token: l.keywords[0] || 'code', explanation: 'Ushbu darsning asosiy kalit so\'zi.' }
            ],
            executionOutput: `Mavzu: ${l.title}\nMaqsad: ${l.goal}`,
            progressiveExamples: [
              {
                levelTitle: '1-Misol (Juda Oddiy)',
                code: `print("${l.title} - 1-bosqich")`,
                explanation: 'Boshlang\'ich sodda misol.',
                output: `${l.title} - 1-bosqich`
              },
              {
                levelTitle: '2-Misol (Biroz Murakkabroq)',
                code: `x = 10\ny = 20\nprint("${l.title} natijasi:", x + y)`,
                explanation: 'O\'zgaruvchilar bilan amallar.',
                output: `${l.title} natijasi: 30`
              },
              {
                levelTitle: '3-Misol (Integratsiyalashgan)',
                code: `def demo():\n    return "${l.title} to'liq o'rganildi"\nprint(demo())`,
                explanation: 'Funksiya orqali to\'liq ifodalash.',
                output: `${l.title} to'liq o'rganildi`
              }
            ],
            commonMistakes: [
              {
                wrongCode: `Print("${l.title}")`,
                errorName: 'NameError: name \'Print\' is not defined',
                whyWrong: 'Python katta/kichik harflarni qat\'iy ajratadi (Case-Sensitive).',
                fixedCode: `print("${l.title}")`
              }
            ]
          }
        ],
        classworkTasks,
        homeworkTasks,
        conclusion: {
          whatLearnedToday: [
            `${l.title} tushunchasining asl mohiyati`,
            `Kodni toza va xatosiz yozish qoidalari`,
            `6 ta amaliy sinf ishini mustaqil yechish`
          ],
          functionsMastered: l.keywords,
          codeSkillsAcquired: [
            `${l.title} sintaksisini to'g'ri yozish`,
            `Xatoliklarni mustaqil aniqlash va tuzatish`
          ],
          nextLessonPreview: l.num < 36 ? `Keyingi dars: ${l.num + 1}-dars mavzusi bilan tanishamiz.` : 'Tabriklaymiz! Siz Python kursining barcha modullarini muvaffaqiyatli yakunladingiz!',
          nextLessonId: l.num < 36 ? `py-lesson-${l.num + 1}` : undefined
        },
        theoryMarkdown: `
### ${l.title}

#### Dars Maqsadi
${l.goal}

#### Asosiy Tushunchalar:
${l.concepts.map((c, i) => `${i + 1}. **${c}**`).join('\n')}

#### Namunaviy Kod:
\`\`\`python
# ${l.title}
print("${l.title} muvaffaqiyatli ishga tushdi!")
\`\`\`
`,
        criteriaToProceed: [
          `${l.title} nazariyasini tushunish`,
          'Sinf ishidagi barcha topshiriqlarni yechish',
          'Uy vazifasini qabul qilish'
        ],
        resources: [
          {
            title: 'Python Rasmiy Hujjatlari',
            url: 'https://docs.python.org/3/',
            type: 'doc',
            description: 'Rasmiy Python qo\'llanmasi'
          }
        ]
      });
    });
  });

  return result;
};

export const allPythonLessons = generateFullPythonLessons();
