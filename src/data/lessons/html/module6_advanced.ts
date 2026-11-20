import { Lesson } from '../../../types';

// ==========================================
// 28-DARS: <ul> ELEMENTI — TARTIBSIZ RO'YXAT
// ==========================================
export const lessonHtml28: Lesson = {
  id: 'html-lists-ul',
  title: '28-Dars: ul Elementi — Tartibsiz Ro\'yxat (Unordered List)',
  slug: 'html-lists-ul',
  durationMinutes: 20,
  level: 'Elementary',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '6-Modul: Ro\'yxatlar (ul, ol, li, dl)',
  summary: "Raqamsiz, dumaloq nuqtali (bulleted) ro'yxat ochish — <ul> elementi. Ro'yxat tushunchasi va menyularda qo'llanilishi.",
  learningObjectives: [
    "<ul> (Unordered List) elementi vazifasini o'rganish",
    "Tartibsiz ro'yxat qachon ishlatilishini bilish",
    "Veb menyular nima uchun <ul> bilan yasalishini tushunish"
  ],
  todayWeLearn: {
    lessonTitle: '28-Dars: ul Elementi',
    goal: "Raqamlanmagan, nuqtali ro'yxatlar uchun <ul> elementini o'rganish.",
    concepts: ['<ul> nima?', 'Unordered List nimani anglatadi?', 'Qayerda ishlatiladi?'],
    functionsAndKeywords: ['<ul>', 'Unordered List', 'Bullet points'],
    whatYouCanDoAtEnd: ['Raqamsiz toza ro\'yxat ochishni bilasiz'],
    prerequisitesOrConnection: "27-darsdagi havolalardan keyin ro'yxatlarga o'tamiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<ul> — bu 'Unordered List' (Tartibsiz / Raqamlanmagan ro'yxat) so'zlarining qisqartmasidir. U ketma-ketlik ahamiyatsiz bo'lgan elementlar ro'yxatini nuqtalar (bullet) bilan ko'rsatish uchun ochiladi.",
    whyNeeded: "Har qanday xaridlar ro'yxati, ko'nikmalar, do'stlar ro'yxati yoki sayt menyusi tartibsiz ro'yxat hisoblanadi. Ularni oddiy matn emas, ro'yxat sifatida guruhlash kerak.",
    whereUsed: "Sayt menyulari (navbar), xususiyatlar ro'yxati, tovarlar afzalliklarida.",
    problemSolved: "Bir nechta bandlarni chiroyli ro'yxatga jamlash.",
    realWorldAnalogy: "Bozorga borishdan oldin yozilgan xaridlar ro'yxati: olma, non, sut. Qaysi birini birinchi olish muhim emas.",
    keyTerminology: [{ english: 'Unordered List', uzbek: 'Tartibsiz ro\'yxat', definition: 'Raqam emas, nuqtalar bilan ko\'rsatiladigan ro\'yxat' }]
  },
  theoryMarkdown: `
# 28-Dars: ul Elementi — Tartibsiz Ro'yxat (Unordered List)

## 1. Bugun nimani o'rganamiz?
- **<ul> nima?**
- **Nega tartibsiz deyiladi?**
- **Brauzerda qanday ko'rinadi?**

## 2. Nazariy tushuntirish
Hayotda ko'p narsalarni ro'yxat qilib yozamiz. 
Agar ro'yxatdagi elementlarning tartibi (1, 2, 3 raqamlari) muhim bo'lmasa, HTML da **\`<ul>\`** (Unordered List) ishlatiladi.
Brauzer har bir bandning boshiga qora dumaloq nuqta (bullet) qo'yib beradi.

## 3. Kod namunasi
\`\`\`html
<ul>
  <li>Olma</li>
  <li>Banan</li>
  <li>Nok</li>
</ul>
\`\`\`

## 4. Belgilar tahlili
- **\`<ul>\`** — Ochuvchi tartibsiz ro'yxat tegi.
- **\`</ul>\`** — Yopuvchi teg.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>',
    explanation: 'ul va li yordamida kurslar ro\'yxati.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<ul>\n  <li>HTML</li>\n</ul>',
    title: 'ul Elementi Tahlili',
    overview: 'Tartibsiz ro\'yxat konteyneri.',
    lines: [
      { lineNumber: 1, code: '<ul>', explanation: 'Tartibsiz ro\'yxat ochiladi.', tokens: [{ token: '<ul>', name: 'Ro\'yxat konteyneri', meaning: 'Unordered List', role: 'Ro\'yxatni o\'rab turadi', ruleOrBestPractice: 'Juft teg.' }] },
      { lineNumber: 2, code: '  <li>HTML</li>', explanation: 'Ro\'yxat bandi.', tokens: [{ token: '<li>', name: 'Ro\'yxat bandi', meaning: 'List Item', role: 'Bitta element', ruleOrBestPractice: 'Har bir band alohida li bo\'ladi.' }] },
      { lineNumber: 3, code: '</ul>', explanation: 'Ro\'yxat yakunlandi.', tokens: [{ token: '</ul>', name: 'Yopuvchi teg', meaning: 'Tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }] }
    ],
    executionResult: { browserOutput: '• HTML', whatHappensInternally: 'Brauzer list-style-type: disc uslubi bilan nuqtali ro\'yxat chizadi.' }
  },
  quiz: [
    {
      id: 'q-html-28-1',
      question: '<ul> tegi qanday ro\'yxat yaratadi?',
      options: ['Raqamsiz, dumaloq nuqtali (Unordered list)', '1, 2, 3 raqamli', 'Jadval', 'Rasm'],
      correctIndex: 0,
      explanation: '<ul> — Unordered List bo\'lib, raqamsiz nuqtali ro\'yxat yaratadi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-28-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Bo\'sh ro\'yxat',
      instruction: '<ul></ul> kodini yozing.',
      initialCode: '',
      hint: '<ul></ul>',
      solutionCode: '<ul></ul>',
      solutionExplanation: 'Ro\'yxat konteyneri.',
      testValidation: { requiredSnippet: '<ul></ul>', message: 'Kodingizda "<ul></ul>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-28-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Bitta bandli ro\'yxat',
      instruction: '<ul><li>HTML</li></ul> kodini yozing.',
      initialCode: '',
      hint: '<ul><li>HTML</li></ul>',
      solutionCode: '<ul><li>HTML</li></ul>',
      solutionExplanation: 'ul ichida li.',
      testValidation: { requiredSnippet: '<li>HTML</li>', message: 'ul ichida li to\'g\'ri yozilsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-28-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<ul><li>Frontend</li></ul > kodini to\'g\'rilang.',
      initialCode: '<ul><li>Frontend</li>',
      hint: 'Oxiriga </ul> qo\'ying',
      solutionCode: '<ul><li>Frontend</li></ul>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</ul>', message: 'Yopuvchi </ul> bo\'lishi kerak.' },
      xpReward: 20
    },
    {
      id: 'cw-html-28-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: 2 ta meva',
      instruction: '<ul>\n  <li>Olma</li>\n  <li>Anor</li>\n</ul> yozing.',
      initialCode: '',
      hint: 'Ikkita li',
      solutionCode: '<ul>\n  <li>Olma</li>\n  <li>Anor</li>\n</ul>',
      solutionExplanation: 'Ikkita ro\'yxat bandi.',
      testValidation: { requiredSnippet: '<li>Anor</li>', message: 'Ikkala li to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-28-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Sarlavha va Ro\'yxat',
      instruction: '<h2>Mening Qiziqishlarim</h2> ostida <ul><li>Futbol</li><li>Kitob</li></ul> yozing.',
      initialCode: '',
      hint: 'h2 ostida ul',
      solutionCode: '<h2>Mening Qiziqishlarim</h2>\n<ul>\n  <li>Futbol</li>\n  <li>Kitob</li>\n</ul>',
      solutionExplanation: 'Sarlavha va ro\'yxat bog\'lanishi.',
      testValidation: { requiredSnippet: '<h2>Mening Qiziqishlarim</h2>', message: 'h2 ostida ul to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-28-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: 3 Texnologiya Ro\'yxati',
      instruction: '<h1>Frontend Yo\'nalishi</h1> ostida <ul> ichida 3 ta texnologiya: <li>HTML</li>, <li>CSS</li>, <li>JavaScript</li> yozing.',
      initialCode: '',
      hint: 'h1 ostida 3 ta li li ul',
      solutionCode: '<h1>Frontend Yo\'nalishi</h1>\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>',
      solutionExplanation: 'Mukammal ro\'yxat bloki.',
      testValidation: { requiredSnippet: '<li>JavaScript</li>', message: 'Barcha 3 ta band to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-28-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: Xaridlar ro\'yxati',
      description: 'Bozorlik uchun 4 ta mahsulotdan iborat <ul> ro\'yxatini tuzing.',
      requirements: ['1 ta ul', '4 ta li'],
      starterCode: '<!-- Xaridlar ro\'yxati -->\n',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ul>', '<li>'], minCharacters: 40, guidance: '4 ta li ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-28-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Nega tartibsiz ro\'yxat deyilishi',
      description: 'Ketma-ketlik ahamiyatsiz bo\'lgan holatlarni tushuntiring.',
      requirements: ['Tushuncha tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['tartib'], minCharacters: 30, guidance: 'Tartib ixtiyoriy ekanini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-28-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Do\'stlar ro\'yxati',
      description: 'Eng yaqin 3 ta do\'stingiz ismini <ul> da shakllantiring.',
      requirements: ['Do\'stlar ro\'yxati'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ul>'], minCharacters: 35, guidance: 'ul va li yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-28-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Restoran pissa tarkibi',
      description: 'Pissa mahsulotlari (pishloq, pomidor, qo\'ziqorin) ro\'yxatini tuzing.',
      requirements: ['Tarkib ro\'yxati'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ul>'], minCharacters: 35, guidance: 'Pissa masalliqlarini yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-28-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Sayt Navigatsiya Menyusi Ro\'yxati',
      description: '<h1>Bosh Sahifa</h1> ostida <ul> ichida 4 ta li va ularning har birining ichida <a> havolasi bo\'lgan to\'liq veb menyu loyihasini yarating.',
      requirements: ['ul, li, a'],
      starterCode: '<!-- Veb Menyu Ro\'yxati -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ul>', '<li>', '<a'], minCharacters: 60, guidance: 'To\'liq menyu ro\'yxati.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<ul> ning vazifasini bilish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: ul element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul', type: 'doc', description: 'ul elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<ul> tartibsiz, nuqtali ro\'yxat ochishini', 'li bandlari bilan birgalikda ishlashini'],
    functionsMastered: ['<ul><li>Band</li></ul>'],
    codeSkillsAcquired: ['Raqamsiz ro\'yxatlar tuzish'],
    nextLessonPreview: '29-Darsda tartiblangan, 1, 2, 3 raqamli ro\'yxat — <ol> elementi bilan tanishamiz!',
    nextLessonId: 'html-lists-ol'
  }
};

// ==========================================
// 29-DARS: <ol> ELEMENTI — TARTIBLI RO'YXAT
// ==========================================
export const lessonHtml29: Lesson = {
  id: 'html-lists-ol',
  title: '29-Dars: ol Elementi — Tartibli Ro\'yxat (Ordered List)',
  slug: 'html-lists-ol',
  durationMinutes: 20,
  level: 'Elementary',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '6-Modul: Ro\'yxatlar (ul, ol, li, dl)',
  summary: "Raqamlangan (1, 2, 3...), qadamma-qadam ketma-ketlik ro'yxati — <ol> elementi. Retseptlar, qoidalar va reytinglarni tuzish.",
  learningObjectives: [
    "<ol> (Ordered List) elementi vazifasini o'rganish",
    "<ul> (nuqtali) va <ol> (raqamli) o'rtasidagi farqni bilish",
    "Qadamma-qadam ko'rsatmalarni raqamli ro'yxatda to'g'ri ifodalash"
  ],
  todayWeLearn: {
    lessonTitle: '29-Dars: ol Elementi',
    goal: "Raqamlangan ro'yxatlar uchun <ol> elementini o'rganish.",
    concepts: ['<ol> nima?', 'Ordered List nimani anglatadi?', 'ul bilan farqi nima?'],
    functionsAndKeywords: ['<ol>', 'Ordered List', 'Numbers'],
    whatYouCanDoAtEnd: ['Raqamlangan toza ro\'yxat tuza olasiz'],
    prerequisitesOrConnection: "28-darsdagi <ul> bilan taqqoslaymiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<ol> — bu 'Ordered List' (Tartibli / Raqamlangan ro'yxat) so'zlarining qisqartmasidir. U bandlarni avtomatik ravishda 1, 2, 3... qilib raqamlab beradi.",
    whyNeeded: "Ketma-ketlik o'ta muhim bo'lgan joylarda (masalan: taom pishirish retsepti, dastur o'rnatish qadamlari, sport reytingi) raqamlar shart. <ol> da raqamlarni qo'lda yozmaysiz, brauzer o'zi avtomatik raqamlaydi!",
    whereUsed: "Retseptlar, yo'riqnomalar, reyting jadvallari, bosqichlar.",
    problemSolved: "Raqamlarni qo'lda yozib chiqish va adashish muammosini hal qiladi.",
    realWorldAnalogy: "Osh pishirish retsepti: 1. Qozonni qizdiring; 2. Yog' quying; 3. Go'shtni qovuring. Tartibni almashtirib bo'lmaydi!",
    keyTerminology: [{ english: 'Ordered List', uzbek: 'Tartibli ro\'yxat', definition: 'Raqamlar bilan tartiblangan ro\'yxat' }]
  },
  theoryMarkdown: `
# 29-Dars: ol Elementi — Tartibli Ro'yxat (Ordered List)

## 1. Bugun nimani o'rganamiz?
- **<ol> nima?**
- **Nega raqamlarni qo'lda yozish shart emas?**
- **<ul> bilan farqi nima?**

## 2. Nazariy tushuntirish
Agar ro'yxatda tartib va qadamlar birinchi darajali ahamiyatga ega bo'lsa, **\`<ol>\`** (Ordered List) ishlatiladi.
Siz shunchaki bandlarni yozib ketasiz, brauzer o'zi:
1. Birinchi
2. Ikkinchi
3. Uchinchi
deb avtomatik raqamlab beradi! Agar o'rtasiga yangi band qo'shsangiz, brauzer raqamlarni o'zi qayta hisoblab to'g'rilab oladi!

## 3. Kod namunasi
\`\`\`html
<ol>
  <li>Tuxumni chaqing</li>
  <li>Tovaga quying</li>
  <li>5 daqiqa pishiring</li>
</ol>
\`\`\`

## 4. Belgilar tahlili
- **\`<ol>\`** — Ochuvchi tartibli ro'yxat tegi.
- **\`</ol>\`** — Yopuvchi teg.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<ol>\n  <li>Dasturni yuklang</li>\n  <li>O\'rnating</li>\n  <li>Ishga tushiring</li>\n</ol>',
    explanation: 'ol tegi orqali bosqichma-bosqich yo\'riqnoma.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<ol>\n  <li>1-Qadam</li>\n</ol>',
    title: 'ol Elementi Tahlili',
    overview: 'Raqamlangan ro\'yxat.',
    lines: [
      { lineNumber: 1, code: '<ol>', explanation: 'Tartibli ro\'yxat ochiladi.', tokens: [{ token: '<ol>', name: 'Ordered list tegi', meaning: 'Raqamli ro\'yxat', role: 'Konteyner', ruleOrBestPractice: 'Juft teg.' }] },
      { lineNumber: 2, code: '  <li>1-Qadam</li>', explanation: 'Ro\'yxat bandi (brauzer oldiga 1. qo\'yadi).', tokens: [{ token: '<li>', name: 'List item', meaning: 'Band', role: 'Raqamlanadi', ruleOrBestPractice: 'ol ichida bo\'ladi.' }] },
      { lineNumber: 3, code: '</ol>', explanation: 'Ro\'yxat yakunlandi.', tokens: [{ token: '</ol>', name: 'Yopuvchi teg', meaning: 'Tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }] }
    ],
    executionResult: { browserOutput: '1. 1-Qadam', whatHappensInternally: 'Brauzer avtomatik counter hisoblab, 1., 2., 3. raqamlarini chizadi.' }
  },
  quiz: [
    {
      id: 'q-html-29-1',
      question: '<ol> tegi qanday ro\'yxat hosil qiladi?',
      options: ['Raqamlangan (1, 2, 3...) tartibli ro\'yxat', 'Nuqtali ro\'yxat', 'Jadval', 'Havola'],
      correctIndex: 0,
      explanation: '<ol> — Ordered List bo\'lib, bandlarni avtomatik raqamlaydi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-29-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy ol',
      instruction: '<ol><li>Birinchi</li></ol> kodini yozing.',
      initialCode: '',
      hint: '<ol><li>Birinchi</li></ol>',
      solutionCode: '<ol><li>Birinchi</li></ol>',
      solutionExplanation: 'Standart ol sintaksisi.',
      testValidation: { requiredSnippet: '<ol><li>Birinchi</li></ol>', message: 'Kodingizda to\'g\'ri ol bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-29-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: 2 Qadam',
      instruction: '<ol>\n  <li>Boshlash</li>\n  <li>Tugatish</li>\n</ol> yozing.',
      initialCode: '',
      hint: 'Ikkita li li ol',
      solutionCode: '<ol>\n  <li>Boshlash</li>\n  <li>Tugatish</li>\n</ol>',
      solutionExplanation: 'Ikkita raqamlangan band.',
      testValidation: { requiredSnippet: '<li>Tugatish</li>', message: 'ol to\'g\'ri yozilsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-29-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<ol><li>Qadam</li></ol > kodini to\'g\'rilang.',
      initialCode: '<ol><li>Qadam</li>',
      hint: 'Oxiriga </ol> qo\'ying',
      solutionCode: '<ol><li>Qadam</li></ol>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</ol>', message: 'Yopuvchi </ol> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-29-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: 3 Bosqich',
      instruction: '<ol>\n  <li>HTML o\'rganish</li>\n  <li>CSS o\'rganish</li>\n  <li>JS o\'rganish</li>\n</ol> yozing.',
      initialCode: '',
      hint: '3 ta li',
      solutionCode: '<ol>\n  <li>HTML o\'rganish</li>\n  <li>CSS o\'rganish</li>\n  <li>JS o\'rganish</li>\n</ol>',
      solutionExplanation: '3 bosqichli ta\'lim yo\'li.',
      testValidation: { requiredSnippet: '<li>JS o\'rganish</li>', message: 'Barcha 3 ta band to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-29-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Sarlavha va Tartibli Ro\'yxat',
      instruction: '<h2>O\'rnatish Ko\'rsatmasi</h2> ostida <ol><li>Faylni oching</li><li>Ha ni bosing</li></ol> yozing.',
      initialCode: '',
      hint: 'h2 ostida ol',
      solutionCode: '<h2>O\'rnatish Ko\'rsatmasi</h2>\n<ol>\n  <li>Faylni oching</li>\n  <li>Ha ni bosing</li>\n</ol>',
      solutionExplanation: 'Yo\'riqnoma bloki.',
      testValidation: { requiredSnippet: '<h2>O\'rnatish Ko\'rsatmasi</h2>', message: 'h2 va ol to\'g\'ri joylashsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-29-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Retsept Bloki',
      instruction: '<h1>Choy Damlash</h1> ostida <ol><li>Choynakni yuving</li><li>Choy soling</li><li>Qaynagan suv quying</li></ol> yozing.',
      initialCode: '',
      hint: 'h1 va 3 ta li li ol',
      solutionCode: '<h1>Choy Damlash</h1>\n<ol>\n  <li>Choynakni yuving</li>\n  <li>Choy soling</li>\n  <li>Qaynagan suv quying</li>\n</ol>',
      solutionExplanation: 'Mukammal retsept algoritmi.',
      testValidation: { requiredSnippet: '<li>Qaynagan suv quying</li>', message: 'Barcha bandlar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-29-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: Ertalabki reja',
      description: 'Ertalab uyg\'ongach bajaradigan 4 ta ishingizni <ol> orqali raqamlab yozing.',
      requirements: ['1 ta ol', '4 ta li'],
      starterCode: '<!-- Ertalabki reja -->\n',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ol>', '<li>'], minCharacters: 40, guidance: '4 ta li ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-29-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: ul va ol taqqoslashi',
      description: 'Qachon ul, qachon ol ishlatilishini aniq misollar bilan tushuntiring.',
      requirements: ['Taqqoslama tahlil'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['raqam'], minCharacters: 30, guidance: 'Tartib va raqamlar haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-29-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Algoritm bosqichlari',
      description: 'Dastur yozishning 3 ta asosiy bosqichini <ol> da ifodalang.',
      requirements: ['3 ta bosqich'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ol>'], minCharacters: 35, guidance: 'ol va li yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-29-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Taom retsepti',
      description: 'Sevimli taomingizni pishirish bosqichlarini <ol> da yozing.',
      requirements: ['Retsept andazasi'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ol>'], minCharacters: 40, guidance: 'Retsept bosqichlarini yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-29-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Foydalanuvchi Yo\'riqnomasi Loyihasi',
      description: '<h1>Saytdan Ro\'yxatdan O\'tish</h1> ostida <ol> ichida 4 ta qadamma-qadam yo\'riqnoma va har bir qadamda <b> ajratilgan so\'zlar bo\'lgan to\'liq sahifa yarating.',
      requirements: ['h1, ol, li, b'],
      starterCode: '<!-- Yo\'riqnoma Loyihasi -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ol>', '<li>', '<b>'], minCharacters: 60, guidance: 'To\'liq yo\'riqnoma sahifasi.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<ol> ning vazifasini bilish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: ol element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ol', type: 'doc', description: 'ol elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<ol> tartibli, raqamlangan ro\'yxat yaratishini', 'Brauzer raqamlarni avtomatik qo\'yishini'],
    functionsMastered: ['<ol><li>Qadam</li></ol>'],
    codeSkillsAcquired: ['Ketma-ketlik yo\'riqnomalarini formatlash'],
    nextLessonPreview: '30-Darsda ro\'yxatning har bir bandi bo\'lgan — <li> (List Item) elementi bilan chuqur tanishamiz!',
    nextLessonId: 'html-lists-li'
  }
};

// ==========================================
// 30-DARS: <li> ELEMENTI — RO'YXAT BANDI
// ==========================================
export const lessonHtml30: Lesson = {
  id: 'html-lists-li',
  title: '30-Dars: li Elementi — Ro\'yxat Bandi (List Item)',
  slug: 'html-lists-li',
  durationMinutes: 15,
  level: 'Elementary',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '6-Modul: Ro\'yxatlar (ul, ol, li, dl)',
  summary: "Har qanday ro'yxatning alohida g'ishti — <li> (List Item) elementi. Nega <li> faqat <ul> yoki <ol> ichida yashashi mumkin?",
  learningObjectives: [
    "<li> (List Item) elementi vazifasini to'liq bilish",
    "<li> hech qachon yolg'iz ishlatilmasligi, faqat <ul> yoki <ol> ichida bo'lishi qoidasini anglash",
    "<li> ichiga havolalar, rasmlar va boshqa elementlarni joylash"
  ],
  todayWeLearn: {
    lessonTitle: '30-Dars: li Elementi',
    goal: "Ro'yxatlarning atomik bandi bo'lgan <li> elementini o'rganish.",
    concepts: ['<li> nima?', 'Nega faqat ul/ol ichida bo\'ladi?', 'Ichiga boshqa narsalar qo\'yish mumkinmi?'],
    functionsAndKeywords: ['<li>', 'List Item', 'Nesting'],
    whatYouCanDoAtEnd: ['Ro\'yxat bandlarini to\'g\'ri ochib-yopasiz'],
    prerequisitesOrConnection: "ul va ol elementlari ichki qismini o'rganish.",
    estimatedDurationMinutes: 15
  },
  conceptExplanation: {
    whatIsIt: "<li> — bu 'List Item' (Ro'yxat elementi / Bandi) so'zlarining qisqartmasidir. U <ul> yoki <ol> ro'yxatlari ichidagi har bitta alohida qatorni tashkil qiladi.",
    whyNeeded: "<ul> yoki <ol> faqat tashqi quti (konteyner) xolos. Haqiqiy ma'lumotlar esa aynan <li> ichiga yoziladi.",
    whereUsed: "Barcha turdagi ro'yxatlarning har bitta bandida.",
    problemSolved: "Har bir bandni alohida ajratib olish imkonini beradi.",
    realWorldAnalogy: "Xaridlar ro'yxatidagi bitta qator.",
    keyTerminology: [{ english: 'List Item', uzbek: 'Ro\'yxat bandi', definition: 'Ro\'yxatning bitta mustaqil elementi' }]
  },
  theoryMarkdown: `
# 30-Dars: li Elementi — Ro'yxat Bandi (List Item)

## 1. Bugun nimani o'rganamiz?
- **<li> nima?**
- **Nega u yolg'iz yashay olmaydi?**
- **<li> ichiga nimalar yozish mumkin?**

## 2. Nazariy tushuntirish
**\`<li>\`** — inglizcha **"List Item"** (Ro'yxat bandi) dir.
U ro'yxatning har bir qatori uchun javobgardir.

### Oltin qoida:
> **\`<li>\` hech qachon sahifada yolg'iz yozilmaydi!**
> U har doim **\`<ul>\`** (nuqtali quti) yoki **\`<ol>\`** (raqamli quti) ichida yashashi shart!
> ❌ \`<p><li>Matn</li></p>\` — XATO!
> ✅ \`<ul><li>Matn</li></ul>\` — TO'G'RI!

## 3. Kod namunasi
\`\`\`html
<ul>
  <li>Birinchi band</li>
  <li>Ikkinchi band</li>
</ul>
\`\`\`

## 4. Belgilar tahlili
- **\`<li>\`** — Ochuvchi list item tegi.
- **\`</li>\`** — Yopuvchi teg (slash bilan).
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<ul>\n  <li><a href="bosh.html">Bosh sahifa</a></li>\n  <li><a href="kurslar.html">Kurslar</a></li>\n</ul>',
    explanation: 'li ichida havola joylashtirish.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<li>Band</li>',
    title: 'li Elementi Tahlili',
    overview: 'Ro\'yxat bandi.',
    lines: [
      { lineNumber: 1, code: '<li>Band</li>', explanation: 'Ro\'yxat bandi ochiladi va yopiladi.', tokens: [{ token: '<li>', name: 'List Item', meaning: 'Ro\'yxat bandi', role: 'Bitta element', ruleOrBestPractice: 'Faqat ul/ol ichida bo\'ladi.' }, { token: '</li>', name: 'Yopuvchi teg', meaning: 'Band tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }] }
    ],
    executionResult: { browserOutput: 'Band', whatHappensInternally: 'Brauzer display: list-item beradi.' }
  },
  quiz: [
    {
      id: 'q-html-30-1',
      question: '<li> tegi qaysi teglar ichida yozilishi shart?',
      options: ['Faqat <ul> yoki <ol> ichida', 'Faqat <h1> ichida', 'Faqat <head> ichida', 'Istalgan joyda yolg\'iz'],
      correctIndex: 0,
      explanation: '<li> qat\'iy qoida bo\'yicha faqat <ul> yoki <ol> konteynerlari ichida bo\'lishi shart.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-30-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy li',
      instruction: '<ul><li>Element</li></ul> kodini yozing.',
      initialCode: '',
      hint: '<ul><li>Element</li></ul>',
      solutionCode: '<ul><li>Element</li></ul>',
      solutionExplanation: 'Standart li.',
      testValidation: { requiredSnippet: '<li>Element</li>', message: 'Kodingizda "<li>Element</li>" bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-30-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: 2 ta li',
      instruction: '<ul><li>A</li><li>B</li></ul> yozing.',
      initialCode: '',
      hint: 'Ikkita li',
      solutionCode: '<ul><li>A</li><li>B</li></ul>',
      solutionExplanation: 'Ikkita li juftligi.',
      testValidation: { requiredSnippet: '<li>B</li>', message: 'Ikkala li to\'g\'ri bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-30-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<li>Band</li> tegini to\'g\'ri yoping.',
      initialCode: '<ul><li>Band</ul>',
      hint: 'li ni </li> bilan yoping',
      solutionCode: '<ul><li>Band</li></ul>',
      solutionExplanation: 'li yopilishi.',
      testValidation: { requiredSnippet: '</li>', message: 'Yopuvchi </li> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-30-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: li ichida qalin matn',
      instruction: '<ul><li><b>Qalin</b> band</li></ul> yozing.',
      initialCode: '',
      hint: 'li ichida b',
      solutionCode: '<ul><li><b>Qalin</b> band</li></ul>',
      solutionExplanation: 'li ichiga boshqa teg joylash.',
      testValidation: { requiredSnippet: '<b>Qalin</b>', message: 'li ichida b to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-30-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: li ichida havola',
      instruction: '<ul><li><a href="sayt.html">Havola</a></li></ul> yozing.',
      initialCode: '',
      hint: 'li ichida a',
      solutionCode: '<ul><li><a href="sayt.html">Havola</a></li></ul>',
      solutionExplanation: 'Menyu elementi.',
      testValidation: { requiredSnippet: '<a href="sayt.html">Havola</a>', message: 'li ichida havola to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-30-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: To\'liq Navigatsiya Li Elementlari',
      instruction: '<ul>\n  <li><a href="index.html">Bosh sahifa</a></li>\n  <li><a href="aloqa.html">Aloqa</a></li>\n</ul> yozing.',
      initialCode: '',
      hint: 'ul ichida ikkita a li li',
      solutionCode: '<ul>\n  <li><a href="index.html">Bosh sahifa</a></li>\n  <li><a href="aloqa.html">Aloqa</a></li>\n</ul>',
      solutionExplanation: 'Professional navigatsiya.',
      testValidation: { requiredSnippet: 'href="aloqa.html"', message: 'Barcha teglar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-30-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta li bandi',
      description: 'Sevimli 3 ta dastingiz nomini li bilan yozing.',
      requirements: ['3 ta li'],
      starterCode: '',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<li>', '</li>'], minCharacters: 30, guidance: '3 ta <li> ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-30-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Nega li yolg\'iz yashay olmasligi',
      description: 'li nima uchun faqat ul yoki ol ichida bo\'lishi kerakligini izohlang.',
      requirements: ['Qoida tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['ul'], minCharacters: 30, guidance: 'Konteyner haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-30-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Rasmli li',
      description: 'li ichida kichik rasm (img) va matn bo\'lgan ro\'yxat bandi tuzing.',
      requirements: ['li ichida img'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<img', '<li>'], minCharacters: 35, guidance: 'li ichida rasm qo\'ying.' },
      xpReward: 40
    },
    {
      id: 'hw-html-30-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Sayt menyusi bandlari',
      description: 'Haqiqiy veb saytdagi 4 ta asosiy menyu bandlarini a teglari bilan li ichida yozing.',
      requirements: ['Menyu bandlari'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<li>', '<a'], minCharacters: 40, guidance: 'Menyu tuzing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-30-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: 6-Modul Yakuniy Loyihasi: To\'liq Ro\'yxatlar Sahifasi',
      description: '<h1>IT Akademiyasi</h1> ostida <h2>Kurslar</h2> (ul ro\'yxati) va <h2>Qabul Bosqichlari</h2> (ol ro\'yxati) bo\'lgan to\'liq sahifa loyihasini yarating.',
      requirements: ['h1, h2, ul, ol, li'],
      starterCode: '<!-- Ro\'yxatlar Sahifasi -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<ul>', '<ol>', '<li>'], minCharacters: 60, guidance: 'To\'liq ro\'yxatlar sahifasi.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<li> ning o\'rnini bilish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: li element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/li', type: 'doc', description: 'li elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: ['<li> ro\'yxat bandi ekanini', 'Faqat ul yoki ol ichida yashashini'],
    functionsMastered: ['<li>Band</li>'],
    codeSkillsAcquired: ['Ro\'yxat bandlarini to\'g\'ri boshqarish'],
    nextLessonPreview: 'Keyingi darslarda jadvallar (table, tr, td) va formalarni o\'rganamiz!',
    nextLessonId: 'html-table-table'
  }
};
