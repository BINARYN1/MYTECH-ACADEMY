import { Lesson } from '../../../types';

// ==========================================
// 6-DARS: <h1> ELEMENTI
// ==========================================
export const lessonHtml06: Lesson = {
  id: 'html-text-h1',
  title: '6-Dars: h1 Elementi — Bosh Sarlavha',
  slug: 'html-text-h1',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '2-Modul: Sarlavhalar Ierarxiyasi (h1-h6)',
  summary: "HTML da birinchi haqiqiy tegimiz — <h1> elementi! U nima, nega kerak, belgilarigacha tahlil, 3 oson, 2 o'rtacha, 1 murakkab mashq.",
  learningObjectives: [
    "h1 elementi nima va nima uchun kerakligini to'liq bilish",
    "Tegning har bir belgisini (<, h1, >, matn, </, h1, >) aniq tushunish",
    "Bitta sahifada faqat bitta <h1> bo'lishi shartligi qoidasini anglash",
    "Faqat <h1> elementidan foydalanib toza kod yozish"
  ],
  todayWeLearn: {
    lessonTitle: '6-Dars: h1 Elementi',
    goal: "Veb sahifaning eng asosiy, 1-darajali bosh sarlavhasi — <h1> tegini belgilarigacha o'rganish.",
    concepts: [
      'h1 nima?',
      'Nima uchun kerak?',
      'Qayerda ishlatiladi?',
      'Brauzerda qanday ko\'rinadi?'
    ],
    functionsAndKeywords: ['<h1>', 'Heading 1', 'Main Title', 'SEO'],
    whatYouCanDoAtEnd: [
      'Istalgan sahifa uchun bosh sarlavha qo\'ya olasiz',
      'Teg ochilishi va yopilishi farqini amalda qo\'llay olasiz',
      '6 ta sinf ishi mashqlarini testlardan o\'tkaza olasiz'
    ],
    prerequisitesOrConnection: "5-darsdagi HTML tuzilishi asosida endi birinchi tegimizni o'rganmoqdamiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<h1> — bu 'Heading 1' (1-darajali sarlavha) so'zining qisqartmasi. U veb-sahifadagi eng muhim, eng birinchi va eng katta bosh sarlavhadir.",
    whyNeeded: "Har bir veb-sahifaning o'z nomi va bosh mavzusi bo'ladi. Google va boshqa qidiruv tizimlari (SEO) sahifa nima haqida ekanini aynan <h1> orqali bilib oladi. Qoida: har bir sahifada faqat BITTA <h1> bo'lishi kerak!",
    whereUsed: "Saytning eng yuqori qismida, maqolaning eng boshida sahifa nomini bildirish uchun ishlatiladi.",
    problemSolved: "Brauzerga va foydalanuvchiga ushbu sahifaning eng bosh mavzusi nima ekanligini ko'rsatib beradi.",
    realWorldAnalogy: "Gazetaning birinchi betidagi eng katta bosh sarlavhani tasavvur qiling (masalan: 'YANGI DAVR BOSHLANDI!'). Gazetada bosh sarlavha faqat bitta bo'ladi. <h1> — aynan shu bosh sarlavhadir.",
    keyTerminology: [
      { english: 'h1', uzbek: '1-darajali sarlavha', definition: 'Sahifaning eng asosiy bosh sarlavhasi' },
      { english: 'Opening Tag', uzbek: 'Ochuvchi teg', definition: 'Elementni boshlovchi <h1> tegi' },
      { english: 'Closing Tag', uzbek: 'Yopuvchi teg', definition: 'Element tugaganini bildiruvchi </h1> tegi' }
    ]
  },
  theoryMarkdown: `
# 6-Dars: h1 Elementi — Bosh Sarlavha

Assalomu alaykum! Bugun biz HTML dagi **birinchi haqiqiy tegimizni** o'rganamiz!

---

## 1. Bugun nimani o'rganamiz?
- **h1 nima?**
- **Nima uchun kerak?**
- **Qayerda ishlatiladi?**
- **Brauzerda qanday ko'rinadi?**

---

## 2. Nazariy tushuntirish
**h1** — ingliz tilidagi **"Heading 1"** so'zining qisqartmasi bo'lib, **"1-darajali sarlavha"** degan ma'noni anglatadi.

Tasavvur qiling, siz yangi kitob yozyapsiz. Kitobning eng birinchi betida nima turadi? Albatta, kitobning katta nomi!
Veb-sahifada ham xuddi shunday. Saytingizga kirgan odam: *"Men qayerga keldim? Bu sahifa nima haqida?"* deb o'ylamasligi uchun unga eng katta harflar bilan bosh sarlavha yozamiz.

### Oltin qoida:
> Har bir veb-sahifada **faqat bitta <h1>** bo'lishi shart! 
> Ikkita yoki uchta <h1> ishlatish qat'iyan man etiladi. Chunki bitta kitobda ikkita har xil nom bo'lmaganidek, bitta sahifada ham faqat bitta bosh mavzu bo'ladi.

---

## 3. Kod namunasi
\`\`\`html
<h1>Salom, dunyo!</h1>
\`\`\`

---

## 4. Kodni belgilarigacha tushuntirish
Keling, ushbu kichik qatorni har bir belgisigacha bittalab tahlil qilamiz:

1. **\`<\` (Burchakli qavs)** — Brauzerga: *"Diqqat, hozir yangi teg boshlanadi!"* degan signal beradi.
2. **\`h1\` (Teg nomi)** — Brauzerga: *"Men 1-darajali eng katta bosh sarlavhaman"* deb o'zini tanishtiradi.
3. **\`>\` (Burchakli qavsni yopish)** — Ochuvchi teg yakunlandi, endi matn keladi.
4. **\`Salom, dunyo!\` (Matn/Kontent)** — Foydalanuvchi ekranda ko'radigan haqiqiy so'zlar.
5. **\`</\` (Slash bilan ochilgan burchakli qavs)** — Brauzerga: *"Diqqat, ochilgan sarlavha shu yerda tugamoqda!"* degan signal.
6. **\`h1\`** — Qaysi teg yopilayotganini ko'rsatadi.
7. **\`>\`** — Yopuvchi tegning tugashi.

### Ochuvchi va yopuvchi teg farqi nima?
- Ochuvchi teg: \`<h1>\` (ichida slash belgisi **yo'q**).
- Yopuvchi teg: \`</h1>\` (teg nomidan oldin **\`/\` (slash)** belgisi bor).
- Agar yopuvchi tegni yozishni unutsangiz, brauzer sahifadagi barcha keyingi so'zlarni ham sarlavha deb o'ylab, katta qilib yuboradi!

---

## 5. Brauzerdagi natija
Brauzer \`<h1>Salom, dunyo!</h1>\` kodini o'qiganda:
- Shriftni **juda katta** qiladi (taxminan 32 piksel).
- Harflarni **qalin (bold)** qilib ko'rsatadi.
- Sarlavhadan oldin va keyin avtomatik bo'sh joy qoldiradi.

Ekranda quyidagicha ko'rinadi:
# Salom, dunyo!

---

## 6. Amaliy tajriba
Quyidagi kod muharririda o'zingiz mustaqil \`<h1>\` tegini yozing, ichiga o'z ismingizni kiriting va brauzer qanday chizib berishini ko'ring!
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<h1>Salom, dunyo!</h1>',
    explanation: '1-darajali bosh sarlavhaning to\'liq va toza sintaksisi.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<h1>Salom, dunyo!</h1>',
    title: 'h1 Elementining Qatorma-Qator va Belgilar Tahlili',
    overview: 'Ushbu misolda h1 tegining har bir belgisi va ochilishi-yopilishi to\'liq tushuntirilgan.',
    lines: [
      {
        lineNumber: 1,
        code: '<h1>Salom, dunyo!</h1>',
        explanation: '1-darajali sarlavha ochiladi, ichiga "Salom, dunyo!" yoziladi va </h1> bilan yopiladi.',
        tokens: [
          {
            token: '<',
            name: 'Ochuvchi burchakli qavs',
            meaning: 'HTML tegining boshlanish belgisi',
            role: 'Brauzerga buyruq boshlanganini bildiradi',
            ruleOrBestPractice: 'Teg har doim shu belgi bilan boshlanadi.'
          },
          {
            token: 'h1',
            name: 'Teg nomi (Heading 1)',
            meaning: '1-darajali bosh sarlavha',
            role: 'Sahifaning eng asosiy sarlavhasini yaratadi',
            ruleOrBestPractice: 'Har doim kichik harflar bilan yozilishi shart.'
          },
          {
            token: '>',
            name: 'Yopuvchi burchakli qavs',
            meaning: 'Teg ochilishi yakunlandi',
            role: 'Endi kontent (matn) boshlanishini ko\'rsatadi',
            ruleOrBestPractice: 'Teg nomidan keyin qo\'yiladi.'
          },
          {
            token: 'Salom, dunyo!',
            name: 'Kontent / Matn',
            meaning: 'Foydalanuvchi ko\'radigan sarlavha matni',
            role: 'Ekranda katta va qalin bo\'lib chiqadi',
            ruleOrBestPractice: 'Tushunarli va imlo xatolarisiz yozilishi maqsadga muvofiq.'
          },
          {
            token: '</h1>',
            name: 'Yopuvchi teg',
            meaning: 'Sarlavha bloki yakunlandi',
            role: 'Brauzerga sarlavha shu yerda tugaganini bildiradi',
            ruleOrBestPractice: 'Slash (/) belgisi yopiluvchi tegning asosiy belgisidir.'
          }
        ]
      }
    ],
    executionResult: {
      browserOutput: 'Salom, dunyo!',
      whatHappensInternally: 'Brauzer DOM daraxtiga h1 tugunini joylaydi, unga katta o\'lcham (2em / 32px), qalin shrift (bold) beradi va yangi satrga joylashtiradi.'
    }
  },
  teachingBlocks: [
    {
      conceptName: 'h1 Anatomiyasi va Belgilar Tahlili',
      whatIsIt: 'h1 — 1-darajali eng muhim bosh sarlavha.',
      whyNeeded: 'Sahifa mavzusini belgilash va SEO uchun.',
      whereUsed: 'Sahifaning eng tepa bosh qismida (faqat 1 marta).',
      syntax: '<h1>Bosh Sarlavha</h1>',
      codeExample: '<h1>Salom, dunyo!</h1>',
      lineByLineExplanation: [
        { line: '<h1>', explanation: 'Ochuvchi 1-darajali sarlavha tegi.' },
        { line: 'Salom, dunyo!', explanation: 'Ekranda ko\'rinadigan sarlavha matni.' },
        { line: '</h1>', explanation: 'Yopuvchi teg. Sarlavha tugaganini bildiradi.' }
      ],
      tokenAnatomy: [
        { token: '<', explanation: 'Teg boshlanishi.' },
        { token: 'h1', explanation: 'Heading 1 (1-darajali sarlavha).' },
        { token: '>', explanation: 'Teg e\'loni tugashi.' },
        { token: '</', explanation: 'Yopiluvchi teg belgisi (slash).' },
        { token: '</h1>', explanation: 'Butun elementning yakunlanishi.' }
      ],
      executionOutput: 'Salom, dunyo! (Katta va qalin shriftda)'
    }
  ],
  quiz: [
    {
      id: 'q-html-06-1',
      question: 'h1 so\'zining to\'liq ma\'nosi nima?',
      options: [
        'Heading 1 (1-darajali sarlavha)',
        'Home 1 (1-uy)',
        'Hotmail 1',
        'High 1'
      ],
      correctIndex: 0,
      explanation: 'h1 — Heading 1 (1-darajali sarlavha) qisqartmasidir.'
    },
    {
      id: 'q-html-06-2',
      question: 'Bitta veb-sahifada nechta <h1> tegi ishlatilishi to\'g\'ri hisoblanadi?',
      options: [
        'Faqat 1 ta',
        'Cheksiz miqdorda (10-20 ta)',
        'Kamida 5 ta',
        'Umuman ishlatilmasligi kerak'
      ],
      correctIndex: 0,
      explanation: 'Har bir sahifada faqat bitta bosh sarlavha bo\'lishi qat\'iy SEO va standart qoidasidir.'
    },
    {
      id: 'q-html-06-3',
      question: 'Ochuvchi va yopuvchi teg o\'rtasidagi asosiy farq nima?',
      options: [
        'Yopuvchi tegda teg nomidan oldin slash (/) belgisi bo\'ladi (masalan: </h1>)',
        'Yopuvchi teg katta harflar bilan yoziladi',
        'Hech qanday farqi yo\'q',
        'Ochuvchi teg qavssiz yoziladi'
      ],
      correctIndex: 0,
      explanation: 'Yopuvchi tegda slash (/) belgisi bo\'lib, u blok tugaganini bildiradi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-06-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Salom Dunyo sarlavhasi',
      instruction: 'Aynan quyidagi kodni yozing: <h1>Salom, dunyo!</h1>',
      initialCode: '',
      hint: '<h1>Salom, dunyo!</h1>',
      solutionCode: '<h1>Salom, dunyo!</h1>',
      solutionExplanation: 'Eng oddiy h1 sintaksisi: ochuvchi teg, matn va yopuvchi teg.',
      testValidation: {
        requiredSnippet: '<h1>Salom, dunyo!</h1>',
        message: 'Kodingizda "<h1>Salom, dunyo!</h1>" to\'g\'ri yozilishi shart!'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-06-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Ismingiz bilan bosh sarlavha',
      instruction: '<h1> tegi ichiga o\'z ismingizni yozing (masalan: <h1>Ali</h1>).',
      initialCode: '<h1></h1>',
      hint: '<h1> va </h1> orasiga ismingizni yozing',
      solutionCode: '<h1>Nodir</h1>',
      solutionExplanation: 'Sarlavha ichiga istalgan matn yozish mumkin.',
      testValidation: {
        requiredSnippet: '</h1>',
        message: 'Teg <h1> bilan ochilib, </h1> bilan yopilgan bo\'lishi shart.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-06-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilmagan tegni tuzatish',
      instruction: 'Quyidagi xato kodda yopuvchi </h1> unutilgan. Uni to\'g\'rilab yozing.',
      initialCode: '<h1>Mening Birinchi Sahifam',
      hint: 'Oxiriga </h1> qo\'shing',
      solutionCode: '<h1>Mening Birinchi Sahifam</h1>',
      solutionExplanation: 'Har bir ochilgan h1 albatta </h1> bilan yopilishi shart.',
      testValidation: {
        requiredSnippet: '</h1>',
        message: 'Kodingiz oxirida </h1> tegi bo\'lishi shart.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-06-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Kichik harf qoidasi',
      instruction: 'Quyidagi katta harflar bilan yozilgan noto\'g\'ri kodni toza standartga (kichik harflarga) o\'tkazing: <H1>Yangi Yangiliklar</H1>',
      initialCode: '<H1>Yangi Yangiliklar</H1>',
      hint: '<H1> o\'rniga <h1>, </H1> o\'rniga </h1> yozing',
      solutionCode: '<h1>Yangi Yangiliklar</h1>',
      solutionExplanation: 'HTML5 da barcha teglar kichik harfda yoziladi.',
      testValidation: {
        requiredSnippet: '<h1>',
        message: 'Kodingizda faqat kichik harfli <h1> va </h1> bo\'lishi lozim.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-06-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Akademiyamiz nomi',
      instruction: '<h1>MYTECH ACADEMY</h1> sarlavhasini yarating.',
      initialCode: '',
      hint: '<h1>MYTECH ACADEMY</h1>',
      solutionCode: '<h1>MYTECH ACADEMY</h1>',
      solutionExplanation: 'To\'liq toza h1 elementi.',
      testValidation: {
        requiredSnippet: '<h1>MYTECH ACADEMY</h1>',
        message: 'Kodingizda "<h1>MYTECH ACADEMY</h1>" bo\'lishi kerak.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-06-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Bosh Sarlavha Masteri',
      instruction: 'Yangi ochilayotgan online do\'kon uchun <h1>Xush Kelibsiz!</h1> bosh sarlavhasini hech qanday xatosiz, burchakli qavslarini joyiga qo\'yib yozing.',
      initialCode: '',
      hint: '<h1>Xush Kelibsiz!</h1>',
      solutionCode: '<h1>Xush Kelibsiz!</h1>',
      solutionExplanation: 'Mukammal burchakli qavslar va toza sintaksis.',
      testValidation: {
        requiredSnippet: '<h1>Xush Kelibsiz!</h1>',
        message: 'Kodingizda "<h1>Xush Kelibsiz!</h1>" to\'liq yozilishi shart!'
      },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-06-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: O\'z orzuingizdagi sayt sarlavhasi',
      description: 'O\'zingiz yaratmoqchi bo\'lgan veb-sayt uchun <h1> tegi orqali bitta bosh sarlavha yarating.',
      requirements: ['Faqat bitta <h1> tegi', 'To\'g\'ri yopilgan bo\'lsin'],
      starterCode: '<!-- Orzuingizdagi sayt bosh sarlavhasi -->\n',
      rubric: ['To\'g\'ri sintaksis (50 ball)', 'Yagona h1 qoidasi (50 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<h1>', '</h1>'],
        minCharacters: 10,
        guidance: 'Faqat <h1> tegi bilan sarlavha yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-06-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Belgilar tahlili daftarchasi',
      description: '<, h1, >, matn, </ va > belgilarining har birini nima ekanligini izoh qilib yozing.',
      requirements: ['Har bir belgining vazifasi'],
      starterCode: '',
      rubric: ['Belgilar tahlili to\'liqligi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['h1'],
        minCharacters: 30,
        guidance: 'Har bir belgining vazifasini yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-06-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Nega faqat 1 ta h1?',
      description: 'Nima uchun sahifada 5 ta emas, faqat bitta <h1> bo\'lishi kerakligini Google qidiruv tizimi nuqtai nazaridan izohlang.',
      requirements: ['SEO va yagona sarlavha tushunchasi'],
      starterCode: '',
      rubric: ['Mantiqiy asoslash (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['bitta'],
        minCharacters: 30,
        guidance: 'Bosh sarlavha yagonaligini tushuntiring.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-06-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Yangiliklar portali bosh sarlavhasi',
      description: 'Kun.uz yoki Daryo.uz saytiga kiring. Bugungi eng asosiy birinchi xabarning sarlavhasini <h1> ichida yozib ko\'rsating.',
      requirements: ['Real yangilik bosh sarlavhasi'],
      starterCode: '',
      rubric: ['Real misol va toza kod (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<h1>'],
        minCharacters: 15,
        guidance: 'Real sarlavhani h1 ga oling.'
      },
      xpReward: 60
    },
    {
      id: 'hw-html-06-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Shaxsiy Portfolio Bosh Sarlavhasi',
      description: 'O\'zingizning bo\'lajak dasturchi portfoliongiz uchun ta\'sirchan va professional <h1> bosh sarlavhasi loyihasini yarating.',
      requirements: ['Professional matn', 'Toza HTML'],
      starterCode: '<!-- Shaxsiy Portfolio Bosh Sarlavhasi -->\n',
      rubric: ['Ijodkorlik va toza sintaksis (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<h1>', '</h1>'],
        minCharacters: 20,
        guidance: 'Ismingiz va kasbingizni h1 da ifodalang.'
      },
      xpReward: 100
    }
  ],
  criteriaToProceed: [
    'h1 tegining barcha belgilarini to\'liq tushunish',
    'Yopuvchi tegda slash bo\'lishini bilish',
    'Sinf ishi mashqlarini 100% bajarish'
  ],
  resources: [
    {
      title: 'MDN Web Docs: Heading Elements',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements',
      type: 'doc',
      description: 'Mozilla hujjatlarida h1 elementi spetsifikatsiyasi.'
    }
  ],
  conclusion: {
    whatLearnedToday: [
      'h1 Heading 1 — sahifaning eng katta bosh sarlavhasi ekanini',
      '<, h1, >, matn va </h1> belgilarining vazifasini',
      'Har bir sahifada faqat bitta <h1> bo\'lishi shartligini'
    ],
    functionsMastered: ['<h1>Bosh Sarlavha</h1>'],
    codeSkillsAcquired: ['Birinchi HTML tegini mustaqil va toza yozish'],
    nextLessonPreview: '7-Darsda 2-darajali bo\'lim sarlavhasi — <h2> elementi bilan tanishamiz va uni <h1> bilan solishtiramiz!',
    nextLessonId: 'html-text-h2'
  }
};

// ==========================================
// 7-DARS: <h2> ELEMENTI
// ==========================================
export const lessonHtml07: Lesson = {
  id: 'html-text-h2',
  title: '7-Dars: h2 Elementi — Bo\'lim Sarlavhasi',
  slug: 'html-text-h2',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '2-Modul: Sarlavhalar Ierarxiyasi (h1-h6)',
  summary: "2-darajali bo'lim sarlavhasi — <h2> elementi. h1 dan farqi, qayerda ishlatilishi, bir nechta ishlatish mumkinligi va 6 ta sinf ishi.",
  learningObjectives: [
    "h2 elementi nima va u qanday vazifani bajarishini o'rganish",
    "h2 ning h1 dan farqini (hajmi va ishlatilish soni) anglash",
    "h1 va h2 ni birgalikda to'g'ri ierarxiyada qo'llay olish"
  ],
  todayWeLearn: {
    lessonTitle: '7-Dars: h2 Elementi',
    goal: "Bo'limlar va modullar sarlavhasi bo'lgan <h2> elementini to'liq o'rganish va uni <h1> bilan bog'lash.",
    concepts: [
      'h2 nima?',
      'h1 bilan farqi nima?',
      'Nega h2 bir nechta bo\'lishi mumkin?',
      'Brauzerda qanday ko\'rinadi?'
    ],
    functionsAndKeywords: ['<h2>', 'Heading 2', 'Section Title', 'Hierarchy'],
    whatYouCanDoAtEnd: [
      'Sahifadagi katta bo\'limlarga <h2> sarlavhalari qo\'ya olasiz',
      'h1 ostiga h2 larni to\'g\'ri joylashtirasiz'
    ],
    prerequisitesOrConnection: "6-darsdagi <h1> bilimlari asosida endi <h2> ga o'tamiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<h2> — bu 'Heading 2' (2-darajali sarlavha) elementi. U sahifadagi asosiy bo'limlar, bloklar yoki fasllarning sarlavhasidir.",
    whyNeeded: "Agar saytda faqat bitta h1 bo'lsa, qolgan bo'limlarni (masalan: 'Biz haqimizda', 'Bizning Xizmatlar', 'Aloqa') qanday ajratamiz? Aynan <h2> orqali! Sahifada bir nechta <h2> bo'lishi mumkin.",
    whereUsed: "Har bir katta blok yoki bo'limning boshida.",
    problemSolved: "Katta sahifani alohida mavzuli bo'limlarga ajratib, o'quvchiga yo'nalish beradi.",
    realWorldAnalogy: "Kitobning umumiy nomi — <h1>. Kitob ichidagi 1-bob, 2-bob, 3-bob nomlari — bu <h2>. Kitob nomi 1 ta, lekin boblari bir nechta bo'ladi!",
    keyTerminology: [
      { english: 'h2', uzbek: '2-darajali sarlavha', definition: 'Sahifa bo\'limlari va boblari sarlavhasi' },
      { english: 'Hierarchy', uzbek: 'Ierarxiya / Bosqichma-bosqichlik', definition: 'Kattadan kichikka qarab tartiblanish' }
    ]
  },
  theoryMarkdown: `
# 7-Dars: h2 Elementi — Bo'lim Sarlavhasi

Oldingi darsda biz sahifaning bosh sarlavhasi bo'lgan **<h1>** ni o'rgandik.
Endi navbat 2-darajali sarlavha — **<h2>** ga!

---

## 1. Bugun nimani o'rganamiz?
- **h2 nima?**
- **h1 bilan qanday farqi bor?**
- **Bitta sahifada nechta h2 ishlatish mumkin?**
- **Brauzerda qanday ko'rinadi?**

---

## 2. Nazariy tushuntirish
**h2** — ingliz tilidagi **"Heading 2"** (2-darajali sarlavha) so'zining qisqartmasidir.

Agar **<h1>** kitobning butun nomi bo'lsa, **<h2>** shu kitob ichidagi **boblarning (bob 1, bob 2, bob 3)** nomidir.
Masalan, sizning shaxsiy sahifangiz bo'lsa:
- Bosh sarlavha: **<h1>Mening Shaxsiy Saytim</h1>** (faqat 1 ta!)
- Bo'limlar: 
  - **<h2>Men haqimda</h2>**
  - **<h2>Mening Ko'nikmalarim</h2>**
  - **<h2>Men bilan bog'lanish</h2>**

Ko'rib turganingizdek, **<h2> lardan bitta sahifada istalgancha (2 ta, 5 ta, 10 ta) foydalanish mumkin!**

---

## 3. Kod namunasi
\`\`\`html
<h2>Biz Haqimizda</h2>
\`\`\`

Yoki <h1> bilan birgalikda:
\`\`\`html
<h1>MYTECH ACADEMY</h1>
<h2>Frontend Kursi</h2>
<h2>Backend Kursi</h2>
\`\`\`

---

## 4. Kodni belgilarigacha tushuntirish
- **\`<h2>\`** — Ochuvchi 2-darajali sarlavha tegi.
- **\`Biz Haqimizda\`** — Bo'lim nomi (kontent).
- **\`</h2>\`** — Yopuvchi teg. Slash (\`/\`) bilan yopiladi.

### h1 va h2 farqlari:
| Xususiyat | <h1> | <h2> |
| :--- | :--- | :--- |
| **Ma'nosi** | Bosh sarlavha | Bo'lim sarlavhasi |
| **Shrift hajmi** | Eng katta (32px) | Biroz kichikroq (24px) |
| **Sahifadagi soni**| Faqat 1 ta | Istalgancha |

---

## 5. Brauzerdagi natija
Brauzer \`<h2>\` matnini:
- <h1> dan biroz kichikroq, lekin oddiy matndan ancha katta va qalin qilib ko'rsatadi.
- Alohida yangi qatordan joylashtiradi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<h1>MYTECH ACADEMY</h1>\n<h2>Frontend Kursi</h2>',
    explanation: 'h1 va h2 ning to\'g\'ri ierarxik qo\'llanilishi.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<h1>MYTECH ACADEMY</h1>\n<h2>Frontend Kursi</h2>',
    title: 'h1 va h2 Ierarxiyasi Tahlili',
    overview: '1-qatorda bosh sarlavha, 2-qatorda bo\'lim sarlavhasi joylashgan.',
    lines: [
      {
        lineNumber: 1,
        code: '<h1>MYTECH ACADEMY</h1>',
        explanation: 'Saytning bosh sarlavhasi — 1-darajali eng muhim nom.',
        tokens: [
          { token: '<h1>', name: 'Bosh sarlavha ochilishi', meaning: 'Eng katta sarlavha', role: 'Sahifa mavzusini belgilaydi', ruleOrBestPractice: 'Faqat 1 ta bo\'ladi.' },
          { token: '</h1>', name: 'Bosh sarlavha yopilishi', meaning: 'Blok tugadi', role: 'Keyingi bo\'limga yo\'l beradi', ruleOrBestPractice: 'Yopilish shart.' }
        ]
      },
      {
        lineNumber: 2,
        code: '<h2>Frontend Kursi</h2>',
        explanation: 'Sayt ichidagi 1-bo\'lim sarlavhasi — 2-darajali sarlavha.',
        tokens: [
          { token: '<h2>', name: 'Bo\'lim sarlavhasi ochilishi', meaning: '2-darajali sarlavha', role: 'Bo\'limni nomlaydi', ruleOrBestPractice: 'h1 dan keyin keladi.' },
          { token: '</h2>', name: 'Bo\'lim sarlavhasi yopilishi', meaning: 'h2 yakunlandi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: {
      browserOutput: 'MYTECH ACADEMY\nFrontend Kursi',
      whatHappensInternally: 'Brauzer h1 ni katta shriftda chizadi, yangi qatordan h2 ni biroz kichikroq qalin shriftda joylashtiradi.'
    }
  },
  quiz: [
    {
      id: 'q-html-07-1',
      question: 'h2 tegi asosan nima uchun ishlatiladi?',
      options: [
        'Sahifaning alohida bo\'limlari va boblari sarlavhasi uchun',
        'Faqat sahifaning eng pastki qismi uchun',
        'Rasmlarni qidirish uchun',
        'Faylni saqlash uchun'
      ],
      correctIndex: 0,
      explanation: 'h2 — 2-darajali bo\'limlar sarlavhasini ifodalaydi.'
    },
    {
      id: 'q-html-07-2',
      question: 'Bitta sahifada nechta <h2> tegi ishlatish mumkin?',
      options: [
        'Istalgancha (bo\'limlar soniga qarab 2 ta, 5 ta yoki undan ko\'p)',
        'Faqat bitta',
        'Hech qachon ishlatib bo\'lmaydi',
        'Faqat 100 ta'
      ],
      correctIndex: 0,
      explanation: 'h1 faqat 1 ta bo\'ladi, lekin h2 lardan istalgancha foydalanish mumkin.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-07-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy h2 sarlavhasi',
      instruction: '<h2>Biz Haqimizda</h2> kodini yozing.',
      initialCode: '',
      hint: '<h2>Biz Haqimizda</h2>',
      solutionCode: '<h2>Biz Haqimizda</h2>',
      solutionExplanation: 'Standart h2 sintaksisi.',
      testValidation: {
        requiredSnippet: '<h2>Biz Haqimizda</h2>',
        message: 'Kodingizda "<h2>Biz Haqimizda</h2>" yozilgan bo\'lishi shart.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-07-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Aloqa bo\'limi',
      instruction: '<h2>Bog\'lanish</h2> elementini hosil qiling.',
      initialCode: '<h2></h2>',
      hint: '<h2>Bog\'lanish</h2>',
      solutionCode: '<h2>Bog\'lanish</h2>',
      solutionExplanation: 'Teg ichiga to\'g\'ri matn kiritish.',
      testValidation: {
        requiredSnippet: '<h2>Bog\'lanish</h2>',
        message: 'Kodingizda "<h2>Bog\'lanish</h2>" bo\'lishi kerak.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-07-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: h2 yopilishini tuzatish',
      instruction: 'Quyidagi xato kodni to\'g\'rilang: <h2>Xizmatlarimiz</h1 >',
      initialCode: '<h2>Xizmatlarimiz</h1>',
      hint: 'Ochilgan h2 albatta </h2> bilan yopilishi shart',
      solutionCode: '<h2>Xizmatlarimiz</h2>',
      solutionExplanation: 'Teg qanday ochilsa, xuddi shunday nom bilan yopiladi.',
      testValidation: {
        requiredSnippet: '</h2>',
        message: 'Yopuvchi teg </h2> bo\'lishi shart.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-07-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Ikkita h2 ketma-ket',
      instruction: 'Ikkita alohida h2 sarlavhasi yozing: "1-Bo\'lim" va "2-Bo\'lim".',
      initialCode: '',
      hint: '<h2>1-Bo\'lim</h2>\n<h2>2-Bo\'lim</h2>',
      solutionCode: '<h2>1-Bo\'lim</h2>\n<h2>2-Bo\'lim</h2>',
      solutionExplanation: 'Sahifada bir nechta h2 bo\'lishi mumkinligini amalda ko\'rish.',
      testValidation: {
        requiredSnippet: '<h2>2-Bo\'lim</h2>',
        message: 'Ikkala h2 tegi ham to\'g\'ri yozilgan bo\'lsin.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-07-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: h1 va h2 birgalikda',
      instruction: 'Birinchi qatorga <h1>Mening Blogim</h1>, ikkinchi qatorga esa <h2>Bugungi Mavzu</h2> deb yozing.',
      initialCode: '',
      hint: '<h1>Mening Blogim</h1>\n<h2>Bugungi Mavzu</h2>',
      solutionCode: '<h1>Mening Blogim</h1>\n<h2>Bugungi Mavzu</h2>',
      solutionExplanation: 'Bosh sarlavha va bo\'lim sarlavhasi ierarxiyasi.',
      testValidation: {
        requiredSnippet: '<h1>Mening Blogim</h1>',
        message: 'Kodingizda <h1> va <h2> to\'g\'ri tartibda bo\'lsin.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-07-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: To\'liq Kurslar Sahifasi Sarlavhalari',
      instruction: '1 ta bosh sarlavha <h1>IT Kurslari</h1> va uning ostida 2 ta bo\'lim sarlavhasi: <h2>Veb Dasturlash</h2> va <h2>Grafik Dizayn</h2> yozing.',
      initialCode: '',
      hint: '1 ta h1 va 2 ta h2',
      solutionCode: '<h1>IT Kurslari</h1>\n<h2>Veb Dasturlash</h2>\n<h2>Grafik Dizayn</h2>',
      solutionExplanation: 'Professional ierarxik struktura.',
      testValidation: {
        requiredSnippet: '<h2>Grafik Dizayn</h2>',
        message: 'Barcha sarlavhalar to\'g\'ri yozilishi shart!'
      },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-07-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: Shaxsiy veb-saytingiz bo\'limlari',
      description: 'Bosh sarlavha <h1> bilan ismingizni yozing, va 3 ta <h2> orqali "Haqimda", "Loyihalarim" va "Aloqa" bo\'limlarini shakllantiring.',
      requirements: ['1 ta h1', '3 ta h2'],
      starterCode: '<!-- Shaxsiy sayt bo\'limlari -->\n',
      rubric: ['Ierarxiyaning to\'g\'riligi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<h1>', '<h2>', '</h2>'],
        minCharacters: 30,
        guidance: '1 ta h1 va 3 ta h2 yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-07-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: h1 va h2 taqqoslashi',
      description: 'h1 va h2 o\'rtasidagi 3 ta asosiy farqni yozib tushuntiring.',
      requirements: ['3 ta farq'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['h1', 'h2'],
        minCharacters: 30,
        guidance: 'Hajmi, roli va soni bo\'yicha farqlarini ko\'rsating.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-07-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Do\'kon bo\'limlari',
      description: 'Online kiyim do\'koni uchun <h1>Kiyimlar Do\'koni</h1> va 2 ta h2 ("Erkaklar kiyimi", "Ayollar kiyimi") tuzing.',
      requirements: ['h1 va 2 ta h2'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<h2>'],
        minCharacters: 30,
        guidance: 'Do\'kon bo\'limlarini yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-07-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Wikipedia maqolasi tuzilishi',
      description: 'Wikipedia saytidagi istalgan maqolaga kiring. Bosh mavzu (h1) va uning ichidagi qismlar (h2) qanday tuzilganini ko\'rib, shunga o\'xshash struktura yozing.',
      requirements: ['Real maqola strukturasi'],
      starterCode: '',
      rubric: ['Tahlil va toza kod (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<h1>', '<h2>'],
        minCharacters: 40,
        guidance: 'Wikipedia andazasida yozing.'
      },
      xpReward: 60
    },
    {
      id: 'hw-html-07-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Restoran Menyu Sarlavhalari',
      description: 'Restoran uchun <h1>Oshxona Menyusi</h1> bosh sarlavhasi va 3 ta h2: "Taomlar", "Ichimliklar", "Shirinliklar" sarlavhalarini to\'liq tartibda yozing.',
      requirements: ['1 ta h1', '3 ta h2', 'Toza kod'],
      starterCode: '<!-- Restoran Menyu Sarlavhalari -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<h1>', '<h2>'],
        minCharacters: 50,
        guidance: 'To\'liq menyu sarlavhalari karkasini tuzing.'
      },
      xpReward: 100
    }
  ],
  criteriaToProceed: [
    'h2 ning h1 dan farqini aniq bilish',
    'Ierarxiyani to\'g\'ri qo\'llay olish',
    'Mashqlarni to\'liq topshirish'
  ],
  resources: [
    {
      title: 'W3Schools: HTML Headings',
      url: 'https://www.w3schools.com/html/html_headings.asp',
      type: 'tutorial',
      description: 'HTML sarlavhalari bo\'yicha amaliy mashg\'ulotlar.'
    }
  ],
  conclusion: {
    whatLearnedToday: [
      'h2 2-darajali bo\'lim sarlavhasi ekanini',
      'h2 sahifada bir nechta bo\'lishi mumkinligini',
      'h1 va h2 birgalikda ierarxik tartib hosil qilishini'
    ],
    functionsMastered: ['<h2>Bo\'lim Sarlavhasi</h2>'],
    codeSkillsAcquired: ['Ko\'p bo\'limli sahifalar sarlavhasini tuzish'],
    nextLessonPreview: '8-Darsda 3-darajali quyi sarlavha — <h3> elementini o\'rganamiz va ierarxiyani kengaytiramiz!',
    nextLessonId: 'html-text-h3'
  }
};

// ==========================================
// 8-DARS: <h3> ELEMENTI
// ==========================================
export const lessonHtml08: Lesson = {
  id: 'html-text-h3',
  title: '8-Dars: h3 Elementi — Quyi Sarlavha',
  slug: 'html-text-h3',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '2-Modul: Sarlavhalar Ierarxiyasi (h1-h6)',
  summary: "3-darajali sarlavha — <h3> elementi. h2 ichidagi kichik mavzular va kartalar sarlavhasi. h1, h2, h3 zanjiri.",
  learningObjectives: [
    "h3 elementining o'rni va vazifasini o'rganish",
    "3-bosqichli sarlavhalar zanjirini (h1 -> h2 -> h3) to'g'ri qurish",
    "Faqat o'rgatilgan teglardan (h1, h2, h3) foydalanib mashqlarni bajarish"
  ],
  todayWeLearn: {
    lessonTitle: '8-Dars: h3 Elementi',
    goal: "h2 bo'limlari ichidagi kichik mavzular va kartalar sarlavhasi bo'lgan <h3> ni o'rganish.",
    concepts: ['h3 nima?', 'h2 dan farqi nima?', 'Qayerda ishlatiladi?', 'Brauzerda qanday ko\'rinadi?'],
    functionsAndKeywords: ['<h3>', 'Heading 3', 'Subsection Title'],
    whatYouCanDoAtEnd: ['Bo\'limlar ichidagi kichik mavzularga <h3> qo\'ya olasiz', '3 darajali tartibni saqlay olasiz'],
    prerequisitesOrConnection: "6 va 7-darslardagi h1 va h2 bilimlari davomi.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<h3> — bu 'Heading 3' (3-darajali sarlavha) elementi. U <h2> bo'limlarining ichidagi kichik mavzular, kartalar yoki xizmat bandlarini belgilaydi.",
    whyNeeded: "Har bir bo'lim (h2) ichida yana bir nechta kichik mavzular bo'lishi mumkin. Ularni ajratish uchun <h3> ishlatiladi.",
    whereUsed: "Kurslar kartalari, mahsulotlar nomlari, blogdagi kichik mavzularda.",
    problemSolved: "Murakkab mavzularni yanada maydaroq va o'qishga qulay qismlarga bo'lib beradi.",
    realWorldAnalogy: "Kitob (h1) -> Bob (h2) -> Paragraf/Mavzu nomi (h3). Masalan: 'Matematika kitobi' -> '1-Bob: Geometriya' -> '1.1-mavzu: Uchburchaklar'.",
    keyTerminology: [
      { english: 'h3', uzbek: '3-darajali sarlavha', definition: 'h2 ichidagi quyi mavzular sarlavhasi' }
    ]
  },
  theoryMarkdown: `
# 8-Dars: h3 Elementi — Quyi Sarlavha

Biz allaqachon **<h1>** (Bosh sarlavha) va **<h2>** (Bo'lim sarlavhasi) ni bilamiz.
Endi ularning davomchisi bo'lgan **<h3>** bilan tanishamiz!

---

## 1. Bugun nimani o'rganamiz?
- **h3 nima?**
- **Nima uchun kerak?**
- **Qayerda ishlatiladi?**
- **Brauzerda qanday ko'rinadi?**

---

## 2. Nazariy tushuntirish
**h3** — **"Heading 3"** (3-darajali sarlavha) dir.
U har doim **<h2>** ning ichki kichik mavzulari uchun xizmat qiladi.

Tasavvur qiling:
- **<h1>MYTECH ACADEMY</h1>** (Sayt nomi)
  - **<h2>Frontend Yo'nalishi</h2>** (Katta bo'lim)
    - **<h3>HTML Darslari</h3>** (Kichik kurs)
    - **<h3>CSS Darslari</h3>** (Kichik kurs)
    - **<h3>JavaScript Darslari</h3>** (Kichik kurs)

Ko'rib turganingizdek, h3 bo'lim ichidagi alohida yo'nalishlar va kartalar uchun juda qulay!

---

## 3. Kod namunasi
\`\`\`html
<h3>HTML Darslari</h3>
\`\`\`

---

## 4. Belgilar tahlili
- **\`<h3>\`** — Ochuvchi 3-darajali sarlavha tegi.
- **\`HTML Darslari\`** — Kontent matni.
- **\`</h3>\`** — Yopuvchi teg. Slash (\`/\`) bilan yopiladi.

---

## 5. Brauzerdagi natija
Brauzer \`<h3>\` ni:
- \`<h2>\` dan kichikroq (taxminan 19 piksel), lekin baribir qalin (bold) va ajralib turadigan qilib chizadi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<h2>Frontend Yo\'nalishi</h2>\n<h3>HTML Darslari</h3>\n<h3>CSS Darslari</h3>',
    explanation: 'h2 va h3 ning o\'zaro munosabati.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<h2>Frontend</h2>\n<h3>HTML Darslari</h3>',
    title: 'h2 va h3 Qatorma-Qator Tahlili',
    overview: 'Bo\'lim va quyi sarlavha juftligi.',
    lines: [
      {
        lineNumber: 1,
        code: '<h2>Frontend</h2>',
        explanation: 'Katta bo\'lim sarlavhasi.',
        tokens: [{ token: '<h2>', name: 'Bo\'lim tegi', meaning: '2-darajali sarlavha', role: 'Bo\'lim ochadi', ruleOrBestPractice: 'h1 ostida bo\'ladi.' }]
      },
      {
        lineNumber: 2,
        code: '<h3>HTML Darslari</h3>',
        explanation: 'Bo\'lim ichidagi quyi mavzu sarlavhasi.',
        tokens: [{ token: '<h3>', name: 'Quyi sarlavha tegi', meaning: '3-darajali sarlavha', role: 'Kichik mavzuni bildiradi', ruleOrBestPractice: 'h2 ostida bo\'ladi.' }]
      }
    ],
    executionResult: {
      browserOutput: 'Frontend\nHTML Darslari',
      whatHappensInternally: 'Brauzer 1-qatorda h2 (24px bold), 2-qatorda h3 (19px bold) chizadi.'
    }
  },
  quiz: [
    {
      id: 'q-html-08-1',
      question: 'h3 elementi qaysi darajadagi sarlavhadir?',
      options: ['3-darajali sarlavha (Heading 3)', 'Eng katta bosh sarlavha', 'Paragraf matni', 'Fayl nomi'],
      correctIndex: 0,
      explanation: 'h3 — Heading 3 (3-darajali sarlavha) dir.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-08-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy h3 sarlavhasi',
      instruction: '<h3>HTML Asoslari</h3> kodini yozing.',
      initialCode: '',
      hint: '<h3>HTML Asoslari</h3>',
      solutionCode: '<h3>HTML Asoslari</h3>',
      solutionExplanation: 'Toza h3 sintaksisi.',
      testValidation: { requiredSnippet: '<h3>HTML Asoslari</h3>', message: 'Kodingizda "<h3>HTML Asoslari</h3>" bo\'lishi kerak.' },
      xpReward: 20
    },
    {
      id: 'cw-html-08-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: CSS sarlavhasi',
      instruction: '<h3>CSS Sirlari</h3> elementini e\'lon qiling.',
      initialCode: '<h3></h3>',
      hint: '<h3>CSS Sirlari</h3>',
      solutionCode: '<h3>CSS Sirlari</h3>',
      solutionExplanation: 'h3 matni.',
      testValidation: { requiredSnippet: '<h3>CSS Sirlari</h3>', message: 'Kodingizda "<h3>CSS Sirlari</h3>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-08-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Teg yopilishini to\'g\'rilash',
      instruction: '<h3>JavaScript</h3> kodida yopuvchi tegni to\'g\'ri yozing.',
      initialCode: '<h3>JavaScript</h2>',
      hint: 'Ochilgan h3 albatta </h3> bilan yopiladi',
      solutionCode: '<h3>JavaScript</h3>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</h3>', message: 'Yopuvchi teg </h3> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-08-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Ikkita h3 ketma-ket',
      instruction: 'Ikkita h3 yozing: "1-Dars" va "2-Dars".',
      initialCode: '',
      hint: '<h3>1-Dars</h3>\n<h3>2-Dars</h3>',
      solutionCode: '<h3>1-Dars</h3>\n<h3>2-Dars</h3>',
      solutionExplanation: 'Bir nechta h3 qo\'llash.',
      testValidation: { requiredSnippet: '<h3>2-Dars</h3>', message: 'Ikkala h3 ham to\'g\'ri yozilsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-08-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: h2 ostida h3',
      instruction: '<h2>Dasturlash</h2> va uning ostida <h3>Python</h3> yozing.',
      initialCode: '',
      hint: '<h2>Dasturlash</h2>\n<h3>Python</h3>',
      solutionCode: '<h2>Dasturlash</h2>\n<h3>Python</h3>',
      solutionExplanation: 'Ierarxik zanjir.',
      testValidation: { requiredSnippet: '<h3>Python</h3>', message: 'h2 ostida h3 to\'g\'ri yozilsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-08-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: 3 Bosqichli Zanjir (h1, h2, h3)',
      instruction: '<h1>Akademiya</h1>, uning ostida <h2>Frontend</h2>, uning ostida esa <h3>HTML</h3> yozing.',
      initialCode: '',
      hint: 'h1, h2, h3 ketma-ket',
      solutionCode: '<h1>Akademiya</h1>\n<h2>Frontend</h2>\n<h3>HTML</h3>',
      solutionExplanation: 'To\'liq 3 bosqichli sarlavhalar piramidasi.',
      testValidation: { requiredSnippet: '<h3>HTML</h3>', message: 'h1, h2 va h3 to\'liq to\'g\'ri yozilsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-08-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 bosqichli piramida',
      description: 'O\'zingiz yoqtirgan mavzuda h1, h2 va h3 dan iborat to\'liq zanjir tuzing.',
      requirements: ['h1, h2, h3'],
      starterCode: '',
      rubric: ['Ierarxiya to\'g\'riligi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<h2>', '<h3>'], minCharacters: 30, guidance: 'h1, h2, h3 ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-08-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Kitob mundarijasi',
      description: 'Kitob nomi (h1), 1-Bob (h2) va uning 2 ta mavzusi (h3) ni yozing.',
      requirements: ['1 ta h1', '1 ta h2', '2 ta h3'],
      starterCode: '',
      rubric: ['Mundarija tuzilishi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h3>'], minCharacters: 35, guidance: 'h1, h2 va 2 ta h3.' },
      xpReward: 40
    },
    {
      id: 'hw-html-08-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Hajmlar taqqoslashi',
      description: 'h1, h2 va h3 shrift hajmlari qanday kamayib borishini izohlang.',
      requirements: ['Shrift hajmi tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['h1'], minCharacters: 25, guidance: 'Kattadan kichikka qarab borishini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-08-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Texnika do\'koni mahsulotlari',
      description: '<h1>Smartfonlar</h1> -> <h2>Apple</h2> -> <h3>iPhone 15</h3> ko\'rinishidagi tuzilmani shakllantiring.',
      requirements: ['Real mahsulot zanjiri'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h3>'], minCharacters: 30, guidance: 'Telefonlar zanjirini tuzing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-08-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: To\'liq Kurs Dasturi Strukturasi',
      description: '1 ta h1, 2 ta h2 va har bir h2 ostida 2 tadan h3 (jami 4 ta h3) bo\'lgan to\'liq o\'quv dasturi sarlavhalarini yarating.',
      requirements: ['1 ta h1', '2 ta h2', '4 ta h3'],
      starterCode: '<!-- Kurs Dasturi Sarlavhalari -->\n',
      rubric: ['Mukammal piramida (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<h2>', '<h3>'], minCharacters: 60, guidance: 'To\'liq piramida shakllantiring.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['h3 ning o\'rnini bilish', '3 bosqichli zanjirni to\'g\'ri yozish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: h1 to h6', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements', type: 'doc', description: 'MDN sarlavhalar spetsifikatsiyasi.' }],
  conclusion: {
    whatLearnedToday: ['h3 3-darajali quyi sarlavha ekanini', 'h1, h2 va h3 zanjirini to\'g\'ri tuzishni'],
    functionsMastered: ['<h3>Quyi Sarlavha</h3>'],
    codeSkillsAcquired: ['3 darajali sarlavhalar ierarxiyasi'],
    nextLessonPreview: '9-Darsda 4-darajali sarlavha — <h4> elementi bilan tanishamiz!',
    nextLessonId: 'html-text-h4'
  }
};

// ==========================================
// 9-DARS: <h4> ELEMENTI
// ==========================================
export const lessonHtml09: Lesson = {
  id: 'html-text-h4',
  title: '9-Dars: h4 Elementi — 4-Darajali Ichki Sarlavha',
  slug: 'html-text-h4',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '2-Modul: Sarlavhalar Ierarxiyasi (h1-h6)',
  summary: "4-darajali sarlavha — <h4> elementi. Katta loyihalar, texnik qo'llanmalar va chuqur bloklar uchun 4-bosqichli ierarxiya.",
  learningObjectives: ['h4 elementi nima va qachon ishlatilishini bilish', 'h1 dan h4 gacha bo\'lgan zanjirni to\'g\'ri yozish'],
  todayWeLearn: {
    lessonTitle: '9-Dars: h4 Elementi',
    goal: "4-darajali sarlavha <h4> elementini o'rganish va uni avvalgi sarlavhalar bilan bog'lash.",
    concepts: ['h4 nima?', 'Qachon ishlatiladi?', 'Brauzerda o\'lchami qanday?'],
    functionsAndKeywords: ['<h4>', 'Heading 4'],
    whatYouCanDoAtEnd: ['Murakkab hujjatlarda 4-darajali sarlavha qo\'ya olasiz'],
    prerequisitesOrConnection: "h1, h2, h3 bilimlari davomi.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<h4> — bu 'Heading 4' (4-darajali sarlavha) elementi. U <h3> ichidagi yanada maydaroq bandlar, xususiyatlar yoki parametrlar sarlavhasidir.",
    whyNeeded: "Katta ensiklopediyalar, texnik dokumentatsiyalar yoki murakkab xizmatlarda 4-bosqichli bo'linish kerak bo'lganda ishlatiladi.",
    whereUsed: "Texnik qo'llanmalar, dasturlash hujjatlari va spetsifikatsiyalarda.",
    problemSolved: "Chuqur ierarxiyadagi bandlarni semantik to'g'ri ko'rsatish.",
    realWorldAnalogy: "Kitob (h1) -> Bob (h2) -> Paragraf (h3) -> Kichik band (h4).",
    keyTerminology: [{ english: 'h4', uzbek: '4-darajali sarlavha', definition: 'h3 ichidagi kichik bandlar sarlavhasi' }]
  },
  theoryMarkdown: `
# 9-Dars: h4 Elementi — 4-Darajali Ichki Sarlavha

## 1. Bugun nimani o'rganamiz?
- **h4 nima?**
- **U qachon ishlatiladi?**
- **Brauzerda qanday ko'rinadi?**

## 2. Nazariy tushuntirish
**h4** — 4-darajali sarlavhadir. U oddiy matnga yaqin hajmda (taxminan 16 piksel) bo'ladi, lekin shrift qalin bo'lib, semantik jihatdan sarlavha hisoblanadi.

Masalan:
- **<h1>MYTECH Ensiklopediyasi</h1>**
  - **<h2>Kompyuter Tuzilishi</h2>**
    - **<h3>Xotira Turlari</h3>**
      - **<h4>Tezkor Xotira (RAM)</h4>**
      - **<h4>Doimiy Xotira (ROM)</h4>**

## 3. Kod namunasi
\`\`\`html
<h4>Tezkor Xotira (RAM)</h4>
\`\`\`

## 4. Belgilar tahlili
- \`<h4>\` — Ochuvchi 4-darajali sarlavha.
- \`</h4>\` — Yopuvchi teg (slash bilan).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<h3>Xotira</h3>\n<h4>Tezkor Xotira (RAM)</h4>',
    explanation: 'h3 va h4 ning to\'g\'ri bog\'lanishi.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<h4>Tezkor Xotira (RAM)</h4>',
    title: 'h4 Elementi Tahlili',
    overview: '4-darajali sarlavha sintaksisi.',
    lines: [
      {
        lineNumber: 1,
        code: '<h4>Tezkor Xotira (RAM)</h4>',
        explanation: '4-darajali sarlavha ochiladi va yopiladi.',
        tokens: [
          { token: '<h4>', name: '4-darajali teg', meaning: 'Heading 4', role: 'Ichki band sarlavhasi', ruleOrBestPractice: 'h3 ostida bo\'ladi.' },
          { token: '</h4>', name: 'Yopuvchi teg', meaning: 'Blok tugadi', role: 'Elementni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Tezkor Xotira (RAM)', whatHappensInternally: 'Brauzer 16px qalin shriftda chizadi.' }
  },
  quiz: [
    {
      id: 'q-html-09-1',
      question: 'h4 elementi brauzerda qanday ko\'rinadi?',
      options: ['h3 dan kichikroq, lekin qalin (bold) sarlavha ko\'rinishida', 'Eng katta harflarda', 'Ko\'rinmaydi', 'Faqat qizil rangda'],
      correctIndex: 0,
      explanation: 'h4 h3 dan kichikroq, lekin qalin qilib ko\'rsatiladi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-09-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy h4',
      instruction: '<h4>Ichki Band</h4> kodini yozing.',
      initialCode: '',
      hint: '<h4>Ichki Band</h4>',
      solutionCode: '<h4>Ichki Band</h4>',
      solutionExplanation: 'Standart h4 sintaksisi.',
      testValidation: { requiredSnippet: '<h4>Ichki Band</h4>', message: 'Kodingizda "<h4>Ichki Band</h4>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-09-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: RAM sarlavhasi',
      instruction: '<h4>RAM Xotira</h4> elementini hosil qiling.',
      initialCode: '<h4></h4>',
      hint: '<h4>RAM Xotira</h4>',
      solutionCode: '<h4>RAM Xotira</h4>',
      solutionExplanation: 'h4 matni.',
      testValidation: { requiredSnippet: '<h4>RAM Xotira</h4>', message: 'Kodingizda "<h4>RAM Xotira</h4>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-09-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni tuzatish',
      instruction: '<h4>ROM Xotira</h4> tegi yopilishini to\'g\'rilang.',
      initialCode: '<h4>ROM Xotira</h3>',
      hint: 'Yopuvchi teg </h4> bo\'lishi shart',
      solutionCode: '<h4>ROM Xotira</h4>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</h4>', message: 'Yopuvchi teg </h4> bo\'lishi kerak.' },
      xpReward: 20
    },
    {
      id: 'cw-html-09-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Ikkita h4',
      instruction: 'Ikkita h4 yozing: "1-Band" va "2-Band".',
      initialCode: '',
      hint: '<h4>1-Band</h4>\n<h4>2-Band</h4>',
      solutionCode: '<h4>1-Band</h4>\n<h4>2-Band</h4>',
      solutionExplanation: 'Bir nechta h4.',
      testValidation: { requiredSnippet: '<h4>2-Band</h4>', message: 'Ikkala h4 ham to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-09-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: h3 va h4 bog\'liqligi',
      instruction: '<h3>Xotira</h3> ostida <h4>SSD</h4> deb yozing.',
      initialCode: '',
      hint: '<h3>Xotira</h3>\n<h4>SSD</h4>',
      solutionCode: '<h3>Xotira</h3>\n<h4>SSD</h4>',
      solutionExplanation: 'h3 ostida h4.',
      testValidation: { requiredSnippet: '<h4>SSD</h4>', message: 'h3 va h4 to\'g\'ri bog\'lansin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-09-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: 4 Bosqichli To\'liq Zanjir (h1 dan h4 gacha)',
      instruction: '<h1>Kitob</h1>, <h2>1-Bob</h2>, <h3>1-Mavzu</h3> va <h4>1-Band</h4> ketma-ket yozilsin.',
      initialCode: '',
      hint: 'h1, h2, h3, h4 ketma-ket',
      solutionCode: '<h1>Kitob</h1>\n<h2>1-Bob</h2>\n<h3>1-Mavzu</h3>\n<h4>1-Band</h4>',
      solutionExplanation: '4 bosqichli mukammal piramida.',
      testValidation: { requiredSnippet: '<h4>1-Band</h4>', message: 'h1, h2, h3, h4 to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-09-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 4 bosqichli ierarxiya',
      description: 'h1, h2, h3 va h4 ishtirok etgan bitta mavzuli sarlavhalar ketma-ketligini tuzing.',
      requirements: ['h1, h2, h3, h4'],
      starterCode: '',
      rubric: ['Ierarxiya tozaligi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<h2>', '<h3>', '<h4>'], minCharacters: 40, guidance: 'h1 dan h4 gacha yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-09-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: h4 qachon kerakligi',
      description: 'Oddiy saytlarda nima uchun h4 kam ishlatilishi, faqat katta hujjatlarda zarurligini tushuntiring.',
      requirements: ['h4 zarurligi tahlili'],
      starterCode: '',
      rubric: ['Fikr ravshanligi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['h4'], minCharacters: 30, guidance: 'Chuqur tuzilmalar haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-09-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Kompyuter detallari',
      description: 'Kompyuter detallari bo\'yicha 4 bosqichli sarlavha tuzing.',
      requirements: ['h1 dan h4 gacha'],
      starterCode: '',
      rubric: ['Mantiqiy ketma-ketlik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h4>'], minCharacters: 35, guidance: 'Kompyuter qismlarini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-09-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Qonun hujjati moddalari',
      description: 'Qonun nomi (h1), Bo\'lim (h2), Bob (h3), Modda (h4) tuzilmasini yozib ko\'ring.',
      requirements: ['Hujjat ierarxiyasi'],
      starterCode: '',
      rubric: ['Rasmiy uslub (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h4>'], minCharacters: 40, guidance: 'Qonun tuzilmasini yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-09-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Texnik Dokumentatsiya Shablon loyihasi',
      description: 'Texnik hujjat uchun h1 dan h4 gacha to\'liq sarlavhalar rejasini tuzing.',
      requirements: ['h1, h2, h3, h4'],
      starterCode: '<!-- Texnik Hujjat Sarlavhalari -->\n',
      rubric: ['Mukammal loyiha (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h4>'], minCharacters: 50, guidance: 'To\'liq 4 bosqichli shablon.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['h4 elementini to\'g\'ri qo\'llash', 'Sinf ishlarini bajarish'],
  resources: [{ title: 'MDN: h4', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements', type: 'doc', description: 'h4 dokumentatsiyasi.' }],
  conclusion: {
    whatLearnedToday: ['h4 4-darajali sarlavha ekanini', 'Katta texnik hujjatlarda qo\'llanilishini'],
    functionsMastered: ['<h4>4-Darajali Sarlavha</h4>'],
    codeSkillsAcquired: ['4 bosqichli chuqur ierarxiya'],
    nextLessonPreview: '10-Darsda 5-darajali sarlavha — <h5> elementi bilan tanishamiz!',
    nextLessonId: 'html-text-h5'
  }
};

// ==========================================
// 10-DARS: <h5> ELEMENTI
// ==========================================
export const lessonHtml10: Lesson = {
  id: 'html-text-h5',
  title: '10-Dars: h5 Elementi — 5-Darajali Yordamchi Sarlavha',
  slug: 'html-text-h5',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '2-Modul: Sarlavhalar Ierarxiyasi (h1-h6)',
  summary: "5-darajali sarlavha — <h5> elementi. Juda chuqur me'yoriy hujjatlardagi yordamchi sarlavha va uning o'rni.",
  learningObjectives: ['h5 elementi vazifasini anglash', 'h1 dan h5 gacha bo\'lgan sarlavhalar zanjirini bilish'],
  todayWeLearn: {
    lessonTitle: '10-Dars: h5 Elementi',
    goal: "5-darajali sarlavha <h5> elementining sintaksisi va rolini o'rganish.",
    concepts: ['h5 nima?', 'Qayerda uchraydi?', 'O\'lchami qanday?'],
    functionsAndKeywords: ['<h5>', 'Heading 5'],
    whatYouCanDoAtEnd: ['h5 elementini xatosiz yozasiz', 'Sarlavhalar tartibini buzmaysiz'],
    prerequisitesOrConnection: "h1-h4 darslari davomi.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<h5> — bu 'Heading 5' (5-darajali sarlavha) elementi. Juda chuqur va ilmiy hujjatlardagi 5-bosqichli quyi bandlarni ifodalaydi.",
    whyNeeded: "Ilmiy tadqiqotlar, qomuslar va standartlar hujjatlarida chuqur bo'linish kerak bo'lganda ishlatiladi.",
    whereUsed: "Ilmiy maqolalar, huquqiy kodekslar va murakkab arxivlarda.",
    problemSolved: "Juda chuqur bandlarni semantik tartibda saqlash.",
    realWorldAnalogy: "Kitob -> Bob -> Paragraf -> Band -> Kichik bandcha.",
    keyTerminology: [{ english: 'h5', uzbek: '5-darajali sarlavha', definition: 'Juda chuqur ierarxiyadagi yordamchi sarlavha' }]
  },
  theoryMarkdown: `
# 10-Dars: h5 Elementi — 5-Darajali Yordamchi Sarlavha

## 1. Bugun nimani o'rganamiz?
- **h5 nima?**
- **Qayerda ishlatiladi?**
- **Brauzerda qanday ko'rinadi?**

## 2. Nazariy tushuntirish
**h5** — 5-darajali sarlavhadir. U o'lchami bo'yicha deyarli oddiy matnga teng (taxminan 13-14 piksel), lekin qalin shriftda bo'ladi.
U oddiy kichik saytlarda kamdan-kam ishlatiladi, ammo ilmiy va qonuniy hujjatlarda juda muhim semantik ahamiyatga ega.

## 3. Kod namunasi
\`\`\`html
<h5>Qo'shimcha Izoh Bandi</h5>
\`\`\`

## 4. Belgilar tahlili
- \`<h5>\` — Ochuvchi teg.
- \`</h5>\` — Yopuvchi teg (slash bilan).
  `.trim(),
  codeSnippet: { language: 'html', code: '<h5>Qo\'shimcha Izoh Bandi</h5>', explanation: 'h5 elementining toza sintaksisi.' },
  deepCodeAnalysis: {
    language: 'html',
    code: '<h5>Qo\'shimcha Izoh Bandi</h5>',
    title: 'h5 Elementi Tahlili',
    overview: '5-darajali sarlavha.',
    lines: [{ lineNumber: 1, code: '<h5>Qo\'shimcha Izoh Bandi</h5>', explanation: '5-darajali sarlavha ochiladi va yopiladi.', tokens: [{ token: '<h5>', name: '5-darajali teg', meaning: 'Heading 5', role: 'Quyi sarlavha', ruleOrBestPractice: 'h4 ostida bo\'ladi.' }, { token: '</h5>', name: 'Yopuvchi teg', meaning: 'h5 yakunlandi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }] }],
    executionResult: { browserOutput: 'Qo\'shimcha Izoh Bandi', whatHappensInternally: 'Brauzer 13px qalin shriftda chizadi.' }
  },
  quiz: [
    {
      id: 'q-html-10-1',
      question: 'h5 elementi qaysi darajadagi sarlavhadir?',
      options: ['5-darajali sarlavha (Heading 5)', 'Eng katta sarlavha', 'Paragraf', 'Rasm'],
      correctIndex: 0,
      explanation: 'h5 — Heading 5 (5-darajali sarlavha) dir.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-10-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy h5',
      instruction: '<h5>Eslatma</h5> kodini yozing.',
      initialCode: '',
      hint: '<h5>Eslatma</h5>',
      solutionCode: '<h5>Eslatma</h5>',
      solutionExplanation: 'Standart h5.',
      testValidation: { requiredSnippet: '<h5>Eslatma</h5>', message: 'Kodingizda "<h5>Eslatma</h5>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-10-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Qo\'shimcha band',
      instruction: '<h5>Qo\'shimcha Shart</h5> elementini yarating.',
      initialCode: '<h5></h5>',
      hint: '<h5>Qo\'shimcha Shart</h5>',
      solutionCode: '<h5>Qo\'shimcha Shart</h5>',
      solutionExplanation: 'h5 matni.',
      testValidation: { requiredSnippet: '<h5>Qo\'shimcha Shart</h5>', message: 'Kodingizda "<h5>Qo\'shimcha Shart</h5>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-10-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<h5>Qoida</h5> kodini to\'g\'rilab yoping.',
      initialCode: '<h5>Qoida</h4>',
      hint: 'Yopuvchi teg </h5> bo\'lishi shart',
      solutionCode: '<h5>Qoida</h5>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</h5>', message: 'Yopuvchi teg </h5> bo\'lishi kerak.' },
      xpReward: 20
    },
    {
      id: 'cw-html-10-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Ikkita h5',
      instruction: 'Ikkita h5 yozing: "A-Band" va "B-Band".',
      initialCode: '',
      hint: '<h5>A-Band</h5>\n<h5>B-Band</h5>',
      solutionCode: '<h5>A-Band</h5>\n<h5>B-Band</h5>',
      solutionExplanation: 'Ikkita h5 ketma-ket.',
      testValidation: { requiredSnippet: '<h5>B-Band</h5>', message: 'Ikkala h5 ham to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-10-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: h4 ostida h5',
      instruction: '<h4>Asosiy Shart</h4> ostida <h5>Izoh</h5> yozing.',
      initialCode: '',
      hint: '<h4>Asosiy Shart</h4>\n<h5>Izoh</h5>',
      solutionCode: '<h4>Asosiy Shart</h4>\n<h5>Izoh</h5>',
      solutionExplanation: 'h4 va h5 bog\'lanishi.',
      testValidation: { requiredSnippet: '<h5>Izoh</h5>', message: 'h4 ostida h5 to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-10-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: 5 Bosqichli Zanjir (h1 dan h5 gacha)',
      instruction: 'h1, h2, h3, h4 va h5 ketma-ketlikda to\'liq yozilsin.',
      initialCode: '',
      hint: '<h1>...</h1>\n<h2>...</h2>\n<h3>...</h3>\n<h4>...</h4>\n<h5>...</h5>',
      solutionCode: '<h1>1-Bosqich</h1>\n<h2>2-Bosqich</h2>\n<h3>3-Bosqich</h3>\n<h4>4-Bosqich</h4>\n<h5>5-Bosqich</h5>',
      solutionExplanation: '5 bosqichli to\'liq sarlavha ierarxiyasi.',
      testValidation: { requiredSnippet: '<h5>5-Bosqich</h5>', message: 'h1 dan h5 gacha barchasi to\'g\'ri yozilsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-10-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 5 bosqichli piramida',
      description: 'h1 dan h5 gacha bo\'lgan barcha teglarni qatnashgan holda ilmiy mavzu rejasini tuzing.',
      requirements: ['h1, h2, h3, h4, h5'],
      starterCode: '',
      rubric: ['To\'liq 5 bosqich (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h5>'], minCharacters: 50, guidance: 'h1 dan h5 gacha yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-10-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: h5 shrift hajmi',
      description: 'h5 oddiy matndan qanday farq qilishini izohlang.',
      requirements: ['Qalinlik va semantika farqi'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['h5'], minCharacters: 25, guidance: 'Semantik sarlavha ekanini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-10-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Ensiklopediya bandi',
      description: 'Ensiklopediya uchun 5-darajali sarlavha misolini tuzing.',
      requirements: ['h5 namunasi'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h5>'], minCharacters: 30, guidance: 'h5 ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-10-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Ilmiy maqola ierarxiyasi',
      description: 'Tibbiyot yoki biologiya mavzusida 5 bosqichli taksonomiyani (Olam -> Tip -> Sinf -> Oila -> Tur) h1-h5 orqali ifodalang.',
      requirements: ['Biologik taksonomiya'],
      starterCode: '',
      rubric: ['Mantiqiy aniqlik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h5>'], minCharacters: 40, guidance: '5 ta sarlavha bilan yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-10-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: 5 Bosqichli Ilmiy Loyiha Mundarijasi',
      description: 'Ilmiy maqolaning h1 dan h5 gacha to\'liq mundarija loyihasini yarating.',
      requirements: ['h1, h2, h3, h4, h5'],
      starterCode: '<!-- Ilmiy Maqola Mundarijasi -->\n',
      rubric: ['To\'liqlik va sifat (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h5>'], minCharacters: 60, guidance: 'To\'liq 5 bosqichli karkas.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['h5 sintaksisini bilish', 'Sinf ishlarini bajarish'],
  resources: [{ title: 'MDN: h5', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements', type: 'doc', description: 'h5 spetsifikatsiyasi.' }],
  conclusion: {
    whatLearnedToday: ['h5 5-darajali sarlavha ekanini', '5 bosqichli ierarxiyani qurishni'],
    functionsMastered: ['<h5>5-Darajali Sarlavha</h5>'],
    codeSkillsAcquired: ['Chuqur ilmiy sarlavhalar tuzish'],
    nextLessonPreview: '11-Darsda sarlavhalar oilasining eng so\'nggi a\'zosi — <h6> elementi bilan tanishamiz va butun sarlavhalar ierarxiyasini xulosalaymiz!',
    nextLessonId: 'html-text-h6'
  }
};

// ==========================================
// 11-DARS: <h6> ELEMENTI
// ==========================================
export const lessonHtml11: Lesson = {
  id: 'html-text-h6',
  title: '11-Dars: h6 Elementi — 6-Darajali Eng Quyi Sarlavha',
  slug: 'html-text-h6',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '2-Modul: Sarlavhalar Ierarxiyasi (h1-h6)',
  summary: "HTML sarlavhalar oilasining eng oxirgi va eng kichik a'zosi — <h6> elementi. Nega <h7> yo'q? h1 dan h6 gacha bo'lgan to'liq piramida xulosasi.",
  learningObjectives: [
    "h6 elementi vazifasi va o'lchamini bilish",
    "HTML da faqat h1 dan h6 gacha bo'lishi (h7 yo'qligi) qoidasini anglash",
    "h1 dan h6 gacha bo'lgan barcha sarlavhalarni to'liq solishtira olish"
  ],
  todayWeLearn: {
    lessonTitle: '11-Dars: h6 Elementi',
    goal: "Sarlavhalar oilasining yakuniy elementi bo'lgan <h6> ni o'rganish va h1-h6 sarlavhalar tizimini to'liq xulosalash.",
    concepts: [
      'h6 nima?',
      'Nega <h7> mavjud emas?',
      'h1 dan h6 gacha to\'liq ierarxiya',
      'Brauzerda qanday ko\'rinadi?'
    ],
    functionsAndKeywords: ['<h6>', 'Heading 6', 'Smallest Heading', 'Hierarchy Complete'],
    whatYouCanDoAtEnd: [
      'Barcha 6 ta sarlavhani farqlay olasiz va to\'g\'ri qo\'llaysiz',
      '2-Modul yakuniy imtihoniga to\'liq tayyor bo\'lasiz'
    ],
    prerequisitesOrConnection: "h1 dan h5 gacha bo'lgan barcha darslar xulosasi.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<h6> — bu 'Heading 6' (6-darajali sarlavha) elementi bo'lib, HTML sarlavhalarining eng oxirgi va eng kichik a'zosidir. HTML da <h7> yoki <h8> mavjud emas!",
    whyNeeded: "Sarlavhalar tizimini yakunlovchi eng kichik eslatma va band sarlavhasi sifatida xizmat qiladi.",
    whereUsed: "Saytning eng mayda texnik bo'limlarida, yuridik moddalarning eng quyi bandlarida.",
    problemSolved: "Sarlavhalar ierarxiyasini mantiqiy yakunlash.",
    realWorldAnalogy: "Armiya unvonlariga o'xshaydi: General (h1) dan to Oddiy askar (h6) gacha. Undan pastroq unvon yo'q.",
    keyTerminology: [
      { english: 'h6', uzbek: '6-darajali sarlavha', definition: 'HTML sarlavhalarining eng kichik va eng oxirgi vakili' }
    ]
  },
  theoryMarkdown: `
# 11-Dars: h6 Elementi — 6-Darajali Eng Quyi Sarlavha

Bugun biz HTML sarlavhalar oilasining eng oxirgi va eng kichik a'zosi — **<h6>** bilan tanishamiz!

---

## 1. Bugun nimani o'rganamiz?
- **h6 nima?**
- **Nega HTML da <h7> yo'q?**
- **h1 dan h6 gacha barcha sarlavhalar taqqoslashi**
- **Brauzerda qanday ko'rinadi?**

---

## 2. Nazariy tushuntirish
**h6** — **"Heading 6"** (6-darajali sarlavha) dir.
U HTML tilida mavjud bo'lgan eng kichik sarlavhadir. 
Uning shrift o'lchami hatto oddiy matndan ham kichikroq (taxminan 10-12 piksel) bo'lishi mumkin, lekin u baribir qalin shriftda va sarlavha xususiyatiga ega.

### Muhim qoida:
> HTML da **<h7>** yoki **<h8>** mavjud emas! 
> Butun dunyo standarti bo'yicha sarlavhalar faqat **<h1> dan <h6> gacha** bo'ladi. Agar siz <h7> deb yozsangiz, brauzer uni sarlavha deb tanimaydi va oddiy xom matn deb o'ylaydi!

---

## 3. Kod namunasi
\`\`\`html
<h6>Eng Quyi Sarlavha</h6>
\`\`\`

### h1 dan h6 gacha to'liq piramida:
\`\`\`html
<h1>1-darajali sarlavha (Eng katta)</h1>
<h2>2-darajali sarlavha</h2>
<h3>3-darajali sarlavha</h3>
<h4>4-darajali sarlavha</h4>
<h5>5-darajali sarlavha</h5>
<h6>6-darajali sarlavha (Eng kichik)</h6>
\`\`\`

---

## 4. Belgilar tahlili
- \`<h6>\` — Ochuvchi 6-darajali sarlavha.
- \`</h6>\` — Yopuvchi teg (slash bilan).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<h1>Bosh Sarlavha</h1>\n<h2>Bo\'lim</h2>\n<h3>Quyi Mavzu</h3>\n<h4>Band</h4>\n<h5>Kichik Band</h5>\n<h6>Eng Quyi Eslatma</h6>',
    explanation: 'h1 dan h6 gacha barcha 6 ta sarlavhaning to\'liq oilasi.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<h6>Eng Quyi Eslatma</h6>',
    title: 'h6 Elementi Tahlili',
    overview: '6-darajali eng kichik sarlavha.',
    lines: [
      {
        lineNumber: 1,
        code: '<h6>Eng Quyi Eslatma</h6>',
        explanation: '6-darajali sarlavha ochiladi va yopiladi.',
        tokens: [
          { token: '<h6>', name: '6-darajali teg', meaning: 'Heading 6', role: 'Eng oxirgi sarlavha', ruleOrBestPractice: 'h7 mavjud emas!' },
          { token: '</h6>', name: 'Yopuvchi teg', meaning: 'h6 yakunlandi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Eng Quyi Eslatma', whatHappensInternally: 'Brauzer 11-12px kichik qalin shriftda chizadi.' }
  },
  quiz: [
    {
      id: 'q-html-11-1',
      question: 'HTML da <h7> tegi mavjudmi?',
      options: ['Yo\'q, sarlavhalar faqat h1 dan h6 gacha bo\'ladi', 'Ha, h10 gacha mavjud', 'Faqat maxsus brauzerlarda bor', 'Faqat pullik versiyada bor'],
      correctIndex: 0,
      explanation: 'HTML standartida faqat h1 dan h6 gacha sarlavhalar mavjud. h7 mavjud emas!'
    },
    {
      id: 'q-html-11-2',
      question: 'Sarlavhalar ichida eng kichik o\'lchamdagi sarlavha qaysi biri?',
      options: ['<h6>', '<h1>', '<h3>', '<p>'],
      correctIndex: 0,
      explanation: '<h6> — eng quyi va eng kichik 6-darajali sarlavhadir.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-11-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy h6',
      instruction: '<h6>Kichik Sarlavha</h6> kodini yozing.',
      initialCode: '',
      hint: '<h6>Kichik Sarlavha</h6>',
      solutionCode: '<h6>Kichik Sarlavha</h6>',
      solutionExplanation: 'Standart h6 sintaksisi.',
      testValidation: { requiredSnippet: '<h6>Kichik Sarlavha</h6>', message: 'Kodingizda "<h6>Kichik Sarlavha</h6>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-11-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Eslatma sarlavhasi',
      instruction: '<h6>Mualliflik huquqi eslatmasi</h6> elementini yozing.',
      initialCode: '<h6></h6>',
      hint: '<h6>Mualliflik huquqi eslatmasi</h6>',
      solutionCode: '<h6>Mualliflik huquqi eslatmasi</h6>',
      solutionExplanation: 'h6 matni.',
      testValidation: { requiredSnippet: '<h6>Mualliflik huquqi eslatmasi</h6>', message: 'Kodingizda h6 to\'g\'ri yozilsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-11-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<h6>Oxirgi sarlavha</h6> tegini to\'g\'ri yoping.',
      initialCode: '<h6>Oxirgi sarlavha</h5>',
      hint: 'Yopuvchi teg </h6> bo\'lishi kerak',
      solutionCode: '<h6>Oxirgi sarlavha</h6>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</h6>', message: 'Yopuvchi teg </h6> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-11-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: h5 va h6 juftligi',
      instruction: '<h5>5-daraja</h5> va uning ostida <h6>6-daraja</h6> yozing.',
      initialCode: '',
      hint: '<h5>5-daraja</h5>\n<h6>6-daraja</h6>',
      solutionCode: '<h5>5-daraja</h5>\n<h6>6-daraja</h6>',
      solutionExplanation: 'h5 va h6 bog\'lanishi.',
      testValidation: { requiredSnippet: '<h6>6-daraja</h6>', message: 'h5 va h6 to\'g\'ri yozilsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-11-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: h1 va h6 qarama-qarshiligi',
      instruction: 'Eng katta <h1>Eng Katta</h1> va eng kichik <h6>Eng Kichik</h6> sarlavhalarini birga yozing.',
      initialCode: '',
      hint: '<h1>Eng Katta</h1>\n<h6>Eng Kichik</h6>',
      solutionCode: '<h1>Eng Katta</h1>\n<h6>Eng Kichik</h6>',
      solutionExplanation: 'Piramidaning eng yuqori va eng quyi nuqtasi.',
      testValidation: { requiredSnippet: '<h6>Eng Kichik</h6>', message: 'h1 va h6 to\'g\'ri yozilsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-11-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Barcha 6 ta Sarlavha Piramidasi (h1-h6)',
      instruction: 'h1 dan h6 gacha bo\'lgan barcha 6 ta sarlavhani ketma-ketlikda xatosiz yozing: <h1>1</h1> dan <h6>6</h6> gacha.',
      initialCode: '',
      hint: '<h1>1</h1>\n<h2>2</h2>\n<h3>3</h3>\n<h4>4</h4>\n<h5>5</h5>\n<h6>6</h6>',
      solutionCode: '<h1>1</h1>\n<h2>2</h2>\n<h3>3</h3>\n<h4>4</h4>\n<h5>5</h5>\n<h6>6</h6>',
      solutionExplanation: 'Mukammal 6 bosqichli to\'liq sarlavhalar piramidasi.',
      testValidation: { requiredSnippet: '<h6>6</h6>', message: 'h1 dan h6 gacha barcha 6 ta teg to\'g\'ri yozilishi shart!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-11-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: To\'liq sarlavhalar oilasi',
      description: 'h1 dan h6 gacha bo\'lgan barcha 6 ta elementni o\'z qo\'lingiz bilan yozib, natijasini brauzerda solishtiring.',
      requirements: ['h1, h2, h3, h4, h5, h6'],
      starterCode: '<!-- Barcha 6 ta sarlavha -->\n',
      rubric: ['Barcha 6 ta teg to\'g\'riligi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<h2>', '<h3>', '<h4>', '<h5>', '<h6>'], minCharacters: 50, guidance: 'h1 dan h6 gacha barchasini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-11-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Nega <h7> yo\'qligi tahlili',
      description: 'Nima uchun HTML standarti 6 ta daraja bilan cheklanganini o\'z so\'zlaringiz bilan tushuntiring.',
      requirements: ['h7 yo\'qligi izohi'],
      starterCode: '',
      rubric: ['Tushunish sifati (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['h6'], minCharacters: 30, guidance: '6 ta daraja inson idroki uchun yetarli ekanini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-11-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Sarlavhalar jadvali',
      description: 'h1 dan h6 gacha har birining o\'lchami va rolini taqqoslovchi matnli tahlil tayyorlang.',
      requirements: ['6 ta sarlavha taqqoslashi'],
      starterCode: '',
      rubric: ['To\'liqlik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['h1', 'h6'], minCharacters: 40, guidance: 'Har bir sarlavha hajmini solishtiring.' },
      xpReward: 40
    },
    {
      id: 'hw-html-11-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Gazeta sahifasi ierarxiyasi',
      description: 'Katta gazeta sahifasida qaysi qismlar h1, qaysilari h2, h3, h4, h5 va h6 bo\'lishini belgilab chiqing.',
      requirements: ['Gazeta andazasi'],
      starterCode: '',
      rubric: ['Mantiqiy uyg\'unlik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['h1', 'h6'], minCharacters: 45, guidance: 'Gazetadagi matnlar ierarxiyasini yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-11-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: 2-Modul Yakuniy Loyihasi: Mukammal Sarlavhalar Piramidasi',
      description: 'Biror katta kompaniya yoki universitet uchun h1 dan h6 gacha bo\'lgan barcha sarlavhalarni mantiqan mukammal bog\'lagan holda to\'liq loyiha yozing.',
      requirements: ['Barcha 6 ta sarlavha', 'Mantiqiy bog\'liqlik'],
      starterCode: '<!-- 2-Modul Yakuniy Loyihasi: h1-h6 Piramidasi -->\n',
      rubric: ['Mukammal arxitektura va toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<h2>', '<h3>', '<h4>', '<h5>', '<h6>'], minCharacters: 70, guidance: 'To\'liq 6 bosqichli piramida.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['h1 dan h6 gacha barcha sarlavhalarni to\'liq o\'zlashtirish', 'Sinf ishlarini 100% bajarish'],
  resources: [{ title: 'MDN: HTML Headings Spec', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements', type: 'doc', description: 'MDN sarlavhalar standarti.' }],
  conclusion: {
    whatLearnedToday: [
      '<h6> sarlavhalar oilasining eng kichik a\'zosi ekanini',
      'HTML da <h7> mavjud emasligini',
      'h1 dan h6 gacha barcha 6 ta sarlavha ierarxiyasini'
    ],
    functionsMastered: ['<h1> dan <h6> gacha barcha sarlavhalar'],
    codeSkillsAcquired: ['To\'liq sarlavhalar piramidasini toza yozish'],
    nextLessonPreview: 'Tabriklaymiz! Sarlavhalar to\'liq zabt etildi! Endi 12-Darsda oddiy matn bloki — <p> (paragraf) elementi bilan tanishamiz!',
    nextLessonId: 'html-text-p'
  }
};
