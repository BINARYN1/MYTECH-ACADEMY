import { Lesson } from '../../../types';

// ==========================================
// 12-DARS: <p> ELEMENTI — PARAGRAF
// ==========================================
export const lessonHtml12: Lesson = {
  id: 'html-text-p',
  title: '12-Dars: p Elementi — Paragraf va Asosiy Matn',
  slug: 'html-text-p',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '3-Modul: Paragraf va Ajratuvchi Elementlar (p, br, hr)',
  summary: "Oddiy matn bloki — <p> (paragraf) elementi. Sarlavhalar ostiga matn yozish, blokli element mohiyati va avtomatik bo'sh joylar.",
  learningObjectives: [
    "<p> (paragraf) elementi nima va nima uchun kerakligini to'liq bilish",
    "Sarlavha (h1-h6) va oddiy matn (<p>) o'rtasidagi farqni anglash",
    "<p> tegi blokli (block-level) element ekanini va yangi qatordan boshlanishini tushunish",
    "Sarlavha ostida chiroyli matnli paragraflar yarata olish"
  ],
  todayWeLearn: {
    lessonTitle: '12-Dars: p Elementi',
    goal: "Veb-sahifaning asosiy o'qiladigan matn bloki bo'lgan <p> (paragraf) elementini mukammal o'rganish.",
    concepts: [
      '<p> nima?',
      'Nima uchun kerak?',
      'Sarlavhalar bilan farqi nima?',
      'Brauzerda qanday ko\'rinadi?'
    ],
    functionsAndKeywords: ['<p>', 'Paragraph', 'Block Element', 'Text'],
    whatYouCanDoAtEnd: [
      'Saytingizdagi barcha oddiy matnlarni to\'g\'ri <p> tegi ichida yozasiz',
      'Sarlavha ostiga matn joylashtirib, to\'liq maqola qurasiz',
      '6 ta yangi sinf ishi mashqlarini bajarasiz'
    ],
    prerequisitesOrConnection: "Oldingi darslarda sarlavhalarni (h1-h6) o'rgandik. Endi ularning ostiga yoziladigan asosiy matnni o'rganamiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<p> — bu 'Paragraph' (Paragraf / Xatboshi) so'zining bosh harfidir. U veb-sahifadagi barcha oddiy matnlar, maqolalar va tavsiflarni ifodalovchi asosiy blok elementdir.",
    whyNeeded: "Agar matnni shunchaki tegsiz yozsangiz, brauzer qayerda yangi xatboshi boshlanganini bilmaydi. <p> tegi matnni alohida xatboshiga oladi va uning tepasidan hamda pastidan avtomatik chiroyli bo'sh joy (margin) qoldiradi.",
    whereUsed: "Internetdagi barcha yangiliklar, kitoblar, xabarlar va mahsulot tavsiflarida.",
    problemSolved: "Matnlarning bir-biriga yopishib ketishining oldini oladi va o'qishni qulay qiladi.",
    realWorldAnalogy: "Kitob yoki daftardagi 'Qizil qator' (yangi xatboshi)ni tasavvur qiling. Har bir yangi fikr yangi xatboshidan boshlanadi. <p> — aynan shu yangi xatboshidir.",
    keyTerminology: [
      { english: 'Paragraph', uzbek: 'Paragraf / Xatboshi', definition: 'Alohida matn bloki' },
      { english: 'Block-level element', uzbek: 'Blokli element', definition: 'Butun qator kengligini egallab, yangi qatordan tushuvchi element' }
    ]
  },
  theoryMarkdown: `
# 12-Dars: p Elementi — Paragraf va Asosiy Matn

Assalomu alaykum! Sarlavhalarni (h1-h6) mukammal o'rganib oldik. 
Endi savol tug'iladi: **Sarlavhaning ostidagi oddiy gaplarni qaysi teg ichiga yozamiz?**
Javob: **\`<p>\` (paragraf) tegi ichiga!**

---

## 1. Bugun nimani o'rganamiz?
- **<p> nima?**
- **Nima uchun oddiy matnni <p> ichiga yozish shart?**
- **Sarlavhalar (h1-h6) bilan <p> ning farqi nima?**
- **Brauzerda qanday ko'rinadi?**

---

## 2. Nazariy tushuntirish
**\`<p>\`** — inglizcha **"Paragraph"** (Paragraf yoki Xatboshi) so'zining qisqartmasidir.

Har qanday kitob, maqola yoki yangilikni o'qiganingizda katta sarlavhadan keyin oddiy matn keladi. 
Veb dasturlashda ana shu barcha oddiy matnlar faqat va faqat **\`<p>\`** tegi ichida yozilishi shart!

### Nega oddiy matnni shunchaki yozib qo'yish mumkin emas?
Chunki:
1. Brauzer **\`<p>\`** tegini ko'rganda, matnni alohida mustaqil blok deb tushunadi.
2. Har bir **\`<p>\`** dan oldin va keyin brauzer avtomatik ravishda **bo'sh joy (oraliq masofa)** qoldiradi.
3. Yangi **\`<p>\`** har doim **yangi qatordan** boshlanadi!

---

## 3. Kod namunasi
\`\`\`html
<p>Bu oddiy matnli paragrafdir.</p>
\`\`\`

### Sarlavha va Paragraf birgalikda:
\`\`\`html
<h1>Mening Yangi Veb Sahifam</h1>
<p>Assalomu alaykum! Men bugun HTML darslarida paragraf yaratishni o'rgandim.</p>
\`\`\`

---

## 4. Kodni belgilarigacha tushuntirish
- **\`<\`** — Ochuvchi burchakli qavs.
- **\`p\`** — Teg nomi (Paragraph). Har doim kichik harfda!
- **\`>\`** — Burchakli qavsning yopilishi.
- **\`Bu oddiy matn...\`** — Foydalanuvchi o'qiydigan kontent.
- **\`</\`** — Yopuvchi teg prefiksi (slash).
- **\`p\`** — Yopilayotgan teg nomi.
- **\`>\`** — Yopuvchi burchakli qavs.

### Sarlavha va <p> farqi:
- **<h1> - <h6>**: Sarlavha, shrifti qalin (bold) va yirik bo'ladi.
- **<p>**: Oddiy matn, qalin emas, ko'zni toliqtirmaydigan qulay o'lchamda (taxminan 16 piksel) bo'ladi.

---

## 5. Brauzerdagi natija
Brauzer ikkita ketma-ket **\`<p>\`** ni bir-biriga yopishtirib yubormaydi, ularning orasiga chiroyli xatboshi masofasini qo'yib beradi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<h1>HTML Asoslari</h1>\n<p>HTML veb-sahifaning asosiy skeletini tashkil qiladi.</p>',
    explanation: 'Sarlavha va paragrafning to\'g\'ri uyg\'unligi.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<p>Salom, dunyo!</p>',
    title: 'p Elementining Belgilar Tahlili',
    overview: 'Paragraf elementining har bir belgisi va roli.',
    lines: [
      {
        lineNumber: 1,
        code: '<p>Salom, dunyo!</p>',
        explanation: 'Paragraf tegi ochiladi, matn yoziladi va </p> bilan yopiladi.',
        tokens: [
          { token: '<', name: 'Ochuvchi qavs', meaning: 'Teg boshlanishi', role: 'Signal beradi', ruleOrBestPractice: 'Doimo teg boshida bo\'ladi.' },
          { token: 'p', name: 'Teg nomi', meaning: 'Paragraph (Paragraf)', role: 'Matn bloki yaratadi', ruleOrBestPractice: 'Kichik harfda yoziladi.' },
          { token: '>', name: 'Qavs yopilishi', meaning: 'Ochuvchi teg tugadi', role: 'Matnga yo\'l ochadi', ruleOrBestPractice: 'Teg nomidan so\'ng qo\'yiladi.' },
          { token: 'Salom, dunyo!', name: 'Matn kontenti', meaning: 'O\'qiladigan oddiy gap', role: 'Foydalanuvchiga ma\'lumot beradi', ruleOrBestPractice: 'Imlosi to\'g\'ri bo\'lsin.' },
          { token: '</p>', name: 'Yopuvchi teg', meaning: 'Paragraf tugadi', role: 'Xatboshini yakunlaydi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: {
      browserOutput: 'Salom, dunyo!',
      whatHappensInternally: 'Brauzer DOM daraxtiga p tugunini joylaydi, normal shrift (16px, 400 weight) beradi va tepa-pastidan margin (oraliq bo\'sh joy) ajratadi.'
    }
  },
  quiz: [
    {
      id: 'q-html-12-1',
      question: '<p> harfi qaysi inglizcha so\'zning qisqartmasi?',
      options: ['Paragraph (Paragraf / Xatboshi)', 'Page (Sahifa)', 'Program (Dastur)', 'Picture (Rasm)'],
      correctIndex: 0,
      explanation: '<p> — Paragraph (Paragraf / Xatboshi) so\'zining qisqartmasidir.'
    },
    {
      id: 'q-html-12-2',
      question: 'Sarlavhalar (h1-h6) va <p> o\'rtasidagi asosiy farq nima?',
      options: [
        'Sarlavhalar yirik va qalin bo\'ladi, <p> esa o\'qishga qulay oddiy matndir',
        '<p> faqat rasmlar uchun ishlatiladi',
        'Hech qanday farqi yo\'q',
        '<p> sahifada ko\'rinmaydi'
      ],
      correctIndex: 0,
      explanation: 'Sarlavhalar mavzu nomini bildiradi (qalin va katta), <p> esa oddiy tushuntirish matnidir.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-12-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy paragraf',
      instruction: '<p>Salom, dunyo!</p> kodini yozing.',
      initialCode: '',
      hint: '<p>Salom, dunyo!</p>',
      solutionCode: '<p>Salom, dunyo!</p>',
      solutionExplanation: 'Standart paragraf sintaksisi.',
      testValidation: { requiredSnippet: '<p>Salom, dunyo!</p>', message: 'Kodingizda "<p>Salom, dunyo!</p>" yozilsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-12-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: O\'zingiz haqingizda matn',
      instruction: '<p>Men veb dasturlashni o\'rganmoqdaman.</p> kodini yozing.',
      initialCode: '<p></p>',
      hint: '<p>Men veb dasturlashni o\'rganmoqdaman.</p>',
      solutionCode: '<p>Men veb dasturlashni o\'rganmoqdaman.</p>',
      solutionExplanation: 'Paragraf matni.',
      testValidation: { requiredSnippet: 'Men veb dasturlashni o\'rganmoqdaman.', message: 'Matn <p> ichida to\'g\'ri yozilsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-12-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopiluvchi </p> ni tuzatish',
      instruction: 'Quyidagi xato kodda yopiluvchi </p> unutilgan. Uni to\'g\'rilang.',
      initialCode: '<p>Yopilmagan matn',
      hint: 'Oxiriga </p> qo\'shing',
      solutionCode: '<p>Yopilmagan matn</p>',
      solutionExplanation: 'Paragraf doimo </p> bilan yopiladi.',
      testValidation: { requiredSnippet: '</p>', message: 'Yopuvchi </p> tegi bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-12-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Ikkita alohida paragraf',
      instruction: 'Ikkita alohida paragraf yozing: birinchisida "Birinchi xatboshi.", ikkinchisida "Ikkinchi xatboshi." bo\'lsin.',
      initialCode: '',
      hint: '<p>Birinchi xatboshi.</p>\n<p>Ikkinchi xatboshi.</p>',
      solutionCode: '<p>Birinchi xatboshi.</p>\n<p>Ikkinchi xatboshi.</p>',
      solutionExplanation: 'Ikkita alohida paragrafning bo\'sh joy bilan ajralishi.',
      testValidation: { requiredSnippet: '<p>Ikkinchi xatboshi.</p>', message: 'Ikkala paragraf ham to\'g\'ri yozilsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-12-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Sarlavha va Paragraf',
      instruction: '<h1>Sarlavha</h1> va uning ostida <p>Bu sarlavhaga tegishli matn.</p> yozing.',
      initialCode: '',
      hint: '<h1>Sarlavha</h1>\n<p>Bu sarlavhaga tegishli matn.</p>',
      solutionCode: '<h1>Sarlavha</h1>\n<p>Bu sarlavhaga tegishli matn.</p>',
      solutionExplanation: 'Sarlavha va paragraf uyg\'unligi.',
      testValidation: { requiredSnippet: '<h1>Sarlavha</h1>', message: 'h1 va p to\'g\'ri tartibda bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-12-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Kichik Maqola Bloki',
      instruction: 'Bosh sarlavha <h1>HTML Nima?</h1>, uning ostida <p>HTML bu belgilash tili.</p>, keyin bo\'lim sarlavhasi <h2>Nega kerak?</h2> va uning ostida <p>U sahifa skeletini tuzadi.</p> yozing.',
      initialCode: '',
      hint: 'h1 -> p -> h2 -> p ketma-ketligi',
      solutionCode: '<h1>HTML Nima?</h1>\n<p>HTML bu belgilash tili.</p>\n<h2>Nega kerak?</h2>\n<p>U sahifa skeletini tuzadi.</p>',
      solutionExplanation: 'To\'liq professional maqola strukturasi.',
      testValidation: { requiredSnippet: '<h2>Nega kerak?</h2>', message: 'h1, p, h2, p to\'liq to\'g\'ri yozilishi shart!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-12-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: O\'zingiz haqingizda 3 paragraf',
      description: 'Ismingiz, sevimli mashg\'ulotingiz va maqsadingizni 3 ta alohida <p> teglari orqali bayon eting.',
      requirements: ['3 ta alohida <p> tegi'],
      starterCode: '<!-- 3 ta paragraf -->\n',
      rubric: ['Har bir paragraf to\'g\'ri yopilgan (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<p>', '</p>'], minCharacters: 40, guidance: 'Kamida 3 ta <p> bloki tuzing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-12-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Nega <p> ishlatish shartligi',
      description: 'Matnni shunchaki tegsiz yozish bilan <p> ichida yozish orasidagi farqni tushuntiring.',
      requirements: ['Blok va bo\'sh joylar izohi'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['paragraf'], minCharacters: 30, guidance: 'Oraliq masofalar haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-12-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Sevimli kitobingiz tavsifi',
      description: '<h1>Kitob Nomi</h1> va uning ostida 2 ta <p> bilan kitob haqidagi taassurotingizni yozing.',
      requirements: ['1 ta h1', '2 ta p'],
      starterCode: '',
      rubric: ['To\'g\'ri struktura (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<p>'], minCharacters: 40, guidance: 'h1 va 2 ta p yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-12-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Yangiliklar maqolasi andazasi',
      description: 'Kun.uz dagi yangilik kabi: <h1>Bosh Yangilik</h1>, <h2>Tafsilotlar</h2> va 3 ta <p> xatboshilari tuzing.',
      requirements: ['h1, h2 va 3 ta p'],
      starterCode: '',
      rubric: ['Real moslik va toza kod (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<h2>', '<p>'], minCharacters: 50, guidance: 'Yangilik maqolasini shakllantiring.' },
      xpReward: 60
    },
    {
      id: 'hw-html-12-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Birinchi To\'liq Matnli Sahifa Loyihasi',
      description: 'O\'zingiz tanlagan erkin mavzuda 1 ta h1, 2 ta h2 va har bir h2 ostida 2 tadan <p> (jami 4 ta <p>) bo\'lgan to\'liq veb sahifa matnini yarating.',
      requirements: ['1 ta h1', '2 ta h2', '4 ta p'],
      starterCode: '<!-- Birinchi To\'liq Matnli Sahifa -->\n',
      rubric: ['To\'liqlik va toza arxitektura (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<h2>', '<p>'], minCharacters: 70, guidance: 'To\'liq matnli blok yarating.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<p> tegining mohiyatini bilish', 'Sarlavhalar ostiga matn yozishni o\'zlashtirish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: p element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/p', type: 'doc', description: 'p elementi spetsifikatsiyasi.' }],
  conclusion: {
    whatLearnedToday: [
      '<p> Paragraph — oddiy matn va xatboshilar tegi ekanini',
      '<p> avtomatik ravishda oraliq bo\'sh joy qoldirishini',
      'Sarlavhalar va paragraflarni to\'g\'ri birlashtirishni'
    ],
    functionsMastered: ['<p>Matn</p>'],
    codeSkillsAcquired: ['To\'liq matnli maqolalar shakllantirish'],
    nextLessonPreview: '13-Darsda matn ichida yangi qatorga tushish — <br> (Line Break) toq elementi bilan tanishamiz!',
    nextLessonId: 'html-text-br'
  }
};

// ==========================================
// 13-DARS: <br> ELEMENTI — QATORNI BO'LISH
// ==========================================
export const lessonHtml13: Lesson = {
  id: 'html-text-br',
  title: '13-Dars: br Elementi — Qatorni Bo\'lish (Line Break)',
  slug: 'html-text-br',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '3-Modul: Paragraf va Ajratuvchi Elementlar (p, br, hr)',
  summary: "Matn ichida yangi qatordan tushish (Enter) — <br> toq (void) elementi. Nega uning yopiluvchi tegi yo'q? She'rlar va manzillarni to'g'ri yozish.",
  learningObjectives: [
    "<br> elementi nima va uning yopiluvchi tegi nega yo'qligini tushunish",
    "Toq teg (void / self-closing element) tushunchasini o'rganish",
    "<p> va <br> o'rtasidagi farqni bilish (yangi paragraf vs shunchaki yangi qator)"
  ],
  todayWeLearn: {
    lessonTitle: '13-Dars: br Elementi',
    goal: "Bitta paragraf ichida yangi qatorga tushish uchun xizmat qiluvchi <br> toq elementini o'rganish.",
    concepts: [
      '<br> nima?',
      'Nega uning yopiluvchisi (</br>) yo\'q?',
      'Toq teg (void tag) nima?',
      '<p> bilan <br> ning farqi nima?'
    ],
    functionsAndKeywords: ['<br>', 'Line Break', 'Void Tag', 'Single Tag'],
    whatYouCanDoAtEnd: [
      'Matn ichida istalgan joyda yangi qatorga tusha olasiz',
      'She\'rlar va manzillarni to\'g\'ri formatda yoza olasiz'
    ],
    prerequisitesOrConnection: "12-darsdagi <p> tegi ichida yangi qator hosil qilishni o'rganamiz.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<br> — bu 'Break' (Line Break / Qatorni bo'lish) so'zining qisqartmasi. U matn ichida xuddi klaviaturadagi Enter tugmasini bosgandek, keyingi so'zlarni yangi qatordan tushiradi.",
    whyNeeded: "HTML da klaviaturada qancha Enter bossangiz ham brauzer uni hisobga olmaydi (bitta probel deb o'ylaydi). Yangi qatorga o'tish uchun albatta <br> kerak bo'ladi!",
    whereUsed: "She'rlar, qo'shiq matnlari, ko'cha manzillari va aloqa ma'lumotlarida.",
    problemSolved: "Yangi paragraf ochmasdan, bitta xatboshi ichida yangi qatorga tushish muammosini hal qiladi.",
    realWorldAnalogy: "Klaviaturadagi Enter yoki Shift+Enter tugmasi. Yangi sahifaga o'tmaysiz, shunchaki pastki qatorga tushasiz.",
    keyTerminology: [
      { english: 'Line Break', uzbek: 'Qatorni bo\'lish', definition: 'Matnni yangi qatorga ko\'chirish' },
      { english: 'Void Element', uzbek: 'Toq / Bo\'sh element', definition: 'Ichida kontent saqlamaydigan va yopiluvchi jufti bo\'lmagan teg' }
    ]
  },
  theoryMarkdown: `
# 13-Dars: br Elementi — Qatorni Bo'lish (Line Break)

Bugun biz HTML dagi **birinchi TOQ (juftsiz) tegimiz** bilan tanishamiz!

---

## 1. Bugun nimani o'rganamiz?
- **<br> nima?**
- **Nega uning yopiluvchisi (\`</br>\`) yo'q?**
- **Toq teg (Void Tag) nima degani?**
- **Klaviaturadagi Enter nega HTML da ishlamaydi?**

---

## 2. Nazariy tushuntirish
Siz kod yozayotganda klaviaturadan Enter tugmasini 10 marta bossangiz ham, brauzer ekranda ularning hammasini **bitta oddiy probel** deb hisoblaydi!
Chunki brauzer Enterni tushunmaydi, u faqat teglarni tushunadi.

Bitta matn ichida yangi qatorga tushish uchun maxsus **\`<br>\`** tegi ishlatiladi.

### Oltin qoida: TOQ TEG (Void Tag)!
Shu paytgacha o'rgangan hamma teglarimiz juft edi:
- \`<h1>\` bilan ochilib, \`</h1>\` bilan yopilardi.
- \`<p>\` bilan ochilib, \`</p>\` bilan yopilardi.

Ammo **\`<br>\`** ning ichida hech qanday matn bo'lmaydi! U shunchaki: *"Shu joydan yangi qatorga sakra!"* degan buyruqdir.
Shuning uchun **\`<br>\`** ning yopiluvchi tegi **YO'Q!**
> ❌ \`<br></br>\` deb yozish MUTLAQO XATO!
> ✅ Shunchaki \`<br>\` deb yoziladi!

---

## 3. Kod namunasi
\`\`\`html
<p>Toshkent shahri,<br>Chilonzor tumani.</p>
\`\`\`

Yoki she'r yozganda:
\`\`\`html
<p>
  Vatan — sajdagohim kabi muqaddas,<br>
  Uni sevmamoqlik menga emas qasd.
</p>
\`\`\`

---

## 4. Belgilar tahlili
- **\`<\`** — Burchakli qavs.
- **\`br\`** — Break (Qatorni bo'lish buyrug'i).
- **\`>\`** — Burchakli qavsning yopilishi.
- Yopuvchi jufti yo'q, o'zi yolg'iz ishlaydi.

---

## 5. Brauzerdagi natija
Brauzer \`<br>\` ni ko'rgan zahoti matnni shu zahoti pastki qatorga ko'chiradi, lekin yangi paragraf ochmaydi (oraliq masofa katta bo'lmaydi).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Birinchi qator<br>Ikkinchi qator</p>',
    explanation: '<br> tegi orqali yangi qatorga o\'tish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<p>Birinchi qator<br>Ikkinchi qator</p>',
    title: '<br> Toq Elementi Tahlili',
    overview: 'Paragraf ichida qatorni bo\'lish.',
    lines: [
      {
        lineNumber: 1,
        code: '<p>Birinchi qator<br>Ikkinchi qator</p>',
        explanation: 'Paragraf ichida <br> orqali keyingi so\'z yangi qatorga tushadi.',
        tokens: [
          { token: '<br>', name: 'Line break toq tegi', meaning: 'Yangi qatorga tushish buyrug\'i', role: 'Matnni pastga ko\'chiradi', ruleOrBestPractice: 'Yopiluvchi tegi bo\'lmaydi.' }
        ]
      }
    ],
    executionResult: {
      browserOutput: 'Birinchi qator\nIkkinchi qator',
      whatHappensInternally: 'Brauzer <br> ni ko\'rganda inline oqimni to\'xtatib, keyingi belgilarni pastki satr boshidan chizadi.'
    }
  },
  quiz: [
    {
      id: 'q-html-13-1',
      question: '<br> tegining yopiluvchi </br> jufti bormi?',
      options: ['Yo\'q, <br> toq teg (void element) bo\'lib, uning yopiluvchisi bo\'lmaydi', 'Ha, albatta bor', 'Faqat sarlavha ichida bor', 'Faqat kechasi ishlaydi'],
      correctIndex: 0,
      explanation: '<br> ichida kontent bo\'lmagan toq elementdir, uning yopiluvchi jufti yo\'q.'
    },
    {
      id: 'q-html-13-2',
      question: '<br> tegi qachon eng ko\'p ishlatiladi?',
      options: ['She\'rlar, qo\'shiqlar va ko\'cha manzillarida yangi qatorga tushish uchun', 'Rasmni kattalashtirish uchun', 'Sahifani yopish uchun', 'Rang berish uchun'],
      correctIndex: 0,
      explanation: '<br> bitta paragraf ichida yangi satrga o\'tish kerak bo\'lganda (she\'r, manzil) ishlatiladi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-13-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy qator tashlash',
      instruction: '<p>Salom<br>Dunyo</p> kodini yozing.',
      initialCode: '',
      hint: '<p>Salom<br>Dunyo</p>',
      solutionCode: '<p>Salom<br>Dunyo</p>',
      solutionExplanation: '<br> orqali ikki so\'zni ikki qatorga bo\'lish.',
      testValidation: { requiredSnippet: '<br>', message: 'Kodingizda "<br>" tegi bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-13-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Ism va Familiya',
      instruction: 'Paragraf ichida ismingizni yozib, <br> qo\'yib, pastki qatorda familiyangizni yozing.',
      initialCode: '<p></p>',
      hint: '<p>Ali<br>Valiyev</p>',
      solutionCode: '<p>Ali<br>Valiyev</p>',
      solutionExplanation: 'Ism va familiyani bo\'lish.',
      testValidation: { requiredSnippet: '<br>', message: 'Paragraf ichida <br> bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-13-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Xato yopilishni to\'g\'rilash',
      instruction: 'Quyidagi noto\'g\'ri yozilgan <br></br> kodini to\'g\'ri toq ko\'rinishga keltiring.',
      initialCode: '<p>A<br></br>B</p>',
      hint: '</br> ni o\'chirib tashlang, faqat <br> qolsin',
      solutionCode: '<p>A<br>B</p>',
      solutionExplanation: '<br> ning yopiluvchisi bo\'lmaydi.',
      testValidation: { requiredSnippet: '<p>A<br>B</p>', message: 'Kodingizda "</br>" bo\'lmasligi shart!' },
      xpReward: 20
    },
    {
      id: 'cw-html-13-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: 3 Qatorli Manzil',
      instruction: 'Bitta <p> ichida 3 qatordan iborat manzil yozing: "O\'zbekiston", <br>, "Toshkent", <br>, "Amir Temur ko\'chasi".',
      initialCode: '',
      hint: '<p>O\'zbekiston<br>Toshkent<br>Amir Temur ko\'chasi</p>',
      solutionCode: '<p>O\'zbekiston<br>Toshkent<br>Amir Temur ko\'chasi</p>',
      solutionExplanation: 'Ikkita <br> bilan 3 ta qator hosil qilish.',
      testValidation: { requiredSnippet: 'O\'zbekiston<br>Toshkent<br>', message: 'Ikkita <br> tegi to\'g\'ri ishlatilsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-13-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: She\'riy Misra',
      instruction: 'Ikki misrali she\'rni <p> ichida <br> bilan ajratib yozing: "Salom ey gulshan,<br>Salom ey vatan".',
      initialCode: '',
      hint: '<p>Salom ey gulshan,<br>Salom ey vatan</p>',
      solutionCode: '<p>Salom ey gulshan,<br>Salom ey vatan</p>',
      solutionExplanation: 'She\'riyatda <br> ning klassik qo\'llanilishi.',
      testValidation: { requiredSnippet: 'gulshan,<br>', message: 'She\'r misralari <br> bilan bo\'linsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-13-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Aloqa Bo\'limi Kartasi',
      instruction: '<h2>Bog\'lanish</h2> sarlavhasi va uning ostida <p>Telefon: +998901234567<br>Email: info@mytech.uz<br>Manzil: Toshkent</p> yozing.',
      initialCode: '',
      hint: 'h2 ostida <p> ichida ikkita <br>',
      solutionCode: '<h2>Bog\'lanish</h2>\n<p>Telefon: +998901234567<br>Email: info@mytech.uz<br>Manzil: Toshkent</p>',
      solutionExplanation: 'Professional aloqa bloki.',
      testValidation: { requiredSnippet: '<h2>Bog\'lanish</h2>', message: 'h2 va <p> ichidagi <br> lar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-13-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 4 misrali to\'liq she\'r',
      description: 'Sevimli 4 misrali to\'rtligingizni bitta <p> ichida <br> teglari orqali chiroyli formatda yozing.',
      requirements: ['1 ta p', '3 ta br'],
      starterCode: '<!-- 4 misrali she\'r -->\n',
      rubric: ['She\'r formati to\'g\'riligi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<p>', '<br>', '</p>'], minCharacters: 40, guidance: 'Bitta <p> ichida 3 ta <br> qo\'llang.' },
      xpReward: 40
    },
    {
      id: 'hw-html-13-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Toq teg tushunchasi inshosi',
      description: 'Nima uchun ba\'zi teglar (h1, p) juft, lekin <br> toq bo\'lishini o\'z so\'zlaringiz bilan izohlang.',
      requirements: ['Toq teg mohiyati'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['kontent'], minCharacters: 30, guidance: 'Ichida kontent saqlamasligini tushuntiring.' },
      xpReward: 40
    },
    {
      id: 'hw-html-13-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Shaxsiy vizitka',
      description: 'Vizitka matnini yarating: Ismingiz, Kasbingiz, Shahringiz <br> bilan ajratilgan bo\'lsin.',
      requirements: ['Vizitka karkasi'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<br>'], minCharacters: 30, guidance: 'Vizitka matnini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-13-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Do\'kon ish vaqti jadvali',
      description: 'Dushanba - Juma: 09:00 - 18:00<br>Shanba: 10:00 - 15:00<br>Yakshanba: Dam olish kuni matnini yarating.',
      requirements: ['Ish vaqti tavsifi'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<br>'], minCharacters: 40, guidance: 'Ish vaqtini yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-13-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Aloqa Sahifasi Loyihasi',
      description: '<h1>Biz Bilan Bog\'laning</h1>, <h2>Bosh Ofis</h2> va <p> ichida to\'liq manzil, telefon va emailni <br> bilan ajratilgan holda loyihalashtiring.',
      requirements: ['h1, h2, p va kamida 3 ta br'],
      starterCode: '<!-- Aloqa Sahifasi Loyihasi -->\n',
      rubric: ['Mukammal aloqa bloki (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<h2>', '<p>', '<br>'], minCharacters: 60, guidance: 'To\'liq aloqa sahifasi.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<br> toq teg ekanini tushunish', '</br> yozilmasligini bilish', 'Sinf ishlarini topshirish'],
  resources: [{ title: 'MDN: br element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/br', type: 'doc', description: 'br elementi spetsifikatsiyasi.' }],
  conclusion: {
    whatLearnedToday: [
      '<br> matn ichida yangi qatorga tushishini',
      '<br> toq teg (void element) bo\'lib, yopiluvchisi yo\'qligini',
      'She\'rlar va manzillarni to\'g\'ri formatlashni'
    ],
    functionsMastered: ['<br>'],
    codeSkillsAcquired: ['Toq teglar bilan ishlash'],
    nextLessonPreview: '14-Darsda sahifada chiroyli gorizontal ajratuvchi chiziq tortish — <hr> toq elementi bilan tanishamiz!',
    nextLessonId: 'html-text-hr'
  }
};

// ==========================================
// 14-DARS: <hr> ELEMENTI — AJRATUVCHI CHIZIQ
// ==========================================
export const lessonHtml14: Lesson = {
  id: 'html-text-hr',
  title: '14-Dars: hr Elementi — Gorizontal Ajratuvchi Chiziq',
  slug: 'html-text-hr',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '3-Modul: Paragraf va Ajratuvchi Elementlar (p, br, hr)',
  summary: "Sahifadagi turli mavzular orasiga chiroyli ajratuvchi gorizontal chiziq tortish — <hr> toq elementi. Semantik ajratish va toza kod.",
  learningObjectives: [
    "<hr> (Horizontal Rule) elementi nima va nega kerakligini bilish",
    "<hr> ham <br> kabi toq teg ekanini va yopiluvchisi yo'qligini tushunish",
    "Mavzular va bo'limlar orasiga chiziq tortib, sahifani vizual ajratish"
  ],
  todayWeLearn: {
    lessonTitle: '14-Dars: hr Elementi',
    goal: "Mavzularni bir-biridan vizual va semantik ajratuvchi gorizontal chiziq — <hr> elementini o'rganish.",
    concepts: [
      '<hr> nima?',
      'Horizontal Rule nima degani?',
      'Toq teg xususiyati',
      'Brauzerda qanday ko\'rinadi?'
    ],
    functionsAndKeywords: ['<hr>', 'Horizontal Rule', 'Divider', 'Separator'],
    whatYouCanDoAtEnd: [
      'Bo\'limlar orasiga toza gorizontal chiziq torta olasiz',
      'Sahifangizni tartibli va estetik ko\'rinishga keltirasiz'
    ],
    prerequisitesOrConnection: "Oldingi darslardagi sarlavhalar va paragraflarni endi chiziq bilan ajratishni o'rganamiz.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<hr> — bu 'Horizontal Rule' (Gorizontal chiziq / Ajratgich) so'zlarining qisqartmasidir. U butun sahifa bo'ylab gorizontal chiroyli nozik chiziq chizib beradi.",
    whyNeeded: "Ikki xil turli mavzuni (masalan, yangilik tugab, yangi bo'lim boshlanishini) vizual jihatdan chiroyli ajratish uchun kerak.",
    whereUsed: "Maqolalar oxirida, bo'limlar o'rtasida, sharhlar ajratgichida.",
    problemSolved: "Mavzular aralashib ketishining oldini oladi va ko'zga orom beradi.",
    realWorldAnalogy: "Kitob boblari tugaganida sahifa pastiga tortiladigan naqshli yoki to'g'ri chiziq.",
    keyTerminology: [
      { english: 'Horizontal Rule', uzbek: 'Gorizontal chiziq', definition: 'Sahifa bo\'ylab gorizontal chiziq tortuvchi teg' }
    ]
  },
  theoryMarkdown: `
# 14-Dars: hr Elementi — Gorizontal Ajratuvchi Chiziq

## 1. Bugun nimani o'rganamiz?
- **<hr> nima?**
- **Nima uchun kerak?**
- **Toq teg ekanligi**
- **Brauzerda qanday ko'rinadi?**

---

## 2. Nazariy tushuntirish
**\`<hr>\`** — inglizcha **"Horizontal Rule"** (Gorizontal chiziq) so'zining qisqartmasidir.

Kitoblarda bir mavzu tugab, yangi butunlay boshqa mavzuga o'tilayotganda o'rtaga chiziq tortib qo'yilganini ko'rgansiz. 
HTML da ham ikkita bo'lim orasiga nozik gorizontal chiziq tortish uchun **\`<hr>\`** tegi ishlatiladi.

### Yana bir toq teg:
Xuddi oldingi darsdagi \`<br>\` kabi, **\`<hr>\`** ning ham ichida hech qanday matn bo'lmaydi! 
U shunchaki chiziq chizish buyrug'i bo'lgani uchun uning ham **yopiluvchi tegi YO'Q!**
> ❌ \`<hr></hr>\` yozilmaydi!
> ✅ Shunchaki \`<hr>\` deb yoziladi!

---

## 3. Kod namunasi
\`\`\`html
<h1>1-Mavzu</h1>
<p>Bu birinchi mavzu matni.</p>

<hr>

<h2>2-Mavzu</h2>
<p>Bu yangi mavzu matni.</p>
\`\`\`

---

## 4. Belgilar tahlili
- **\`<\`** — Ochuvchi burchakli qavs.
- **\`hr\`** — Horizontal Rule buyrug'i.
- **\`>\`** — Yopuvchi burchakli qavs.
- Ichida kontent yo'q, yopiluvchisi yo'q.

---

## 5. Brauzerdagi natija
Brauzer \`<hr>\` ni ko'rganda butun sahifa eni bo'ylab och kulrang, nozik, chiroyli gorizontal chiziq tortadi va uning tepa-pastidan bo'sh joy qoldiradi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Birinchi bo\'lim matni</p>\n<hr>\n<p>Ikkinchi bo\'lim matni</p>',
    explanation: '<hr> orqali bo\'limlarni ajratish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<hr>',
    title: '<hr> Toq Elementi Tahlili',
    overview: 'Gorizontal ajratuvchi chiziq.',
    lines: [
      {
        lineNumber: 1,
        code: '<hr>',
        explanation: 'Gorizontal chiziq tegi. Yopiluvchi jufti yo\'q.',
        tokens: [
          { token: '<hr>', name: 'Horizontal rule toq tegi', meaning: 'Gorizontal chiziq tortadi', role: 'Mavzularni ajratadi', ruleOrBestPractice: 'Yopiluvchisi bo\'lmaydi.' }
        ]
      }
    ],
    executionResult: {
      browserOutput: '────────────────────────────────────────',
      whatHappensInternally: 'Brauzer 1px qalinlikdagi chegara chizig\'ini butun konteyner kengligi bo\'ylab chizadi.'
    }
  },
  quiz: [
    {
      id: 'q-html-14-1',
      question: '<hr> tegi sahifada nima hosil qiladi?',
      options: ['Gorizontal ajratuvchi chiziq', 'Katta sarlavha', 'Qatorni bo\'ladi', 'Rasm joylaydi'],
      correctIndex: 0,
      explanation: '<hr> — Horizontal Rule (Gorizontal ajratuvchi chiziq) hosil qiladi.'
    },
    {
      id: 'q-html-14-2',
      question: '<hr> tegi juftmi yoki toqmi?',
      options: ['Toq teg (yopiluvchisi yo\'q)', 'Juft teg', 'Faqat sarlavha bilan ishlaydi', 'HTML5 da bekor qilingan'],
      correctIndex: 0,
      explanation: '<hr> toq teg bo\'lib, uning yopiluvchi jufti bo\'lmaydi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-14-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy chiziq',
      instruction: '<hr> kodini yozing.',
      initialCode: '',
      hint: '<hr>',
      solutionCode: '<hr>',
      solutionExplanation: 'Standart hr tegi.',
      testValidation: { requiredSnippet: '<hr>', message: 'Kodingizda "<hr>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-14-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Ikki paragraf orasida chiziq',
      instruction: '<p>A</p>, uning ostida <hr>, va uning ostida <p>B</p> yozing.',
      initialCode: '',
      hint: '<p>A</p>\n<hr>\n<p>B</p>',
      solutionCode: '<p>A</p>\n<hr>\n<p>B</p>',
      solutionExplanation: 'Paragraflarni chiziq bilan ajratish.',
      testValidation: { requiredSnippet: '<hr>', message: 'Paragraflar orasida <hr> bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-14-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Noto\'g\'ri yopilishni tuzatish',
      instruction: '<hr></hr> xatosini to\'g\'rilang.',
      initialCode: '<hr></hr>',
      hint: '</hr> ni o\'chiring, faqat <hr> qolsin',
      solutionCode: '<hr>',
      solutionExplanation: '<hr> ning yopiluvchisi bo\'lmaydi.',
      testValidation: { requiredSnippet: '<hr>', message: 'Kodingizda "</hr>" bo\'lmasligi kerak.' },
      xpReward: 20
    },
    {
      id: 'cw-html-14-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Sarlavha ostiga chiziq',
      instruction: '<h1>Mening Saytim</h1> yozib, darhol ostidan <hr> chiziq torting.',
      initialCode: '',
      hint: '<h1>Mening Saytim</h1>\n<hr>',
      solutionCode: '<h1>Mening Saytim</h1>\n<hr>',
      solutionExplanation: 'Bosh sarlavha ostiga chiziq tortish.',
      testValidation: { requiredSnippet: '<h1>Mening Saytim</h1>\n<hr>', message: 'h1 ostida <hr> bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-14-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Ikki bo\'limni ajratish',
      instruction: '<h2>1-Bo\'lim</h2>, ostida <p>Matn 1</p>, keyin <hr>, keyin <h2>2-Bo\'lim</h2>, ostida <p>Matn 2</p> yozing.',
      initialCode: '',
      hint: 'h2 -> p -> hr -> h2 -> p',
      solutionCode: '<h2>1-Bo\'lim</h2>\n<p>Matn 1</p>\n<hr>\n<h2>2-Bo\'lim</h2>\n<p>Matn 2</p>',
      solutionExplanation: 'Bo\'limlar orasiga chiziq tortish.',
      testValidation: { requiredSnippet: '<hr>', message: 'Bo\'limlar orasida <hr> to\'g\'ri joylashsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-14-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Mukammal Sahifa Bloki (h1, p, hr, h2, br)',
      instruction: 'Bosh sarlavha <h1>Akademiya</h1>, ostida <p>Toshkent shahri<br>Chilonzor</p>, keyin <hr>, keyin <h2>Kurslar</h2> yozing.',
      initialCode: '',
      hint: 'h1, p, br, hr, h2 barchasi to\'g\'ri ierarxiyada',
      solutionCode: '<h1>Akademiya</h1>\n<p>Toshkent shahri<br>Chilonzor</p>\n<hr>\n<h2>Kurslar</h2>',
      solutionExplanation: 'Barcha o\'rganilgan elementlarning to\'liq integratsiyasi.',
      testValidation: { requiredSnippet: '<hr>\n<h2>Kurslar</h2>', message: 'Barcha elementlar to\'g\'ri bog\'lansin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-14-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 2 ta chiziqli 3 ta bo\'lim',
      description: '3 ta turli mavzudagi bo\'limlarni 2 ta <hr> chizig\'i bilan ajratib chiqing.',
      requirements: ['Kamida 2 ta hr'],
      starterCode: '<!-- 3 ta bo\'lim va 2 ta hr -->\n',
      rubric: ['To\'g\'ri ajratilgan bo\'limlar (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<hr>'], minCharacters: 40, guidance: 'Kamida 2 ta <hr> qo\'llang.' },
      xpReward: 40
    },
    {
      id: 'hw-html-14-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: br va hr taqqoslashi',
      description: 'Ikkala toq teg (<br> va <hr>) o\'rtasidagi farqni o\'z so\'zlaringiz bilan tushuntiring.',
      requirements: ['br va hr farqlari'],
      starterCode: '',
      rubric: ['Tushunish sifati (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['chiziq'], minCharacters: 30, guidance: 'Biri yangi qator, biri chiziq ekanini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-14-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Yangiliklar lentasi',
      description: '2 ta yangilikni bir-biridan <hr> chizig\'i orqali ajratuvchi kod yozing.',
      requirements: ['Yangiliklar ajratgichi'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<hr>'], minCharacters: 40, guidance: 'Yangiliklar orasiga chiziq qo\'ying.' },
      xpReward: 40
    },
    {
      id: 'hw-html-14-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Maqola xulosasi ajratgichi',
      description: 'Katta maqola oxirida asosiy matn tugagach, <hr> chizib, ostiga muallif eslatmasini joylang.',
      requirements: ['Maqola va muallif bloki'],
      starterCode: '',
      rubric: ['Real andaza (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<hr>'], minCharacters: 45, guidance: 'Muallif qismini ajrating.' },
      xpReward: 60
    },
    {
      id: 'hw-html-14-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: 3-Modul Yakuniy Loyihasi: To\'liq Formatlangan Sahifa',
      description: 'h1, h2, h3, p, br va hr elementlarini barchasini o\'z ichiga olgan mukammal tartibli shaxsiy blog sahifasini yarating.',
      requirements: ['h1, h2, h3, p, br, hr'],
      starterCode: '<!-- 3-Modul Yakuniy Loyihasi -->\n',
      rubric: ['Mukammal integratsiya (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<h2>', '<p>', '<br>', '<hr>'], minCharacters: 70, guidance: 'Barcha o\'rganilgan elementlarni jamlang.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<hr> toq teg ekanini bilish', 'Mavzularni chiziq bilan to\'g\'ri ajrata olish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: hr element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/hr', type: 'doc', description: 'hr elementi spetsifikatsiyasi.' }],
  conclusion: {
    whatLearnedToday: [
      '<hr> Horizontal Rule — gorizontal ajratuvchi chiziq ekanini',
      '<hr> ham toq teg bo\'lib, yopiluvchisi yo\'qligini',
      'Sahifani estetik va tartibli ajratishni'
    ],
    functionsMastered: ['<hr>'],
    codeSkillsAcquired: ['Vizual va semantik ajratish mahorati'],
    nextLessonPreview: 'Tabriklaymiz! 3-Modul yakunlandi! 15-Darsda matnni qalin va muhim qilish — <strong> elementi bilan tanishamiz!',
    nextLessonId: 'html-text-strong'
  }
};
