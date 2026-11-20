import { Lesson } from '../../../types';

// ==========================================
// 26-DARS: <img> ELEMENTI — RASM QO'YISH
// ==========================================
export const lessonHtml26: Lesson = {
  id: 'html-media-img',
  title: '26-Dars: img Elementi — Rasm Joylashtirish (Image)',
  slug: 'html-media-img',
  durationMinutes: 20,
  level: 'Elementary',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '5-Modul: Grafika va Havolalar (img, a)',
  summary: "Veb sahifaga rasm qo'yish — <img> toq elementi. src (manzil) va alt (muqobil tavsif) atributlari, o'lchamlari va xavfsiz yuklanish.",
  learningObjectives: [
    "<img> elementi nima va uning yopiluvchi tegi nega yo'qligini bilish",
    "src (Source / Manzil) atributining vazifasini tushunish",
    "alt (Alternative Text / Muqobil matn) ning SEO va ko'zi ojizlar uchun muhimligini anglash",
    "Sahifaga rasm joylashtirib, uning eni va bo'yini boshqarish"
  ],
  todayWeLearn: {
    lessonTitle: '26-Dars: img Elementi',
    goal: "Veb-sahifaga rasm yuklash va uning asosiy atributlarini (src, alt) mukammal o'rganish.",
    concepts: [
      '<img> nima?',
      'src atributi nima?',
      'alt atributi nima uchun shart?',
      'Nega <img> toq teg?'
    ],
    functionsAndKeywords: ['<img>', 'src', 'alt', 'width', 'height', 'Image'],
    whatYouCanDoAtEnd: [
      'Saytingizga xohlagan rasmni joylashtira olasiz',
      'alt atributini xatosiz yozib, professional standartga amal qilasiz',
      '6 ta yangi amaliy sinf ishini bajarasiz'
    ],
    prerequisitesOrConnection: "Matnli darslardan endi vizual media elementlariga o'tamiz.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<img> — bu 'Image' (Tasvir / Rasm) so'zining qisqartmasidir. U sahifaga tashqi rasm fayllarini (jpg, png, webp, svg) yuklab, ekranda ko'rsatuvchi toq elementdir.",
    whyNeeded: "Ramsiz veb-sahifa zerikarli qora-oq qog'ozga o'xshab qoladi. Rasmlar saytni jozibali, tushunarli va jonli qiladi.",
    whereUsed: "Sayt logotiplari, maqola suratlari, mahsulot fotolari, bannerlarda.",
    problemSolved: "Matnli veb-sahifaga grafik tasvirlarni ulab berish.",
    realWorldAnalogy: "Devordagi bo'sh rasm ramkasi. src — bu ramka ichiga qaysi suratni qo'yish kerakligi manzili.",
    keyTerminology: [
      { english: 'src (source)', uzbek: 'Manba / Manzil', definition: 'Rasm fayli qayerda joylashganini ko\'rsatuvchi atribut' },
      { english: 'alt (alternative text)', uzbek: 'Muqobil matn', definition: 'Rasm ochilmay qolganda yoki ekranni o\'quvchilar uchun rasm tavsifi' }
    ]
  },
  theoryMarkdown: `
# 26-Dars: img Elementi — Rasm Joylashtirish (Image)

Assalomu alaykum! Bugun biz saytimizga haqiqiy rang-barang fotosuratlarni qo'yishni o'rganamiz!

---

## 1. Bugun nimani o'rganamiz?
- **<img> nima?**
- **Nega uning yopiluvchisi (\`</img>\`) yo'q?**
- **src atributi nima?**
- **alt atributi nega majburiy hisoblanadi?**
- **Brauzerda qanday ko'rinadi?**

---

## 2. Nazariy tushuntirish
Rasm — bu matn emas. Siz HTML fayl ichiga rasmning o'zini joylay olmaysiz. 
Buning o'rniga HTML fayl brauzerga: *"Falonchi manzilda chiroyli rasm bor, shuni olib kelib ekranga qo'y!"* degan ko'rsatma beradi.
Bu ko'rsatma **\`<img>\`** tegi orqali amalga oshiriladi.

### <img> toq teg (Void Tag)!
Rasm ichida hech qanday yozma matn bo'lmaydi. U o'zining barcha ma'lumotlarini **atributlar** orqali oladi. 
Shuning uchun **\`<img>\`** ning yopiluvchi tegi **YO'Q!**
> ❌ \`<img></img>\` yozilmaydi!
> ✅ Shunchaki \`<img src="..." alt="...">\` deb yoziladi!

---

## 3. Ikki Oltin Atribut: src va alt

### 1. \`src\` (Source — Manba)
Rasm faylining manzili. Bu internetdagi havola (link) yoki kompyuteringizdagi rasm nomi (masalan: \`rasm.jpg\`) bo'lishi mumkin.
Agar \`src\` yozilmasa, brauzer qaysi rasmni ko'rsatishni bilmaydi!

### 2. \`alt\` (Alternative Text — Muqobil matn)
Bu internet sekin ishlaganda rasm yuklanmay qolsa yoki ko'zi ojiz insonlar saytni ovozli dasturda eshitganda: *"Bu yerda nima rasm bor?"* degan savolga javob beruvchi matndir.
> Masalan: \`alt="MYTECH akademiyasi binosi"\`
> Google qidiruv tizimi ham aynan \`alt\` orqali rasmda nima borligini tushunadi!

---

## 4. Kod namunasi
\`\`\`html
<img src="tabiat.jpg" alt="Chiroyli tog' manzarasi">
\`\`\`

---

## 5. Kodni belgilarigacha tushuntirish
- **\`<\`** — Burchakli qavs.
- **\`img\`** — Rasm tegi nomi.
- **\`src=\`** — Manzil atributi nomi va tenglik belgisi.
- **\`"tabiat.jpg"\`** — Qo'shtirnoq ichidagi rasm manzili.
- **\`alt=\`** — Muqobil matn atributi.
- **\`"Chiroyli tog' manzarasi"\`** — Rasm tavsifi.
- **\`>\`** — Tegning yopilishi.

---

## 6. Brauzerdagi natija
Brauzer manzil bo'yicha rasmni yuklab oladi va uni asl o'lchamida sahifaga joylashtiradi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<img src="logo.png" alt="MYTECH Logotipi">',
    explanation: 'src va alt atributlariga ega toza img elementi.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<img src="logo.png" alt="Logotip">',
    title: 'img Elementining Har Bir Belgisi Tahlili',
    overview: 'Toq teg va uning majburiy atributlari.',
    lines: [
      {
        lineNumber: 1,
        code: '<img src="logo.png" alt="Logotip">',
        explanation: 'img ochiladi, src ga manzil, alt ga tavsif beriladi va burchakli qavs yopiladi.',
        tokens: [
          { token: 'img', name: 'Rasm tegi', meaning: 'Image elementi', role: 'Grafik rasmni yuklaydi', ruleOrBestPractice: 'Toq teg.' },
          { token: 'src="logo.png"', name: 'src atributi', meaning: 'Source (Manzil)', role: 'Rasm qayerdaligini bildiradi', ruleOrBestPractice: 'Qo\'shtirnoq ichida yoziladi.' },
          { token: 'alt="Logotip"', name: 'alt atributi', meaning: 'Muqobil matn', role: 'Rasm tavsifi', ruleOrBestPractice: 'SEO va A11y uchun majburiy.' }
        ]
      }
    ],
    executionResult: { browserOutput: '[Rasm: Logotip]', whatHappensInternally: 'Brauzer HTTP so\'rov yuborib rasm baytlarini yuklaydi va ekranda chizadi.' }
  },
  quiz: [
    {
      id: 'q-html-26-1',
      question: '<img> tegida rasm manzilini qaysi atribut belgilaydi?',
      options: ['src', 'alt', 'href', 'link'],
      correctIndex: 0,
      explanation: 'src (Source) atributi rasmning fayl manzilini belgilaydi.'
    },
    {
      id: 'q-html-26-2',
      question: 'alt atributining vazifasi nima?',
      options: ['Rasm yuklanmay qolganda uning o\'rniga chiqadigan va ekranni o\'quvchilar uchun matnli tavsif', 'Rasmning rangini o\'zgartirish', 'Rasmni aylantirish', 'Faylni o\'chirish'],
      correctIndex: 0,
      explanation: 'alt (Alternative Text) — rasm ochilmay qolganda uning tavsifini ko\'rsatadi.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-26-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy img tegi',
      instruction: '<img src="rasm.jpg" alt="Rasm"> kodini yozing.',
      initialCode: '',
      hint: '<img src="rasm.jpg" alt="Rasm">',
      solutionCode: '<img src="rasm.jpg" alt="Rasm">',
      solutionExplanation: 'Standart img sintaksisi.',
      testValidation: { requiredSnippet: '<img src="rasm.jpg" alt="Rasm">', message: 'Kodingizda to\'g\'ri img tegi bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-26-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Logotip rasmi',
      instruction: '<img src="logo.png" alt="Sayt Logotipi"> kodini yozing.',
      initialCode: '',
      hint: '<img src="logo.png" alt="Sayt Logotipi">',
      solutionCode: '<img src="logo.png" alt="Sayt Logotipi">',
      solutionExplanation: 'Logotip rasmi.',
      testValidation: { requiredSnippet: 'alt="Sayt Logotipi"', message: 'alt to\'g\'ri yozilsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-26-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Xato yopilishni tuzatish',
      instruction: '<img src="foto.jpg" alt="Foto"></img> kodidagi xato yopuvchi tegni to\'g\'rilang.',
      initialCode: '<img src="foto.jpg" alt="Foto"></img>',
      hint: '</img> ni o\'chirib tashlang, img toq teg!',
      solutionCode: '<img src="foto.jpg" alt="Foto">',
      solutionExplanation: 'img toq teg bo\'lib, yopiluvchisi yo\'q.',
      testValidation: { requiredSnippet: '<img src="foto.jpg" alt="Foto">', message: 'Kodingizda "</img>" bo\'lmasligi shart!' },
      xpReward: 20
    },
    {
      id: 'cw-html-26-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Sarlavha ostida rasm',
      instruction: '<h1>Bizning Kampus</h1> ostida <img src="bino.jpg" alt="Akademiya binosi"> yozing.',
      initialCode: '',
      hint: 'h1 ostida img',
      solutionCode: '<h1>Bizning Kampus</h1>\n<img src="bino.jpg" alt="Akademiya binosi">',
      solutionExplanation: 'Sarlavha va rasm bog\'lanishi.',
      testValidation: { requiredSnippet: '<img src="bino.jpg"', message: 'h1 ostida img to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-26-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Rasm va Tavsif Paragrafi',
      instruction: '<img src="kitob.jpg" alt="Dasturlash kitobi"><br><p>Bu kitob HTML haqida.</p> yozing.',
      initialCode: '',
      hint: 'img, br va p',
      solutionCode: '<img src="kitob.jpg" alt="Dasturlash kitobi"><br>\n<p>Bu kitob HTML haqida.</p>',
      solutionExplanation: 'Rasm va uning ostidagi tushuntirish.',
      testValidation: { requiredSnippet: 'alt="Dasturlash kitobi"', message: 'Rasm va paragraf to\'g\'ri joylashsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-26-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: To\'liq Yangiliklar Rasmli Kartasi',
      instruction: '<h2>Yangi Dastur</h2> ostida <img src="kod.png" alt="Dastur kodi"><p>Bugun <b>HTML</b> bo\'yicha yangi dars o\'tildi.</p> yozing.',
      initialCode: '',
      hint: 'h2, img, p, b integratsiyasi',
      solutionCode: '<h2>Yangi Dastur</h2>\n<img src="kod.png" alt="Dastur kodi">\n<p>Bugun <b>HTML</b> bo\'yicha yangi dars o\'tildi.</p>',
      solutionExplanation: 'Professional toza kod.',
      testValidation: { requiredSnippet: '<img src="kod.png" alt="Dastur kodi">', message: 'Barcha teglar to\'liq to\'g\'ri bo\'lsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-26-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta rasm tegi',
      description: '3 ta turli rasm (masalan: avatar.jpg, tabiat.png, shahar.webp) uchun to\'g\'ri <img> teglari yozing.',
      requirements: ['3 ta img', 'Har birida to\'liq alt'],
      starterCode: '<!-- 3 ta rasm -->\n',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<img', 'src=', 'alt='], minCharacters: 50, guidance: '3 ta <img> ishlating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-26-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: alt atributining muqaddasligi',
      description: 'Nima uchun alt atributisiz rasm qo\'yish yomon dasturlash (Bad Practice) hisoblanishini tushuntiring.',
      requirements: ['A11y va SEO tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['alt'], minCharacters: 35, guidance: 'Ko\'zi ojizlar va qidiruv tizimlari haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-26-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Rasm formati turlari',
      description: 'JPG, PNG va SVG formatlarining farqini qisqacha bayon eting.',
      requirements: ['Formatlar tahlili'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['PNG'], minCharacters: 30, guidance: 'Formatlar haqida yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-26-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Do\'kon tovari surati',
      description: 'Tovar nomi (h3), uning rasmi (img) va narxi (b) bo\'lgan tovar kartochkasini tuzing.',
      requirements: ['Tovar kartochkasi'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<img', '<h3>', '<b>'], minCharacters: 40, guidance: 'Tovar kartasini yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-26-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: Shaxsiy Fotogalereya Loyihasi',
      description: '<h1>Mening Fotogalereyam</h1> ostida 3 ta bo\'lim (h2) va har bir bo\'limda rasmlar hamda ularning tavsifi bo\'lgan to\'liq loyiha yarating.',
      requirements: ['h1, h2, img, p, alt'],
      starterCode: '<!-- Fotogalereya Loyihasi -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<img', '<h1>', 'alt='], minCharacters: 70, guidance: 'To\'liq fotogalereya sahifasi.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<img> ning toq teg ekanini bilish', 'src va alt ni to\'g\'ri yozish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: img element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img', type: 'doc', description: 'img elementi spetsifikatsiyasi.' }],
  conclusion: {
    whatLearnedToday: ['<img> rasmlarni yuklash uchun toq teg ekanini', 'src manzil, alt muqobil tavsif ekanini'],
    functionsMastered: ['<img src="..." alt="...">'],
    codeSkillsAcquired: ['Saytga grafik rasmlar joylashtirish'],
    nextLessonPreview: '27-Darsda butun internetni bir-biriga bog\'lovchi mo\'jizaviy teg — <a> (Giperhavola / Link) elementi bilan tanishamiz!',
    nextLessonId: 'html-links-a'
  }
};

// ==========================================
// 27-DARS: <a> ELEMENTI — GIPERHAVOLA (LINK)
// ==========================================
export const lessonHtml27: Lesson = {
  id: 'html-links-a',
  title: '27-Dars: a Elementi — Giperhavola (Anchor / Link)',
  slug: 'html-links-a',
  durationMinutes: 20,
  level: 'Elementary',
  courseName: 'Frontend Dasturlash (HTML Asoslari)',
  moduleName: '5-Modul: Grafika va Havolalar (img, a)',
  summary: "Butun dunyo internetini bir-biriga bog'lovchi eng buyuk element — <a> (Anchor / Havola). href atributi, target='_blank' va rasmlarni havolaga aylantirish.",
  learningObjectives: [
    "<a> (Anchor / Havola) elementi nima va nega internetning asosi ekanini bilish",
    "href (Hypertext Reference) atributida manzilni to'g'ri ko'rsatish",
    "target='_blank' orqali yangi oynada ochishni o'rganish",
    "Rasm yoki matnni bosiladigan havolaga aylantirish"
  ],
  todayWeLearn: {
    lessonTitle: '27-Dars: a Elementi',
    goal: "Boshqa sahifalar va veb-saytlarga o'tish imkonini beruvchi <a> elementini mukammal o'rganish.",
    concepts: [
      '<a> nima?',
      'Anchor (Zangir / Langar) so\'zi nimani anglatadi?',
      'href atributi nima?',
      'target="_blank" nima uchun kerak?'
    ],
    functionsAndKeywords: ['<a>', 'href', 'target="_blank"', 'Anchor', 'Link'],
    whatYouCanDoAtEnd: [
      'Istalgan so\'z yoki rasmni bosiladigan havolaga aylantirasiz',
      'Foydalanuvchini Google, Telegram yoki o\'z sahifangizga yo\'naltirasiz',
      '6 ta yangi amaliy sinf ishini bajarasiz'
    ],
    prerequisitesOrConnection: "1-darsda aytilgan 'Gipermatn' (HyperText) tushunchasining haqiqiy amaliy timsoli.",
    estimatedDurationMinutes: 20
  },
  conceptExplanation: {
    whatIsIt: "<a> — bu 'Anchor' (Langar / Bog'lovchi) so'zining bosh harfidir. U bosilganda boshqa sahifaga, saytga yoki bo'limga o'tuvchi faol giperhavolani (linkni) yaratadi.",
    whyNeeded: "Agar <a> bo'lmasa, internet internet bo'la olmasdi! Butun World Wide Web millionlab sahifalarning aynan <a> havolalari orqali bir-biriga zanjirdek ulanishidan hosil bo'lgan.",
    whereUsed: "Menyu havolalari, tugmalar, ijtimoiy tarmoq linklari, manbalarda.",
    problemSolved: "Bitta sahifadan boshqa sahifalarga erkin o'tish imkonini beradi.",
    realWorldAnalogy: "Sehrli portal eshigi. Eshikdan kirsangiz, bir zumda boshqa dunyoga (boshqa saytga) o'tib qolasiz.",
    keyTerminology: [
      { english: 'Anchor', uzbek: 'Langar / Bog\'lovchi havola', definition: 'Sahifalararo ko\'prik tegi' },
      { english: 'href (Hypertext Reference)', uzbek: 'Gipermatn manzili', definition: 'Bosilganda qayerga borish kerakligini ko\'rsatuvchi manzil' },
      { english: 'target="_blank"', uzbek: 'Yangi yorliqda ochish', definition: 'Havolani alohida yangi tabda ochish buyrug\'i' }
    ]
  },
  theoryMarkdown: `
# 27-Dars: a Elementi — Giperhavola (Anchor / Link)

Assalomu alaykum! Bugun biz **butun internetni birlashtirib turuvchi eng buyuk element** — **\`<a>\`** bilan tanishamiz!

---

## 1. Bugun nimani o'rganamiz?
- **<a> nima va Anchor nimani anglatadi?**
- **href atributi qanday yoziladi?**
- **target="_blank" nima?**
- **Brauzerda qanday ko'rinadi?**

---

## 2. Nazariy tushuntirish
Internetda yurganingizda ko'k rangdagi, tagiga chizilgan so'zlarni ko'p ko'rgansiz. 
Sichqonchani ustiga olib borsangiz, ko'rsatkich **qo'lcha belgisiga (👆)** aylanadi va bossangiz boshqa sahifaga o'tasiz.
Mana shu narsa **Giperhavola (Link)** deyiladi!

HTML da barcha havolalar **\`<a>\`** tegi bilan yoziladi.

### Asosiy atribut: \`href\`
\`href\` — bu **"Hypertext Reference"** (Havola manzili) degani. 
U foydalanuvchi bosganda qaysi manzilga borishi kerakligini ko'rsatadi:
- Sayt manzili: \`href="https://google.com"\`
- Boshqa sahifa: \`href="biz-haqimizda.html"\`

### Yangi tabda ochish: \`target="_blank"\`
Agar havolani bossangiz, saytingiz yopilib boshqa sayt ochilib ketmasligi uchun **\`target="_blank"\`** qo'shiladi. Bu havolani brauzerning **yangi yorlig'ida (tabida)** ochib beradi!

---

## 3. Kod namunasi
\`\`\`html
<a href="https://google.com" target="_blank">Google qidiruviga o'tish</a>
\`\`\`

---

## 4. Kodni belgilarigacha tushuntirish
- **\`<\`** — Burchakli qavs.
- **\`a\`** — Anchor (havola tegi nomi).
- **\`href=\`** — Manzil atributi.
- **\`"https://google.com"\`** — Boriladigan sayt manzili.
- **\`>\`** — Ochuvchi tegning tugashi.
- **\`Google qidiruviga o'tish\`** — Bosiladigan ko'k rangli matn.
- **\`</a>\`** — Yopuvchi havola tegi (slash bilan).

---

## 5. Rasm ustiga havola qo'yish (26-dars bilan bog'lash):
Rasmni bosganda boshqa sahifa ochilishi uchun \`<img>\` tegini \`<a>\` ning ichiga joylashtiramiz:
\`\`\`html
<a href="https://mytech.uz">
  <img src="logo.png" alt="MYTECH">
</a>
\`\`\`

---

## 6. Brauzerdagi natija
Brauzer matnni ko'k rangda, tagiga chizilgan va bosiladigan qilib ko'rsatadi. Ustiga bosilganda belgilangan manzilga yo'naltiradi.
  `.trim(),
  codeSnippet: {
    language: 'html',
    code: '<a href="https://mytech.uz" target="_blank">MYTECH Saytiga O\'tish</a>',
    explanation: 'target="_blank" ga ega toza havola elementi.'
  },
  deepCodeAnalysis: {
    language: 'html',
    code: '<a href="https://google.com">Google</a>',
    title: 'a Elementining Belgilar Tahlili',
    overview: 'Giperhavola va uning manzili.',
    lines: [
      {
        lineNumber: 1,
        code: '<a href="https://google.com">Google</a>',
        explanation: 'a tegi ochiladi, href ga manzil yoziladi, matn ko\'rsatiladi va </a> bilan yopiladi.',
        tokens: [
          { token: 'a', name: 'Anchor tegi', meaning: 'Giperhavola', role: 'Boshqa manzilga yo\'l ochadi', ruleOrBestPractice: 'Juft teg.' },
          { token: 'href="https://google.com"', name: 'href atributi', meaning: 'Manzil', role: 'Boriladigan URL', ruleOrBestPractice: 'To\'g\'ri URL bilan yoziladi.' },
          { token: 'Google', name: 'Havola matni', meaning: 'Bosiladigan so\'z', role: 'Ekranda ko\'rinadi', ruleOrBestPractice: 'Foydalanuvchiga tushunarli bo\'lsin.' },
          { token: '</a>', name: 'Yopuvchi teg', meaning: 'Havola tugadi', role: 'Blokni yopadi', ruleOrBestPractice: 'Slash bilan yopiladi.' }
        ]
      }
    ],
    executionResult: { browserOutput: 'Google (ko\'k bosiladigan havola)', whatHappensInternally: 'Brauzer cursor: pointer beradi va bosilganda navigatsiya dvigatelini chaqiradi.' }
  },
  quiz: [
    {
      id: 'q-html-27-1',
      question: 'Havola bosilganda boriladigan manzil qaysi atributda ko\'rsatiladi?',
      options: ['href', 'src', 'alt', 'link'],
      correctIndex: 0,
      explanation: 'href (Hypertext Reference) atributida havolaning manzili yoziladi.'
    },
    {
      id: 'q-html-27-2',
      question: 'Havolani brauzerning yangi yorlig\'ida (tabida) ochish uchun qaysi atribut qo\'shiladi?',
      options: ['target="_blank"', 'target="_new"', 'window="new"', 'open="tab"'],
      correctIndex: 0,
      explanation: 'target="_blank" havolani yangi alohida tabda ochish xalqaro standartidir.'
    }
  ],
  classworkTasks: [
    {
      id: 'cw-html-27-1',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '1-Mashq: Oddiy havola',
      instruction: '<a href="https://google.com">Google</a> kodini yozing.',
      initialCode: '',
      hint: '<a href="https://google.com">Google</a>',
      solutionCode: '<a href="https://google.com">Google</a>',
      solutionExplanation: 'Standart a tegi.',
      testValidation: { requiredSnippet: '<a href="https://google.com">Google</a>', message: 'Kodingizda havola to\'g\'ri yozilsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-27-2',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '2-Mashq: Bosh sahifaga havola',
      instruction: '<a href="index.html">Bosh sahifa</a> kodini yozing.',
      initialCode: '',
      hint: '<a href="index.html">Bosh sahifa</a>',
      solutionCode: '<a href="index.html">Bosh sahifa</a>',
      solutionExplanation: 'Ichki sahifaga havola.',
      testValidation: { requiredSnippet: 'href="index.html"', message: 'index.html havolasi to\'g\'ri bo\'lsin.' },
      xpReward: 20
    },
    {
      id: 'cw-html-27-3',
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: '3-Mashq: Yopilishni to\'g\'rilash',
      instruction: '<a href="aloqa.html">Bog\'lanish</a> tegini to\'g\'ri yoping.',
      initialCode: '<a href="aloqa.html">Bog\'lanish',
      hint: 'Oxiriga </a> qo\'ying',
      solutionCode: '<a href="aloqa.html">Bog\'lanish</a>',
      solutionExplanation: 'Teg juftligi.',
      testValidation: { requiredSnippet: '</a>', message: 'Yopuvchi </a> bo\'lishi shart.' },
      xpReward: 20
    },
    {
      id: 'cw-html-27-4',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '4-Mashq: Yangi tabda ochish',
      instruction: '<a href="https://telegram.org" target="_blank">Telegram</a> kodini yozing.',
      initialCode: '',
      hint: 'target="_blank" qo\'shing',
      solutionCode: '<a href="https://telegram.org" target="_blank">Telegram</a>',
      solutionExplanation: 'Yangi tabda ochish standarti.',
      testValidation: { requiredSnippet: 'target="_blank"', message: 'target="_blank" to\'g\'ri yozilsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-27-5',
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: '5-Mashq: Paragraf ichida havola',
      instruction: '<p>Batafsil ma\'lumot uchun <a href="haqida.html">bu yerni bosing</a>.</p> yozing.',
      initialCode: '',
      hint: 'Paragraf ichida havola',
      solutionCode: '<p>Batafsil ma\'lumot uchun <a href="haqida.html">bu yerni bosing</a>.</p>',
      solutionExplanation: 'Matn ichiga havolani singdirish.',
      testValidation: { requiredSnippet: '<a href="haqida.html">bu yerni bosing</a>', message: 'Paragraf ichidagi havola to\'g\'ri bo\'lsin.' },
      xpReward: 30
    },
    {
      id: 'cw-html-27-6',
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: '6-Mashq: Rasmni Havolaga Aylantirish',
      instruction: '<a href="https://mytech.uz"><img src="logo.png" alt="MYTECH"></a> kodini xatosiz yozing.',
      initialCode: '',
      hint: 'a tegi ichiga img joylashtiring',
      solutionCode: '<a href="https://mytech.uz"><img src="logo.png" alt="MYTECH"></a>',
      solutionExplanation: 'Bosiladigan rasm yaratish (img va a integratsiyasi).',
      testValidation: { requiredSnippet: '<a href="https://mytech.uz"><img', message: 'Rasm a tegi ichida to\'g\'ri joylashsin!' },
      xpReward: 50
    }
  ],
  homeworkTasks: [
    {
      id: 'hw-html-27-1',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '1-Vazifa: 3 ta ijtimoiy tarmoq havolasi',
      description: 'Telegram, YouTube va GitHub uchun target="_blank" ga ega 3 ta havola yozing.',
      requirements: ['3 ta a tegi', 'target="_blank"'],
      starterCode: '<!-- Ijtimoiy tarmoqlar -->\n',
      rubric: ['Toza sintaksis (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<a', 'href=', 'target="_blank"'], minCharacters: 50, guidance: '3 ta havola yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-27-2',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '2-Vazifa: Ichki va tashqi havolalar farqi',
      description: 'Sayt ichidagi sahifaga havola bilan boshqa saytga havola qanday yozilishini solishtiring.',
      requirements: ['URL tahlili'],
      starterCode: '',
      rubric: ['Tushunish darajasi (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['href'], minCharacters: 35, guidance: 'Ichki va tashqi farqni ko\'rsating.' },
      xpReward: 40
    },
    {
      id: 'hw-html-27-3',
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: '3-Vazifa: Menyu havolalari',
      description: 'Bosh sahifa, Kurslar, Biz haqimizda va Aloqa havolalaridan iborat veb menyu qatorini tuzing.',
      requirements: ['4 ta havola'],
      starterCode: '',
      rubric: ['To\'g\'ri moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<a'], minCharacters: 40, guidance: 'Menyu havolalarini yozing.' },
      xpReward: 40
    },
    {
      id: 'hw-html-27-4',
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: '4-Vazifa: Rasmli havola tugmasi',
      description: 'Play Market yoki App Store rasmini bosganda ilovani yuklab olish sahifasiga o\'tadigan kod tuzing.',
      requirements: ['a ichida img'],
      starterCode: '',
      rubric: ['Real moslik (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<a', '<img'], minCharacters: 40, guidance: 'Rasmli havolani yozing.' },
      xpReward: 60
    },
    {
      id: 'hw-html-27-5',
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: '5-Vazifa: 5-Modul Yakuniy Loyihasi: To\'liq Veb Navigatsiya Sahifasi',
      description: '<h1>Mening Sevimli Saytlarim</h1> ostida 3 ta sayt nomi, ularning logotiplari (img) va to\'g\'ridan-to\'g\'ri o\'tish havolalari (a) bo\'lgan to\'liq navigatsiya sahifasini yarating.',
      requirements: ['h1, p, img, a, target="_blank"'],
      starterCode: '<!-- Navigatsiya Sahifasi Loyihasi -->\n',
      rubric: ['To\'liqlik va toza format (100 ball)'],
      evaluationCriteria: { requiredKeywords: ['<a', '<img', '<h1>', 'target="_blank"'], minCharacters: 70, guidance: 'To\'liq navigatsiya loyihasi.' },
      xpReward: 100
    }
  ],
  criteriaToProceed: ['<a> va href atributini to\'liq bilish', 'Rasmli havolalarni qo\'llay olish', 'Mashqlarni topshirish'],
  resources: [{ title: 'MDN: a element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a', type: 'doc', description: 'a elementi hujjati.' }],
  conclusion: {
    whatLearnedToday: [
      '<a> Anchor — butun internetni bog\'lovchi giperhavola tegi ekanini',
      'href manzil, target="_blank" yangi tab buyrug\'i ekanini',
      'Rasmlarni <a> ichiga olib, bosiladigan qilishni'
    ],
    functionsMastered: ['<a href="..." target="_blank">Havola</a>'],
    codeSkillsAcquired: ['Veb sahifalararo ko\'priklar qurish'],
    nextLessonPreview: 'Tabriklaymiz! Foydalanuvchi so\'ragan 27 ta atomik poydevor darslari to\'liq zabt etildi! Endi keyingi HTML mavzulari: Ro\'yxatlar (ul, ol, li) ga o\'tamiz!',
    nextLessonId: 'html-lists-ul'
  }
};
