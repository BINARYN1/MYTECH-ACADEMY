import { Lesson, ClassworkTask, HomeworkTask, ModuleExam } from '../../../types';

// ==========================================
// 1-DARS: HTML NIMA?
// ==========================================
export const lessonHtml01: Lesson = {
  id: 'html-01-nima',
  title: '1-Dars: HTML Nima?',
  slug: 'html-01-nima',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '1-Modul: HTML Asoslari va Tuzilishi',
  summary: "HTML nima? U nima uchun dasturlash tili emas, balki belgilash tili hisoblanadi? Boshlang'ich bilimlarni noldan o'rganamiz.",
  learningObjectives: [
    "HTML so'zining to'liq ma'nosi va tushunchasini bilish",
    "HTML nega dasturlash tili emas, balki gipermatnli belgilash tili ekanini anglash",
    "Veb-sahifaning 'skeleti' tushunchasini hayotiy misolda ko'rish",
    "Oddiy xom matn va HTML o'rtasidagi farqni tushunish"
  ],
  todayWeLearn: {
    lessonTitle: '1-Dars: HTML Nima?',
    goal: "HTML tushunchasini mutlaqo yangi boshlagan o'quvchi sifatida to'liq anglab olish va uning mohiyatini tushunish.",
    concepts: [
      'HTML qisqartmasining to\'liq yoyilmasi',
      'Gipermatn (HyperText) nima?',
      'Belgilash tili (Markup Language) nima?',
      'Dasturlash tili bilan farqi'
    ],
    functionsAndKeywords: ['HTML', 'HyperText', 'Markup', 'Tag', 'Browser'],
    whatYouCanDoAtEnd: [
      'HTML nima ekanini istalgan odamga sodda tilda tushuntirib bera olasiz',
      'HTML nima uchun kalkulyator yoki o\'yin mantiqi emas, balki suyak ekanini ajrata olasiz',
      '6 ta boshlang\'ich sinf ishi mashqlarini bajara olasiz'
    ],
    prerequisitesOrConnection: "Hech qanday boshlang'ich bilim talab etilmaydi. Biz IT olamiga birinchi qadamni qo'ymoqdamiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "HTML — bu 'HyperText Markup Language' (Gipermatnli belgilash tili) so'zlarining bosh harflaridan olingan qisqartma. U dasturlash tili emas! Unda formulalar, hisob-kitoblar yoki shartlar bo'lmaydi. U matnga maxsus belgilar (teglar) qo'yish orqali uning qayerda va qanday joylashishini brauzerga ko'rsatib beruvchi tildir.",
    whyNeeded: "Agar HTML bo'lmasa, brauzer (Chrome, Safari) qaysi so'z sarlavha, qaysi biri oddiy matn, qayerda rasm joylashishini bila olmaydi. Barcha ma'lumotlar bitta uzun qora qator bo'lib qoladi.",
    whereUsed: "Internetdagi 100% barcha veb-saytlar — Google, YouTube, Telegram Web, Wikipedia — barchasi HTML asosida ishlaydi.",
    problemSolved: "Kompyuterga inson yozgan matnning ma'nosi va qismlarini (bosh qism, tanasi, sarlavhasi) tushuntirish muammosini hal qiladi.",
    realWorldAnalogy: "Tasavvur qiling, siz yangi uy qurmoqchisiz. G'ishtlar va beton ustunlar — bu HTML (struktura). Uyning bo'yog'i, gulqog'ozi va pardalari — bu CSS (dizayn). Chiroqlar yoqilishi va liftning yurishi — bu JavaScript (harakat). HTML siz uy qurib bo'lmaydi!",
    keyTerminology: [
      { english: 'HTML', uzbek: 'Gipermatnli belgilash tili', definition: 'Veb sahifalarning asosiy karkasini tuzuvchi vosita' },
      { english: 'HyperText', uzbek: 'Gipermatn', definition: 'Boshqa sahifalar va manbalarga ulanish (havola) imkonini beruvchi faol matn' },
      { english: 'Markup', uzbek: 'Belgilash', definition: 'Matn bo\'laklariga maxsus belgilar qo\'yib, ularning rolini aniqlash' }
    ]
  },
  theoryMarkdown: `
# 1-Dars: HTML Nima?

Assalomu alaykum! IT va veb-dasturlash olamiga xush kelibsiz!

## 1. Bugun nimani o'rganamiz?
- HTML nima?
- U nega dasturlash tili emas?
- Gipermatn (HyperText) va Belgilash (Markup) so'zlari nimani anglatadi?
- Brauzer HTML ni qanday qabul qiladi?

## 2. Nazariy tushuntirish
Ko'pchilik odamlar: *"Men HTML dasturlash tilini o'rganyapman"*, deb adashishadi. 
Aslida **HTML dasturlash tili emas**. Nega? 
Chunki dasturlash tillarida (masalan, JavaScript yoki Python) mantiqiy amallar bo'ladi: masalan, "agar foydalanuvchi parolni to'g'ri kiritsa, sahifani och, aks holda xato deb chiqar" yoki "5 ga 10 ni qo'sh".

HTML da esa bunday hisob-kitoblar yo'q. HTML — bu **Belgilash tili (Markup Language)**.
Xuddi kitob o'qiyotganingizda muhim gaplarni qalam yoki rangli marker bilan belgilab ketganingiz kabi, HTML ham kompyuterga matnning qaysi qismi nima ekanligini belgilab beradi.

### Gipermatn (HyperText) nima?
Oddiy qog'oz kitobdagi matnni bosganingizda hech narsa sodir bo'lmaydi. Ammo internetdagi matnda havolalar (linklar) bo'ladi — ustiga bossangiz, darhol boshqa sahifaga sakrab o'tasiz. Mana shu havola orqali bir-biriga bog'langan matn **Gipermatn (HyperText)** deb ataladi.

## 3. Kod namunasi
HTML tili maxsus belgilar — **teglar (tags)** orqali yoziladi.
Eng sodda misol:
\`\`\`html
Salom, dunyo! Bu mening birinchi veb-sahifam.
\`\`\`

## 4. Belgilar mohiyati
Hozircha biz hech qanday murakkab teglarni yozmaymiz. Dastlabki qoidani eslab qoling:
- Veb-sahifa ichiga yozilgan har qanday oddiy matn brauzer tomonidan o'qiladi.
- Ammo unga tartib va chiroyli shakl berish uchun keyingi darslarda maxsus teglardan foydalanamiz.

## 5. Brauzerdagi natija
Ushbu oddiy matn brauzerda ochilganda ekranda toza, oq fonda qora harflar bilan ko'rinadi:
> Salom, dunyo! Bu mening birinchi veb-sahifam.

## 6. Xulosalar
1. HTML — veb-sahifaning poydevori va skeletidir.
2. Dunyodagi har bitta veb-sayt HTML asosida yaratilgan.
3. Biz bosqichma-bosqich, eng kichik qadamlardan boshlab mukammal o'rganamiz!
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: 'Salom, dunyo! Bu mening birinchi veb-sahifam.',
    explanation: 'HTML hujjatidagi eng oddiy boshlang\'ich matn.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: 'Salom, dunyo! Bu mening birinchi veb-sahifam.',
    title: 'HTML Dastlabki Matn Ko\'rinishi',
    overview: 'Ushbu misolda har qanday oddiy matn brauzerda qanday paydo bo\'lishi ko\'rsatilgan.',
    lines: [
      {
        lineNumber: 1,
        code: 'Salom, dunyo! Bu mening birinchi veb-sahifam.',
        explanation: 'Foydalanuvchi brauzer oynasida ko\'radigan birinchi xom matn qatori.',
        tokens: [
          {
            token: 'Salom, dunyo!',
            name: 'Salomlashuv so\'zi',
            meaning: 'Dasturlash olamida qabul qilingan birinchi an\'anaviy matn',
            role: 'Sahifada aks etadi',
            ruleOrBestPractice: 'Matnlar tushunarli va imlo xatolarisiz yozilishi maqsadga muvofiq.'
          }
        ]
      }
    ],
    executionResult: {
      browserOutput: 'Salom, dunyo! Bu mening birinchi veb-sahifam.',
      whatHappensInternally: 'Brauzer fayldagi matnni qatorma-qator o\'qib, ekranda aks ettiradi.'
    }
  },
  teachingBlocks: [
    {
      conceptName: 'HTML Tushunchasi va Gipermatn',
      whatIsIt: 'HTML — bu HyperText Markup Language so\'zlarining qisqartmasi.',
      whyNeeded: 'Veb-saytlarga tartib, struktura va mazmun berish uchun kerak.',
      whereUsed: 'Barcha veb-brauzerlar va internet sahifalarida.',
      syntax: 'Matn yoki <teg>Kontent</teg>',
      codeExample: 'Assalomu alaykum, HTML olami!',
      lineByLineExplanation: [
        { line: 'Assalomu alaykum, HTML olami!', explanation: 'Ekranda to\'g\'ridan-to\'g\'ri ko\'rinadigan matn.' }
      ],
      tokenAnatomy: [
        { token: 'HTML', explanation: 'HyperText Markup Language qisqartmasi.' }
      ],
      executionOutput: 'Assalomu alaykum, HTML olami!'
    }
  ],
  quiz: [
    {
      id: 'q-html-01-1',
      question: 'HTML qisqartmasining to\'liq yoyilmasi qaysi javobda to\'g\'ri ko\'rsatilgan?',
      options: [
        'HyperText Markup Language',
        'High Tech Modern Language',
        'Home Tool Multi Language',
        'Hyper Transfer Markup Level'
      ],
      correctIndex: 0,
      explanation: 'HTML — HyperText Markup Language (Gipermatnli belgilash tili) degan ma\'noni anglatadi.'
    },
    {
      id: 'q-html-01-2',
      question: 'HTML nima uchun dasturlash tili emas, balki belgilash tili hisoblanadi?',
      options: [
        'Chunki unda mantiqiy hisob-kitoblar, shartlar va algoritmlar yo\'q, u faqat struktura beradi',
        'Chunki u juda eski til bo\'lgani uchun',
        'Chunki HTML faqat rasmlarni ko\'rsatish uchun xizmat qiladi',
        'Chunki uni brauzerlar tushunmaydi'
      ],
      correctIndex: 0,
      explanation: 'Dasturlash tillari hisob-kitob va mantiqiy qarorlar qabul qiladi. HTML esa faqat sahifa suyaklarini belgilaydi.'
    },
    {
      id: 'q-html-01-3',
      question: 'Veb sahifaning \'skeleti\' vazifasini qaysi texnologiya bajaradi?',
      options: [
        'HTML',
        'CSS',
        'JavaScript',
        'Python'
      ],
      correctIndex: 0,
      explanation: 'HTML — veb-sahifaning asosiy skeleti va karkasini tashkil qiladi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-01-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Salomlashuv matni',
      instruction: 'Kod oynasiga aynan quyidagi matnni yozing: "Assalomu alaykum, HTML!"',
      initialCode: '',
      hint: 'Hech qanday tegsiz, shunchaki Assalomu alaykum, HTML! matnini kiriting',
      solutionCode: 'Assalomu alaykum, HTML!',
      solutionExplanation: 'HTML da oddiy matn ham brauzerda to\'g\'ridan-to\'g\'ri ko\'rinadi.',
      testValidation: {
        requiredSnippet: 'Assalomu alaykum, HTML!',
        message: 'Kodingizda "Assalomu alaykum, HTML!" yozilgan bo\'lishi shart!'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-01-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Ismingizni tanishtiring',
      instruction: 'O\'z ismingiz bilan birga "Men HTML o\'rganishni boshladim" jumlasini yozing.',
      initialCode: '',
      hint: 'Men HTML o\'rganishni boshladim jumlasini kiriting',
      solutionCode: 'Men HTML o\'rganishni boshladim',
      solutionExplanation: 'Dastlabki matn kiritish mashqi.',
      testValidation: {
        requiredSnippet: 'HTML o\'rganishni boshladim',
        message: 'Kodingizda "HTML o\'rganishni boshladim" jumlasi bo\'lishi lozim.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-01-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Gipermatn so\'zi',
      instruction: '"HTML - bu gipermatnli belgilash tili" jumlasi kiritilsin.',
      initialCode: '',
      hint: 'HTML - bu gipermatnli belgilash tili deb yozing',
      solutionCode: 'HTML - bu gipermatnli belgilash tili',
      solutionExplanation: 'Mavzuni mustahkamlovchi asosiy ta\'rif.',
      testValidation: {
        requiredSnippet: 'gipermatnli belgilash tili',
        message: 'Kodingizda "gipermatnli belgilash tili" iborasi qatnashishi kerak.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-01-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Ikki qatorli xabar',
      instruction: 'Birinchi qatorga "HTML - skelet", ikkinchi qatorga esa "CSS - dizayn" deb yozing.',
      initialCode: '',
      hint: 'Ikki qatorda alohida yozing',
      solutionCode: 'HTML - skelet\nCSS - dizayn',
      solutionExplanation: 'Veb texnologiyalarining rollarini farqlash.',
      testValidation: {
        requiredSnippet: 'HTML - skelet',
        message: 'Kodingizda "HTML - skelet" bo\'lishi zarur.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-01-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Web nima?',
      instruction: '"Dunyodagi barcha veb-saytlar HTML bilan ishlaydi" gapini kiriting.',
      initialCode: '',
      hint: 'Dunyodagi barcha veb-saytlar HTML bilan ishlaydi',
      solutionCode: 'Dunyodagi barcha veb-saytlar HTML bilan ishlaydi',
      solutionExplanation: 'HTML universal standart ekanligini ifodalash.',
      testValidation: {
        requiredSnippet: 'HTML bilan ishlaydi',
        message: 'Kodingizda "HTML bilan ishlaydi" iborasi bo\'lishi kerak.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-01-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: To\'liq deklaratsiya eslatmasi',
      instruction: 'HTML nima ekanini o\'zingiz ifodalab, kamida 3 ta asosiy so\'zni kiriting: "HTML", "brauzer" va "veb-sahifa".',
      initialCode: '',
      hint: 'Ushbu uchta so\'z bitta gapda ishtirok etsin',
      solutionCode: 'HTML brauzer yordamida veb-sahifa strukturasini ko\'rsatadi.',
      solutionExplanation: 'Barcha kalit so\'zlarni birlashtiruvchi tushuncha.',
      testValidation: {
        requiredSnippet: 'HTML',
        message: 'Kodingizda "HTML" so\'zi qatnashishi shart!'
      },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-01-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: O\'zingizning birinchi veb xabaringiz',
      description: 'O\'zingiz haqingizda 2 qatordan iborat qisqa xabar yozing (ismingiz va maqsadingiz).',
      requirements: ['Kamida 2 ta qator', 'HTML so\'zi qatnashgan bo\'lsin'],
      starterCode: '<!-- Bu yerga o\'zingiz haqingizda xabar yozing -->\n',
      rubric: ['Tushunarli matn (50 ball)', 'Talabga moslik (50 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['HTML'],
        minCharacters: 20,
        guidance: 'O\'zingiz haqingizda matn yozing va unda HTML so\'zini ishlating.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-01-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Texnologiyalar taqqoslashi',
      description: 'HTML, CSS va JavaScript rollarini 3 qatorda qisqacha ta\'riflab yozing.',
      requirements: ['HTML roli', 'CSS roli', 'JS roli'],
      starterCode: '',
      rubric: ['Har bir texnologiyaga to\'g\'ri ta\'rif (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['HTML', 'CSS'],
        minCharacters: 30,
        guidance: 'HTML suyak, CSS pardoz ekanligini yozma ifodalang.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-01-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Gipermatn atamasi',
      description: 'Nima uchun matn emas, aynan "gipermatn" deyilishini o\'z so\'zlaringiz bilan bayon eting.',
      requirements: ['Gipermatn tushunchasi izohi'],
      starterCode: '',
      rubric: ['Mazmunning to\'liqligi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['havola'],
        minCharacters: 25,
        guidance: 'Havolalar orqali bog\'lanishini qayd eting.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-01-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Veb-sayt skeleti tahlili',
      description: 'Kundalik hayotda eng ko\'p kiradigan veb-saytingiz (masalan, YouTube yoki Kun.uz) sahifasida qanday elementlar (sarlavha, rasm, tugma) borligini ro\'yxat qilib yozing.',
      requirements: ['Kamida 4 ta element sanab o\'tilsin'],
      starterCode: '',
      rubric: ['Kuzatuvchanlik va to\'g\'ri tahlil (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['sayt'],
        minCharacters: 40,
        guidance: 'Saytdagi ko\'rgan narsalaringizni sanang.'
      },
      xpReward: 60
    },
    {
      id: 'hw-html-01-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: IT kundaligingizning birinchi sahifasi',
      description: 'Kelajakdagi maqsadlaringiz va bugun birinchi HTML darsini o\'rgangach his qilgan taassurotlaringizni yaxlit matn sifatida yozib chiqing.',
      requirements: ['Kamida 50 ta belgi', 'Samimiy va aniq reja'],
      starterCode: '<!-- Mening IT Kundaligim - 1-kun -->\n',
      rubric: ['To\'liq matn va maqsad aniqligi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['HTML'],
        minCharacters: 50,
        guidance: 'Birinchi dars xulosasini to\'liq yozing.'
      },
      xpReward: 100
    }
  ],
  criteriaToProceed: [
    'HTML so\'zining ma\'nosi va rolini tushunish',
    'Bilimni tekshirish testidan kamida 80% natija olish',
    '6 ta sinf ishi mashqini muvaffaqiyatli topshirish'
  ],
  resources: [
    {
      title: 'MDN Web Docs: Introduction to HTML',
      url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML',
      type: 'doc',
      description: 'Mozilla kompaniyasining HTML bo\'yicha rasmiy boshlang\'ich qo\'llanmasi.'
    }
  ],
  conclusion: {
    whatLearnedToday: [
      'HTML HyperText Markup Language so\'zining qisqartmasi ekanini',
      'HTML dasturlash tili emas, balki veb sahifa skeleti ekanini',
      'Oddiy matn va gipermatn o\'rtasidagi farqni'
    ],
    functionsMastered: ['HTML tushunchasi', 'Gipermatn mohiyati'],
    codeSkillsAcquired: ['Brauzerga birinchi xabarni yuborish'],
    nextLessonPreview: '2-Darsda HTML nima uchun kerakligi va zamonaviy dunyoda uning o\'rnini chuqur o\'rganamiz.',
    nextLessonId: 'html-02-nima-uchun-kerak'
  }
};

// ==========================================
// 2-DARS: HTML NIMA UCHUN KERAK?
// ==========================================
export const lessonHtml02: Lesson = {
  id: 'html-02-nima-uchun-kerak',
  title: '2-Dars: HTML Nima Uchun Kerak?',
  slug: 'html-02-nima-uchun-kerak',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '1-Modul: HTML Asoslari va Tuzilishi',
  summary: "Agar HTML bo'lmasa internet qanday ko'rinishda bo'lardi? HTML ning veb olamidagi o'rni va uning ahamiyati.",
  learningObjectives: [
    "HTML nima uchun har qanday saytning asosi ekanini tushunish",
    "Brauzer va HTML o'rtasidagi o'zaro aloqani anglash",
    "HTML siz qolgan barcha dizayn (CSS) va funksiya (JS) ishlamasligini bilish"
  ],
  todayWeLearn: {
    lessonTitle: '2-Dars: HTML Nima Uchun Kerak?',
    goal: "HTML ning nima uchun kerakligini, uning veb-saytlar hayotidagi mutlaq o'rnini to'liq anglash.",
    concepts: [
      'HTML ning bosh vazifasi',
      'Brauzer ma\'lumotni qanday qabul qiladi?',
      'Kontentni tartibga solish',
      'Nega HTML siz sayt bo\'lmaydi?'
    ],
    functionsAndKeywords: ['Browser', 'Structure', 'Content', 'Rendering'],
    whatYouCanDoAtEnd: [
      'Har qanday saytda HTML qanday rol o\'ynayotganini tushunasiz',
      'HTML ning ahamiyati bo\'yicha barcha savollarga javob bera olasiz'
    ],
    prerequisitesOrConnection: "1-darsdagi HTML tushunchasi asosida davom etamiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "HTML — bu veb-brauzerlar (Chrome, Edge, Safari, Firefox) tushunadigan yagona xalqaro standart 'ona tili'dir. U veb-sahifadagi har bir kontent qayerda joylashishi kerakligini belgilab beradi.",
    whyNeeded: "Agar HTML bo'lmasa, kompyuteringizdagi ma'lumotlar shunchaki betartib belgilar to'plami bo'lib qoladi. HTML ularga ma'no, sarlavha, rasm, havola va jadval maqomini beradi.",
    whereUsed: "Smartfonlar, planshetlar, kompyuterlar, aqlli televizorlardagi barcha veb ilovalarda.",
    problemSolved: "Har xil qurilmalar (telefon, noutbuk) bir xil veb sahifani tushunib, to'g'ri ko'rsatishi muammosini hal qiladi.",
    realWorldAnalogy: "Gazetani tasavvur qiling. Unda katta sarlavhalar, maqolalar va rasmlar tartib bilan joylashgan. Agar barcha harflar aralashib, bitta uzun qatorda yozilsa, hech kim o'qiy olmasdi. HTML — gazetaning aynan shu tartibli sahifalanishidir.",
    keyTerminology: [
      { english: 'Browser', uzbek: 'Brauzer', definition: 'HTML kodni o\'qib, uni odam tushunadigan chiroyli sahifaga aylantiruvchi dastur' },
      { english: 'Content', uzbek: 'Kontent / Mazmun', definition: 'Sahifadagi barcha matnlar, rasmlar, videolar va ma\'lumotlar' }
    ]
  },
  theoryMarkdown: `
# 2-Dars: HTML Nima Uchun Kerak?

## 1. Bugun nimani o'rganamiz?
- HTML nima uchun kerak?
- Agar HTML bo'lmasa nima bo'lardi?
- Brauzer HTML kodni qanday qabul qiladi?

## 2. Nazariy tushuntirish
Dunyo bo'ylab millionlab turli xil kompyuterlar bor: Windows, Mac, Linux, Android, iOS.
Har bir tizim har xil ishlaydi. Lekin qanday qilib birgina veb-sayt (masalan, Google) ham iPhone'da, ham eski kompyuterda bir xil ochiladi?
Buning siri — **HTML**!

HTML — bu butun dunyo dasturchilari va barcha brauzerlar kelishib olgan yagona xalqaro qoidalar to'plamidir.
Siz HTML da biror narsa yozsangiz, uni dunyoning istalgan burchagidagi istalgan brauzer bir xil tushunadi.

### HTML ning asosiy vazifalari:
1. **Tartib berish**: Matn qayerda tugaydi, rasm qayerga qo'yiladi — hammasini belgilaydi.
2. **Semantika (Ma'no)**: Qaysi so'z muhim sarlavha, qaysi biri oddiy gap ekanini bildiradi.
3. **Bog'liqlik**: Boshqa sahifalarga yo'l ochadi (havolalar orqali).

## 3. Kod namunasi
\`\`\`html
HTML barcha veb-saytlarning asosiy poydevoridir.
\`\`\`

## 4. Belgilar tahlili
Hali maxsus teglarga o'tmadik. Eng asosiysi — kompyuter HTML faylni ochganida, u faqat siz yozgan aniq ko'rsatmalarni bajaradi. Hech qanday taxmin qilmaydi.

## 5. Brauzerdagi natija
Brauzer siz kiritgan ma'lumotni to'g'ridan-to'g'ri ekranda aks ettiradi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: 'HTML barcha veb-saytlarning asosiy poydevoridir.',
    explanation: 'HTML ning zarurligini ifodalovchi asosiy qoida.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: 'HTML barcha veb-saytlarning asosiy poydevoridir.',
    title: 'HTMLning Asosiy Vazifasi',
    overview: 'Ushbu gap HTML ning dunyodagi o\'rnini ifodalaydi.',
    lines: [
      {
        lineNumber: 1,
        code: 'HTML barcha veb-saytlarning asosiy poydevoridir.',
        explanation: 'Foydalanuvchiga HTML ning zarurligini bildiruvchi matn.',
        tokens: [
          {
            token: 'poydevor',
            name: 'Asos tushunchasi',
            meaning: 'HTML siz birorta veb-sayt mavjud bo\'la olmaydi',
            role: 'Struktura tayanchi',
            ruleOrBestPractice: 'Dasturchi har doim toza va tartibli kod yozishi kerak.'
          }
        ]
      }
    ],
    executionResult: {
      browserOutput: 'HTML barcha veb-saytlarning asosiy poydevoridir.',
      whatHappensInternally: 'Brauzer qatordagi belgilar kodirovkasini o\'qib, ekranga chizadi.'
    }
  },
  quiz: [
    {
      id: 'q-html-02-1',
      question: 'Agar veb-sahifada HTML bo\'lmasa nima sodir bo\'ladi?',
      options: [
        'Veb sahifa umuman mavjud bo\'la olmaydi va brauzer hech narsa ko\'rsatolmaydi',
        'Sahifa faqat qora rangda ochiladi',
        'Faqat rasmlar ko\'rinadi, matnlar yo\'qoladi',
        'Internet tezligi oshadi'
      ],
      correctIndex: 0,
      explanation: 'HTML har qanday veb sahifaning yagona asosi bo\'lib, u bo\'lmasa sahifaning o\'zi bo\'lmaydi.'
    },
    {
      id: 'q-html-02-2',
      question: 'Brauzerning (masalan, Google Chrome) asosiy vazifasi nima?',
      options: [
        'HTML kodni o\'qib, uni inson ko\'radigan vizual sahifaga aylantirish',
        'Kompyuter viruslarini tozalash',
        'Faqat video yuklab berish',
        'Matnlarni o\'zbek tiliga tarjima qilish'
      ],
      correctIndex: 0,
      explanation: 'Brauzer — HTML, CSS va JS fayllarni qabul qilib, ekranda vizual tarzda chizib beruvchi dasturdir.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-02-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: HTML ning roli',
      instruction: '"HTML sahifaga tartib beradi" deb yozing.',
      initialCode: '',
      hint: 'HTML sahifaga tartib beradi',
      solutionCode: 'HTML sahifaga tartib beradi',
      solutionExplanation: 'HTML ning asosiy tartib beruvchi vazifasi.',
      testValidation: {
        requiredSnippet: 'HTML sahifaga tartib beradi',
        message: 'Kodingizda "HTML sahifaga tartib beradi" yozilgan bo\'lishi kerak.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-02-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Brauzer tili',
      instruction: '"Brauzerlar HTML tilini tushunadi" jumlasi kiritilsin.',
      initialCode: '',
      hint: 'Brauzerlar HTML tilini tushunadi deb yozing',
      solutionCode: 'Brauzerlar HTML tilini tushunadi',
      solutionExplanation: 'Brauzer va HTML o\'rtasidagi munosabat.',
      testValidation: {
        requiredSnippet: 'HTML tilini tushunadi',
        message: 'Kodingizda "HTML tilini tushunadi" iborasi bo\'lishi shart.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-02-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Universal standart',
      instruction: '"HTML - bu xalqaro veb standart" matnini kiriting.',
      initialCode: '',
      hint: 'HTML - bu xalqaro veb standart',
      solutionCode: 'HTML - bu xalqaro veb standart',
      solutionExplanation: 'Standart tushunchasi.',
      testValidation: {
        requiredSnippet: 'xalqaro veb standart',
        message: 'Kodingizda "xalqaro veb standart" jumlasi bo\'lsin.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-02-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Kontent va tuzilma',
      instruction: 'Birinchi qatorda "Kontent", ikkinchi qatorda "Tuzilma" so\'zlarini yozing.',
      initialCode: '',
      hint: 'Ikki qator qilib yozing',
      solutionCode: 'Kontent\nTuzilma',
      solutionExplanation: 'HTML ning ikki ustuni.',
      testValidation: {
        requiredSnippet: 'Kontent',
        message: 'Kodingizda "Kontent" so\'zi bo\'lishi kerak.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-02-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: HTML ning kuchi',
      instruction: '"HTML bo\'lmasa, veb-sayt bo\'lmaydi" degan haqiqatni yozing.',
      initialCode: '',
      hint: 'HTML bo\'lmasa, veb-sayt bo\'lmaydi',
      solutionCode: 'HTML bo\'lmasa, veb-sayt bo\'lmaydi',
      solutionExplanation: 'HTML ning birlamchi zarurligi.',
      testValidation: {
        requiredSnippet: 'veb-sayt bo\'lmaydi',
        message: 'Kodingizda "veb-sayt bo\'lmaydi" iborasi talab etiladi.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-02-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Xulosa jumlasi',
      instruction: '"HTML, CSS va JavaScript birgalikda zamonaviy internetni tashkil qiladi" gapini to\'liq yozing.',
      initialCode: '',
      hint: 'HTML, CSS va JavaScript so\'zlarini ishlating',
      solutionCode: 'HTML, CSS va JavaScript birgalikda zamonaviy internetni tashkil qiladi',
      solutionExplanation: 'Frontend uchligining uyg\'unligi.',
      testValidation: {
        requiredSnippet: 'HTML, CSS va JavaScript',
        message: 'Kodingizda "HTML, CSS va JavaScript" uchligi qatnashsin!'
      },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-02-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: Nega HTML kerakligi haqida 3 sabab',
      description: 'HTML nima uchun kerakligini 3 ta alohida qatorda sabab sifatida keltiring.',
      requirements: ['3 ta sabab', 'Har biri alohida qatorda'],
      starterCode: '',
      rubric: ['Sabablarning to\'g\'riligi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['HTML'],
        minCharacters: 30,
        guidance: 'HTML kerakligining 3 ta sababini yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-02-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Brauzerlar ro\'yxati',
      description: 'HTML ni ochib beruvchi o\'zingiz bilgan kamida 3 ta brauzer nomini yozing.',
      requirements: ['Kamida 3 ta brauzer nomi'],
      starterCode: '',
      rubric: ['Brauzer nomlarining to\'g\'riligi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['Chrome'],
        minCharacters: 15,
        guidance: 'Chrome, Safari, Firefox kabi brauzerlarni sanang.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-02-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Uy analogiyasi',
      description: 'Darsdagi uy analogiyasini (poydevor, bezak, chiroqlar) o\'z so\'zlaringiz bilan qayta bayon qiling.',
      requirements: ['Uy analogiyasi izohi'],
      starterCode: '',
      rubric: ['O\'xshatishning aniqligi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['HTML'],
        minCharacters: 30,
        guidance: 'HTML va uy qurilishi o\'xshashligini yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-02-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Agar HTML bo\'lmaganida...',
      description: 'Agar internetda HTML yaratilmaganida insonlar axborotni qanday almashishar edi? Fikringizni qisqa bayon qiling.',
      requirements: ['Mantiqiy fikr yuritish'],
      starterCode: '',
      rubric: ['Ijodiy yondashuv (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['internet'],
        minCharacters: 40,
        guidance: 'HTML yo\'q bo\'lgan dunyoni tasavvur qiling.'
      },
      xpReward: 60
    },
    {
      id: 'hw-html-02-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Boshlang\'ich konspekt loyihasi',
      description: '1- va 2-darslarda o\'rgangan barcha bilimlaringizdan iborat to\'liq xulosa konspektini tuzing.',
      requirements: ['Kamida 60 ta belgi', 'Toza matn'],
      starterCode: '<!-- 1 va 2-Dars Konspekti -->\n',
      rubric: ['To\'liqlik va sifat (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['HTML'],
        minCharacters: 60,
        guidance: 'O\'rganganlaringizni umumlashtirib yozing.'
      },
      xpReward: 100
    }
  ],
  criteriaToProceed: [
    'HTML nima uchun kerakligini to\'liq tushunish',
    'Testdan kamida 80% natija olish',
    'Mashqlarni muvaffaqiyatli topshirish'
  ],
  resources: [
    {
      title: 'W3C: Standards for Web Applications',
      url: 'https://www.w3.org/standards/',
      type: 'spec',
      description: 'Xalqaro World Wide Web Consortium tashkilotining rasmiy standartlari.'
    }
  ],
  conclusion: {
    whatLearnedToday: [
      'HTML har qanday veb-saytning bo\'linmas poydevori ekanini',
      'Brauzerlar HTML orqali dunyo bilan muloqot qilishini',
      'HTML ning universal xalqaro standart ekanligini'
    ],
    functionsMastered: ['HTML vazifasini anglash'],
    codeSkillsAcquired: ['Veb sahifa mohiyatini tushunish'],
    nextLessonPreview: '3-Darsda HTML qanday ishlashini (parsing, DOM) qadamma-qadam ko\'rib chiqamiz.',
    nextLessonId: 'html-03-qanday-ishlaydi'
  }
};

// ==========================================
// 3-DARS: HTML QANDAY ISHLAYDI?
// ==========================================
export const lessonHtml03: Lesson = {
  id: 'html-03-qanday-ishlaydi',
  title: '3-Dars: HTML Qanday Ishlaydi?',
  slug: 'html-03-qanday-ishlaydi',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '1-Modul: HTML Asoslari va Tuzilishi',
  summary: "Siz kod yozganingizdan to u brauzerda paydo bo'lguncha nimalar yuz beradi? Brauzer kodni qanday o'qiydi?",
  learningObjectives: [
    "Brauzerning kodni qatorma-qator o'qishini (Parsing) tushunish",
    "DOM (Document Object Model) daraxti nima ekanini sodda tilda bilish",
    "Ekranda chizish (Rendering) bosqichini anglash"
  ],
  todayWeLearn: {
    lessonTitle: '3-Dars: HTML Qanday Ishlaydi?',
    goal: "Brauzer kodingizni qanday qilib tirik veb-sahifaga aylantirish sirini o'rganish.",
    concepts: [
      'Faylni yuklash (Loading)',
      'Kodni tahlil qilish (Parsing)',
      'DOM daraxti (Daraxtsimon tuzilma)',
      'Ekranda chizish (Rendering)'
    ],
    functionsAndKeywords: ['Parsing', 'DOM', 'Rendering', 'Pipeline'],
    whatYouCanDoAtEnd: [
      'Brauzer sahifani qanday chizib berishini tasavvur qila olasiz',
      'Xatolar nega yuz berishi mexanizmini tushunasiz'
    ],
    prerequisitesOrConnection: "1 va 2-darslardagi bilimlar davomi.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "HTML ning ishlash mexanizmi 3 ta asosiy bosqichdan iborat: 1) Brauzer HTML faylni o'qiydi (Parse qiladi); 2) Undan xotirada 'DOM daraxti' (shoxlangan tuzilma) yasaydi; 3) Ekranda piksellarni chizadi (Render qiladi).",
    whyNeeded: "Dasturchi kodi qanday ishlashini bilmasa, keyinchalik xatolarni (bug) topa olmaydi. Brauzer ichki mexanizmini bilish professional dasturchining asosiy belgisidir.",
    whereUsed: "Har bir sahifa ochilganda soniyaning mingdan bir ulushida bu jarayon yuz beradi.",
    problemSolved: "Matnli faylni ekrandagi tugmalar, rasmlar va rangli shakllarga aylantirib beradi.",
    realWorldAnalogy: "Musiqa notasini tasavvur qiling. Qog'ozdagi qora nuqtalar — bu HTML kodi. Pianinochi (brauzer) o'sha notalarni qatorma-qator o'qiydi va chiroyli kuy (veb-sahifa) qilib ijro etadi.",
    keyTerminology: [
      { english: 'Parsing', uzbek: 'Kodni tahlil qilish', definition: 'Brauzerning matnli kodni belgilar bo\'yicha o\'qib chiqishi' },
      { english: 'DOM (Document Object Model)', uzbek: 'Hujjat obyekti modeli', definition: 'Sahifaning xotiradagi daraxtsimon tuzilmasi' },
      { english: 'Rendering', uzbek: 'Ekranda chizish', definition: 'Kodni haqiqiy ko\'rinadigan piksellarga aylantirish jarayoni' }
    ]
  },
  theoryMarkdown: `
# 3-Dars: HTML Qanday Ishlaydi?

## 1. Bugun nimani o'rganamiz?
- HTML fayl qanday o'qiladi?
- Parsing, DOM va Rendering tushunchalari nima?
- Brauzer kodni qaysi tomondan boshlab o'qiydi?

## 2. Nazariy tushuntirish
Siz kompyuterda HTML kod yozib, faylni saqladingiz. Keyin uni brauzerda ochdingiz. Shu onda brauzer ichida nima yuz beradi?

### 1-bosqich: O'qish (Parsing)
Brauzer faylni **yuqoridan pastga qarab, qatorma-qator** o'qiy boshlaydi. 
Agar birinchi qatorda xato bo'lsa, u pastga qarab ketaveradi, lekin o'sha xato joy buzilib ko'rinishi mumkin.

### 2-bosqich: Daraxt qurish (DOM)
Brauzer o'qigan barcha elementlarini daraxt shoxlariga o'xshatib bir-biriga bog'laydi. 
Boshida butun sahifa, uning ichida asosiy tana, tananing ichida esa sarlavha va matnlar turadi. Buni dasturlashda **DOM (Document Object Model)** deyiladi.

### 3-bosqich: Ekranda chizish (Rendering)
Daraxt tayyor bo'lgach, brauzer ekranga oq fonda harflarni, rasmlarni va ranglarni chizib (render qilib) beradi. Bularning barchasi bir necha millisoniyada bajariladi!

## 3. Kod namunasi
\`\`\`html
Brauzer kodni yuqoridan pastga qarab qatorma-qator o'qiydi.
\`\`\`

## 4. Belgilar tahlili
Brauzer har bir belgini bittalab ko'rib chiqadi. Shuning uchun bitta noto'g'ri qo'yilgan belgi ham butun sahifaga ta'sir qilishi mumkin.

## 5. Brauzerdagi natija
Ekranda kiritilgan jumlani brauzer bir zumda chizib chiqaradi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: "Brauzer kodni yuqoridan pastga qarab qatorma-qator o'qiydi.",
    explanation: 'Brauzerning kodni o\'qish printsipi.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: "Brauzer kodni yuqoridan pastga qarab qatorma-qator o'qiydi.",
    title: 'Brauzerning Ishlash Tartibi',
    overview: 'Brauzer HTML kodni qanday o\'qishini ifodalovchi qator.',
    lines: [
      {
        lineNumber: 1,
        code: "Brauzer kodni yuqoridan pastga qarab qatorma-qator o'qiydi.",
        explanation: 'Brauzerning parsing yo\'nalishini tushuntiruvchi matn.',
        tokens: [
          {
            token: 'qatorma-qator',
            name: 'Ijro tartibi',
            meaning: 'Brauzer 1-qatordan boshlab ketma-ket pastga qarab harakatlanadi',
            role: 'O\'qish yo\'nalishi',
            ruleOrBestPractice: 'Yuqori qatorlarga asosiy shablon, pastga esa kontent yoziladi.'
          }
        ]
      }
    ],
    executionResult: {
      browserOutput: "Brauzer kodni yuqoridan pastga qarab qatorma-qator o'qiydi.",
      whatHappensInternally: 'Brauzer o\'qigan matnini DOM ga joylab, darhol ekranda render qiladi.'
    }
  },
  quiz: [
    {
      id: 'q-html-03-1',
      question: 'Brauzer HTML faylni qaysi yo\'nalishda o\'qiydi?',
      options: [
        'Yuqoridan pastga qarab, qatorma-qator',
        'Pastdan yuqoriga qarab',
        'Faqat o\'rtasidan boshlaydi',
        'Tasodifiy tartibda'
      ],
      correctIndex: 0,
      explanation: 'Brauzer har doim faylning eng birinchi qatoridan boshlab pastga qarab tartib bilan o\'qiydi.'
    },
    {
      id: 'q-html-03-2',
      question: 'DOM (Document Object Model) nima?',
      options: [
        'Sahifaning xotiradagi daraxtsimon tuzilishi',
        'Kompakt disk turi',
        'Internet provayderining nomi',
        'Maxsus kompyuter klaviaturasi'
      ],
      correctIndex: 0,
      explanation: 'DOM — brauzer HTML kodni o\'qigach, xotirada yaratadigan shoxlangan ob\'ektlar daraxtidir.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-03-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Parsing tushunchasi',
      instruction: '"Brauzer kodni parse qiladi" deb yozing.',
      initialCode: '',
      hint: 'Brauzer kodni parse qiladi',
      solutionCode: 'Brauzer kodni parse qiladi',
      solutionExplanation: 'Parsing so\'zini eslab qolish.',
      testValidation: {
        requiredSnippet: 'parse qiladi',
        message: 'Kodingizda "parse qiladi" so\'zi bo\'lsin.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-03-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: DOM daraxti',
      instruction: '"DOM - bu sahifa daraxti" jumlasini kiriting.',
      initialCode: '',
      hint: 'DOM - bu sahifa daraxti',
      solutionCode: 'DOM - bu sahifa daraxti',
      solutionExplanation: 'DOM daraxti tushunchasi.',
      testValidation: {
        requiredSnippet: 'sahifa daraxti',
        message: 'Kodingizda "sahifa daraxti" bo\'lishi shart.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-03-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Rendering bosqichi',
      instruction: '"Rendering - ekranda chizish jarayoni" deb yozing.',
      initialCode: '',
      hint: 'Rendering - ekranda chizish jarayoni',
      solutionCode: 'Rendering - ekranda chizish jarayoni',
      solutionExplanation: 'Rendering ma\'nosi.',
      testValidation: {
        requiredSnippet: 'ekranda chizish jarayoni',
        message: 'Kodingizda "ekranda chizish jarayoni" bo\'lishi kerak.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-03-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: 3 ta asosiy bosqich',
      instruction: 'Uchta bosqichni ketma-ket yozing: "1. Parsing 2. DOM 3. Rendering".',
      initialCode: '',
      hint: '1. Parsing 2. DOM 3. Rendering',
      solutionCode: '1. Parsing 2. DOM 3. Rendering',
      solutionExplanation: 'Veb sahifa yaratilish sikli.',
      testValidation: {
        requiredSnippet: '1. Parsing 2. DOM 3. Rendering',
        message: 'Kodingizda "1. Parsing 2. DOM 3. Rendering" aynan shu tartibda bo\'lsin.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-03-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Yuqoridan pastga',
      instruction: '"Kod har doim yuqoridan pastga o\'qiladi" matnini kiriting.',
      initialCode: '',
      hint: 'Kod har doim yuqoridan pastga o\'qiladi',
      solutionCode: 'Kod har doim yuqoridan pastga o\'qiladi',
      solutionExplanation: 'O\'qish yo\'nalishi qoidasi.',
      testValidation: {
        requiredSnippet: 'yuqoridan pastga o\'qiladi',
        message: 'Kodingizda "yuqoridan pastga o\'qiladi" qatnashishi zarur.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-03-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Qisqa xulosa',
      instruction: '"Brauzer HTML kodni o\'qib, DOM daraxtini tuzadi va ekranda chizadi" jumlasini to\'liq kiriting.',
      initialCode: '',
      hint: 'Barcha asosiy so\'zlarni jamlang',
      solutionCode: 'Brauzer HTML kodni o\'qib, DOM daraxtini tuzadi va ekranda chizadi',
      solutionExplanation: 'Brauzer quvuri (Pipeline) ning to\'liq formulasi.',
      testValidation: {
        requiredSnippet: 'DOM daraxtini tuzadi',
        message: 'Kodingizda "DOM daraxtini tuzadi" qatnashishi shart!'
      },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-03-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: Parsing jarayoni ta\'rifi',
      description: 'Parsing nima ekanini o\'z so\'zlaringiz bilan 2 gapda tushuntiring.',
      requirements: ['Parsing tushunchasi'],
      starterCode: '',
      rubric: ['Ta\'rif aniqligi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['Brauzer'],
        minCharacters: 25,
        guidance: 'Brauzer kodni o\'qishi haqida yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-03-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Daraxt analogiyasi',
      description: 'Nima uchun sahifa tuzilishi "daraxt" deb atalishini izohlang.',
      requirements: ['Daraxt analogiyasi'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['DOM'],
        minCharacters: 30,
        guidance: 'Shoxlanish va ichma-ich joylashish haqida yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-03-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Rendering bosqichi',
      description: 'Rendering jarayonida monitor yoki telefon ekranida nimalar aks etishini yozing.',
      requirements: ['Piksellar va vizual tasvir'],
      starterCode: '',
      rubric: ['To\'g\'ri tasavvur (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['ekran'],
        minCharacters: 25,
        guidance: 'Ekranda chizish haqida yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-03-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Notani ijro etuvchi musiqachi',
      description: 'Darsdagi pianinochi o\'xshatishini texnik atamalar (kod, brauzer, sayt) bilan solishtirib jadval qiling.',
      requirements: ['Solishtirma tahlil'],
      starterCode: '',
      rubric: ['Mantiqiy uyg\'unlik (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['kod'],
        minCharacters: 40,
        guidance: 'Nota - kod, musiqachi - brauzer, musiqa - sahifa.'
      },
      xpReward: 60
    },
    {
      id: 'hw-html-03-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Dasturchi xotira daftari',
      description: 'Brauzer qanday ishlashini do\'stingizga tushuntirib bergandek qilib sodda tilda yo\'riqnoma yozing.',
      requirements: ['Kamida 50 ta belgi'],
      starterCode: '<!-- Brauzer qanday ishlaydi - Yo\'riqnoma -->\n',
      rubric: ['Sodda va jonli uslub (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['Brauzer'],
        minCharacters: 50,
        guidance: 'Do\'stingizga tushuntirgandek yozing.'
      },
      xpReward: 100
    }
  ],
  criteriaToProceed: [
    'Parsing va Rendering mohiyatini anglash',
    'Testdan kamida 80% natija olish',
    'Barcha sinf ishlarini bajarish'
  ],
  resources: [
    {
      title: 'How Browsers Work (web.dev)',
      url: 'https://web.dev/howbrowserswork/',
      type: 'tutorial',
      description: 'Google jamoasining brauzerlar ishlash prinsipi bo\'yicha mukammal maqolasi.'
    }
  ],
  conclusion: {
    whatLearnedToday: [
      'Brauzer kodni yuqoridan pastga qarab o\'qishini (Parsing)',
      'DOM daraxti nima ekanini',
      'Ekranda vizual chizish (Rendering) bosqichini'
    ],
    functionsMastered: ['Brauzer ishlash mexanizmi'],
    codeSkillsAcquired: ['Veb sahifaning paydo bo\'lish mantig\'i'],
    nextLessonPreview: '4-Darsda amaliy qismga o\'tib, kompyuterda birinchi .html faylni yaratamiz va brauzerda ochamiz!',
    nextLessonId: 'html-04-fayl-yaratish'
  }
};

// ==========================================
// 4-DARS: HTML FAYL YARATISH VA BRAUZERDA OCHISH
// ==========================================
export const lessonHtml04: Lesson = {
  id: 'html-04-fayl-yaratish',
  title: '4-Dars: HTML Fayl Yaratish va Brauzerda Ochish',
  slug: 'html-04-fayl-yaratish',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '1-Modul: HTML Asoslari va Tuzilishi',
  summary: "Birinchi veb-faylni kompyuterda yaratish: .html kengaytmasi nima? Nega aynan index.html deb nomlanadi? Brauzerda ikki marta bosib ochish.",
  learningObjectives: [
    "Fayl kengaytmasi (.html) nima ekanligini bilish",
    "Nima uchun saytning bosh sahifasi doimo 'index.html' deb nomlanishini tushunish",
    "Kompyuterda o'z qo'lingiz bilan birinchi HTML faylini yaratish va brauzerda ochish"
  ],
  todayWeLearn: {
    lessonTitle: '4-Dars: HTML Fayl Yaratish va Brauzerda Ochish',
    goal: "O'z kompyuteringizda mustaqil ravishda birinchi .html faylni yaratish va uni ochishni to'liq o'rganish.",
    concepts: [
      'Fayl kengaytmasi (.html)',
      'index.html ning siri',
      'Matn muharriri (VS Code yoki Bloknot)',
      'Faylni brauzerda ochish'
    ],
    functionsAndKeywords: ['.html', 'index.html', 'Extension', 'File'],
    whatYouCanDoAtEnd: [
      'Kompyuteringizda istalgan papkada yangi .html fayl yarata olasiz',
      'Uni brauzerda ochib, natijasini ko\'ra olasiz'
    ],
    prerequisitesOrConnection: "Oldingi nazariy darslardan amaliy darsga o'tish ko'prigi.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "Har bir faylning turi uning kengaytmasi bilan belgilanadi: rasmda .jpg, qo'shiqda .mp3, veb-sahifada esa .html bo'ladi. Agar fayl oxiriga .html deb yozmasangiz, kompyuter uni veb-sahifa deb tushunmaydi.",
    whyNeeded: "Internet serverlari va brauzerlar birinchi bo'lib qaysi sahifani ochishni bilishi uchun saytning asosiy fayli 'index.html' deb nomlanadi. 'Index' — bu saytning bosh mundarijasidir.",
    whereUsed: "Dunyoning barcha veb-saytlarida asosiy bosh sahifa index.html faylidan boshlanadi.",
    problemSolved: "Faylni brauzer taniy oladigan veb hujjatiga aylantiradi.",
    realWorldAnalogy: "Kitobning birinchi sahifasida mundarija (Index) bo'ladi. Veb-saytga kirganingizda ham server birinchi bo'lib aynan 'index.html' faylini qidirib topadi.",
    keyTerminology: [
      { english: 'File Extension', uzbek: 'Fayl kengaytmasi', definition: 'Fayl nomidan keyin nuqta bilan yoziladigan turi (masalan, .html)' },
      { english: 'index.html', uzbek: 'Bosh sahifa fayli', definition: 'Har qanday veb-saytning birinchi bo\'lib ochiladigan asosiy fayli' }
    ]
  },
  theoryMarkdown: `
# 4-Dars: HTML Fayl Yaratish va Brauzerda Ochish

## 1. Bugun nimani o'rganamiz?
- Fayl kengaytmasi nima?
- Nega .html deb yozish shart?
- Nega birinchi fayl nomi aynan **index.html** bo'ladi?
- Uni brauzerda qanday ochamiz?

## 2. Nazariy va amaliy yo'riqnoma
Kompyuterda qanday qilib HTML fayl yaratiladi? Juda oddiy:

### 1-qadam: Yangi fayl oching
Kompyuteringizda ixtiyoriy papka oching (masalan: "MeningSaytim"). 
Sichqonchaning o'ng tugmasini bosib, "Yangi matn hujjati" (New Text Document) yarating.

### 2-qadam: Nomini o'zgartiring
Fayl nomini **index.html** qilib o'zgartiring. 
Diqqat! Oxiridagi \`.txt\` o'rniga albatta \`.html\` yozilishi shart! Kompyuter "Fayl kengaytmasini o'zgartirmoqchimisiz?" desa, "Ha (Yes)" tugmasini bosing.

### Nega aynan "index.html"?
Serverlar (Google, Yandex) saytingizga tashrif buyurganida birinchi navbatda \`index.html\` nomli faylni qidiradi. Bu butun dunyoda qabul qilingan qat'iy standartdir!

### 3-qadam: Brauzerda ochish
Ushbu yaratilgan \`index.html\` fayli ustiga sichqoncha bilan ikki marta bosing. U darhol sizning brauzeringizda (Chrome yoki Safari) oppoq yangi sahifa bo'lib ochiladi!

## 3. Kod namunasi
\`\`\`html
index.html — bu mening birinchi veb-sahifam!
\`\`\`

## 4. Belgilar tahlili
- \`index\` — faylning asosiy nomi (kichik harflar bilan).
- \`.\` (nuqta) — fayl nomi va kengaytmasini ajratuvchi belgi.
- \`html\` — faylning formati, veb-hujjat ekanini bildiruvchi belgi.

## 5. Brauzerdagi natija
Brauzer tabida (yorlig'ida) fayl manzili ko'rinadi va sahifa maydonida siz yozgan matn chiqadi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: 'index.html — bu mening birinchi veb-sahifam!',
    explanation: 'index.html faylining birinchi qatori.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: 'index.html — bu mening birinchi veb-sahifam!',
    title: 'Fayl Nomi va Tarkibi',
    overview: 'Fayl nomlash qoidalari va uning brauzerda ochilishi.',
    lines: [
      {
        lineNumber: 1,
        code: 'index.html — bu mening birinchi veb-sahifam!',
        explanation: 'Fayl ichidagi birinchi amaliy matn.',
        tokens: [
          {
            token: 'index.html',
            name: 'Fayl nomi',
            meaning: 'Veb-saytning asosiy kirish fayli',
            role: 'Server birinchi ochadigan bosh sahifa',
            ruleOrBestPractice: 'Doimo kichik harflar bilan va probelsiz yozilishi shart.'
          }
        ]
      }
    ],
    executionResult: {
      browserOutput: 'index.html — bu mening birinchi veb-sahifam!',
      whatHappensInternally: 'Brauzer fayl kengaytmasi .html ekanini ko\'rib, HTML render dvigatelini ishga tushiradi.'
    }
  },
  quiz: [
    {
      id: 'q-html-04-1',
      question: 'HTML faylining kengaytmasi qanday bo\'lishi shart?',
      options: [
        '.html',
        '.txt',
        '.doc',
        '.mp4'
      ],
      correctIndex: 0,
      explanation: 'HTML hujjatlari har doim .html kengaytmasi bilan saqlanadi.'
    },
    {
      id: 'q-html-04-2',
      question: 'Nima uchun veb-saytning asosiy fayli "index.html" deb nomlanadi?',
      options: [
        'Chunki serverlar birinchi navbatda aynan index.html faylini qidiradi va bosh sahifa sifatida ochadi',
        'Chunki bu so\'zni yozish eng oson',
        'Boshqa nom qo\'yish kompyuterni buzadi',
        'Faqat o\'zbek tilida shunday nomlanadi'
      ],
      correctIndex: 0,
      explanation: 'index.html — xalqaro standart bo\'lib, veb-serverlar sayt manziliga kirilganda aynan shu faylni birinchi ochib beradi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-04-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Fayl nomi',
      instruction: '"index.html" fayl nomini to\'g\'ri yozing.',
      initialCode: '',
      hint: 'index.html deb yozing',
      solutionCode: 'index.html',
      solutionExplanation: 'Standart fayl nomi.',
      testValidation: {
        requiredSnippet: 'index.html',
        message: 'Kodingizda "index.html" yozilgan bo\'lishi shart.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-04-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Fayl kengaytmasi',
      instruction: '".html kengaytmasi veb faylni bildiradi" deb yozing.',
      initialCode: '',
      hint: '.html kengaytmasi veb faylni bildiradi',
      solutionCode: '.html kengaytmasi veb faylni bildiradi',
      solutionExplanation: 'Kengaytma vazifasi.',
      testValidation: {
        requiredSnippet: '.html kengaytmasi',
        message: 'Kodingizda ".html kengaytmasi" iborasi bo\'lsin.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-04-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Kichik harf qoidasi',
      instruction: '"Fayl nomlari faqat kichik harflar bilan yoziladi" qoidasini kiriting.',
      initialCode: '',
      hint: 'Fayl nomlari faqat kichik harflar bilan yoziladi',
      solutionCode: 'Fayl nomlari faqat kichik harflar bilan yoziladi',
      solutionExplanation: 'Clean Code standart qoidasi.',
      testValidation: {
        requiredSnippet: 'kichik harflar bilan yoziladi',
        message: 'Kodingizda "kichik harflar bilan yoziladi" bo\'lishi kerak.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-04-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Probelsiz nomlash',
      instruction: '"Fayl nomida bo\'sh joy (probel) qoldirish taqiqlanadi" deb yozing.',
      initialCode: '',
      hint: 'Fayl nomida bo\'sh joy (probel) qoldirish taqiqlanadi',
      solutionCode: 'Fayl nomida bo\'sh joy (probel) qoldirish taqiqlanadi',
      solutionExplanation: 'URL da xatolar bo\'lmasligi uchun fayl nomida probel bo\'lmasligi shart.',
      testValidation: {
        requiredSnippet: 'probel',
        message: 'Kodingizda "probel" so\'zi qatnashsin.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-04-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Brauzerda ochish',
      instruction: '"index.html faylini brauzerda ochish mumkin" deb yozing.',
      initialCode: '',
      hint: 'index.html faylini brauzerda ochish mumkin',
      solutionCode: 'index.html faylini brauzerda ochish mumkin',
      solutionExplanation: 'Brauzer faylni qabul qilishini bilish.',
      testValidation: {
        requiredSnippet: 'brauzerda ochish mumkin',
        message: 'Kodingizda "brauzerda ochish mumkin" iborasi bo\'lsin.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-04-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: To\'liq qoidalar to\'plami',
      instruction: '"index.html fayli yaratiladi, brauzerda ochiladi va natija ko\'riladi" jumlasini to\'liq yozing.',
      initialCode: '',
      hint: 'Ushbu uchta jarayonni bitta gapda yozing',
      solutionCode: 'index.html fayli yaratiladi, brauzerda ochiladi va natija ko\'riladi',
      solutionExplanation: 'Fayl yaratishdan natijagacha bo\'lgan to\'liq tsikl.',
      testValidation: {
        requiredSnippet: 'index.html fayli yaratiladi',
        message: 'Kodingizda "index.html fayli yaratiladi" bo\'lishi shart!'
      },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-04-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: Kompyuteringizda index.html yaratish',
      description: 'O\'z kompyuteringizda papka ochib, ichida index.html faylini yarating va uni brauzerda ochib ko\'ring. Bajarganingiz haqida hisobot yozing.',
      requirements: ['Amaliy qadamlarni tavsiflash'],
      starterCode: '',
      rubric: ['Amaliy tajriba hisoboti (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['index.html'],
        minCharacters: 30,
        guidance: 'Faylni qanday yaratganingizni yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-04-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Noto\'g\'ri nomlarni tahlil qilish',
      description: 'Nima uchun "Mening Sahifam.txt" yoki "sayt 1.html" deb nomlash xato ekanligini tushuntiring.',
      requirements: ['Probel va kengaytma xatolari'],
      starterCode: '',
      rubric: ['Xatolarni to\'g\'ri topish (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['probel'],
        minCharacters: 35,
        guidance: 'Probel va .txt kengaytmasi muammosini ko\'rsating.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-04-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Brauzer manzili (URL)',
      description: 'Faylni brauzerda ochganingizda tepa qidiruv qatorida nima yozilganini (file:///...) kuzatib, yozing.',
      requirements: ['Brauzer manzil satri kuzatuvi'],
      starterCode: '',
      rubric: ['Kuzatuv aniqligi (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['file'],
        minCharacters: 20,
        guidance: 'file:/// protokoli haqida yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-04-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Veb-dasturchining ish stoli',
      description: 'Loyihalarni tartibli saqlash uchun qanday papka strukturasini (masalan: Projects / Website / index.html) tuzish qulayligini rejalashtiring.',
      requirements: ['Papka tuzilishi rejasi'],
      starterCode: '',
      rubric: ['Tartib va intizom (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['papka'],
        minCharacters: 40,
        guidance: 'Papkalar ierarxiyasini tuzing.'
      },
      xpReward: 60
    },
    {
      id: 'hw-html-04-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: index.html ning birinchi taassuroti',
      description: 'O\'zingiz yaratgan haqiqiy fayl ichiga "Bu mening o\'z qo\'lim bilan yaratgan birinchi HTML faylim!" deb yozib, natijani mustaqil tekshiring.',
      requirements: ['Kamida 50 ta belgi'],
      starterCode: '<!-- Birinchi Faylim -->\n',
      rubric: ['To\'liq amaliy natija (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['HTML'],
        minCharacters: 40,
        guidance: 'Haqiqiy fayl yaratib sinab ko\'ring.'
      },
      xpReward: 100
    }
  ],
  criteriaToProceed: [
    'index.html faylini mustaqil yarata olish',
    'Faylni brauzerda ochishni bilish',
    'Sinf ishlarini muvaffaqiyatli topshirish'
  ],
  resources: [
    {
      title: 'MDN: Dealing with files',
      url: 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/Dealing_with_files',
      type: 'tutorial',
      description: 'Veb loyihalarda fayllar va papkalarni to\'g\'ri tashkil qilish qo\'llanmasi.'
    }
  ],
  conclusion: {
    whatLearnedToday: [
      '.html kengaytmasi veb hujjatini anglatishini',
      'Asosiy fayl nomi har doim index.html bo\'lishi shartligini',
      'Fayl nomlarida probel va katta harflar ishlatilmasligini'
    ],
    functionsMastered: ['Fayl yaratish va brauzerda ochish'],
    codeSkillsAcquired: ['Amaliy veb fayl bilan ishlash'],
    nextLessonPreview: '5-Darsda HTML hujjatining ASOSIY TUZILISHI — <!DOCTYPE html>, html, head, title va body suyaklarini o\'rganamiz!',
    nextLessonId: 'html-05-hujjat-tuzilishi'
  }
};

// ==========================================
// 5-DARS: HTML HUJJATINING ASOSIY TUZILISHI
// ==========================================
export const lessonHtml05: Lesson = {
  id: 'html-05-hujjat-tuzilishi',
  title: '5-Dars: HTML Hujjatining Asosiy Tuzilishi',
  slug: 'html-05-hujjat-tuzilishi',
  durationMinutes: 25,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '1-Modul: HTML Asoslari va Tuzilishi',
  summary: "Har bir professional veb-sahifaning o'zgarmas 'skeleti': <!DOCTYPE html>, <html>, <head>, <title> va <body>. Har birining vazifasi va belgilar tahlili.",
  learningObjectives: [
    "HTML hujjatining 5 ta poydevor elementini yoddan bilish",
    "<!DOCTYPE html> ning vazifasini anglash",
    "<head> (bosh qism) va <body> (tana qismi) o'rtasidagi farqni aniq bilish",
    "<title> orqali brauzer yorlig'iga nom berish"
  ],
  todayWeLearn: {
    lessonTitle: '5-Dars: HTML Hujjatining Asosiy Tuzilishi',
    goal: "Dunyodagi barcha veb-sahifalar quriladigan universal HTML5 shablonini noldan mukammal o'rganish.",
    concepts: [
      '<!DOCTYPE html> — Hujjat turi deklaratsiyasi',
      '<html> — Butun sahifaning bosh ildizi',
      '<head> — Sahifa miyasi (sozlamalar va sarlavha)',
      '<title> — Brauzer yorlig\'idagi sahifa nomi',
      '<body> — Foydalanuvchi ko\'radigan tana qismi'
    ],
    functionsAndKeywords: ['<!DOCTYPE html>', '<html>', '<head>', '<title>', '<body>'],
    whatYouCanDoAtEnd: [
      'Noldan boshlab toza va xatosiz standart HTML5 shablonini yozasiz',
      'Qaysi ma\'lumot head ga, qaysi biri body ga yozilishini aniq ajrata olasiz',
      'Sahifangizga chiroyli nom (<title>) bera olasiz'
    ],
    prerequisitesOrConnection: "1-4 darslar xulosasi sifatida birinchi to'liq HTML sahifasini quramiz.",
    estimatedDurationMinutes: 25
  },
  conceptExplanation: {
    whatIsIt: "Har bir HTML fayli standart 5 ta blokdan tashkil topadi: <!DOCTYPE html> brauzerga HTML5 standartini yoqadi; <html> butun sahifani o'rab turadi; <head> sahifaning ko'rinmaydigan texnik qismi; <title> brauzer tabidagi nom; <body> esa ekranda ko'rinadigan butun kontent joyi.",
    whyNeeded: "Agar bu skelet bo'lmasa, brauzer sahifani qanday chizishni bilmay, eski (xatoliklarga boy quirks) rejimiga o'tib ketadi. Bu shablon barcha saytlar uchun qonundir.",
    whereUsed: "Internetdagi 100% barcha professional veb-sahifalar shu 5 ta blok bilan boshlanadi.",
    problemSolved: "Texnik sozlamalar (head) bilan vizual kontentni (body) bir-biridan ajratish muammosini hal qiladi.",
    realWorldAnalogy: "Inson tuzilishiga o'xshaydi: bosh qismida (Head) fikrlar, sozlamalar va ism (Title) joylashgan, ammo ular ko'rinmaydi. Tana qismida (Body) esa harakat qiladigan, ko'rinadigan butun vujud joylashgan.",
    keyTerminology: [
      { english: '<!DOCTYPE html>', uzbek: 'Hujjat turi', definition: 'Brauzerga sahifaning HTML5 formatida ekanligini bildiruvchi e\'lon' },
      { english: 'head', uzbek: 'Bosh / Sozlamalar qismi', definition: 'Sahifaning texnik parametrlari va sarlavhasi saqlanadigan joy' },
      { english: 'body', uzbek: 'Tana / Ko\'rinadigan qism', definition: 'Foydalanuvchi ekranda ko\'radigan barcha ma\'lumotlar maydoni' }
    ]
  },
  theoryMarkdown: `
# 5-Dars: HTML Hujjatining Asosiy Tuzilishi

Assalomu alaykum! Bugun biz HTML ning eng muhim va eng muqaddas mavzusiga keldik. 
Bu darsni o'zlashtirsangiz, har qanday veb-saytning asosiy shablonini mustaqil yoza olasiz!

## 1. Bugun nimani o'rganamiz?
- HTML hujjatining 5 ta asosiy elementi nima?
- Har birining vazifasi va o'rni qayerda?
- <head> bilan <body> ning tub farqi nima?
- <title> qayerda ko'rinadi?

## 2. Nazariy tushuntirish
Har qanday to'liq veb-sahifa xuddi inson tanasi kabi 5 ta asosiy qismdan iborat bo'ladi:

1. **\`<!DOCTYPE html>\`** — Bu brauzerga: *"Ey brauzer, bu eng zamonaviy HTML5 tilidagi sahifa, uni to'g'ri o'qi!"* degan buyruqdir.
2. **\`<html>\`** — Butun sahifaning ildizidir. Barcha boshqa teglar aynan shu teg ichida yashaydi.
3. **\`<head>\`** — Sahifaning "bosh qismi" yoki "miyasi". Bu yerga yozilgan narsalar sahifa maydonida ko'rinmaydi! Bu yerda brauzer uchun texnik sozlamalar saqlanadi.
4. **\`<title>\`** — <head> ichida yoziladi va brauzerning tepa yorlig'idagi (tabidagi) sahifa nomini belgilaydi.
5. **\`<body>\`** — Sahifaning "tanasi". Foydalanuvchi ekranda ko'radigan barcha matnlar, rasmlar, videolar va tugmalar **FAQAT VA FAQAT <body> ICHIDA** yoziladi!

## 3. Kod namunasi
\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>Mening Birinchi Sahifam</title>
  </head>
  <body>
    Salom, bu tana qismidagi matn!
  </body>
</html>
\`\`\`

## 4. Kodni belgilarigacha tushuntirish
Keling, har bir qatorni zarrachalarigacha tahlil qilamiz:
- \`<!DOCTYPE html>\`: Undov belgisi (\`!\`) bilan yoziladi. Bu juft teg emas, uning yopiluvchi tegi bo'lmaydi.
- \`<html>\`: Ochuvchi teg. Sahifa boshlanganini bildiradi.
- \`</html>\`: Sahifaning eng oxirgi qatorida turadi. Slash (\`/\`) belgisi teg yopilganini bildiradi.
- \`<head>\` va \`</head>\`: Bosh qismni ochadi va yopadi.
- \`<title>Mening Birinchi Sahifam</title>\`: Brauzer tabidagi sarlavha.
- \`<body>\` va \`</body>\`: Ko'rinadigan tana qismini boshlaydi va tugatadi.

## 5. Brauzerdagi natija
Brauzer ushbu kodni ochganda:
- Yuqori tabda: **Mening Birinchi Sahifam** nomi ko'rinadi.
- Asosiy oq sahifada esa: **Salom, bu tana qismidagi matn!** yozuvi chiqadi.

## 6. Oltin Qoida!
- Hech qachon \`<body>\` ni \`<head>\` dan tepaga qo'ymang!
- Foydalanuvchi ko'rishi kerak bo'lgan matnni aslo \`<head>\` ichiga yozmang! U faqat \`<body>\` ichida bo'lishi shart!
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: `<!DOCTYPE html>
<html>
  <head>
    <title>Mening Birinchi Sahifam</title>
  </head>
  <body>
    Salom, bu tana qismidagi matn!
  </body>
</html>`,
    explanation: 'Standart HTML5 hujjati karkasi.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: `<!DOCTYPE html>
<html>
  <head>
    <title>Mening Birinchi Sahifam</title>
  </head>
  <body>
    Salom, bu tana qismidagi matn!
  </body>
</html>`,
    title: 'HTML Hujjatining 5 Asosiy Elementi Tahlili',
    overview: 'Har bir qator HTML5 arxitekturasining poydevorini tashkil qiladi.',
    lines: [
      {
        lineNumber: 1,
        code: '<!DOCTYPE html>',
        explanation: 'Brauzerga ushbu hujjat zamonaviy HTML5 standartida ekanini e\'lon qiladi.',
        tokens: [
          {
            token: '<!DOCTYPE html>',
            name: 'Hujjat turi deklaratsiyasi',
            meaning: 'HTML5 standartini faollashtiruvchi buyruq',
            role: 'Quirks rejimidan asraydi',
            ruleOrBestPractice: 'Doimo faylning 1-qatorida, bo\'sh joy qoldirmasdan yoziladi.'
          }
        ]
      },
      {
        lineNumber: 2,
        code: '<html>',
        explanation: 'HTML hujjatining asosiy ildiz konteyneri boshlanadi.',
        tokens: [
          {
            token: '<html>',
            name: 'Root / Ildiz teg',
            meaning: 'Barcha HTML elementlarining bosh otasi',
            role: 'Butun sahifani qamrab oladi',
            ruleOrBestPractice: 'Fayl oxirida albatta </html> bilan yopilishi shart.'
          }
        ]
      },
      {
        lineNumber: 3,
        code: '  <head>',
        explanation: 'Bosh qism — texnik parametrlar bloki ochiladi.',
        tokens: [
          {
            token: '<head>',
            name: 'Bosh qism tegi',
            meaning: 'Foydalanuvchiga ko\'rinmaydigan sozlamalar maydoni',
            role: 'Meta ma\'lumotlar, CSS ulanishlari va title ni saqlaydi',
            ruleOrBestPractice: 'Har doim <body> dan oldin kelishi shart.'
          }
        ]
      },
      {
        lineNumber: 4,
        code: '    <title>Mening Birinchi Sahifam</title>',
        explanation: 'Brauzer yorlig\'idagi sahifa sarlavhasini belgilaydi.',
        tokens: [
          {
            token: '<title>',
            name: 'Yorliq sarlavhasi tegi',
            meaning: 'Brauzer tabida va qidiruv tizimlarida ko\'rinadigan nom',
            role: 'Sahifa mavzusini belgilaydi',
            ruleOrBestPractice: 'Har bir sahifada faqat bitta <title> bo\'lishi shart.'
          }
        ]
      },
      {
        lineNumber: 5,
        code: '  </head>',
        explanation: 'Bosh qism yakunlandi.',
        tokens: [
          {
            token: '</head>',
            name: 'Yopiluvchi head tegi',
            meaning: 'Texnik sozlamalar bloki tugaganini bildiradi',
            role: 'Keyingi blok (body) uchun yo\'l ochadi',
            ruleOrBestPractice: 'Slash (/) belgisi yopilishni anglatadi.'
          }
        ]
      },
      {
        lineNumber: 6,
        code: '  <body>',
        explanation: 'Foydalanuvchi ko\'radigan tana qismi ochiladi.',
        tokens: [
          {
            token: '<body>',
            name: 'Tana tegi',
            meaning: 'Ekranda ko\'rinadigan barcha kontentlar uyi',
            role: 'Foydalanuvchi ko\'radigan hamma narsani o\'z ichiga oladi',
            ruleOrBestPractice: 'Bir sahifada faqat bitta <body> bo\'ladi.'
          }
        ]
      },
      {
        lineNumber: 7,
        code: '    Salom, bu tana qismidagi matn!',
        explanation: 'Foydalanuvchi ekranda bevosita ko\'radigan matn.',
        tokens: [
          {
            token: 'Salom, bu tana...',
            name: 'Kontent',
            meaning: 'Sahifada aks etadigan haqiqiy xabar',
            role: 'Vizual ma\'lumot berish',
            ruleOrBestPractice: 'Har qanday vizual matn faqat body ichida bo\'ladi.'
          }
        ]
      },
      {
        lineNumber: 8,
        code: '  </body>',
        explanation: 'Tana qismi yakunlandi.',
        tokens: [
          {
            token: '</body>',
            name: 'Yopiluvchi body tegi',
            meaning: 'Vizual qism tugadi',
            role: 'Blokni yopadi',
            ruleOrBestPractice: '</html> dan oldin yopilishi shart.'
          }
        ]
      },
      {
        lineNumber: 9,
        code: '</html>',
        explanation: 'Butun HTML hujjati yakunlandi.',
        tokens: [
          {
            token: '</html>',
            name: 'Yopiluvchi html tegi',
            meaning: 'Faylning oxirgi nuqtasi',
            role: 'Brauzerga fayl to\'liq o\'qib bo\'linganini bildiradi',
            ruleOrBestPractice: 'Hujjatning eng oxirgi tegi bo\'ladi.'
          }
        ]
      }
    ],
    executionResult: {
      browserOutput: 'Salom, bu tana qismidagi matn!',
      whatHappensInternally: 'Brauzer <!DOCTYPE html> ni ko\'rib HTML5 rejimini yoqadi, head ichidagi title ni brauzer tabiga yozadi, body ichidagi matnni esa sahifaga chizadi.'
    }
  },
  quiz: [
    {
      id: 'q-html-05-1',
      question: '<!DOCTYPE html> ning asosiy vazifasi nima?',
      options: [
        'Brauzerga sahifani zamonaviy HTML5 standartida ochishni buyurish',
        'Sahifaga ranglar qo\'shish',
        'Rasm chizish',
        'Internet tezligini oshirish'
      ],
      correctIndex: 0,
      explanation: '<!DOCTYPE html> brauzerga HTML5 standartini yoqishni buyuradi.'
    },
    {
      id: 'q-html-05-2',
      question: 'Foydalanuvchi ekranda ko\'radigan barcha ma\'lumotlar qaysi teg ichida yozilishi shart?',
      options: [
        '<body>',
        '<head>',
        '<title>',
        '<!DOCTYPE>'
      ],
      correctIndex: 0,
      explanation: 'Ekranda ko\'rinadigan barcha matnlar, rasmlar va tugmalar faqat <body> ichida yoziladi.'
    },
    {
      id: 'q-html-05-3',
      question: '<title> tegi qayerda joylashishi kerak?',
      options: [
        '<head> ichida',
        '<body> ichida',
        'Faylning eng oxirida',
        '<!DOCTYPE> dan oldin'
      ],
      correctIndex: 0,
      explanation: '<title> tegi har doim <head> bloki ichida yoziladi va brauzer tabida ko\'rinadi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-05-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: DOCTYPE deklaratsiyasi',
      instruction: 'Birinchi qatorga to\'g\'ri <!DOCTYPE html> deklaratsiyasini yozing.',
      initialCode: '',
      hint: '<!DOCTYPE html>',
      solutionCode: '<!DOCTYPE html>',
      solutionExplanation: 'HTML5 ning boshlang\'ich deklaratsiyasi.',
      testValidation: {
        requiredSnippet: '<!DOCTYPE html>',
        message: 'Kodingizda "<!DOCTYPE html>" bo\'lishi shart.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-05-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: html teglari',
      instruction: '<html> ochuvchi va </html> yopuvchi teglarini yozing.',
      initialCode: '',
      hint: '<html>\n</html>',
      solutionCode: '<html>\n</html>',
      solutionExplanation: 'Ildiz teglar juftligi.',
      testValidation: {
        requiredSnippet: '<html>',
        message: 'Kodingizda "<html>" va "</html>" bo\'lishi zarur.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-05-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Title tegi',
      instruction: '<title>Mening Saytim</title> kodini yozing.',
      initialCode: '',
      hint: '<title>Mening Saytim</title>',
      solutionCode: '<title>Mening Saytim</title>',
      solutionExplanation: 'Brauzer tab sarlavhasi.',
      testValidation: {
        requiredSnippet: '<title>Mening Saytim</title>',
        message: 'Kodingizda "<title>Mening Saytim</title>" yozilishi kerak.'
      },
      xpReward: 20
    },
    {
      id: 'cw-html-05-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Head va Body tartibi',
      instruction: '<head></head> va undan keyin <body></body> bloklarini ketma-ket yozing.',
      initialCode: '',
      hint: '<head></head>\n<body></body>',
      solutionCode: '<head></head>\n<body></body>',
      solutionExplanation: 'Head har doim body dan oldin keladi.',
      testValidation: {
        requiredSnippet: '<head>',
        message: 'Kodingizda "<head>" va "<body>" bloklari to\'g\'ri ketma-ketlikda bo\'lsin.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-05-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Body ichiga matn yozish',
      instruction: '<body> ichiga "Salom dunyo" matnini joylashtiring.',
      initialCode: '<body>\n\n</body>',
      hint: '<body>\n  Salom dunyo\n</body>',
      solutionCode: '<body>\n  Salom dunyo\n</body>',
      solutionExplanation: 'Ko\'rinadigan kontent body ichiga yoziladi.',
      testValidation: {
        requiredSnippet: 'Salom dunyo',
        message: '<body> ichida "Salom dunyo" matni bo\'lishi lozim.'
      },
      xpReward: 30
    },
    {
      id: 'cw-html-05-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: To\'liq HTML5 Shablonini Yozish',
      instruction: 'Noldan boshlab to\'liq HTML5 shablonini yozing: <!DOCTYPE html>, <html>, <head> ichida <title>Dars 5</title>, va <body> ichida "Mening birinchi to\'liq sahifam".',
      initialCode: '',
      hint: 'DOCTYPE, html, head, title, body barchasi to\'g\'ri ierarxiyada yozilsin',
      solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Dars 5</title>
  </head>
  <body>
    Mening birinchi to'liq sahifam
  </body>
</html>`,
      solutionExplanation: 'Mukammal standart HTML5 hujjati.',
      testValidation: {
        requiredSnippet: '<!DOCTYPE html>',
        message: 'To\'liq shablon to\'g\'ri yozilishi shart!'
      },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-05-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: Shablonni yoddan yozish',
      description: 'Hech qayerga qaramasdan, HTML5 ning 5 ta asosiy qismini o\'z qo\'lingiz bilan to\'liq yozib chiqing.',
      requirements: ['DOCTYPE, html, head, title, body'],
      starterCode: '<!-- HTML5 asosiy tuzilishi -->\n',
      rubric: ['Xatosiz to\'liq shablon (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<!DOCTYPE html>', '<html>', '<head>', '<body>'],
        minCharacters: 50,
        guidance: 'To\'liq shablonni yozing.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-05-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Head va Body farqi inshosi',
      description: 'Nima uchun matnlar head ichiga yozilmasligi kerakligini o\'z so\'zlaringiz bilan tushuntiring.',
      requirements: ['Head va Body rollari tahlili'],
      starterCode: '',
      rubric: ['Tushunish sifati (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['body'],
        minCharacters: 35,
        guidance: 'Head texnik ekanligini, body vizual ekanligini ta\'kidlang.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-05-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: O\'z sahifangizga nom berish',
      description: '<title> tegi ichiga o\'zingizning orzuingizdagi loyiha nomini yozib, to\'liq shablon tuzing.',
      requirements: ['To\'g\'ri joylashgan <title>'],
      starterCode: '',
      rubric: ['To\'g\'ri sintaksis (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<title>'],
        minCharacters: 40,
        guidance: 'Title to\'g\'ri head ichida bo\'lsin.'
      },
      xpReward: 40
    },
    {
      id: 'hw-html-05-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Haqiqiy sayt kodini ko\'rish',
      description: 'Istalgan saytda (masalan, google.com) sichqonchaning o\'ng tugmasini bosib "View Page Source" (Sahifa manbasini ko\'rish) ni bosing. Eng birinchi 10 qatorda qanday teglarni ko\'rganingizni yozing.',
      requirements: ['Haqiqiy veb sayt tahlili'],
      starterCode: '',
      rubric: ['Real tadqiqot (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<!DOCTYPE html>'],
        minCharacters: 30,
        guidance: 'Haqiqiy saytdagi DOCTYPE va html ni ko\'ring.'
      },
      xpReward: 60
    },
    {
      id: 'hw-html-05-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: 1-Modul Yakuniy Loyihasi: Birinchi Veb Sahifam',
      description: 'Noldan boshlab to\'liq index.html faylini shakllantiring: sarlavhasiga o\'z ismingizni qo\'ying, body ichiga esa kelajak rejalaringizni yozing.',
      requirements: ['To\'liq standart shablon', 'Mazmunli matn'],
      starterCode: '<!-- 1-Modul Yakuniy Loyihasi -->\n',
      rubric: ['Loyiha to\'liqligi va toza kod (100 ball)'],
      evaluationCriteria: {
        requiredKeywords: ['<!DOCTYPE html>', '<html>', '<head>', '<body>'],
        minCharacters: 70,
        guidance: 'Mukammal HTML5 shabloni.'
      },
      xpReward: 100
    }
  ],
  criteriaToProceed: [
    'HTML5 ning 5 ta asosiy blokini to\'liq o\'zlashtirish',
    'Testdan kamida 80% natija olish',
    'Barcha amaliy sinf ishlarini bajarish'
  ],
  resources: [
    {
      title: 'MDN: The HTML syntax',
      url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Getting_started',
      type: 'doc',
      description: 'Rasmiy MDN hujjatida HTML anatomiyasi va asosiy strukturasi.'
    }
  ],
  conclusion: {
    whatLearnedToday: [
      '<!DOCTYPE html> brauzerga HTML5 standartini yoqishini',
      '<html>, <head>, <title> va <body> teglari vazifasini',
      'Foydalanuvchi ko\'radigan barcha ma\'lumotlar faqat body da bo\'lishini'
    ],
    functionsMastered: ['HTML5 asosiy shablonini qurish'],
    codeSkillsAcquired: ['Toza arxitekturali veb sahifa yaratish'],
    nextLessonPreview: 'Tabriklaymiz! 1-Modul yakunlandi! 6-Darsda birinchi haqiqiy tegimiz — <h1> elementi bilan tanishamiz!',
    nextLessonId: 'html-text-h1'
  }
};
