import { Lesson } from '../../../types';

// ==========================================
// 15-DARS: <strong> ELEMENTI
// ==========================================
export const lessonHtml15: Lesson = {
  id: 'html-text-strong',
  title: '15-Dars: strong Elementi — Muhim Qalin Matn',
  slug: 'html-text-strong',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Matnning alohida qismini semantik jihatdan muhim qilish va qalin ko'rsatish — <strong> elementi. Ekranni o'quvchi qurilmalar (screen readers) va SEO ahamiyati.",
  learningObjectives: [
    "<strong> elementi nima va u matnga qanday ma'no yuklashini bilish",
    "Faqat ko'rinish emas, semantik muhimlik tushunchasini anglash",
    "Paragraf ichida muhim so'zlarni <strong> bilan ajratish"
  ],
  todayWeLearn: {
    lessonTitle: '15-Dars: strong Elementi',
    goal: "Matnga semantik jiddiylik va qalin ko'rinish beruvchi <strong> elementini o'rganish.",
    concepts: ['strong nima?', 'Nega shunchaki qalin emas, muhim?', 'Brauzerda qanday ko\'rinadi?'],
    functionsAndKeywords: ['<strong>', 'Strong Importance', 'Semantics'],
    whatYouCanDoAtEnd: ['Ogohlantirishlar va muhim so\'zlarni <strong> bilan belgilaysiz'],
    prerequisitesOrConnection: "Paragraf (<p>) ichida ishlatiladigan ichki (inline) elementlarni o'rganishni boshlaymiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<strong> — bu 'Strong Importance' (Kuchli muhimlik) elementidir. U matn ichidagi eng zarur, jiddiy yoki ogohlantiruvchi so'zlarni qalin (bold) qilib ko'rsatadi.",
    whyNeeded: "Ko'zi ojiz insonlar saytni maxsus ovozli dastur (screen reader) orqali eshitayotganida, dastur <strong> ichidagi so'zlarni balandroq va qat'iy ovoz bilan o'qib beradi. Qidiruv tizimlari ham bunga e'tibor beradi.",
    whereUsed: "Xavfsizlik ogohlantirishlari, qoidalar, muhim sanalar va kalit iboralarda.",
    problemSolved: "Matn ichidagi eng muhim so'zlar e'tibordan chetda qolishining oldini oladi.",
    realWorldAnalogy: "O'qituvchi doskaga yozayotganda eng muhim qoidani ikki marta tagiga chizib, qalin qilib yozib qo'yganiga o'xshaydi.",
    keyTerminology: [
      { english: 'strong', uzbek: 'Kuchli / Muhim', definition: 'Matnga yuqori semantik ahamiyat beruvchi teg' }
    ]
  },
  theoryMarkdown: `
# 15-Dars: strong Elementi — Muhim Qalin Matn

## 1. Bugun nimani o'rganamiz?
- **<strong> nima?**
- **Nima uchun kerak?**
- **Qayerda ishlatiladi?**
- **Brauzerda qanday ko'rinadi?**

## 2. Nazariy tushuntirish
Matn o'qiyotganingizda ayrim so'zlar boshqalariga qaraganda ancha muhim bo'ladi. Masalan: *"Diqqat! Imtihonga **pasportingizni** olib kelishni unutmang!"*
Bu yerda "pasportingizni" so'zi eng muhim so'zdir.

HTML da ana shunday o'ta muhim so'zlarni **\`<strong>\`** tegi ichiga olamiz.

## 3. Kod namunasi
\`\`\`html
<p>Diqqat! Bu juda <strong>muhim</strong> qoida.</p>
\`\`\`

## 4. Kodni belgilarigacha tushuntirish
- **\`<strong>\`** — Ochuvchi teg.
- **\`muhim\`** — Kuchli ahamiyatga ega so'z.
- **\`</strong>\`** — Yopuvchi teg (slash bilan).

## 5. Brauzerdagi natija
Brauzer \`<strong>\` ichidagi so'zni qalin (bold) harflarda ajratib ko'rsatadi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Parol <strong>hech kimga</strong> berilmasin!</p>',
    explanation: 'strong tegi orqali ogohlantirish matnini qalinlashtirish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<strong>Muhim</strong>',
    title: 'strong Elementi Tahlili',
    overview: 'Semantik qalin matn.',
    lines: [
      {
        lineNumber: 1,
        code: '<strong>Muhim</strong>',
        explanation: 'strong tegi ochiladi, "Muhim" yoziladi va yopiladi.',
        tokens: [
          { token: '<strong>', name: 'Ochuvchi strong', meaning: 'Kuchli ahamiyat', role: 'Matnni muhim qiladi', ruleOrBestPractice: 'Juft teg.' },
          { token: '</strong>', name: 'Yopuvchi strong', meaning: 'Muhimlik tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Muhim (qalin harfda)', whatHappensInternally: 'Brauzer font-weight: bold beradi va semantik daraxtda strong belgisini qo\'yadi.' }
  },
  quiz: [
    {
      id: 'q-html-15-1',
      question: '<strong> tegining asosiy vazifasi nima?',
      options: ['Matnga kuchli semantik muhimlik berish va uni qalin ko\'rsatish', 'Matnni o\'chirib tashlash', 'Rasm joylash', 'Sahifani qayta yuklash'],
      correctIndex: 0,
      explanation: '<strong> — Strong Importance (Kuchli muhimlik) beradi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-15-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy strong',
      instruction: '<strong>Muhim</strong> kodini yozing.',
      initialCode: '',
      hint: '<strong>Muhim</strong>',
      solutionCode: '<strong>Muhim</strong>',
      solutionExplanation: 'Standart strong sintaksisi.',
      testValidation: { requiredSnippet: '<strong>Muhim</strong>', message: 'Kodingizda "<strong>Muhim</strong>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-15-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Paragraf ichida strong',
      instruction: '<p>Bu <strong>juda zarur</strong> xabar.</p> kodini yozing.',
      initialCode: '',
      hint: '<p>Bu <strong>juda zarur</strong> xabar.</p>',
      solutionCode: '<p>Bu <strong>juda zarur</strong> xabar.</p>',
      solutionExplanation: 'Paragraf ichida so\'zni qalinlashtirish.',
      testValidation: { requiredSnippet: '<strong>juda zarur</strong>', message: 'strong to\'g\'ri joylashsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-15-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<strong>Diqqat</strong > xatosini tuzatib yozing.',
      initialCode: '<strong>Diqqat',
      hint: 'Oxiriga </strong> qo\'ying',
      solutionCode: '<strong>Diqqat</strong>',
      solutionExplanation: 'Tegni to\'g\'ri yopish.',
      testValidation: { requiredSnippet: '</strong>', message: 'Yopuvchi </strong> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-15-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Ikkita strong bitta gapda',
      instruction: '<p><strong>HTML</strong> va <strong>CSS</strong> o\'rganaman.</p> kodini yozing.',
      initialCode: '',
      hint: 'Bitta paragraf ichida ikkita strong',
      solutionCode: '<p><strong>HTML</strong> va <strong>CSS</strong> o\'rganaman.</p>',
      solutionExplanation: 'Bir nechta muhim so\'zlarni ajratish.',
      testValidation: { requiredSnippet: '<strong>CSS</strong>', message: 'Ikkala strong ham to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-15-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Xavfsizlik qoidasi',
      instruction: '<p>Parolingizni <strong>hech qachon</strong> begonalarga bermang!</p> yozing.',
      initialCode: '',
      hint: 'Parol ogohlantirishi',
      solutionCode: '<p>Parolingizni <strong>hech qachon</strong> begonalarga bermang!</p>',
      solutionExplanation: 'Real ogohlantirish matni.',
      testValidation: { requiredSnippet: '<strong>hech qachon</strong>', message: 'strong to\'g\'ri qo\'llansin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-15-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Sarlavha va Muhim Paragraf',
      instruction: '<h2>Eslatma</h2> ostida <p>Darslar <strong>soat 09:00 da</strong> boshlanadi.</p> yozing.',
      initialCode: '',
      hint: 'h2 ostida p ichida strong',
      solutionCode: '<h2>Eslatma</h2>\n<p>Darslar <strong>soat 09:00 da</strong> boshlanadi.</p>',
      solutionExplanation: 'Sarlavha, paragraf va strong uyg\'unligi.',
      testValidation: { requiredSnippet: '<strong>soat 09:00 da</strong>', message: 'To\'liq blok to\'g\'ri yozilsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-15-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: "1-Vazifa: 3 ta qat'iy qoida",
      description: 'Dasturchilar rioya qilishi shart bo\'lgan 3 ta qoidani yozing va eng muhim so\'zlarni <strong> ichiga oling.',
      requirements: ['3 ta strong'],
      starterCode: '',
      rubric: ['strong to\'g\'riligi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<strong>'], minCharacters: 40, guidance: 'Kamida 3 ta strong ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-15-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Semantik muhimlik tushunchasi',
      description: 'Nima uchun matnni shunchaki qalin qilish emas, uning muhim ekanini kompyuterga bildirish kerakligini tushuntiring.',
      requirements: ['Screen reader va SEO tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['muhim'], minCharacters: 30, guidance: 'Ko\'zi ojizlar va qidiruv tizimlari haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-15-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Do\'kon chegirmasi e\'loni',
      description: 'Chegirma muddati va shartlarini <strong> tegi orqali ta\'kidlab yozing.',
      requirements: ['Chegirma e\'loni'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<strong>'], minCharacters: 35, guidance: 'Muddatni strong ga oling.' },
      xpReward: 40
    },
    {
      id: 'hw-html-15-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Foydalanish shartlari ogohlantirishi',
      description: 'Sayt qoidalaridagi taqiqlangan harakatlarni <strong> bilan ajratib yozing.',
      requirements: ['Qoidalar matni'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<strong>'], minCharacters: 40, guidance: 'Taqiqlarni ta\'kidlang.' },
      xpReward: 60
    },
    {
      id: 'hw-html-15-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Imtihon Qoidalari Sahifasi',
      description: '<h1>Imtihon Yo\'riqnomasi</h1>, <h2>Qoidalar</h2> va bir nechta paragraflarda barcha muhim talablarni <strong> bilan belgilangan holda yozing.',
      requirements: ['h1, h2, p va kamida 3 ta strong'],
      starterCode: '<!-- Imtihon Qoidalari -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<h1>', '<h2>', '<p>', '<strong>'], minCharacters: 60, guidance: 'To\'liq e\'lon loyihasi.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<strong> ning semantik rolini bilish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: strong element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/strong', type: 'doc', description: 'strong elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<strong> kuchli muhimlik beruvchi qalin matn ekanini', 'Paragraf ichida muhim so\'zlarni ajratishni'],
    functionsMastered: ['<strong>Muhim</strong>'],
    codeSkillsAcquired: ['Semantik jihatdan to\'g\'ri ta\'kidlash'],
    nextLessonPreview: '16-Darsda shunchaki vizual qalinlashtiruvchi — <b> elementi bilan tanishamiz va uni <strong> bilan solishtiramiz!',
    nextLessonId: 'html-text-b'
  }
};

// ==========================================
// 16-DARS: <b> ELEMENTI — VIZUAL QALIN MATN
// ==========================================
export const lessonHtml16: Lesson = {
  id: 'html-text-b',
  title: '16-Dars: b Elementi — Vizual Qalin Matn (Stylistic Bold)',
  slug: 'html-text-b',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Matnni maxsus muhimliksiz, shunchaki vizual qalin ko'rsatish — <b> elementi. <b> va <strong> o'rtasidagi chuqur farq.",
  learningObjectives: [
    "<b> (bold) elementi nima ekanligini bilish",
    "<b> va <strong> o'rtasidagi nozik farqni (vizual vs semantik) anglash",
    "Mahsulot nomlari yoki kalit so'zlarni <b> orqali qalinlashtirish"
  ],
  todayWeLearn: {
    lessonTitle: '16-Dars: b Elementi',
    goal: "Vizual qalin matn <b> elementi va uning <strong> dan tub farqini o'rganish.",
    concepts: ['b nima?', 'strong bilan farqi nima?', 'Qachon b, qachon strong ishlatiladi?'],
    functionsAndKeywords: ['<b>', 'Bold', 'Visual Formatting'],
    whatYouCanDoAtEnd: ['Dizayn uchun kerak bo\'lganda <b> ni to\'g\'ri qo\'llaysiz', 'Ikki tegni adashtirmaysiz'],
    prerequisitesOrConnection: "15-darsdagi <strong> bilimlari bilan taqqoslaymiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<b> — bu 'Bold' (Qalin) so'zining bosh harfidir. U matnni shunchaki vizual qalin qilib ko'rsatadi, ammo unga hech qanday maxsus favqulodda 'muhimlik' ma'nosini yuklamaydi.",
    whyNeeded: "Hamma qalin so'z ham hayotiy muhim bo'lavermaydi. Masalan, maqoladagi mahsulot nomi, atama yoki shunchaki dizayn uchun qalin qilingan so'zlar uchun <b> ishlatiladi.",
    whereUsed: "Mahsulot nomlari, kitobdagi kalit so'zlar, xulosalarda.",
    problemSolved: "Matnni muhimlik yuklamasdan, shunchaki vizual ajratib ko'rsatish imkonini beradi.",
    realWorldAnalogy: "strong — bu 'Diqqat, to'xtang!' degan qizil belgi. b esa shunchaki chiroyli qora qalam bilan yozilgan yozuv.",
    keyTerminology: [{ english: 'Bold', uzbek: 'Qalin shrift', definition: 'Vizual jihatdan to\'qroq va qalinroq yozuv' }]
  },
  theoryMarkdown: `
# 16-Dars: b Elementi — Vizual Qalin Matn (Stylistic Bold)

## 1. Bugun nimani o'rganamiz?
- **<b> nima?**
- **Nega <strong> bor bo'lsa ham <b> kerak?**
- **Ularning tub farqi nima?**

## 2. Nazariy tushuntirish
Brauzerda qaraganingizda **\`<b>\`** ham, **\`<strong>\`** ham **bir xil qalin (bold)** ko'rinadi. 
Lekin ularning ichki ma'nosi har xil:

| Teg | Vazifasi | Qachon ishlatiladi? |
| :--- | :--- | :--- |
| **\`<strong>\`** | **Semantik muhimlik** | Ogohlantirishlar, qoidalar, o'ta muhim gaplar |
| **\`<b>\`** | **Vizual qalinlik** | Mahsulot nomlari, kalit so'zlar, shunchaki dizayn |

Masalan: *"Bizda yangi **iPhone 15** sotuvga chiqdi!"*
Bu yerda "iPhone 15" xavf yoki muhim qoida emas, shunchaki mahsulot nomi. Shuning uchun uni \`<b>iPhone 15</b>\` deb yozish eng to'g'ri yo'ldir!

## 3. Kod namunasi
\`\`\`html
<p>Bizning sevimli mevamiz — <b>olma</b>.</p>
\`\`\`

## 4. Belgilar tahlili
- **\`<b>\`** — Ochuvchi bold tegi.
- **\`</b>\`** — Yopuvchi bold tegi (slash bilan).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Bugun sotuvda yangi <b>noutbuklar</b> mavjud.</p>',
    explanation: 'b elementi orqali mahsulot nomini vizual qalinlashtirish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<b>Qalin</b>',
    title: 'b Elementi Tahlili',
    overview: 'Vizual qalin matn.',
    lines: [
      {
        lineNumber: 1,
        code: '<b>Qalin</b>',
        explanation: 'b tegi ochiladi, matn yoziladi va </b> bilan yopiladi.',
        tokens: [
          { token: '<b>', name: 'Bold tegi', meaning: 'Vizual qalin shrift', role: 'Matnni qalinlashtiradi', ruleOrBestPractice: 'Juft teg.' },
          { token: '</b>', name: 'Yopuvchi teg', meaning: 'Qalinlik tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Qalin', whatHappensInternally: 'Brauzer matnga font-weight: bold uslubini qo\'llaydi.' }
  },
  quiz: [
    {
      id: 'q-html-16-1',
      question: '<b> va <strong> teglari o\'rtasidagi asosiy farq nima?',
      options: [
        '<strong> semantik jihatdan kuchli muhimlik bildiradi, <b> esa shunchaki vizual qalinlashtiradi',
        '<b> qizil rangda bo\'ladi, <strong> ko\'k rangda',
        'Ikkalasi 100% bir xil, hech qanday farq yo\'q',
        '<b> mobil telefonlarda ishlamaydi'
      ],
      correctIndex: 0,
      explanation: '<strong> — semantik muhimlik, <b> — esa shunchaki vizual qalinlashtirish vositasidir.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-16-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy b tegi',
      instruction: '<b>Qalin Matn</b> kodini yozing.',
      initialCode: '',
      hint: '<b>Qalin Matn</b>',
      solutionCode: '<b>Qalin Matn</b>',
      solutionExplanation: 'Standart b tegi.',
      testValidation: { requiredSnippet: '<b>Qalin Matn</b>', message: 'Kodingizda "<b>Qalin Matn</b>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-16-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Paragraf ichida b',
      instruction: '<p>Mening sevimli fanim — <b>Matematika</b>.</p> yozing.',
      initialCode: '',
      hint: '<p>Mening sevimli fanim — <b>Matematika</b>.</p>',
      solutionCode: '<p>Mening sevimli fanim — <b>Matematika</b>.</p>',
      solutionExplanation: 'Fan nomini b bilan qalinlashtirish.',
      testValidation: { requiredSnippet: '<b>Matematika</b>', message: 'b to\'g\'ri qo\'llansin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-16-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<b>Kitob</b > kodida yopuvchi tegni to\'g\'rilang.',
      initialCode: '<b>Kitob',
      hint: 'Oxiriga </b> qo\'ying',
      solutionCode: '<b>Kitob</b>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</b>', message: 'Yopuvchi </b> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-16-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: b va strong solishtirmasi',
      instruction: '<p>Bu <b>mahsulot</b> juda <strong>muhim</strong>.</p> kodini yozing.',
      initialCode: '',
      hint: 'Bitta gapda ham b, ham strong',
      solutionCode: '<p>Bu <b>mahsulot</b> juda <strong>muhim</strong>.</p>',
      solutionExplanation: 'Ikkala tegni bir gapda to\'g\'ri vazifada qo\'llash.',
      testValidation: { requiredSnippet: '<b>mahsulot</b>', message: 'b va strong to\'g\'ri qo\'llansin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-16-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Mahsulot narxi',
      instruction: '<p>Narxi: <b>50,000 so\'m</b></p> kodini yozing.',
      initialCode: '',
      hint: 'Narxni b ichida yozing',
      solutionCode: '<p>Narxi: <b>50,000 so\'m</b></p>',
      solutionExplanation: 'Narxni vizual ajratish.',
      testValidation: { requiredSnippet: '<b>50,000 so\'m</b>', message: 'b to\'g\'ri yozilsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-16-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Do\'kon Mahsulot Kartasi',
      instruction: '<h2>Do\'kon</h2> ostida <p>Model: <b>Pro 15</b><br>Holati: <strong>Yangi</strong></p> yozing.',
      initialCode: '',
      hint: 'h2, p, b, br, strong integratsiyasi',
      solutionCode: '<h2>Do\'kon</h2>\n<p>Model: <b>Pro 15</b><br>Holati: <strong>Yangi</strong></p>',
      solutionExplanation: 'Professional toza kod.',
      testValidation: { requiredSnippet: '<b>Pro 15</b>', message: 'Barcha teglar to\'liq to\'g\'ri yozilsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-16-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: <b> orqali 3 ta kalit atama',
      description: 'Dasturlashdagi 3 ta atamani (masalan: Brauzer, Server, Fayl) <b> teglari orqali yozing.',
      requirements: ['3 ta b tegi'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<b>', '</b>'], minCharacters: 30, guidance: '3 ta <b> ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-16-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: b va strong farqi inshosi',
      description: 'Nima uchun do\'kondagi mahsulot nomiga <strong> emas, <b> ishlatish afzalroqligini tushuntiring.',
      requirements: ['Semantik farq izohi'],
      starterCode: '',
      rubric: ['Tushunish sifati (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['semantik'], minCharacters: 35, guidance: 'Semantik farqni ko\'rsating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-16-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Restoran taomnoma bandi',
      description: 'Taom nomi <b> ichida, uning allergik ogohlantirishi esa <strong> ichida bo\'lgan gap yozing.',
      requirements: ['b va strong uyg\'unligi'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<b>', '<strong>'], minCharacters: 35, guidance: 'Taomga b, ogohlantirishga strong.' },
      xpReward: 40
    },
    {
      id: 'hw-html-16-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Lug\'at maqolasi',
      description: 'Lug\'atdagi so\'z (masalan: <b>Algoritm</b>) va uning ta\'rifini yozing.',
      requirements: ['Lug\'at andazasi'],
      starterCode: '',
      rubric: ['Real andaza (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<b>'], minCharacters: 35, guidance: 'Atamani b ga oling.' },
      xpReward: 60
    },
    {
      id: 'hw-html-16-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Texnika Tavsifi Loyihasi',
      description: 'Smartfon tavsifini yozing: Ekran, Xotira, Protsessor so\'zlarini <b> orqali qalinlashtiring.',
      requirements: ['Kamida 3 ta b tegi'],
      starterCode: '<!-- Smartfon Tavsifi -->\n',
      rubric: ['To\'liqlik va toza kod (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<b>'], minCharacters: 50, guidance: 'Texnik parametrlarni b bilan ajrating.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<b> ning vizual rolini bilish', 'strong bilan farqlay olish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: b element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/b', type: 'doc', description: 'b elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<b> shunchaki vizual qalinlashtirish uchun ekanini', 'strong esa semantik muhimlik bildirishini'],
    functionsMastered: ['<b>Qalin Matn</b>'],
    codeSkillsAcquired: ['Vizual va semantik qalinlikni farqlash'],
    nextLessonPreview: '17-Darsda matnga emotsional urg\'u beruvchi — <em> (Emphasis) elementi bilan tanishamiz!',
    nextLessonId: 'html-text-em'
  }
};

// ==========================================
// 17-DARS: <em> ELEMENTI — URG'ULI KURSIV MATN
// ==========================================
export const lessonHtml17: Lesson = {
  id: 'html-text-em',
  title: '17-Dars: em Elementi — Urg\'uli Kursiv Matn (Emphasis)',
  slug: 'html-text-em',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Matndagi so'zga emotsional urg'u (intonatsiya) berish — <em> elementi. Gapning ma'nosini o'zgartiruvchi urg'ular va kursiv ko'rinish.",
  learningObjectives: [
    "<em> (Emphasis) elementi vazifasini to'liq bilish",
    "Gapdagi so'z urg'usi ma'noni qanday o'zgartirishini tushunish",
    "Brauzerda kursiv (italic) ko'rinishini o'rganish"
  ],
  todayWeLearn: {
    lessonTitle: '17-Dars: em Elementi',
    goal: "So'zlarga intonatsion urg'u beruvchi <em> elementini o'rganish.",
    concepts: ['em nima?', 'Emphasis (Urg\'u) nima?', 'Brauzerda qanday ko\'rinadi?'],
    functionsAndKeywords: ['<em>', 'Emphasis', 'Stress', 'Italic'],
    whatYouCanDoAtEnd: ['Gapdagi kerakli so\'zga ovozli va mantiqiy urg\'u bera olasiz'],
    prerequisitesOrConnection: "Matnni boyitish elementlari davomi.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<em> — bu 'Emphasis' (Urg'u / Ta'kidlash) so'zining qisqartmasidir. U gapdagi muayyan so'zga intonatsion urg'u beradi va uni kursiv (qiyiq) qilib ko'rsatadi.",
    whyNeeded: "O'zbek tilida gapdagi bitta so'zga urg'u berilsa, butun gapning ma'nosi o'zgarishi mumkin. Screen reader dasturlari <em> ichidagi so'zni alohida intonatsiya bilan o'qiydi.",
    whereUsed: "Iqtiboslar, dialoglar, nutqlar va urg'uli gaplarda.",
    problemSolved: "Yozma nutqda jonli ovoz intonatsiyasini yetkazib berish.",
    realWorldAnalogy: "Gapirayotganda bitta so'zni cho'zibroq yoki balandroq aytganingizga o'xshaydi: 'Men *buni* aytmadim (boshqa narsani aytdim)'.",
    keyTerminology: [{ english: 'Emphasis', uzbek: 'Urg\'u / Ta\'kid', definition: 'So\'zga alohida intonatsiya berish' }]
  },
  theoryMarkdown: `
# 17-Dars: em Elementi — Urg'uli Kursiv Matn (Emphasis)

## 1. Bugun nimani o'rganamiz?
- **<em> nima?**
- **Urg'u (Emphasis) nima degani?**
- **Brauzerda qanday ko'rinadi?**

## 2. Nazariy tushuntirish
**\`<em>\`** — inglizcha **"Emphasis"** (Urg'u) so'zining qisqartmasidir.

Qarang, bitta gapni uch xil o'qish mumkin:
1. *"Men kecha keldim"* — oddiy xabar.
2. *"**Men** kecha keldim"* — boshqa birov emas, aynan men keldim!
3. *"Men **kecha** keldim"* — bugun emas, aynan kecha keldim!

HTML da gapning ma'nosini ochib beruvchi mana shu intonatsiyani bildirish uchun **\`<em>\`** tegi ishlatiladi.

## 3. Kod namunasi
\`\`\`html
<p>Men buni <em>aytmadim</em>.</p>
\`\`\`

## 4. Belgilar tahlili
- **\`<em>\`** — Ochuvchi urg'u tegi.
- **\`</em>\`** — Yopuvchi teg (slash bilan).

## 5. Brauzerdagi natija
Brauzer \`<em>\` ichidagi matnni **kursiv (qiyiq / italic)** qilib ko'rsatadi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Biz <em>aniq</em> g\'alaba qozonamiz!</p>',
    explanation: 'em tegi orqali so\'zga kuchli urg\'u berish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<em>Urg\'u</em>',
    title: 'em Elementi Tahlili',
    overview: 'Urg\'uli kursiv matn.',
    lines: [
      {
        lineNumber: 1,
        code: '<em>Urg\'u</em>',
        explanation: 'em tegi ochiladi, matn yoziladi va yopiladi.',
        tokens: [
          { token: '<em>', name: 'Emphasis tegi', meaning: 'Intonatsion urg\'u', role: 'So\'zni urg\'ulaydi', ruleOrBestPractice: 'Juft teg.' },
          { token: '</em>', name: 'Yopuvchi teg', meaning: 'Urg\'u tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Urg\'u (kursiv shriftda)', whatHappensInternally: 'Brauzer matnga font-style: italic beradi va semantik urg\'uni biriktiradi.' }
  },
  quiz: [
    {
      id: 'q-html-17-1',
      question: '<em> elementi matnga qanday ta\'sir ko\'rsatadi?',
      options: ['Matnga intonatsion urg\'u beradi va uni kursiv (italic) ko\'rsatadi', 'Matnni qalin qiladi', 'Yangi qatorga tushiradi', 'O\'chirib tashlaydi'],
      correctIndex: 0,
      explanation: '<em> — Emphasis (Urg\'u) bo\'lib, kursiv shriftda ko\'rsatadi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-17-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy em',
      instruction: '<em>Muhim so\'z</em> kodini yozing.',
      initialCode: '',
      hint: '<em>Muhim so\'z</em>',
      solutionCode: '<em>Muhim so\'z</em>',
      solutionExplanation: 'Standart em sintaksisi.',
      testValidation: { requiredSnippet: '<em>Muhim so\'z</em>', message: 'Kodingizda "<em>Muhim so\'z</em>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-17-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Paragraf ichida em',
      instruction: '<p>Men buni <em>bilardim</em>.</p> yozing.',
      initialCode: '',
      hint: '<p>Men buni <em>bilardim</em>.</p>',
      solutionCode: '<p>Men buni <em>bilardim</em>.</p>',
      solutionExplanation: 'Paragraf ichida em qo\'llash.',
      testValidation: { requiredSnippet: '<em>bilardim</em>', message: 'em to\'g\'ri qo\'llansin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-17-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<em>Intonatsiya</em> kodida yopuvchi tegni to\'g\'rilang.',
      initialCode: '<em>Intonatsiya',
      hint: 'Oxiriga </em> qo\'ying',
      solutionCode: '<em>Intonatsiya</em>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</em>', message: 'Yopuvchi </em> bo\'lishi kerak.' },
      xpReward: 20
    },
    {
      id: 'cw-html-17-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: strong va em birgalikda',
      instruction: '<p><strong>Diqqat!</strong> Buni <em>darhol</em> bajaring.</p> yozing.',
      initialCode: '',
      hint: 'strong va em bitta gapda',
      solutionCode: '<p><strong>Diqqat!</strong> Buni <em>darhol</em> bajaring.</p>',
      solutionExplanation: 'Qalin muhimlik va kursiv urg\'u uyg\'unligi.',
      testValidation: { requiredSnippet: '<em>darhol</em>', message: 'strong va em to\'g\'ri joylashsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-17-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Dialogdagi urg\'u',
      instruction: '<p>Sen <em>haqiqatan</em> shuni xohlaysanmi?</p> yozing.',
      initialCode: '',
      hint: 'Savol gapidagi urg\'u',
      solutionCode: '<p>Sen <em>haqiqatan</em> shuni xohlaysanmi?</p>',
      solutionExplanation: 'Dialogik intonatsiya.',
      testValidation: { requiredSnippet: '<em>haqiqatan</em>', message: 'em to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-17-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Maqola Iqtibosi',
      instruction: '<h2>Hikmat</h2> ostida <p>Bilim olish — <em>har bir</em> insonning burchidir.</p> yozing.',
      initialCode: '',
      hint: 'h2 ostida p ichida em',
      solutionCode: '<h2>Hikmat</h2>\n<p>Bilim olish — <em>har bir</em> insonning burchidir.</p>',
      solutionExplanation: 'Iqtibos va intonatsiya.',
      testValidation: { requiredSnippet: '<em>har bir</em>', message: 'To\'liq blok to\'g\'ri yozilsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-17-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta urg\'uli gap',
      description: '3 ta turli gap tuzing va har bir gapdagi eng muhim so\'zga <em> tegi bilan urg\'u bering.',
      requirements: ['3 ta em'],
      starterCode: '',
      rubric: ['To\'g\'ri urg\'u (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<em>'], minCharacters: 35, guidance: '3 ta <em> qo\'llang.' },
      xpReward: 40
    },
    {
      id: 'hw-html-17-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Intonatsiya o\'zgarishi tahlili',
      description: 'Urg\'u turli so\'zga qo\'yilganda gap ma\'nosi qanday o\'zgarishini misol bilan ko\'rsating.',
      requirements: ['Ma\'no tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['urg\'u'], minCharacters: 30, guidance: 'Intonatsiya haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-17-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Qahramon nutqi',
      description: 'Ertak yoki kinodagi personajning hayajonli gapini <em> bilan yozing.',
      requirements: ['Jonli nutq'],
      starterCode: '',
      rubric: ['Ijodiy yondashuv (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<em>'], minCharacters: 30, guidance: 'Personaj nutqini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-17-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Badiiy kitob parchasi',
      description: 'Badiiy kitobdan bitta jumlani olib, muallif urg\'u bergan so\'zni <em> ga oling.',
      requirements: ['Badiiy misol'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<em>'], minCharacters: 40, guidance: 'Kitob parchasini keltiring.' },
      xpReward: 60
    },
    {
      id: 'hw-html-17-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Motivatsion Xabar Loyihasi',
      description: '<h1>Olg\'a!</h1>, <h2>Maqsad sari</h2> va bir nechta paragraflarda <strong> va <em> teglari yordamida kuchli motivatsion xabar loyihasini yozing.',
      requirements: ['h1, h2, p, strong, em'],
      starterCode: '<!-- Motivatsion Xabar -->\n',
      rubric: ['Mukammal format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<em>', '<strong>'], minCharacters: 60, guidance: 'To\'liq motivatsion xabar.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<em> ning intonatsion rolini bilish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: em element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/em', type: 'doc', description: 'em elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<em> intonatsion urg\'u beruvchi kursiv teg ekanini', 'Gap ma\'nosini urg\'u orqali ifodalashni'],
    functionsMastered: ['<em>Urg\'u</em>'],
    codeSkillsAcquired: ['Yozma nutqda intonatsiya yaratish'],
    nextLessonPreview: '18-Darsda texnik kursiv matn — <i> elementi bilan tanishamiz va uni <em> bilan solishtiramiz!',
    nextLessonId: 'html-text-i'
  }
};

// ==========================================
// 18-DARS: <i> ELEMENTI — KURSIV MATN
// ==========================================
export const lessonHtml18: Lesson = {
  id: 'html-text-i',
  title: '18-Dars: i Elementi — Kursiv Matn (Italic / Alternate Voice)',
  slug: 'html-text-i',
  durationMinutes: 20,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Texnik atamalar, chet tili iboralari va fikrlarni kursiv ko'rsatish — <i> elementi. <i> va <em> o'rtasidagi farq.",
  learningObjectives: [
    "<i> elementi nima ekanini bilish",
    "<i> va <em> o'rtasidagi farqni (texnik kursiv vs intonatsion urg'u) tushunish",
    "Lotincha iboralar yoki chet tili so'zlarini <i> bilan ifodalash"
  ],
  todayWeLearn: {
    lessonTitle: '18-Dars: i Elementi',
    goal: "Kursiv matn <i> elementi va uning <em> dan farqini o'rganish.",
    concepts: ['i nima?', 'em bilan farqi nima?', 'Qachon i ishlatiladi?'],
    functionsAndKeywords: ['<i>', 'Italic', 'Technical Term'],
    whatYouCanDoAtEnd: ['Chet tili so\'zlari va atamalarni <i> bilan kursiv qilasiz'],
    prerequisitesOrConnection: "17-darsdagi <em> bilan taqqoslaymiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<i> — bu 'Italic' (Kursiv / Qiyiq) so'zining bosh harfidir. U matnni hech qanday emotsional intonatsiyasiz, shunchaki texnik qiyiq qilib ko'rsatadi.",
    whyNeeded: "Matnda chet tilidagi iboralar (masalan, lotincha nomlar: <i>Homo sapiens</i>), kemalar nomlari (<i>Titanik</i>), fikrlar yoki texnik atamalarni ajratish uchun ishlatiladi.",
    whereUsed: "Ilmiy atamalar, kitob va film nomlari, chet tili iboralarida.",
    problemSolved: "Matn ichidagi boshqa tildagi so'zlarni vizual ajratib beradi.",
    realWorldAnalogy: "Kitobda ruscha yoki inglizcha so'z uchrab qolganda uni qiyiq harflar bilan yozish qoidasi.",
    keyTerminology: [{ english: 'Italic', uzbek: 'Kursiv / Qiyiq', definition: 'O\'ng tomonga qiyalangan harflar' }]
  },
  theoryMarkdown: `
# 18-Dars: i Elementi — Kursiv Matn (Italic / Alternate Voice)

## 1. Bugun nimani o'rganamiz?
- **<i> nima?**
- **<em> bilan farqi nima?**
- **Qachon <i> ishlatiladi?**

## 2. Nazariy tushuntirish
Tashqi tomondan qaraganda **\`<i>\`** ham, **\`<em>\`** ham bir xil qiyiq (kursiv) ko'rinadi. 
Lekin ularning maqsadi boshqa:

- **\`<em>\`**: Gapdagi **intonatsiya va his-tuyg'uli urg'u** uchun.
- **\`<i>\`**: **Texnik atamalar, chet tili so'zlari yoki asar nomlari** uchun.

Masalan:
- *"Insonning ilmiy nomi — <i>Homo sapiens</i> deb ataladi."* (Bu yerda hech qanday tuyg'u yo'q, shunchaki lotincha atama!)
- *"Men <i>O'tkan kunlar</i> romanini o'qidim."* (Kitob nomi).

## 3. Kod namunasi
\`\`\`html
<p>Lotincha maqol: <i>Veni, vidi, vici</i>.</p>
\`\`\`

## 4. Belgilar tahlili
- **\`<i>\`** — Ochuvchi italic tegi.
- **\`</i>\`** — Yopuvchi teg (slash bilan).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Tarixdagi eng mashhur kema — <i>Titanik</i> edi.</p>',
    explanation: 'i elementi orqali kema nomini kursiv ko\'rsatish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<i>Kursiv</i>',
    title: 'i Elementi Tahlili',
    overview: 'Vizual kursiv matn.',
    lines: [
      {
        lineNumber: 1,
        code: '<i>Kursiv</i>',
        explanation: 'i tegi ochiladi, matn yoziladi va yopiladi.',
        tokens: [
          { token: '<i>', name: 'Italic tegi', meaning: 'Kursiv shrift', role: 'Matnni qiyiq qiladi', ruleOrBestPractice: 'Juft teg.' },
          { token: '</i>', name: 'Yopuvchi teg', meaning: 'Kursiv tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Kursiv', whatHappensInternally: 'Brauzer font-style: italic uslubini beradi.' }
  },
  quiz: [
    {
      id: 'q-html-18-1',
      question: 'Lotincha atamalar yoki chet tili iboralari uchun qaysi teg ishlatiladi?',
      options: ['<i>', '<strong>', '<h1>', '<br>'],
      correctIndex: 0,
      explanation: '<i> — texnik atamalar va chet tili so\'zlarini kursiv ko\'rsatish uchun eng to\'g\'ri standartdir.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-18-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy i tegi',
      instruction: '<i>Homo sapiens</i> kodini yozing.',
      initialCode: '',
      hint: '<i>Homo sapiens</i>',
      solutionCode: '<i>Homo sapiens</i>',
      solutionExplanation: 'Standart i sintaksisi.',
      testValidation: { requiredSnippet: '<i>Homo sapiens</i>', message: 'Kodingizda "<i>Homo sapiens</i>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-18-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Kema nomi',
      instruction: '<p>Kema nomi — <i>Titanik</i>.</p> yozing.',
      initialCode: '',
      hint: '<p>Kema nomi — <i>Titanik</i>.</p>',
      solutionCode: '<p>Kema nomi — <i>Titanik</i>.</p>',
      solutionExplanation: 'Nomni i bilan ko\'rsatish.',
      testValidation: { requiredSnippet: '<i>Titanik</i>', message: 'i to\'g\'ri qo\'llansin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-18-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<i>Atama</i> tegini to\'g\'ri yoping.',
      initialCode: '<i>Atama',
      hint: 'Oxiriga </i> qo\'ying',
      solutionCode: '<i>Atama</i>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</i>', message: 'Yopuvchi </i> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-18-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: b va i birgalikda',
      instruction: '<p><b>Termin:</b> <i>Frontend</i></p> kodini yozing.',
      initialCode: '',
      hint: 'b va i birgalikda',
      solutionCode: '<p><b>Termin:</b> <i>Frontend</i></p>',
      solutionExplanation: 'Qalin sarlavha va kursiv atama.',
      testValidation: { requiredSnippet: '<i>Frontend</i>', message: 'b va i to\'g\'ri ishlatilsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-18-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Inglizcha ibora',
      instruction: '<p>Inglizcha <i>Hello World</i> so\'zi dasturlash ramzidir.</p> yozing.',
      initialCode: '',
      hint: 'Chet tili iborasi',
      solutionCode: '<p>Inglizcha <i>Hello World</i> so\'zi dasturlash ramzidir.</p>',
      solutionExplanation: 'Chet tili so\'zini kursiv qilish.',
      testValidation: { requiredSnippet: '<i>Hello World</i>', message: 'i to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-18-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Kitoblar Ro\'yxati Bloki',
      instruction: '<h2>Adabiyotlar</h2> ostida <p>1. Abdulla Qodiriy: <i>O\'tkan kunlar</i><br>2. Cho\'lpon: <i>Kecha va kunduz</i></p> yozing.',
      initialCode: '',
      hint: 'h2, p, i, br integratsiyasi',
      solutionCode: '<h2>Adabiyotlar</h2>\n<p>1. Abdulla Qodiriy: <i>O\'tkan kunlar</i><br>2. Cho\'lpon: <i>Kecha va kunduz</i></p>',
      solutionExplanation: 'Professional adabiyotlar ro\'yxati.',
      testValidation: { requiredSnippet: '<i>Kecha va kunduz</i>', message: 'Barcha teglar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-18-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta asar nomi',
      description: 'O\'zingiz sevgan 3 ta kitob yoki film nomini <i> ichida yozing.',
      requirements: ['3 ta i tegi'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<i>'], minCharacters: 30, guidance: '3 ta <i> ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-18-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: em va i farqi',
      description: 'em va i qachon qaysi biri ishlatilishini misollar bilan tushuntiring.',
      requirements: ['Taqqoslash tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['kursiv'], minCharacters: 30, guidance: 'Intonatsiya va texnik farqni ko\'rsating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-18-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Biologik nomlar',
      description: '3 ta o\'simlik yoki hayvonning lotincha nomini <i> da yozing.',
      requirements: ['Lotincha atamalar'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<i>'], minCharacters: 35, guidance: 'Lotincha nomlarni yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-18-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Chet tili lug\'at kartasi',
      description: 'O\'zbekcha so\'z va uning inglizcha tarjimasini <i> orqali ifodalang.',
      requirements: ['Lug\'at andazasi'],
      starterCode: '',
      rubric: ['Real andaza (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<i>'], minCharacters: 35, guidance: 'Inglizcha so\'zni i ga oling.' },
      xpReward: 60
    },
    {
      id: 'hw-html-18-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Filmlar Tavsifi Sahifasi',
      description: '<h1>Sevimli Filmlarim</h1> ostida 3 ta film nomini <i> orqali, rejissyorlarini esa <b> orqali ko\'rsatuvchi to\'liq blok yarating.',
      requirements: ['h1, p, i, b'],
      starterCode: '<!-- Filmlar Tavsifi -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<i>', '<b>'], minCharacters: 50, guidance: 'Film nomlarini i bilan ajrating.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<i> ning rolini bilish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: i element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/i', type: 'doc', description: 'i elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<i> texnik kursiv va chet tili so\'zlari uchun ekanini', '<i> va <em> ning farqini'],
    functionsMastered: ['<i>Kursiv Matn</i>'],
    codeSkillsAcquired: ['Atamalarni to\'g\'ri formatlash'],
    nextLessonPreview: '19-Darsda matn ostiga chiziq tortish — <u> (Underline) elementi bilan tanishamiz!',
    nextLessonId: 'html-text-u'
  }
};

// ==========================================
// 19-DARS: <u> ELEMENTI — TAGIGA CHIZILGAN MATN
// ==========================================
export const lessonHtml19: Lesson = {
  id: 'html-text-u',
  title: '19-Dars: u Elementi — Tagiga Chizilgan Matn (Underline)',
  slug: 'html-text-u',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Matn ostiga gorizontal chiziq tortish — <u> elementi. Nega uni havolalar (linklar) bilan adashtirmaslik uchun ehtiyotkorlik bilan ishlatish kerak?",
  learningObjectives: [
    "<u> (underline) elementi vazifasini bilish",
    "Webda tagiga chizilgan matn havolaga (link) o'xshab qolishi xavfini anglash",
    "Imlo xatolarini belgilashda <u> ni to'g'ri qo'llash"
  ],
  todayWeLearn: {
    lessonTitle: '19-Dars: u Elementi',
    goal: "Tagiga chizilgan matn <u> elementini va uni to'g'ri ishlatish me'yorlarini o'rganish.",
    concepts: ['u nima?', 'Nega ehtiyotkorlik bilan ishlatiladi?', 'Brauzerda qanday ko\'rinadi?'],
    functionsAndKeywords: ['<u>', 'Underline', 'Unarticulated'],
    whatYouCanDoAtEnd: ['Matn ostiga toza chiziq torta olasiz'],
    prerequisitesOrConnection: "Matn formatlash elementlari davomi.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<u> — bu 'Underline' (Tagiga chizilgan) so'zining bosh harfidir. U matnning ostiga to'g'ri chiziq tortadi.",
    whyNeeded: "Imlo xatolarini ko'rsatish, chet tildagi ismlar yoki alohida belgilangan so'zlar uchun ishlatiladi.",
    whereUsed: "Lug'atlar, imlo tekshiruvlari va maxsus qoidalarda.",
    problemSolved: "Matnning alohida qismini ostki chiziq bilan belgilash.",
    realWorldAnalogy: "Daftarda xato yozilgan so'zning tagiga qizil qalam bilan chizib qo'yilganiga o'xshaydi.",
    keyTerminology: [{ english: 'Underline', uzbek: 'Tagiga chizilgan', definition: 'Matn ostiga tortilgan chiziq' }]
  },
  theoryMarkdown: `
# 19-Dars: u Elementi — Tagiga Chizilgan Matn (Underline)

## 1. Bugun nimani o'rganamiz?
- **<u> nima?**
- **Nega uni juda ehtiyotkorlik bilan ishlatish kerak?**
- **Brauzerda qanday ko'rinadi?**

## 2. Nazariy tushuntirish
**\`<u>\`** — matn ostiga gorizontal chiziq tortuvchi tegdir.

### Oltin ogohlantirish!
Veb-saytlarda foydalanuvchilar tagiga chizilgan matnni ko'rsa: *"Bu havola (link) ekan, ustiga bossam boshqa sahifa ochiladi"* deb o'ylashadi!
Agar u oddiy matn bo'lsa va bosilganda hech narsa ochilmasa, foydalanuvchi adashib qoladi.
Shuning uchun **\`<u>\`** tegi vebda juda kamdan-kam, faqat imlo xatolarini ko'rsatishda yoki maxsus hollarda ishlatiladi!

## 3. Kod namunasi
\`\`\`html
<p>Bu so'zda <u>imlo xatosi</u> mavjud.</p>
\`\`\`

## 4. Belgilar tahlili
- **\`<u>\`** — Ochuvchi underline tegi.
- **\`</u>\`** — Yopuvchi teg (slash bilan).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Quyidagi so\'z xato yozilgan: <u>kitoblar</u>.</p>',
    explanation: 'u tegi orqali xatoni ko\'rsatish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<u>Chizilgan</u>',
    title: 'u Elementi Tahlili',
    overview: 'Tagiga chizilgan matn.',
    lines: [
      {
        lineNumber: 1,
        code: '<u>Chizilgan</u>',
        explanation: 'u tegi ochiladi va yopiladi.',
        tokens: [
          { token: '<u>', name: 'Underline tegi', meaning: 'Tagiga chizish', role: 'Ostiga chiziq tortadi', ruleOrBestPractice: 'Link bilan adashtirmang.' },
          { token: '</u>', name: 'Yopuvchi teg', meaning: 'Chiziq tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Chizilgan (ostiga chiziq bilan)', whatHappensInternally: 'Brauzer text-decoration: underline uslubini beradi.' }
  },
  quiz: [
    {
      id: 'q-html-19-1',
      question: 'Nima uchun <u> tegini vebda ehtiyotkorlik bilan ishlatish kerak?',
      options: ['Chunki foydalanuvchilar uni havola (link) deb o\'ylab adashishi mumkin', 'Chunki u sahifani buzadi', 'Chunki u juda qimmat', 'Chunki u telefonlarda ko\'rinmaydi'],
      correctIndex: 0,
      explanation: 'Webda tagiga chizilgan matn ko\'pincha havola (link) bo\'lgani uchun, <u> ni ehtiyotkorlik bilan qo\'llash lozim.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-19-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy u tegi',
      instruction: '<u>Tagiga chizilgan</u> kodini yozing.',
      initialCode: '',
      hint: '<u>Tagiga chizilgan</u>',
      solutionCode: '<u>Tagiga chizilgan</u>',
      solutionExplanation: 'Standart u tegi.',
      testValidation: { requiredSnippet: '<u>Tagiga chizilgan</u>', message: 'Kodingizda "<u>Tagiga chizilgan</u>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-19-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Imlo xatosi',
      instruction: '<p>Xato so\'z: <u>qalamm</u></p> yozing.',
      initialCode: '',
      hint: '<p>Xato so\'z: <u>qalamm</u></p>',
      solutionCode: '<p>Xato so\'z: <u>qalamm</u></p>',
      solutionExplanation: 'Xatoni belgilash.',
      testValidation: { requiredSnippet: '<u>qalamm</u>', message: 'u to\'g\'ri qo\'llansin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-19-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<u>Matn</u> tegini to\'g\'ri yoping.',
      initialCode: '<u>Matn',
      hint: 'Oxiriga </u> qo\'ying',
      solutionCode: '<u>Matn</u>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</u>', message: 'Yopuvchi </u> bo\'lishi kerak.' },
      xpReward: 20
    },
    {
      id: 'cw-html-19-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: strong va u',
      instruction: '<p><strong>Diqqat:</strong> <u>xato</u> topildi.</p> yozing.',
      initialCode: '',
      hint: 'strong va u birgalikda',
      solutionCode: '<p><strong>Diqqat:</strong> <u>xato</u> topildi.</p>',
      solutionExplanation: 'Ikki xil format.',
      testValidation: { requiredSnippet: '<u>xato</u>', message: 'strong va u to\'g\'ri joylashsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-19-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Ism ostiga chizish',
      instruction: '<p>Muallif: <u>Alisher Navoiy</u></p> yozing.',
      initialCode: '',
      hint: 'Ism ostiga chizish',
      solutionCode: '<p>Muallif: <u>Alisher Navoiy</u></p>',
      solutionExplanation: 'Nomni belgilash.',
      testValidation: { requiredSnippet: '<u>Alisher Navoiy</u>', message: 'u to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-19-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: To\'liq Tahlil Bloki',
      instruction: '<h2>Imlo Tekshiruvi</h2> ostida <p>To\'g\'ri: <b>Kitob</b><br>Xato: <u>Kitoob</u></p> yozing.',
      initialCode: '',
      hint: 'h2, p, b, br, u integratsiyasi',
      solutionCode: '<h2>Imlo Tekshiruvi</h2>\n<p>To\'g\'ri: <b>Kitob</b><br>Xato: <u>Kitoob</u></p>',
      solutionExplanation: 'Imlo qiyosiy bloki.',
      testValidation: { requiredSnippet: '<u>Kitoob</u>', message: 'Barcha teglar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-19-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta xato so\'z',
      description: '3 ta imlo xatosi bor so\'zni <u> ichiga olib, to\'g\'ri variantini yozing.',
      requirements: ['3 ta u tegi'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<u>'], minCharacters: 30, guidance: '3 ta <u> ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-19-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Link va u adashishi inshosi',
      description: 'Nega internet foydalanuvchilari tagiga chizilgan matnni havola deb o\'ylashlarini tushuntiring.',
      requirements: ['Foydalanuvchi tajribasi (UX) tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['havola'], minCharacters: 30, guidance: 'Link va UX haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-19-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Imlo lug\'ati',
      description: 'Imlo qoidalarini <u> orqali ifodalovchi matn tuzing.',
      requirements: ['Imlo qoidalari'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<u>'], minCharacters: 35, guidance: 'u ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-19-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Tahririyat tuzatishi',
      description: 'Matndagi noto\'g\'ri yozilgan so\'zni <u> bilan ko\'rsating.',
      requirements: ['Tahrir misoli'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<u>'], minCharacters: 35, guidance: 'Xatoni ko\'rsating.' },
      xpReward: 60
    },
    {
      id: 'hw-html-19-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Grammatika Qo\'llanmasi Sahifasi',
      description: '<h1>Grammatika Darsi</h1> ostida <h2>Keng tarqalgan xatolar</h2> bo\'limini va unda <u> qo\'llangan misollar loyihasini yarating.',
      requirements: ['h1, h2, p, u'],
      starterCode: '<!-- Grammatika Qo\'llanmasi -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<u>', '<h1>'], minCharacters: 50, guidance: 'To\'liq grammatik blok.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<u> tegini to\'g\'ri qo\'llash', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: u element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/u', type: 'doc', description: 'u elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<u> tagiga chizilgan matn ekanini', 'Uni linklar bilan adashtirmaslik qoidasini'],
    functionsMastered: ['<u>Chizilgan</u>'],
    codeSkillsAcquired: ['Imlo xatolarini belgilash'],
    nextLessonPreview: '20-Darsda matnni sariq marker bilan bo\'yash — <mark> elementi bilan tanishamiz!',
    nextLessonId: 'html-text-mark'
  }
};

// ==========================================
// 20-DARS: <mark> ELEMENTI — MARKER MATN
// ==========================================
export const lessonHtml20: Lesson = {
  id: 'html-text-mark',
  title: '20-Dars: mark Elementi — Marker Bilan Bo\'yalgan Matn (Highlight)',
  slug: 'html-text-mark',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Matn orqa fonini xuddi sariq marker flomaster bilan bo'yalgandek ko'rsatish — <mark> elementi. Qidiruv natijalarida so'zni ajratib ko'rsatish.",
  learningObjectives: [
    "<mark> elementi vazifasini o'rganish",
    "Markerlangan matn va oddiy matn farqini ko'rish",
    "Qidiruv natijalarida topilgan so'zlarni <mark> bilan belgilash"
  ],
  todayWeLearn: {
    lessonTitle: '20-Dars: mark Elementi',
    goal: "Matn fonini sariq qilib ajratuvchi <mark> elementini o'rganish.",
    concepts: ['<mark> nima?', 'Nima uchun sariq rangda chiqadi?', 'Qayerda ishlatiladi?'],
    functionsAndKeywords: ['<mark>', 'Highlight', 'Search Results'],
    whatYouCanDoAtEnd: ['Matn ichidagi asosiy so\'zni marker bilan belgilay olasiz'],
    prerequisitesOrConnection: "Matnni ajratib ko'rsatish teglari davomi.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<mark> — bu matnni xuddi qo'lingizdagi sariq marker flomaster bilan bo'yab qo'ygandek, orqa fonini sariq (highlight) qilib ko'rsatuvchi elementdir.",
    whyNeeded: "Kitob o'qiyotganda eng kerakli joyni sariq marker bilan belgilagandek, vebda ham qidiruvda topilgan so'zlarni yoki eslab qolish kerak bo'lgan iqtiboslarni ajratish uchun kerak.",
    whereUsed: "Sayt ichidagi qidiruv tizimlarida topilgan so'zlarda, muhim eslatmalarda.",
    problemSolved: "Ko'z qidirayotgan so'zni bir zumda topishga yordam beradi.",
    realWorldAnalogy: "Sariq rangli ajratuvchi kanselyariya flomasteri.",
    keyTerminology: [{ english: 'Mark / Highlight', uzbek: 'Bo\'yash / Ajratish', definition: 'Matn orqa fonini sariq rangga keltirish' }]
  },
  theoryMarkdown: `
# 20-Dars: mark Elementi — Marker Bilan Bo'yalgan Matn (Highlight)

## 1. Bugun nimani o'rganamiz?
- **<mark> nima?**
- **Nima uchun orqa foni sariq bo'ladi?**
- **Qayerda ishlatiladi?**

## 2. Nazariy tushuntirish
Kitob o'qiyotganingizda eng kerakli gaplarni sariq rangli marker bilan bo'yab chiqqanmisiz?
HTML da ana shu sariq markerning vazifasini **\`<mark>\`** tegi bajaradi!

Siz biror saytda (masalan, Google yoki Telegram) so'z qidirganingizda, topilgan so'zlar sariq fon bilan porlab turadi. Bu aynan **\`<mark>\`** dir!

## 3. Kod namunasi
\`\`\`html
<p>HTML bu <mark>veb-sahifa</mark> skeletidir.</p>
\`\`\`

## 4. Belgilar tahlili
- **\`<mark>\`** — Ochuvchi marker tegi.
- **\`</mark>\`** — Yopuvchi teg (slash bilan).

## 5. Brauzerdagi natija
Brauzer \`<mark>\` ichidagi so'zning orqa fonini sariq (yellow), harflarini esa qora qilib, darhol ko'zga tashlanadigan qilib chizadi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Qidiruv natijasi: <mark>HTML</mark> darslari topildi.</p>',
    explanation: 'mark tegi orqali topilgan so\'zni sariq fonda ko\'rsatish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<mark>Belgilangan</mark>',
    title: 'mark Elementi Tahlili',
    overview: 'Markerlangan matn.',
    lines: [
      {
        lineNumber: 1,
        code: '<mark>Belgilangan</mark>',
        explanation: 'mark tegi ochiladi va yopiladi.',
        tokens: [
          { token: '<mark>', name: 'Marker tegi', meaning: 'Highlighting', role: 'Orqa fonni sariq qiladi', ruleOrBestPractice: 'Juft teg.' },
          { token: '</mark>', name: 'Yopuvchi teg', meaning: 'Bo\'yash tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Belgilangan (sariq fon bilan)', whatHappensInternally: 'Brauzer background-color: yellow uslubini qo\'llaydi.' }
  },
  quiz: [
    {
      id: 'q-html-20-1',
      question: '<mark> tegi matnni qanday ko\'rsatadi?',
      options: ['Orqa fonini sariq (markerlangan) qilib', 'Qizil qilib', 'Kattalashtirib', 'O\'chirib'],
      correctIndex: 0,
      explanation: '<mark> tegi matn orqa fonini sariq flomaster kabi bo\'yab beradi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-20-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy mark',
      instruction: '<mark>Yangi</mark> kodini yozing.',
      initialCode: '',
      hint: '<mark>Yangi</mark>',
      solutionCode: '<mark>Yangi</mark>',
      solutionExplanation: 'Standart mark sintaksisi.',
      testValidation: { requiredSnippet: '<mark>Yangi</mark>', message: 'Kodingizda "<mark>Yangi</mark>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-20-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Paragraf ichida mark',
      instruction: '<p>Biz <mark>HTML</mark> o\'rganmoqdamiz.</p> yozing.',
      initialCode: '',
      hint: '<p>Biz <mark>HTML</mark> o\'rganmoqdamiz.</p>',
      solutionCode: '<p>Biz <mark>HTML</mark> o\'rganmoqdamiz.</p>',
      solutionExplanation: 'So\'zni markerlash.',
      testValidation: { requiredSnippet: '<mark>HTML</mark>', message: 'mark to\'g\'ri qo\'llansin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-20-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<mark>Topildi</mark> tegini to\'g\'ri yoping.',
      initialCode: '<mark>Topildi',
      hint: 'Oxiriga </mark> qo\'ying',
      solutionCode: '<mark>Topildi</mark>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</mark>', message: 'Yopuvchi </mark> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-20-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Ikkita mark bitta gapda',
      instruction: '<p><mark>Frontend</mark> va <mark>Backend</mark> yo\'nalishlari.</p> yozing.',
      initialCode: '',
      hint: 'Ikkita mark',
      solutionCode: '<p><mark>Frontend</mark> va <mark>Backend</mark> yo\'nalishlari.</p>',
      solutionExplanation: 'Bir nechta markerlangan so\'zlar.',
      testValidation: { requiredSnippet: '<mark>Backend</mark>', message: 'Ikkala mark ham to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-20-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Qidiruv xabari',
      instruction: '<h3>Qidiruv: <mark>Toshkent</mark></h3> kodini yozing.',
      initialCode: '',
      hint: 'h3 ichida mark',
      solutionCode: '<h3>Qidiruv: <mark>Toshkent</mark></h3>',
      solutionExplanation: 'Sarlavha ichida markerlash.',
      testValidation: { requiredSnippet: '<h3>Qidiruv: <mark>Toshkent</mark></h3>', message: 'h3 va mark to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-20-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Qidiruv Natijasi Sahifasi',
      instruction: '<h2>Natijalar</h2> ostida <p>Siz qidirgan so\'z: <mark>dasturlash</mark><br>Topildi: <b>15 ta sahifa</b></p> yozing.',
      initialCode: '',
      hint: 'h2, p, mark, br, b integratsiyasi',
      solutionCode: '<h2>Natijalar</h2>\n<p>Siz qidirgan so\'z: <mark>dasturlash</mark><br>Topildi: <b>15 ta sahifa</b></p>',
      solutionExplanation: 'Haqiqiy qidiruv natijasi bloki.',
      testValidation: { requiredSnippet: '<mark>dasturlash</mark>', message: 'Barcha teglar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-20-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta qidiruv so\'zi',
      description: 'Qidiruvda topilgan 3 ta muhim so\'zni <mark> bilan belgilab yozing.',
      requirements: ['3 ta mark'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<mark>'], minCharacters: 30, guidance: '3 ta <mark> ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-20-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Markerlash qachon kerakligi',
      description: 'Nima uchun butun matnni emas, faqat topilgan so\'zni markerlash kerakligini izohlang.',
      requirements: ['Qulaylik tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['marker'], minCharacters: 30, guidance: 'Ko\'rish qulayligi haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-20-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Qiziqarli iqtibos',
      description: 'Hikmatli so\'z yozib, eng asosiy xulosani <mark> ichiga oling.',
      requirements: ['Iqtibos va mark'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<mark>'], minCharacters: 35, guidance: 'Xulosani mark ga oling.' },
      xpReward: 40
    },
    {
      id: 'hw-html-20-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Google qidiruv natijasi andazasi',
      description: 'Google qidiruvidagi kabi sarlavha va matn ichida qidiruv kalit so\'zini <mark> bilan ajrating.',
      requirements: ['Qidiruv andazasi'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<mark>'], minCharacters: 40, guidance: 'Qidiruv natijasini tuzing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-20-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Sayt Qidiruv Natijalari Loyihasi',
      description: '<h1>Qidiruv Tizimi</h1> ostida bir nechta yangiliklar ro\'yxati va ularda qidirilgan so\'z <mark> orqali porlab turadigan to\'liq sahifa yarating.',
      requirements: ['h1, p, mark'],
      starterCode: '<!-- Qidiruv Tizimi Loyihasi -->\n',
      rubric: ['To\'liqlik va sifat (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<mark>', '<h1>'], minCharacters: 60, guidance: 'To\'liq qidiruv sahifasi.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<mark> tegini to\'g\'ri qo\'llash', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: mark element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/mark', type: 'doc', description: 'mark elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<mark> matn orqa fonini sariq marker bilan ajratishini', 'Qidiruv natijalarida qo\'llanilishini'],
    functionsMastered: ['<mark>Matn</mark>'],
    codeSkillsAcquired: ['Matnni vizual ta\'kidlash'],
    nextLessonPreview: '21-Darsda ikkinchi darajali mayda matn — <small> elementi bilan tanishamiz!',
    nextLessonId: 'html-text-small'
  }
};

// ==========================================
// 21-DARS: <small> ELEMENTI — KICHIK MATN
// ==========================================
export const lessonHtml21: Lesson = {
  id: 'html-text-small',
  title: '21-Dars: small Elementi — Kichik Shartlar va Huquqiy Matn',
  slug: 'html-text-small',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Matnni bir daraja kichraytirish va mualliflik huquqi (copyright), litsenziya, mayda shartlarni bildirish — <small> elementi.",
  learningObjectives: [
    "<small> elementi vazifasini bilish",
    "Saytning pastki qismida (footer) mualliflik huquqini to'g'ri ifodalash",
    "Mayda qonuniy shartlar va eslatmalarni <small> orqali yozish"
  ],
  todayWeLearn: {
    lessonTitle: '21-Dars: small Elementi',
    goal: "Ikkinchi darajali kichik va huquqiy matnlar uchun <small> elementini o'rganish.",
    concepts: ['<small> nima?', 'Mualliflik huquqi (copyright)', 'Brauzerda o\'lchami qanday?'],
    functionsAndKeywords: ['<small>', 'Small Text', 'Copyright', 'Legal'],
    whatYouCanDoAtEnd: ['Sayt pastiga mualliflik huquqi va litsenziyalarni to\'g\'ri yoza olasiz'],
    prerequisitesOrConnection: "Matn teglari davomi.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<small> — bu 'Small' (Kichik) elementi. U matn o'lchamini oddiy matnga qaraganda bir daraja kichraytiradi va semantik jihatdan ikkinchi darajali, huquqiy yoki tushuntiruvchi matn ekanini bildiradi.",
    whyNeeded: "Har bir saytning eng pastki qismida: 'Barcha huquqlar himoyalangan' degan mayda yozuv bo'ladi. U asosiy matn kabi katta bo'lmasligi kerak. Buning uchun <small> ishlatiladi.",
    whereUsed: "Mualliflik huquqi (copyright), litsenziyalar, reklama shartlari va snoskalarda.",
    problemSolved: "Asosiy matn bilan ikkinchi darajali qonuniy eslatmalarni ajratish.",
    realWorldAnalogy: "Shartnomalarning eng pastida yoziladigan mayda harfli yuridik shartlar.",
    keyTerminology: [{ english: 'small', uzbek: 'Kichik matn', definition: 'Huquqiy va ikkinchi darajali ma\'lumotlar tegi' }]
  },
  theoryMarkdown: `
# 21-Dars: small Elementi — Kichik Shartlar va Huquqiy Matn

## 1. Bugun nimani o'rganamiz?
- **<small> nima?**
- **Nima uchun ishlatiladi?**
- **Mualliflik huquqi qanday yoziladi?**

## 2. Nazariy tushuntirish
**\`<small>\`** — matnni bir oz kichraytirib beruvchi tegdir. 
U shunchaki shriftni kichraytirmaydi, balki brauzerga: *"Bu ma'lumot ikkinchi darajali huquqiy eslatma yoki mualliflik huquqidir"* deb bildiradi.

Saytlarning pastki qismida ko'radigan barcha:
- *© 2026 Barcha huquqlar himoyalangan.*
- *Aksiya shartlari cheklangan miqdorda amal qiladi.*
kabi mayda matnlar aynan **\`<small>\`** tegi bilan yoziladi!

## 3. Kod namunasi
\`\`\`html
<p><small>&copy; 2026 MYTECH ACADEMY. Barcha huquqlar himoyalangan.</small></p>
\`\`\`

## 4. Belgilar tahlili
- **\`<small>\`** — Ochuvchi kichik matn tegi.
- **\`&copy;\`** — Mualliflik huquqi (©) maxsus belgisi.
- **\`</small>\`** — Yopuvchi teg (slash bilan).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p><small>&copy; 2026 Barcha huquqlar himoyalangan.</small></p>',
    explanation: 'small tegi orqali mualliflik huquqini ko\'rsatish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<small>Kichik matn</small>',
    title: 'small Elementi Tahlili',
    overview: 'Kichik huquqiy matn.',
    lines: [
      {
        lineNumber: 1,
        code: '<small>Kichik matn</small>',
        explanation: 'small tegi ochiladi va yopiladi.',
        tokens: [
          { token: '<small>', name: 'Small tegi', meaning: 'Mayda matn', role: 'Shriftni kichraytiradi', ruleOrBestPractice: 'Juft teg.' },
          { token: '</small>', name: 'Yopuvchi teg', meaning: 'Tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Kichik matn', whatHappensInternally: 'Brauzer font-size: smaller (taxminan 13px) beradi.' }
  },
  quiz: [
    {
      id: 'q-html-21-1',
      question: '<small> tegi asosan nimalar uchun ishlatiladi?',
      options: ['Mualliflik huquqi (copyright), litsenziyalar va mayda shartlar uchun', 'Katta bosh sarlavha uchun', 'Video qo\'yish uchun', 'Jadval tuzish uchun'],
      correctIndex: 0,
      explanation: '<small> tegi huquqiy eslatmalar va mualliflik huquqlari uchun standart hisoblanadi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-21-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy small',
      instruction: '<small>Mualliflik huquqi</small> kodini yozing.',
      initialCode: '',
      hint: '<small>Mualliflik huquqi</small>',
      solutionCode: '<small>Mualliflik huquqi</small>',
      solutionExplanation: 'Standart small sintaksisi.',
      testValidation: { requiredSnippet: '<small>Mualliflik huquqi</small>', message: 'Kodingizda "<small>Mualliflik huquqi</small>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-21-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Yil va huquq',
      instruction: '<p><small>2026 yil. Barcha huquqlar himoyalangan.</small></p> yozing.',
      initialCode: '',
      hint: '<p><small>2026 yil. Barcha huquqlar himoyalangan.</small></p>',
      solutionCode: '<p><small>2026 yil. Barcha huquqlar himoyalangan.</small></p>',
      solutionExplanation: 'Paragraf ichida small.',
      testValidation: { requiredSnippet: '<small>2026 yil.', message: 'small to\'g\'ri qo\'llansin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-21-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<small>Eslatma</small> tegini to\'g\'ri yoping.',
      initialCode: '<small>Eslatma',
      hint: 'Oxiriga </small> qo\'ying',
      solutionCode: '<small>Eslatma</small>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</small>', message: 'Yopuvchi </small> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-21-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Matn va kichik eslatma',
      instruction: '<p>Narx: 100$ <small>(QQS bilan)</small></p> kodini yozing.',
      initialCode: '',
      hint: 'Paragraf ichida small',
      solutionCode: '<p>Narx: 100$ <small>(QQS bilan)</small></p>',
      solutionExplanation: 'Qo\'shimcha tushuntirishni kichraytirish.',
      testValidation: { requiredSnippet: '<small>(QQS bilan)</small>', message: 'small to\'g\'ri joylashsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-21-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Aksiya sharti',
      instruction: '<p>Aksiya davom etmoqda!<br><small>*Shartlar cheklangan miqdorda amal qiladi.</small></p> yozing.',
      initialCode: '',
      hint: 'br ostida small',
      solutionCode: '<p>Aksiya davom etmoqda!<br><small>*Shartlar cheklangan miqdorda amal qiladi.</small></p>',
      solutionExplanation: 'br va small kombinatsiyasi.',
      testValidation: { requiredSnippet: '<small>*Shartlar', message: 'small to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-21-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Saytning To\'liq Pastki Qismi (Footer)',
      instruction: '<hr> ostida <p><small>&copy; 2026 MYTECH. Barcha huquqlar himoyalangan.</small></p> yozing.',
      initialCode: '',
      hint: 'hr ostida p ichida small',
      solutionCode: '<hr>\n<p><small>&copy; 2026 MYTECH. Barcha huquqlar himoyalangan.</small></p>',
      solutionExplanation: 'Professional sayt yakuni.',
      testValidation: { requiredSnippet: '<small>&copy; 2026 MYTECH.', message: 'To\'liq blok to\'g\'ri yozilsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-21-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: O\'z mualliflik huquqingiz',
      description: 'O\'z ismingiz bilan <small>&copy; 2026 Ismingiz. Barcha huquqlar himoyalangan.</small> kodini yozing.',
      requirements: ['Mualliflik huquqi'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<small>'], minCharacters: 30, guidance: 'O\'z ismingiz bilan yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-21-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: QQS eslatmasi',
      description: 'Mahsulot narxi va uning yonida <small> ichida soliqlarga oid eslatma yozing.',
      requirements: ['Narx va small'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<small>'], minCharacters: 30, guidance: 'small ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-21-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Sayt litsenziyasi',
      description: 'Dasturiy ta\'minot ochiq litsenziyasi eslatmasini <small> da bayon qiling.',
      requirements: ['Litsenziya eslatmasi'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<small>'], minCharacters: 35, guidance: 'Litsenziyani kichik yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-21-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Telegram yoki YouTube footer tahlili',
      description: 'Telegram yoki YouTube sayti eng pastidagi mayda yozuvlarni kuzatib, shunga o\'xshash <small> yozing.',
      requirements: ['Real sayt andazasi'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<small>'], minCharacters: 40, guidance: 'Real footer tuzing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-21-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: To\'liq Sahifa Yakuni Loyihasi',
      description: 'Sayt kontenti tugagach, <hr> chizig\'i va uning ostida 2 ta <small> orqali manzil hamda mualliflik huquqini shakllantiring.',
      requirements: ['hr, p, small'],
      starterCode: '<!-- Sahifa Yakuni Loyihasi -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<small>', '<hr>'], minCharacters: 50, guidance: 'To\'liq footer loyihasi.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<small> ning huquqiy vazifasini bilish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: small element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/small', type: 'doc', description: 'small elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<small> ikkinchi darajali kichik huquqiy matn ekanini', 'Mualliflik huquqlarini to\'g\'ri yozishni'],
    functionsMastered: ['<small>Kichik matn</small>'],
    codeSkillsAcquired: ['Yuridik eslatmalarni formatlash'],
    nextLessonPreview: '22-Darsda o\'chirilgan (ustidan chizilgan) matn — <del> elementi bilan tanishamiz!',
    nextLessonId: 'html-text-del'
  }
};

// ==========================================
// 22-DARS: <del> ELEMENTI — O'CHIRILGAN MATN
// ==========================================
export const lessonHtml22: Lesson = {
  id: 'html-text-del',
  title: '22-Dars: del Elementi — O\'chirilgan Matn (Deleted)',
  slug: 'html-text-del',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Matn ustidan gorizontal chiziq tortish (strikethrough), uning bekor qilingani yoki eski narx ekanligini bildirish — <del> elementi.",
  learningObjectives: [
    "<del> (Deleted) elementi vazifasini to'liq bilish",
    "Online do'konlarda eski narxni ustidan chizib ko'rsatishni o'rganish",
    "Bekor qilingan ma'lumotlarni semantik to'g'ri ifodalash"
  ],
  todayWeLearn: {
    lessonTitle: '22-Dars: del Elementi',
    goal: "O'chirilgan yoki bekor qilingan matn ustidan chizuvchi <del> elementini o'rganish.",
    concepts: ['<del> nima?', 'Nega ustidan chiziladi?', 'Eski narxlar qanday ko\'rsatiladi?'],
    functionsAndKeywords: ['<del>', 'Deleted Text', 'Strikethrough', 'Old Price'],
    whatYouCanDoAtEnd: ['Do\'konlarda eski narxlarni ustidan chizib ko\'rsata olasiz'],
    prerequisitesOrConnection: "Matnni tahrirlash elementlari.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<del> — bu 'Deleted' (O'chirilgan / Bekor qilingan) so'zining qisqartmasidir. U matnning qoq o'rtasidan gorizontal chiziq tortib (ustidan chizib), uning endi amal qilmasligini bildiradi.",
    whyNeeded: "Internet do'konlarda arzonlashtirilgan tovarlarni ko'rgansiz: eski narx ustidan chiziladi, yonida yangi arzon narx turadi. Bu foydalanuvchiga chegirma qilinganini yaqqol ko'rsatadi.",
    whereUsed: "Elektron tijoratda (e-commerce) narxlar, tahrirlangan qonun loyihalari, bajarilgan vazifalarda.",
    problemSolved: "Ma'lumot o'chirilganini butunlay yo'qotib yubormasdan, uning bekor qilinganini ko'rsatish.",
    realWorldAnalogy: "Daftarda eski narxni qalam bilan ustidan chizib, yangisini yozib qo'yilgani.",
    keyTerminology: [{ english: 'Deleted', uzbek: 'O\'chirilgan / Bekor qilingan', definition: 'Ustidan chiziq tortilgan matn' }]
  },
  theoryMarkdown: `
# 22-Dars: del Elementi — O'chirilgan Matn (Deleted)

## 1. Bugun nimani o'rganamiz?
- **<del> nima?**
- **Qayerda ishlatiladi?**
- **Brauzerda qanday ko'rinadi?**

## 2. Nazariy tushuntirish
Online do'konga kirganingizda: *"Eski narx: ~~100,000 so'm~~, Yangi narx: 75,000 so'm"* deb yozilganini ko'p ko'rgansiz.
HTML da eski narxning yoki bekor qilingan gapning ustidan chizish uchun **\`<del>\`** tegi ishlatiladi.

## 3. Kod namunasi
\`\`\`html
<p>Eski narx: <del>100,000 so'm</del></p>
\`\`\`

## 4. Belgilar tahlili
- **\`<del>\`** — Ochuvchi deleted tegi.
- **\`</del>\`** — Yopuvchi teg (slash bilan).

## 5. Brauzerdagi natija
Brauzer \`<del>\` ichidagi so'zning ustidan ingichka gorizontal chiziq tortib (strikethrough) ko'rsatadi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Chegirma: <del>150,000</del> 99,000 so\'m</p>',
    explanation: 'del tegi orqali eski narxni ustidan chizish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<del>Eski</del>',
    title: 'del Elementi Tahlili',
    overview: 'Ustidan chizilgan matn.',
    lines: [
      {
        lineNumber: 1,
        code: '<del>Eski</del>',
        explanation: 'del tegi ochiladi va yopiladi.',
        tokens: [
          { token: '<del>', name: 'Deleted tegi', meaning: 'O\'chirilgan matn', role: 'Ustidan chizadi', ruleOrBestPractice: 'Juft teg.' },
          { token: '</del>', name: 'Yopuvchi teg', meaning: 'Tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: '~~Eski~~', whatHappensInternally: 'Brauzer text-decoration: line-through uslubini beradi.' }
  },
  quiz: [
    {
      id: 'q-html-22-1',
      question: '<del> tegi matnni qanday ko\'rsatadi?',
      options: ['Matn ustidan gorizontal chiziq tortib (line-through)', 'Tagiga chizib', 'Qalin qilib', 'Sariqqa bo\'yab'],
      correctIndex: 0,
      explanation: '<del> — Deleted bo\'lib, matn ustidan chizadi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-22-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy del',
      instruction: '<del>Eski narx</del> kodini yozing.',
      initialCode: '',
      hint: '<del>Eski narx</del>',
      solutionCode: '<del>Eski narx</del>',
      solutionExplanation: 'Standart del sintaksisi.',
      testValidation: { requiredSnippet: '<del>Eski narx</del>', message: 'Kodingizda "<del>Eski narx</del>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-22-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Narxni chizish',
      instruction: '<p>Narx: <del>50,000 so\'m</del></p> yozing.',
      initialCode: '',
      hint: '<p>Narx: <del>50,000 so\'m</del></p>',
      solutionCode: '<p>Narx: <del>50,000 so\'m</del></p>',
      solutionExplanation: 'Narx ustidan chizish.',
      testValidation: { requiredSnippet: '<del>50,000 so\'m</del>', message: 'del to\'g\'ri qo\'llansin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-22-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<del>Bekor qilindi</del> tegini to\'g\'ri yoping.',
      initialCode: '<del>Bekor qilindi',
      hint: 'Oxiriga </del> qo\'ying',
      solutionCode: '<del>Bekor qilindi</del>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</del>', message: 'Yopuvchi </del> bo\'lishi kerak.' },
      xpReward: 20
    },
    {
      id: 'cw-html-22-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Eski va Yangi narx',
      instruction: '<p><del>200,000</del> <b>150,000 so\'m</b></p> yozing.',
      initialCode: '',
      hint: 'del va b birgalikda',
      solutionCode: '<p><del>200,000</del> <b>150,000 so\'m</b></p>',
      solutionExplanation: 'Eski narx chizilgan, yangisi qalin.',
      testValidation: { requiredSnippet: '<del>200,000</del>', message: 'del va b to\'g\'ri joylashsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-22-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Rejadagi o\'zgarish',
      instruction: '<p>Uchrashuv: <del>Dushanba</del> Seshanba kuni.</p> yozing.',
      initialCode: '',
      hint: 'Bekor qilingan kun',
      solutionCode: '<p>Uchrashuv: <del>Dushanba</del> Seshanba kuni.</p>',
      solutionExplanation: 'Vaqt o\'zgarishini ko\'rsatish.',
      testValidation: { requiredSnippet: '<del>Dushanba</del>', message: 'del to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-22-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Chegirma Tovari Kartasi',
      instruction: '<h2>Super Chegirma</h2> ostida <p>Mahsulot: <b>Krossovka</b><br>Narxi: <del>400,000 so\'m</del> <strong>299,000 so\'m</strong></p> yozing.',
      initialCode: '',
      hint: 'h2, p, b, br, del, strong integratsiyasi',
      solutionCode: '<h2>Super Chegirma</h2>\n<p>Mahsulot: <b>Krossovka</b><br>Narxi: <del>400,000 so\'m</del> <strong>299,000 so\'m</strong></p>',
      solutionExplanation: 'Mukammal chegirma kartasi.',
      testValidation: { requiredSnippet: '<del>400,000 so\'m</del>', message: 'Barcha teglar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-22-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta chegirma narxi',
      description: '3 ta mahsulotning eski narxlarini <del> ichida yozing.',
      requirements: ['3 ta del'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<del>'], minCharacters: 30, guidance: '3 ta <del> ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-22-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: del nima uchun kerakligi',
      description: 'Eski ma\'lumotni shunchaki o\'chirib tashlash o\'rniga nega <del> bilan ustidan chizib ko\'rsatish qulayligini tushuntiring.',
      requirements: ['Foyda tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['narx'], minCharacters: 30, guidance: 'Chegirma va shaffoflik haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-22-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Dars jadvalidagi o\'zgarish',
      description: 'Eski dars vaqtini <del> qilib, yangi vaqtni yozing.',
      requirements: ['Jadval o\'zgarishi'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<del>'], minCharacters: 35, guidance: 'Eski vaqtni chizing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-22-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Online do\'kon vitrinasi',
      description: 'Amazon yoki Uzum dagi tovar kabi eski va yangi narxlarni shakllantiring.',
      requirements: ['Do\'kon andazasi'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<del>'], minCharacters: 40, guidance: 'Narxlarni taqqoslang.' },
      xpReward: 60
    },
    {
      id: 'hw-html-22-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Qora Juma (Black Friday) Aksiya Sahifasi',
      description: '<h1>Qora Juma Chegirmalari</h1> ostida 3 ta mahsulot va har birining eski narxi <del> da, yangisi <strong> da bo\'lgan to\'liq aksiya sahifasini yarating.',
      requirements: ['h1, p, del, strong'],
      starterCode: '<!-- Qora Juma Loyihasi -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<del>', '<strong>'], minCharacters: 60, guidance: 'To\'liq aksiya sahifasi.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<del> ning vazifasini bilish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: del element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/del', type: 'doc', description: 'del elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<del> matn ustidan chizuvchi teg ekanini', 'Online do\'konlarda eski narxlarni ifodalashni'],
    functionsMastered: ['<del>Eski matn</del>'],
    codeSkillsAcquired: ['Chegirma narxlarini formatlash'],
    nextLessonPreview: '23-Darsda hujjatga yangi qo\'shilgan matn — <ins> (Inserted) elementi bilan tanishamiz!',
    nextLessonId: 'html-text-ins'
  }
};

// ==========================================
// 23-DARS: <ins> ELEMENTI — YANGI MATN
// ==========================================
export const lessonHtml23: Lesson = {
  id: 'html-text-ins',
  title: '23-Dars: ins Elementi — Yangi Kiritilgan Matn (Inserted)',
  slug: 'html-text-ins',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Hujjatga yangi qo'shilgan yoki yangilangan ma'lumotni tagiga chizib ko'rsatish — <ins> elementi. <del> va <ins> juftligi.",
  learningObjectives: [
    "<ins> (Inserted) elementi nima ekanini bilish",
    "<del> va <ins> ni birgalikda (eski va yangi) qo'llashni o'rganish",
    "Brauzerda yangi kiritilgan matn qanday aks etishini ko'rish"
  ],
  todayWeLearn: {
    lessonTitle: '23-Dars: ins Elementi',
    goal: "Hujjatga yangi kiritilgan ma'lumotni ifodalovchi <ins> elementini o'rganish.",
    concepts: ['<ins> nima?', '<del> bilan qanday bog\'lanadi?', 'Brauzerda qanday ko\'rinadi?'],
    functionsAndKeywords: ['<ins>', 'Inserted Text', 'New Price'],
    whatYouCanDoAtEnd: ['Do\'konda <del>Eski</del> <ins>Yangi</ins> narxlar juftligini yaratasiz'],
    prerequisitesOrConnection: "22-darsdagi <del> ning mantiqiy davomi.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<ins> — bu 'Inserted' (Yangi kiritilgan / Yangilangan) so'zining qisqartmasidir. U hujjatga yangi qo'shilgan ma'lumotni tagiga chizib ko'rsatadi.",
    whyNeeded: "Hujjat tahrir qilinganda yoki do'konda narx arzonlashganda, nima o'chirilgani (<del>) va o'rniga nima yangi qo'shilgani (<ins>) birga ko'rsatiladi.",
    whereUsed: "Elektron do'konlar narxlarida, qonun loyihalaridagi tuzatishlarda.",
    problemSolved: "Eski ma'lumot o'rniga nima yangi kelganini aniq ko'rsatish.",
    realWorldAnalogy: "Eski narx ustidan chizilib, yoniga yangi narxning yozib qo'yilishi.",
    keyTerminology: [{ english: 'Inserted', uzbek: 'Yangi kiritilgan', definition: 'Hujjatga yangi qo\'shilgan ma\'lumot' }]
  },
  theoryMarkdown: `
# 23-Dars: ins Elementi — Yangi Kiritilgan Matn (Inserted)

## 1. Bugun nimani o'rganamiz?
- **<ins> nima?**
- **<del> bilan qanday birga ishlatiladi?**
- **Brauzerda qanday ko'rinadi?**

## 2. Nazariy tushuntirish
Oldingi darsda biz eski narxni **\`<del>\`** orqali ustidan chizdik. 
Endi uning yoniga qo'yilgan yangi narxni qaysi teg ichiga olamiz? 
Javob: **\`<ins>\`** (Inserted) tegi ichiga!

Ular doim juftlikda ajoyib ishlaydi:
- **\`<del>Eski Narx</del>\`** — ustidan chiziladi.
- **\`<ins>Yangi Narx</ins>\`** — yangi qo'shilgani bildiriladi (ostiga chiziladi).

## 3. Kod namunasi
\`\`\`html
<p>Narxi: <del>100,000</del> <ins>79,000</ins> so'm.</p>
\`\`\`

## 4. Belgilar tahlili
- **\`<ins>\`** — Ochuvchi inserted tegi.
- **\`</ins>\`** — Yopuvchi teg (slash bilan).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Aksiya: <del>200,000</del> <ins>149,000</ins> so\'m!</p>',
    explanation: 'del va ins ning klassik juftligi.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<ins>Yangi</ins>',
    title: 'ins Elementi Tahlili',
    overview: 'Yangi kiritilgan matn.',
    lines: [
      {
        lineNumber: 1,
        code: '<ins>Yangi</ins>',
        explanation: 'ins tegi ochiladi va yopiladi.',
        tokens: [
          { token: '<ins>', name: 'Inserted tegi', meaning: 'Yangi qo\'shilgan', role: 'Yangi matnni bildiradi', ruleOrBestPractice: 'Juft teg.' },
          { token: '</ins>', name: 'Yopuvchi teg', meaning: 'Tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Yangi (ostiga chizilgan)', whatHappensInternally: 'Brauzer text-decoration: underline beradi va semantik kiritilganlikni belgilaydi.' }
  },
  quiz: [
    {
      id: 'q-html-23-1',
      question: '<ins> tegi <del> bilan qanday bog\'liq?',
      options: ['<del> o\'chirilgan eski narsani, <ins> esa uning o\'rniga yangi kiritilganini bildiradi', 'Hech qanday aloqasi yo\'q', '<ins> faqat rasm uchun', '<del> ishlamaydi'],
      correctIndex: 0,
      explanation: '<del> va <ins> — eski va yangi ma\'lumotlar juftligidir.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-23-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy ins',
      instruction: '<ins>Yangi narx</ins> kodini yozing.',
      initialCode: '',
      hint: '<ins>Yangi narx</ins>',
      solutionCode: '<ins>Yangi narx</ins>',
      solutionExplanation: 'Standart ins sintaksisi.',
      testValidation: { requiredSnippet: '<ins>Yangi narx</ins>', message: 'Kodingizda "<ins>Yangi narx</ins>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-23-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: del va ins juftligi',
      instruction: '<p><del>50</del> <ins>40</ins></p> kodini yozing.',
      initialCode: '',
      hint: '<p><del>50</del> <ins>40</ins></p>',
      solutionCode: '<p><del>50</del> <ins>40</ins></p>',
      solutionExplanation: 'Eski va yangi qiymat.',
      testValidation: { requiredSnippet: '<ins>40</ins>', message: 'del va ins to\'g\'ri yozilsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-23-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<ins>Yangilandi</ins> tegini to\'g\'ri yoping.',
      initialCode: '<ins>Yangilandi',
      hint: 'Oxiriga </ins> qo\'ying',
      solutionCode: '<ins>Yangilandi</ins>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</ins>', message: 'Yopuvchi </ins> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-23-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Do\'kon chegirmasi',
      instruction: '<p>Kitob: <del>80,000</del> <ins>60,000</ins> so\'m.</p> yozing.',
      initialCode: '',
      hint: 'Kitob narxi o\'zgarishi',
      solutionCode: '<p>Kitob: <del>80,000</del> <ins>60,000</ins> so\'m.</p>',
      solutionExplanation: 'Do\'kon chegirma narxi.',
      testValidation: { requiredSnippet: '<ins>60,000</ins>', message: 'ins to\'g\'ri joylashsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-23-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Yangi vaqt',
      instruction: '<p>Dars vaqti: <del>14:00</del> <ins>15:00</ins></p> yozing.',
      initialCode: '',
      hint: 'Vaqt o\'zgarishi',
      solutionCode: '<p>Dars vaqti: <del>14:00</del> <ins>15:00</ins></p>',
      solutionExplanation: 'Yangi vaqtni ins ga olish.',
      testValidation: { requiredSnippet: '<ins>15:00</ins>', message: 'ins to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-23-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Mukammal Narxlar Jadvali Bloki',
      instruction: '<h2>Katta Chegirma</h2> ostida <p>Telefon: <del>3,000,000</del> <ins><b>2,499,000</b></ins> so\'m!</p> yozing.',
      initialCode: '',
      hint: 'h2, p, del, ins, b integratsiyasi',
      solutionCode: '<h2>Katta Chegirma</h2>\n<p>Telefon: <del>3,000,000</del> <ins><b>2,499,000</b></ins> so\'m!</p>',
      solutionExplanation: 'Professional toza kod.',
      testValidation: { requiredSnippet: '<ins><b>2,499,000</b></ins>', message: 'Barcha teglar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-23-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta tovar chegirmasi',
      description: '3 ta tovarning eski narxi (<del>) va yangi narxini (<ins>) yozing.',
      requirements: ['3 ta del va ins juftligi'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ins>', '<del>'], minCharacters: 40, guidance: 'del va ins ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-23-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: ins va u farqi',
      description: 'Ikkalasi ham tagiga chizadi, lekin semantik jihatdan qanday farq borligini tushuntiring.',
      requirements: ['Semantik tahlil'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['yangi'], minCharacters: 30, guidance: 'ins yangi qo\'shilganlikni bildirishini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-23-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Qonun moddasi tahriri',
      description: 'Qonundagi eski so\'z o\'rniga yangisi kiritilganini ko\'rsating.',
      requirements: ['del va ins'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ins>'], minCharacters: 35, guidance: 'Tahrir matnini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-23-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Texnika aksiyasi e\'loni',
      description: 'Noutbukning aksiya narxlarini del va ins orqali professional tarzda shakllantiring.',
      requirements: ['Aksiya andazasi'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ins>'], minCharacters: 40, guidance: 'Aksiya narxlarini yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-23-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Chegirmalar Katalogi Loyihasi',
      description: '<h1>Bayram Chegirmalari</h1> ostida 3 ta turli xil mahsulotning eski va yangi narxlarini del, ins, b bilan shakllantiring.',
      requirements: ['h1, p, del, ins, b'],
      starterCode: '<!-- Chegirmalar Katalogi -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ins>', '<del>'], minCharacters: 60, guidance: 'To\'liq katalog sahifasi.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<ins> ning rolini bilish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: ins element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ins', type: 'doc', description: 'ins elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<ins> yangi kiritilgan ma\'lumot ekanini', '<del> va <ins> birga chegirmalarda ishlatilishini'],
    functionsMastered: ['<ins>Yangi matn</ins>'],
    codeSkillsAcquired: ['Tahrirlangan ma\'lumotlarni ko\'rsatish'],
    nextLessonPreview: '24-Darsda kimyoviy formulalar va quyi indeks — <sub> elementi bilan tanishamiz!',
    nextLessonId: 'html-text-sub'
  }
};

// ==========================================
// 24-DARS: <sub> ELEMENTI — QUYI INDEKS
// ==========================================
export const lessonHtml24: Lesson = {
  id: 'html-text-sub',
  title: '24-Dars: sub Elementi — Quyi Indeks (Subscript)',
  slug: 'html-text-sub',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Matn yoki raqamni qatordan pastga tushirish — <sub> elementi. Kimyoviy formulalar (H2O, CO2) va matematik indekslarni to'g'ri yozish.",
  learningObjectives: [
    "<sub> (Subscript) elementi vazifasini o'rganish",
    "Kimyoviy formulalarni (masalan, H₂O) to'g'ri yozish",
    "<sub> va <sup> o'rtasidagi farqni bilish"
  ],
  todayWeLearn: {
    lessonTitle: '24-Dars: sub Elementi',
    goal: "Quyi indeks bo'lgan <sub> elementini va kimyoviy formulalarni to'g'ri yozishni o'rganish.",
    concepts: ['<sub> nima?', 'Subscript nima?', 'Kimyoviy formulalarda qanday ishlatiladi?'],
    functionsAndKeywords: ['<sub>', 'Subscript', 'Chemical Formula'],
    whatYouCanDoAtEnd: ['H₂O, CO₂ kabi formulalarni vebda to\'g\'ri yoza olasiz'],
    prerequisitesOrConnection: "Matnni indekslash teglari.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<sub> — bu 'Subscript' (Quyi indeks) so'zining qisqartmasidir. U ichidagi raqam yoki harfni oddiy qatordan pastroqqa tushirib, kichikroq hajmda ko'rsatadi.",
    whyNeeded: "Kimyoviy formulalarni (suv — H₂O, karbonat angidrid — CO₂) to'g'ri yozish uchun 2 raqami pastda turishi shart. Oddiy H2O deb yozish xato hisoblanadi.",
    whereUsed: "Kimyo, fizika darsliklarida, matematik formulalarda.",
    problemSolved: "Ilmiy formulalarni xalqaro standartda to'g'ri ifodalash.",
    realWorldAnalogy: "Daftarda H harfini yozib, pastki burchagiga kichkina 2 raqamini yozganingiz.",
    keyTerminology: [{ english: 'Subscript', uzbek: 'Quyi indeks', definition: 'Qatordan pastda joylashuvchi kichik belgi' }]
  },
  theoryMarkdown: `
# 24-Dars: sub Elementi — Quyi Indeks (Subscript)

## 1. Bugun nimani o'rganamiz?
- **<sub> nima?**
- **Qayerda ishlatiladi?**
- **H₂O qanday yoziladi?**

## 2. Nazariy tushuntirish
Maktabda kimyo darsida suvning formulasini **H₂O** deb yozganmiz. 
E'tibor bering: **2 raqami H va O harflaridan pastroqda turadi!**

Agar siz shunchaki \`H2O\` deb yozsangiz, u xunuk va noaniq chiqadi.
HTML da 2 raqamini pastga tushirish uchun uni **\`<sub>\`** tegi ichiga olamiz:
\`H<sub>2</sub>O\`!

## 3. Kod namunasi
\`\`\`html
<p>Suvning formulasi: H<sub>2</sub>O</p>
<p>Karbonat angidrid: CO<sub>2</sub></p>
\`\`\`

## 4. Belgilar tahlili
- **\`<sub>\`** — Ochuvchi subscript tegi.
- **\`2\`** — Pastga tushadigan raqam.
- **\`</sub>\`** — Yopuvchi teg (slash bilan).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Suv: H<sub>2</sub>O | Gaz: CO<sub>2</sub></p>',
    explanation: 'sub tegi orqali kimyoviy formulalarni to\'g\'ri yozish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: 'H<sub>2</sub>O',
    title: 'sub Elementi Tahlili',
    overview: 'Quyi indeks sintaksisi.',
    lines: [
      {
        lineNumber: 1,
        code: 'H<sub>2</sub>O',
        explanation: 'H harfi oddiy satrda, 2 sub ichida pastda, O esa yana oddiy satrda.',
        tokens: [
          { token: '<sub>', name: 'Subscript tegi', meaning: 'Quyi indeks', role: 'Belgini pastga tushiradi', ruleOrBestPractice: 'Juft teg.' },
          { token: '</sub>', name: 'Yopuvchi teg', meaning: 'Indeks tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'H₂O', whatHappensInternally: 'Brauzer vertical-align: sub va kichikroq shrift beradi.' }
  },
  quiz: [
    {
      id: 'q-html-24-1',
      question: 'Suvning formulasi H₂O ni to\'g\'ri yozish uchun 2 raqami qaysi teg ichida bo\'lishi kerak?',
      options: ['<sub>', '<sup>', '<h1>', '<p>'],
      correctIndex: 0,
      explanation: '<sub> — Subscript (Quyi indeks) bo\'lib, 2 raqamini pastga tushiradi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-24-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Suv formulasi',
      instruction: '<p>H<sub>2</sub>O</p> kodini yozing.',
      initialCode: '',
      hint: '<p>H<sub>2</sub>O</p>',
      solutionCode: '<p>H<sub>2</sub>O</p>',
      solutionExplanation: 'Standart suv formulasi.',
      testValidation: { requiredSnippet: 'H<sub>2</sub>O', message: 'Kodingizda "H<sub>2</sub>O" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-24-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Gaz formulasi',
      instruction: '<p>CO<sub>2</sub></p> kodini yozing.',
      initialCode: '',
      hint: '<p>CO<sub>2</sub></p>',
      solutionCode: '<p>CO<sub>2</sub></p>',
      solutionExplanation: 'CO2 formulasi.',
      testValidation: { requiredSnippet: 'CO<sub>2</sub>', message: 'CO<sub>2</sub> to\'g\'ri yozilsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-24-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: 'O<sub>2</sub> formulasini to\'g\'rilang.',
      initialCode: 'O<sub>2',
      hint: 'Oxiriga </sub> qo\'ying',
      solutionCode: 'O<sub>2</sub>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</sub>', message: 'Yopuvchi </sub> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-24-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Ikki indeks bitta formulada',
      instruction: '<p>H<sub>2</sub>SO<sub>4</sub></p> (Sulfat kislotasi) kodini yozing.',
      initialCode: '',
      hint: 'H<sub>2</sub>SO<sub>4</sub>',
      solutionCode: '<p>H<sub>2</sub>SO<sub>4</sub></p>',
      solutionExplanation: 'Bitta formulada ikkita sub.',
      testValidation: { requiredSnippet: 'H<sub>2</sub>SO<sub>4</sub>', message: 'Ikkala sub ham to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-24-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Matematik indeks',
      instruction: '<p>x<sub>1</sub> + x<sub>2</sub></p> kodini yozing.',
      initialCode: '',
      hint: 'x<sub>1</sub> + x<sub>2</sub>',
      solutionCode: '<p>x<sub>1</sub> + x<sub>2</sub></p>',
      solutionExplanation: 'Matematik quyi indeks.',
      testValidation: { requiredSnippet: 'x<sub>1</sub>', message: 'sub to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-24-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Kimyo Darsi Sahifasi',
      instruction: '<h2>Kimyoviy Formulalar</h2> ostida <p>Suv: <b>H<sub>2</sub>O</b><br>Kislorod: <b>O<sub>2</sub></b></p> yozing.',
      initialCode: '',
      hint: 'h2, p, b, sub, br integratsiyasi',
      solutionCode: '<h2>Kimyoviy Formulalar</h2>\n<p>Suv: <b>H<sub>2</sub>O</b><br>Kislorod: <b>O<sub>2</sub></b></p>',
      solutionExplanation: 'Mukammal kimyo sahifasi.',
      testValidation: { requiredSnippet: 'H<sub>2</sub>O', message: 'Barcha teglar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-24-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta kimyoviy formula',
      description: 'H₂O, CO₂ va CH₄ formulalarini <sub> yordamida yozing.',
      requirements: ['3 ta formula'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<sub>'], minCharacters: 30, guidance: '3 ta <sub> ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-24-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: sub ning yo\'nalishi',
      description: 'sub tegi nima uchun pastga tushirishini va uning nomlanishini tushuntiring.',
      requirements: ['Subscript izohi'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['indeks'], minCharacters: 30, guidance: 'Quyi indeks haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-24-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Matematik tenglama',
      description: 'a₁ + a₂ = a₃ indeksli tenglamasini <sub> orqali yozing.',
      requirements: ['Matematik tenglama'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<sub>'], minCharacters: 30, guidance: 'Indekslarni sub ga oling.' },
      xpReward: 40
    },
    {
      id: 'hw-html-24-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Mineral suv tarkibi',
      description: 'Mineral suv idishidagi kabi kimyoviy elementlar ro\'yxatini tuzing.',
      requirements: ['Elementlar ro\'yxati'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<sub>'], minCharacters: 35, guidance: 'Formulalarni yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-24-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Kimyo Laboratoriyasi Sahifasi',
      description: '<h1>Kimyo Laboratoriyasi</h1> ostida <h2>Asosiy Gazlar</h2> va 3 ta gaz formulasini to\'liq formatda yozing.',
      requirements: ['h1, h2, p, sub'],
      starterCode: '<!-- Kimyo Laboratoriyasi -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<sub>', '<h1>'], minCharacters: 50, guidance: 'To\'liq laboratoriya bloki.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<sub> ning vazifasini bilish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: sub element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/sub', type: 'doc', description: 'sub elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<sub> quyi indeks ekanini', 'Kimyoviy formulalarni to\'g\'ri yozishni'],
    functionsMastered: ['<sub>2</sub>'],
    codeSkillsAcquired: ['Ilmiy formulalarni formatlash'],
    nextLessonPreview: '25-Darsda yuqori daraja va kvadratlar — <sup> (Superscript) elementi bilan tanishamiz!',
    nextLessonId: 'html-text-sup'
  }
};

// ==========================================
// 25-DARS: <sup> ELEMENTI — YUQORI DARAJA
// ==========================================
export const lessonHtml25: Lesson = {
  id: 'html-text-sup',
  title: '25-Dars: sup Elementi — Yuqori Daraja va Indeks (Superscript)',
  slug: 'html-text-sup',
  durationMinutes: 15,
  level: 'Beginner',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '4-Modul: Matn Formatlash va Semantik Urg\'ular',
  summary: "Matn yoki raqamni qatordan yuqoriga chiqarish — <sup> elementi. Matematik darajalar (x2, 23), metr kvadrat (m2) va iqtibos snoskalari.",
  learningObjectives: [
    "<sup> (Superscript) elementi vazifasini o'rganish",
    "Matematik kvadratlar (x²) va maydon o'lchovlarini (m²) to'g'ri yozish",
    "<sub> (pastga) va <sup> (yuqoriga) o'rtasidagi farqni mukammal bilish"
  ],
  todayWeLearn: {
    lessonTitle: '25-Dars: sup Elementi',
    goal: "Yuqori daraja va indeks elementi bo'lgan <sup> ni o'rganish.",
    concepts: ['<sup> nima?', 'Superscript nima?', 'Kvadratlar (m², x²) qanday yoziladi?'],
    functionsAndKeywords: ['<sup>', 'Superscript', 'Exponent', 'Power'],
    whatYouCanDoAtEnd: ['x², m², E=mc² kabi matematik darajalarni vebda to\'g\'ri yoza olasiz'],
    prerequisitesOrConnection: "24-darsdagi <sub> bilan qiyoslaymiz.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<sup> — bu 'Superscript' (Yuqori indeks / Daraja) so'zining qisqartmasidir. U ichidagi raqam yoki matnni oddiy qatordan yuqoriroqqa chiqarib, kichikroq o'lchamda ko'rsatadi.",
    whyNeeded: "Matematikadagi darajalar (5² = 25), maydon birliklari (100 m²), Eynshteyn formulasi (E = mc²) va kitoblardagi izoh raqamlarini (snoska¹) to'g'ri yozish uchun zarur.",
    whereUsed: "Matematika, fizika, ko'chmas mulk e'lonlarida (maydoni 80 m²).",
    problemSolved: "Darajalarni oddiy raqamlar bilan adashtirib yuborishning oldini oladi.",
    realWorldAnalogy: "Daftarda x harfining tepa burchagiga 2 raqamini (x kvadrat) yozganingiz.",
    keyTerminology: [{ english: 'Superscript', uzbek: 'Yuqori indeks / Daraja', definition: 'Qatordan tepada joylashuvchi kichik belgi' }]
  },
  theoryMarkdown: `
# 25-Dars: sup Elementi — Yuqori Daraja va Indeks (Superscript)

## 1. Bugun nimani o'rganamiz?
- **<sup> nima?**
- **Qayerda ishlatiladi?**
- **Kvadrat (m², x²) qanday yoziladi?**

## 2. Nazariy tushuntirish
Oldingi darsda **\`<sub>\`** raqamni pastga tushirgan edi (H₂O).
Bugungi **\`<sup>\`** esa aksincha — raqamni **tepaga chiqaradi**!

Matematikada kvadratlar yoki ko'chmas mulk saytlarida metr kvadratlarni ko'rgansiz:
- \`100 m²\` — 2 raqami metr so'zidan tepada turadi!
- \`x² + y²\` — darajalar tepada turadi!

HTML da buni yozish uchun 2 raqamini **\`<sup>\`** ichiga olamiz:
\`100 m<sup>2</sup>\`!

## 3. Kod namunasi
\`\`\`html
<p>Xonaning maydoni: 50 m<sup>2</sup></p>
<p>Mashhur formula: E = mc<sup>2</sup></p>
\`\`\`

## 4. Belgilar tahlili
- **\`<sup>\`** — Ochuvchi superscript tegi.
- **\`2\`** — Tepaga chiqadigan daraja raqami.
- **\`</sup>\`** — Yopuvchi teg (slash bilan).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<p>Formula: x<sup>2</sup> + y<sup>2</sup> = z<sup>2</sup></p>',
    explanation: 'sup tegi orqali matematik darajalarni to\'g\'ri yozish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: 'm<sup>2</sup>',
    title: 'sup Elementi Tahlili',
    overview: 'Yuqori daraja sintaksisi.',
    lines: [
      {
        lineNumber: 1,
        code: 'm<sup>2</sup>',
        explanation: 'm harfi satrda, 2 esa sup ichida yuqorida turadi.',
        tokens: [
          { token: '<sup>', name: 'Superscript tegi', meaning: 'Yuqori daraja', role: 'Belgini tepaga chiqaradi', ruleOrBestPractice: 'Juft teg.' },
          { token: '</sup>', name: 'Yopuvchi teg', meaning: 'Daraja tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'm²', whatHappensInternally: 'Brauzer vertical-align: super va kichikroq shrift beradi.' }
  },
  quiz: [
    {
      id: 'q-html-25-1',
      question: 'Metr kvadrat (m²) yozish uchun 2 raqami qaysi teg ichida bo\'ladi?',
      options: ['<sup>', '<sub>', '<h1>', '<p>'],
      correctIndex: 0,
      explanation: '<sup> — Superscript bo\'lib, darajani yuqoriga chiqaradi.'
    },
    {
      id: 'q-html-25-2',
      question: '<sub> va <sup> ning asosiy farqi nima?',
      options: ['<sub> pastga tushiradi (H₂O), <sup> esa tepaga chiqaradi (m²)', 'Ikkalasi ham bir tomonga chiqaradi', '<sub> katta qiladi', '<sup> o\'chiradi'],
      correctIndex: 0,
      explanation: 'sub — pastga (Subscript), sup — yuqoriga (Superscript).'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-25-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Metr kvadrat',
      instruction: '<p>100 m<sup>2</sup></p> kodini yozing.',
      initialCode: '',
      hint: '<p>100 m<sup>2</sup></p>',
      solutionCode: '<p>100 m<sup>2</sup></p>',
      solutionExplanation: 'Standart metr kvadrat.',
      testValidation: { requiredSnippet: 'm<sup>2</sup>', message: 'Kodingizda "m<sup>2</sup>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-25-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Eynshteyn formulasi',
      instruction: '<p>E = mc<sup>2</sup></p> kodini yozing.',
      initialCode: '',
      hint: '<p>E = mc<sup>2</sup></p>',
      solutionCode: '<p>E = mc<sup>2</sup></p>',
      solutionExplanation: 'E=mc2 formulasi.',
      testValidation: { requiredSnippet: 'mc<sup>2</sup>', message: 'mc<sup>2</sup> to\'g\'ri yozilsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-25-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: 'x<sup>2</sup> formulasini to\'g\'rilang.',
      initialCode: 'x<sup>2',
      hint: 'Oxiriga </sup> qo\'ying',
      solutionCode: 'x<sup>2</sup>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</sup>', message: 'Yopuvchi </sup> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-25-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Kvadratlar yig\'indisi',
      instruction: '<p>a<sup>2</sup> + b<sup>2</sup></p> kodini yozing.',
      initialCode: '',
      hint: 'a<sup>2</sup> + b<sup>2</sup>',
      solutionCode: '<p>a<sup>2</sup> + b<sup>2</sup></p>',
      solutionExplanation: 'Ikkita daraja bir qatorda.',
      testValidation: { requiredSnippet: 'a<sup>2</sup>', message: 'Ikkala sup ham to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-25-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: sub va sup birga',
      instruction: '<p>Formula: x<sub>1</sub><sup>2</sup></p> kodini yozing.',
      initialCode: '',
      hint: 'x pastida 1, tepasida 2',
      solutionCode: '<p>Formula: x<sub>1</sub><sup>2</sup></p>',
      solutionExplanation: 'Quyi indeks va yuqori daraja birgalikda.',
      testValidation: { requiredSnippet: 'x<sub>1</sub><sup>2</sup>', message: 'sub va sup to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-25-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Ko\'chmas Mulk E\'loni Bloki',
      instruction: '<h2>Kvartira Sotiladi</h2> ostida <p>Umumiy maydoni: <b>85 m<sup>2</sup></b><br>Balandligi: <b>3 m</b></p> yozing.',
      initialCode: '',
      hint: 'h2, p, b, sup, br integratsiyasi',
      solutionCode: '<h2>Kvartira Sotiladi</h2>\n<p>Umumiy maydoni: <b>85 m<sup>2</sup></b><br>Balandligi: <b>3 m</b></p>',
      solutionExplanation: 'Mukammal amaliy e\'lon.',
      testValidation: { requiredSnippet: '85 m<sup>2</sup>', message: 'Barcha teglar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-25-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta matematik daraja',
      description: '2³, 5² va 10⁶ darajalarini <sup> yordamida yozing.',
      requirements: ['3 ta sup'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<sup>'], minCharacters: 30, guidance: '3 ta <sup> ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-25-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: sub va sup taqqoslashi',
      description: 'sub va sup teglari nima uchun kerakligini bitta kimyoviy va bitta matematik misol bilan ko\'rsating.',
      requirements: ['Taqqoslama tahlil'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<sub>', '<sup>'], minCharacters: 35, guidance: 'sub va sup ni solishtiring.' },
      xpReward: 40
    },
    {
      id: 'hw-html-25-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Uy maydoni tavsifi',
      description: 'Hovli yoki xonaning maydonini m² orqali ifodalovchi gap yozing.',
      requirements: ['m² ifodasi'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<sup>'], minCharacters: 30, guidance: 'Maydonni yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-25-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Pifagor teoremasi',
      description: 'a² + b² = c² mashhur teoremasini toza HTML da shakllantiring.',
      requirements: ['Pifagor formulasi'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<sup>'], minCharacters: 35, guidance: 'a² + b² = c² ni yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-25-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: 4-Modul Yakuniy Loyihasi: Ilmiy va Tijoriy Sahifa',
      description: '4-Modulda o\'rgangan barcha teglaringiz (strong, b, em, i, u, mark, small, del, ins, sub, sup) qatnashgan to\'liq va mukammal sahifa loyihasini yarating.',
      requirements: ['Kamida 7 ta turli formatlash teglari'],
      starterCode: '<!-- 4-Modul Yakuniy Loyihasi -->\n',
      rubric: ['Barcha elementlar integratsiyasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<strong>', '<b>', '<sup>', '<sub>'], minCharacters: 70, guidance: 'Barcha formatlash teglari qatnashsin.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<sup> ning vazifasini bilish', 'sub bilan adashtirmaslik', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: sup element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/sup', type: 'doc', description: 'sup elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<sup> yuqori daraja va indeks ekanini', 'Kvadratlar va darajalarni to\'g\'ri yozishni'],
    functionsMastered: ['<sup>2</sup>'],
    codeSkillsAcquired: ['Matematik darajalarni formatlash'],
    nextLessonPreview: 'Tabriklaymiz! 4-Modul yakunlandi! 26-Darsda sahifaga rasm qo\'yish — <img> elementi bilan tanishamiz!',
    nextLessonId: 'html-media-img'
  }
};
