import { Lesson } from '../../types';

export const frontendLessons: Lesson[] = [
  {
    id: 'fe-beg-01',
    title: 'HTML5 Semantik Tuzilishi va Zamonaviy Web Arxitekturasi',
    slug: 'html5-semantic-architecture',
    durationMinutes: 25,
    level: 'Beginner',
    summary: 'HTML5 teglari yordamida qidiruv tizimlari (SEO) va qulaylik (Accessibility) uchun mukammal web sahifa skeletini qurish.',
    conceptExplanation: {
      whatIsIt: 'HTML5 Semantikasi — bu web sahifadagi bloklarning shunchaki ko\'rinishi emas, balki ularning asl maqsadi va vazifasini ifodalovchi maxsus ma\'noli teglardir (<header>, <nav>, <main>, <section>, <article>, <footer>).',
      whyNeeded: 'Agar hamma narsani oddiy <div> bilan yozsangiz, brauzer, Google qidiruv botlari va ko\'zi ojizlar uchun ekran o\'quvchi qurilmalar (Screen Readers) sahifadagi qaysi qism sarlavha, qaysi biri maqola yoki navigatsiya ekanini ajrata olmaydi.',
      whereUsed: 'Dunyoning barcha zamonaviy saytlarida (Google, YouTube, GitHub, Telegram Web, Amazon) sahifaning asosiy skeleti aynan shu semantik me\'morchilik asosida quriladi.',
      problemSolved: 'SEO reytingini ko\'taradi, sayt kodini boshqa dasturchilar uchun oson o\'qiladigan qiladi va nogironligi bo\'lgan insonlar uchun saytdan foydalanish imkoniyatini (A11y) kafolatlaydi.',
      realWorldAnalogy: 'Gazetani tasavvur qiling: gazetaning tepasida gazeta nomi (header), bo\'limlar mundarijasi (nav), markazida asosiy xabar (main / article) va eng tagida nashriyot ma\'lumotlari (footer) bo\'ladi. Agar butun gazetadagi barcha matnlar bir xil shriftda, sarlaffasiz yozilsa, odamlar hech narsa tushunmaydi. Semantik HTML — bu gazeta tartibini webga ko\'chirishdir.',
      keyTerminology: [
        { english: 'Semantic Tag', uzbek: 'Semantik teg', definition: 'O\'z nomi orqali o\'z vazifasini anglatuvchi teg (masalan, <nav> — navigatsiya).' },
        { english: 'Accessibility (A11y)', uzbek: 'Foydalanish qulayligi', definition: 'Saytdan barcha, jumladan jismoniy imkoniyati cheklanganlar ham to\'laqonli foydalana olishi.' },
        { english: 'SEO (Search Engine Optimization)', uzbek: 'Qidiruv tizimlarini optimallashtirish', definition: 'Google va boshqa qidiruv tizimlarida saytning yuqori o\'rinlarda chiqishini ta\'minlash.' }
      ]
    },
    deepCodeAnalysis: {
      language: 'html',
      title: 'Semantik Web Sahifaning Namunaviy Skeleti',
      overview: 'Ushbu kod parchasi zamonaviy standartlarga to\'liq javob beradigan semantik sahifa tuzilishini ko\'rsatadi. Har bir qator alohida ma\'no va vazifaga ega.',
      code: `<!DOCTYPE html>
<html lang="uz">
  <head>
    <meta charset="UTF-8">
    <title>MYTECH ACADEMY</title>
  </head>
  <body>
    <header>
      <h1>MYTECH ACADEMY</h1>
      <nav>
        <a href="#courses">Kurslar</a>
      </nav>
    </header>
    <main>
      <article>
        <h2>Frontend Asoslari</h2>
        <p>HTML va CSS orqali web sahifa yaratamiz.</p>
      </article>
    </main>
    <footer>
      <p>&copy; 2026 MYTECH. Barcha huquqlar himoyalangan.</p>
    </footer>
  </body>
</html>`,
      lines: [
        {
          lineNumber: 1,
          code: '<!DOCTYPE html>',
          explanation: 'Brauzerga sahifa zamonaviy HTML5 standartida yozilganini e\'lon qiladi.',
          tokens: [
            { token: '<!DOCTYPE html>', meaning: 'Hujjat turi deklaratsiyasi', role: 'Standart rejimni yoqish', ruleOrBestPractice: 'Har bir HTML hujjatning eng birinchi qatorida bo\'lishi shart, aks holda brauzer "quirks mode" (eski rejim)ga o\'tib ketadi.' }
          ]
        },
        {
          lineNumber: 2,
          code: '<html lang="uz">',
          explanation: 'Barcha HTML teglarning ildiz (root) konteyneri va til deklaratsiyasi.',
          tokens: [
            { token: '<html', meaning: 'HTML ildiz tegi', role: 'Barcha elementlarni o\'z ichiga oluvchi bosh blok', ruleOrBestPractice: 'Sahifada faqat bitta bo\'ladi.' },
            { token: 'lang="uz"', meaning: 'Til atributi (o\'zbek tili)', role: 'Brauzer va tarjimonlarga sahifa tilini bildiradi', ruleOrBestPractice: 'Har doim tilni ko\'rsatish SEO va qulaylik uchun majburiydir.' }
          ]
        },
        {
          lineNumber: 3,
          code: '  <head>',
          explanation: 'Foydalanuvchiga ko\'rinmaydigan, lekin brauzer uchun zarur bo\'lgan meta-ma\'lumotlar bloki.',
          tokens: [
            { token: '<head>', meaning: 'Meta-ma\'lumotlar konteyneri', role: 'Kodlash turi, sarlavha va ulanmalar joyi', ruleOrBestPractice: 'Faqat metama\'lumotlar yoziladi, vizual matnlar bu yerga yozilmaydi.' }
          ]
        },
        {
          lineNumber: 4,
          code: '    <meta charset="UTF-8">',
          explanation: 'Harflar kodirovkasini UTF-8 ga o\'rnatadi (O\'zbekcha o\' va g\' harflari, emojilar to\'g\'ri chiqishi uchun).',
          tokens: [
            { token: 'charset="UTF-8"', meaning: 'Universal matn kodlash jadvali', role: 'Belgilarning buzilib chiqishini (krokozyabra) oldini oladi', ruleOrBestPractice: '<head> ichida eng birinchi yoziladigan teglardan biri bo\'lishi kerak.' }
          ]
        },
        {
          lineNumber: 5,
          code: '    <title>MYTECH ACADEMY</title>',
          explanation: 'Brauzer tabining tepasida ko\'rinadigan sarlavha.',
          tokens: [
            { token: '<title>', meaning: 'Sahifa nomi tegi', role: 'Brauzer sarlavhasi va Google qidiruv natijalaridagi havola matni', ruleOrBestPractice: 'Har bir sahifada unikal va mazmunli bo\'lishi shart.' }
          ]
        },
        {
          lineNumber: 7,
          code: '  <body>',
          explanation: 'Foydalanuvchi ekranda ko\'radigan barcha vizual elementlarning asosiy tanasi.',
          tokens: [
            { token: '<body>', meaning: 'Sahifa tanasi tegi', role: 'Barcha ko\'rinuvchi bloklarni o\'rab turadi', ruleOrBestPractice: 'Hujjatda faqat 1 ta <body> bo\'ladi.' }
          ]
        },
        {
          lineNumber: 8,
          code: '    <header>',
          explanation: 'Sahifaning yuqori qismi: odatda logo, asosiy sarlavha va bosh navigatsiya joylashadi.',
          tokens: [
            { token: '<header>', meaning: 'Semantik bosh qism tegi', role: 'Kirish yoki boshqaruv elementlarini birlashtiradi', ruleOrBestPractice: '<div> o\'rniga ishlatilib, brauzerga bu bosh qism ekanini bildiradi.' }
          ]
        },
        {
          lineNumber: 10,
          code: '      <nav>',
          explanation: 'Asosiy navigatsiya havolalari (menyu) to\'plami.',
          tokens: [
            { token: '<nav>', meaning: 'Navigatsiya konteyneri', role: 'Sayt ichidagi yoki tashqi asosiy yo\'naltiruvchi havolalar bloki', ruleOrBestPractice: 'Saytdagi har qanday havola uchun emas, faqat asosiy menyu uchun qo\'llaniladi.' }
          ]
        },
        {
          lineNumber: 14,
          code: '    <main>',
          explanation: 'Sahifaning yagona, takrorlanmas, markaziy mazmuni.',
          tokens: [
            { token: '<main>', meaning: 'Asosiy kontent tegi', role: 'Faqat shu sahifaga tegishli bo\'lgan unikal mazmun', ruleOrBestPractice: 'Bitta sahifada faqat bitta <main> tegi bo\'lishi shart va u header yoki footer ichida bo\'lmasligi kerak.' }
          ]
        },
        {
          lineNumber: 15,
          code: '      <article>',
          explanation: 'O\'z-o\'zidan to\'liq ma\'noga ega mustaqil kontent bo\'lagi (masalan, dars, blog post yoki yangilik).',
          tokens: [
            { token: '<article>', meaning: 'Mustaqil maqola bloki', role: 'Boshqa joyga ko\'chirib qo\'ysa ham ma\'nosini yo\'qotmaydigan mustaqil kontent', ruleOrBestPractice: 'Har doim o\'z ichida sarlavhaga (h2-h6) ega bo\'lishi tavsiya etiladi.' }
          ]
        },
        {
          lineNumber: 21,
          code: '    <footer>',
          explanation: 'Sahifaning poydevori: mualliflik huquqi, aloqa va qo\'shimcha havolalar.',
          tokens: [
            { token: '<footer>', meaning: 'Quyi qism tegi', role: 'Mualliflik ma\'lumotlari va sahifa yakunini ifodalaydi', ruleOrBestPractice: 'Har bir bo\'lim yoki butun sahifa o\'z footeriga ega bo\'lishi mumkin.' }
          ]
        }
      ],
      executionResult: {
        consoleOutput: 'Semantik tekshiruv: W3C Validated (0 errors, 0 warnings)',
        browserOutput: 'Ekranda tepada katta "MYTECH ACADEMY" sarlavhasi va "Kurslar" havolasi, markazda maqola matni, pastda esa mualliflik huquqi ko\'rinadi.',
        whatHappensInternally: 'Brauzer HTML kodni o\'qib, DOM (Document Object Model) daraxtini hosil qiladi. Accessibility Tree (qulaylik daraxti) esa ekranni o\'quvchi dasturlarga sahifaning aniq strukturasini uzatadi.',
        whatIfModified: [
          {
            modification: '<main> tegi o\'rniga oddiy <div> qo\'yilsa',
            consequence: 'Vizual ko\'rinish o\'zgarmaydi, lekin Google qidiruv boti sahifaning qayeri asosiy maqola ekanini bilolmay qoladi va SEO reytingi pasayadi.'
          },
          {
            modification: '<meta charset="UTF-8"> olib tashlansa',
            consequence: 'O\'zbek tilidagi "o\'", "g\'" kabi harflar va emojilar ba\'zi eski brauzerlarda "" yoki boshqa buzilgan belgilar shaklida ko\'rinadi.'
          }
        ]
      }
    },
    commonMistakes: [
      {
        title: 'Barcha bloklarni faqat <div> bilan qurish (Div-oqibat)',
        wrongCode: `<div class="header">
  <div class="logo">MYTECH</div>
  <div class="menu">
    <a href="/">Bosh sahifa</a>
  </div>
</div>
<div class="main-content">
  <div class="post">...</div>
</div>`,
        errorName: 'No-Semantic Architecture Warning',
        whyWrong: 'Bu kod ishlaydi, lekin semantik ma\'noga ega emas. Brauzer va qidiruv botlari faqat <div> larni ko\'radi, qayerda sarlavha, qayerda menyu borligini anglay olmaydi.',
        fixedCode: `<header>
  <div class="logo">MYTECH</div>
  <nav>
    <a href="/">Bosh sahifa</a>
  </nav>
</header>
<main>
  <article>...</article>
</main>`,
        howToDebug: 'HTML kodni yozgandan so\'ng "Bu blok nima vazifani bajarayapti?" deb o\'zingizdan so\'rang. Agar navigatsiya bo\'lsa — <nav>, agar bosh qism bo\'lsa — <header> ishlating.'
      },
      {
        title: 'Bitta sahifada bir nechta <main> teglarini ishlatish',
        wrongCode: `<main>
  <h1>Birinchi bo'lim</h1>
</main>
<main>
  <h2>Ikkinchi bo'lim</h2>
</main>`,
        errorName: 'HTML5 Specification Violation',
        whyWrong: 'HTML5 standartiga ko\'ra, bitta veb-hujjatda faqat BITTA yashirin bo\'lmagan <main> tegi bo\'lishi shart.',
        fixedCode: `<main>
  <section>
    <h1>Birinchi bo'lim</h1>
  </section>
  <section>
    <h2>Ikkinchi bo'lim</h2>
  </section>
</main>`,
        howToDebug: 'Sahifadagi asosiy kontentlarni ajratish uchun <main> ichida <section> yoki <article> teglaridan foydalaning.'
      }
    ],
    graduatedExercises: [
      {
        id: 'ex-fe-1-easy-1',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '1-Mashq: To\'g\'ri Navigatsiya Tegidan Foydalanish',
        instruction: 'Quyidagi kodda menyu havolalari oddiy <div> ichida turibdi. Uni to\'g\'ri semantik navigatsiya tegi bilan almashtiring.',
        initialCode: `<div>
  <a href="/dashboard">Dashboard</a>
  <a href="/courses">Kurslar</a>
</div>`,
        hint: 'HTML5 da veb-sayt menyulari uchun <nav> va </nav> teglari ishlatiladi.',
        solutionCode: `<nav>
  <a href="/dashboard">Dashboard</a>
  <a href="/courses">Kurslar</a>
</nav>`,
        solutionExplanation: '<nav> tegi brauzerga va qidiruv tizimlariga bu blok saytning asosiy harakatlanish yo\'nalishi (menyu) ekanini bildiradi.',
        testValidation: {
          requiredSnippet: '<nav>',
          message: 'Kodda <nav> tegi ishlatilishi shart.'
        }
      },
      {
        id: 'ex-fe-1-easy-2',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '2-Mashq: Sahifa Sarlavhasi va Meta Kodlash',
        instruction: 'HTML5 <head> bo\'limida sahifa sarlavhasini "Mening Profilim" qilib belgilang va UTF-8 kodlash meta tegini qo\'shing.',
        initialCode: `<head>
  <!-- Bu yerga meta charset va title qo'shing -->
</head>`,
        hint: '<meta charset="UTF-8"> va <title>Mening Profilim</title> teglaridan foydalaning.',
        solutionCode: `<head>
  <meta charset="UTF-8">
  <title>Mening Profilim</title>
</head>`,
        solutionExplanation: '<meta charset="UTF-8"> harflarning to\'g\'ri chiqishini, <title> esa brauzer oynasida sahifa nomini ko\'rsatishni ta\'minlaydi.',
        testValidation: {
          requiredSnippet: '<title>Mening Profilim</title>',
          message: 'Sahifa nomi "Mening Profilim" bo\'lishi kerak.'
        }
      },
      {
        id: 'ex-fe-1-easy-3',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '3-Mashq: Mualliflik Huquqi Poyi (Footer)',
        instruction: 'Sahifa tagidagi mualliflik huquqi matnini <footer> semantik tegi ichiga oling.',
        initialCode: `<div>
  <p>&copy; 2026 MYTECH ACADEMY</p>
</div>`,
        hint: '<div> o\'rniga <footer> tegini qo\'ying.',
        solutionCode: `<footer>
  <p>&copy; 2026 MYTECH ACADEMY</p>
</footer>`,
        solutionExplanation: 'Sayt pastki qismi har doim <footer> tegi bilan belgilanadi.',
        testValidation: {
          requiredSnippet: '<footer>',
          message: '<footer> tegi qo\'llanilishi kerak.'
        }
      },
      {
        id: 'ex-fe-1-med-1',
        difficulty: 'medium',
        difficultyLabel: "O'rtacha",
        title: '4-Mashq: Maqola Skeletini Qurish',
        instruction: 'O\'zingiz yoqtirgan mavzuda <article> tegi yarating. Uning ichida sarlavha (<h2>), qisqacha mazmun (<p>) va chop etilgan sanasi (<time>) bo\'lsin.',
        initialCode: `<!-- Bu yerga semantik maqola blokini yozing -->`,
        hint: '<article> ichida <h2>, <p> va <time datetime="2026-01-01"> teglarini joylashtiring.',
        solutionCode: `<article>
  <h2>Sun'iy Intellekt Davrida Dasturlash</h2>
  <p>AI vositalari dasturchilarning ish unumdorligini 10 barobarga oshirmoqda.</p>
  <time datetime="2026-05-15">15-May, 2026</time>
</article>`,
        solutionExplanation: '<article> mustaqil o\'qilishi mumkin bo\'lgan kontent bo\'lib, <time> tegi mashina tushunadigan sana formatini beradi.',
        testValidation: {
          requiredSnippet: '<article>',
          message: '<article> tegi bo\'lishi shart.'
        }
      },
      {
        id: 'ex-fe-1-med-2',
        difficulty: 'medium',
        difficultyLabel: "O'rtacha",
        title: '5-Mashq: Yon Panel (Sidebar) Semantikasi',
        instruction: 'Asosiy maqola yonida qo\'shimcha ma\'lumotlar berish uchun ishlatiladigan semantik <aside> tegini hosil qiling.',
        initialCode: `<main>
  <article>
    <h2>JavaScript Asoslari</h2>
    <p>JavaScript web sahifani dinamik qiladi.</p>
  </article>
  <!-- Bu yerga qo'shimcha ma'lumot beruvchi aside tegi qo'shing -->
</main>`,
        hint: '<aside> tegi sahifaning yon paneli (sidebar) yoki qo\'shimcha izohlari uchun ishlatiladi.',
        solutionCode: `<main>
  <article>
    <h2>JavaScript Asoslari</h2>
    <p>JavaScript web sahifani dinamik qiladi.</p>
  </article>
  <aside>
    <h3>Tavsiya etilgan manbalar</h3>
    <p>MDN Web Docs qo'llanmasini o'rganing.</p>
  </aside>
</main>`,
        solutionExplanation: '<aside> asosiy mazmunga bilvosita bog\'liq bo\'lgan qo\'shimcha kontentni ifodalash uchun idealdir.',
        testValidation: {
          requiredSnippet: '<aside>',
          message: '<aside> tegi kiritilishi lozim.'
        }
      },
      {
        id: 'ex-fe-1-hard-1',
        difficulty: 'hard',
        difficultyLabel: 'Murakkab',
        title: '6-Mashq: To\'liq Semantik Landing Page Arxitekturasi',
        instruction: 'HTML5 ning barcha 5 ta asosiy semantik tegi (<header>, <nav>, <main>, <section>, <footer>) qatnashgan mukammal bitta sahifa skeletini mustaqil noldan yozing.',
        initialCode: `<!-- Butun sahifani noldan semantik qoidalarga binoan yozing -->`,
        hint: '<header> ichida logo va <nav>, <main> ichida kamida bitta <section>, oxirida <footer> bo\'lsin.',
        solutionCode: `<header>
  <h1>MYTECH Platformasi</h1>
  <nav>
    <a href="#about">Biz haqimizda</a>
    <a href="#contact">Aloqa</a>
  </nav>
</header>
<main>
  <section id="about">
    <h2>Bizning Maqsad</h2>
    <p>Har bir talabaga zamonaviy texnologiyalarni bepul o'rgatish.</p>
  </section>
</main>
<footer>
  <p>&copy; 2026 Barcha huquqlar himoyalangan.</p>
</footer>`,
        solutionExplanation: 'Ushbu struktura barcha xalqaro W3C standartlariga to\'liq javob beradi va SEO uchun eng yuqori baho oladi.',
        testValidation: {
          requiredSnippet: '<section',
          message: '<section> tegi mavjud bo\'lishi shart.'
        }
      }
    ],
    classworkTasks: [
      {
        id: 'cw-fe-2-easy-1',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '1-Mashq: Yosh O\'zgaruvchisi va Chop Etish',
        instruction: 'const kalit so\'zi orqali "age" nomli o\'zgarmas e\'lon qiling, unga 20 qiymatini bering va console.log(age) orqali chop eting.',
        initialCode: '// Kodingizni shu yerda yozing',
        hint: 'const age = 20; va console.log(age); ko\'rinishida yozing.',
        solutionCode: 'const age = 20;\nconsole.log(age);',
        solutionExplanation: 'const o\'zgarmas 20 sonini xotiraga yuklaydi va console.log uni ekranga chiqaradi.',
        testValidation: {
          requiredSnippet: 'const age = 20;',
          message: 'Kodda "const age = 20;" e\'loni va console.log bo\'lishi shart.'
        },
        xpReward: 25
      },
      {
        id: 'cw-fe-2-easy-2',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '2-Mashq: Qiymati O\'zgaruvchi Shahar (let)',
        instruction: 'let kalit so\'zi bilan "city" o\'zgaruvchisini "Toshkent" qilib e\'lon qiling. Keyingi qatorda uni "Samarqand"ga o\'zgartiring va console.log(city) qiling.',
        initialCode: 'let city = "Toshkent";\n// Shaharni Samarqandga o\'zgartiring va chop eting',
        hint: 'city = "Samarqand"; va console.log(city); yozing.',
        solutionCode: 'let city = "Toshkent";\ncity = "Samarqand";\nconsole.log(city);',
        solutionExplanation: 'let bilan e\'lon qilingan o\'zgaruvchiga qayta yangi qiymat berish mumkin.',
        testValidation: {
          requiredSnippet: 'city = "Samarqand"',
          message: 'city qiymati "Samarqand" ga o\'zgartirilishi kerak.'
        },
        xpReward: 25
      },
      {
        id: 'cw-fe-2-med-1',
        difficulty: 'medium',
        difficultyLabel: 'O\'rtacha',
        title: '3-Mashq: Ism va Familiyani Birlashtirish',
        instruction: 'const firstName = "Nodir"; va const lastName = "Aliyev"; e\'lon qiling. Ularni birlashtirib const fullName o\'zgaruvchisiga yuklang va ekranga chiqaring.',
        initialCode: 'const firstName = "Nodir";\nconst lastName = "Aliyev";\n// fullName ni yarating va console.log qiling',
        hint: 'const fullName = `${firstName} ${lastName}`; va console.log(fullName); yozing.',
        solutionCode: 'const firstName = "Nodir";\nconst lastName = "Aliyev";\nconst fullName = `${firstName} ${lastName}`;\nconsole.log(fullName);',
        solutionExplanation: 'Ikki matnli o\'zgaruvchi birlashib, to\'liq ism-sharif hosil qiladi.',
        testValidation: {
          requiredSnippet: 'fullName',
          message: 'fullName o\'zgaruvchisi yaratilishi shart.'
        },
        xpReward: 25
      },
      {
        id: 'cw-fe-2-med-2',
        difficulty: 'medium',
        difficultyLabel: 'O\'rtacha',
        title: '4-Mashq: Balans Hisob-Kitobi',
        instruction: 'let balance = 1000; e\'lon qiling. Balansga 500 qo\'shing (balance = balance + 500 yoki balance += 500) va console.log(balance) qiling.',
        initialCode: 'let balance = 1000;\n// 500 qo\'shing va chop eting',
        hint: 'balance += 500; va console.log(balance); yozing.',
        solutionCode: 'let balance = 1000;\nbalance += 500;\nconsole.log(balance);',
        solutionExplanation: 'Mavjud o\'zgaruvchi qiymati ustida arifmetik amal bajarilib, xotirada 1500 qiymati saqlanadi.',
        testValidation: {
          requiredSnippet: '500',
          message: 'Balansga 500 qo\'shilishi kerak.'
        },
        xpReward: 25
      },
      {
        id: 'cw-fe-2-hard-1',
        difficulty: 'hard',
        difficultyLabel: 'Murakkab',
        title: '5-Mashq: Mahsulot Obyekti va Narx Hisobi',
        instruction: 'const product nomli obyekt yarating: { name: "Noutbuk", price: 800 }. Unga 12% QQS solig\'i qo\'shilgan yakuniy narxni hisoblab, console.log qiling.',
        initialCode: '// product obyekti va soliq hisobini yozing',
        hint: 'const finalPrice = product.price * 1.12; va console.log(finalPrice); qiling.',
        solutionCode: 'const product = {\n  name: "Noutbuk",\n  price: 800\n};\nconst finalPrice = product.price * 1.12;\nconsole.log(product.name, "Yakuniy narxi:", finalPrice);',
        solutionExplanation: 'Obyekt ichidagi xususiyatga nuqta orqali murojaat qilib, real soliq hisob-kitobi bajarildi.',
        testValidation: {
          requiredSnippet: 'product',
          message: 'product obyekti e\'lon qilinishi shart.'
        },
        xpReward: 35
      }
    ],
    homeworkTasks: [
      {
        id: 'hw-fe-2-task-1',
        type: 'practice',
        typeLabel: 'Mustaqil Amaliyot',
        title: '1-Vazifa: 5 Xil Ma\'lumot Turidagi O\'zgaruvchilar',
        description: 'O\'zingiz haqingizda 5 ta har xil parametrni (ism, yosh, talaba_holati, shahar, ball) to\'g\'ri nomlangan const va let o\'zgaruvchilarida e\'lon qiling va ularni formatlangan holda konsolga chiqaring.',
        requirements: [
          'Kamida 3 ta const va 2 ta let o\'zgaruvchisi ishlating',
          'Matn (String), Son (Number) va Mantiqiy (Boolean) turlaridan foydalaning',
          'camelCase nomlash standartiga qat\'iy amal qiling',
          'Har bir qatorga tushuntirish izohi (comment) yozing'
        ],
        starterCode: '// 1. Ism (String)\n// 2. Yosh (Number)\n// 3. Talaba (Boolean)\n// 4. Shahar (String)\n// 5. Ball (Number)\n',
        rubric: [
          'Nomlash qoidalariga moslik (25 ball)',
          'To\'g\'ri const / let tanlovi (25 ball)',
          'Konsolga chiroyli chop etilishi (25 ball)',
          'Koddagi izohlar va tozalik (25 ball)'
        ],
        evaluationCriteria: {
          requiredKeywords: ['const', 'let', 'console.log'],
          minCharacters: 50,
          guidance: 'Kodingizda const, let va console.log buyruqlari qatnashishi kerak.'
        },
        xpReward: 50
      },
      {
        id: 'hw-fe-2-task-2',
        type: 'practice',
        typeLabel: 'Mustaqil Amaliyot',
        title: '2-Vazifa: Geometrik Hisoblagich (Doira Yuzasi)',
        description: 'const PI = 3.14159; va const radius = 10; o\'zgaruvchilarini yarating. Doira yuzasini hisoblang (S = PI * r * r) va konsolga "Radius 10 bo\'lgan doira yuzasi: 314.159 ga teng" shaklida chiqaring.',
        requirements: [
          'PI va radius const o\'zgaruvchilari orqali berilsin',
          'Yuza formulasi to\'g\'ri hisoblansin',
          'Natija chiroyli matn bilan konsolga uzatilsin'
        ],
        starterCode: 'const PI = 3.14159;\nconst radius = 10;\n// Yuzani hisoblang va console.log qiling',
        rubric: [
          'To\'g\'ri formula (40 ball)',
          'const tamoyillari (30 ball)',
          'Konsol chiqishi (30 ball)'
        ],
        evaluationCriteria: {
          requiredKeywords: ['const PI', 'radius', 'console.log'],
          minCharacters: 40,
          guidance: 'PI va radius o\'zgaruvchilarini yarating va formulani hisoblang.'
        },
        xpReward: 50
      },
      {
        id: 'hw-fe-2-task-3',
        type: 'practice',
        typeLabel: 'Mustaqil Amaliyot',
        title: '3-Vazifa: Valyuta Konvertori',
        description: 'AQSh Dollarini O\'zbekiston So\'miga konvertatsiya qiluvchi tizim yozing. 100 USD ning so\'mdagi qiymatini hisoblab chiqaring.',
        requirements: [
          'const exchangeRate = 12850; belgilansin',
          'const usdAmount = 100; berilsin',
          'totalUzs hisoblansin va konsolga formatlangan holda chiqarilsin'
        ],
        starterCode: '// Valyuta konvertori kodini shu yerda yozing',
        rubric: [
          'O\'zgaruvchilar to\'g\'ri e\'loni (30 ball)',
          'Ko\'paytirish amali (30 ball)',
          'Tushunarli konsol xabari (40 ball)'
        ],
        evaluationCriteria: {
          requiredKeywords: ['exchangeRate', 'usdAmount', 'console.log'],
          minCharacters: 50,
          guidance: 'exchangeRate va usdAmount o\'zgaruvchilaridan foydalaning.'
        },
        xpReward: 50
      },
      {
        id: 'hw-fe-2-task-4',
        type: 'real_world',
        typeLabel: 'Real Hayot Vazifasi',
        title: '4-Vazifa: Internet-Do\'kon Savatchasi va Chek Hisobi',
        description: 'Haqiqiy e-tijorat tizimi kabi savatchadagi 3 xil mahsulotning (telefon, quloqchin, g\'ilof) narxlarini saqlang, ularga 12% QQS solig\'i va 20,000 so\'m yetkazib berish narxini qo\'shib, to\'liq to\'lov chekini konsolga jadval yoki hisobot ko\'rinishida chiqaring.',
        requirements: [
          'Mahsulot narxlari const larda belgilansin',
          'Yetkazib berish xarajati va soliq hisoblansin',
          'Umumiy yakuniy to\'lov aniq chiqarilsin'
        ],
        starterCode: '// Savatcha hisob-kitob kodi\nconst phonePrice = 3000000;\nconst headphonePrice = 450000;\nconst casePrice = 80000;\nconst shipping = 20000;\n',
        rubric: [
          'Barcha komponentlar hisobga olinganligi (40 ball)',
          'Matematik aniqlik (30 ball)',
          'Real hayotga mos hisobot (30 ball)'
        ],
        evaluationCriteria: {
          requiredKeywords: ['phonePrice', 'shipping', 'console.log'],
          minCharacters: 80,
          guidance: 'phonePrice, headphonePrice, shipping o\'zgaruvchilarini hisobga oling.'
        },
        xpReward: 75
      },
      {
        id: 'hw-fe-2-task-5',
        type: 'mini_project',
        typeLabel: 'Kichik Loyiha',
        title: '5-Vazifa: "Shaxsiy Talaba Guvohnomasi" Generator',
        description: 'Talabaning barcha o\'quv parametrlarini (Universitet nomi, Talaba ID raqami, Yo\'nalishi, Bosqichi, O\'rtacha bahosi - GPA) xotirada saqlovchi va konsolga professional formatlangan guvohnoma ko\'rinishida chiqaruvchi to\'liq mini-loyiha yozing.',
        requirements: [
          'Obyekt yoki kamida 6 ta o\'zgaruvchidan foydalanilsin',
          'Chiqarishda ramkalar yoki chiroyli ajratuvchi chiziqlar (===) ishlatilsin',
          'GPA ga qarab talaba stipendiya oladimi yoki yo\'qligi (isEligible) mantiqan hisoblansin'
        ],
        starterCode: '// "MYTECH ACADEMY" Talaba Guvohnomasi Generator\n',
        rubric: [
          'Loyiha arxitekturasi va tozaligi (40 ball)',
          'Mantiqiy shartlar va hisoblar (30 ball)',
          'Vizual formatlash (30 ball)'
        ],
        evaluationCriteria: {
          requiredKeywords: ['const', 'console.log', 'MYTECH'],
          minCharacters: 100,
          guidance: 'MYTECH so\'zi, talaba parametrlari va formatlangan konsol chiqarishi kiritilsin.'
        },
        xpReward: 100
      }
    ],
    theoryMarkdown: `
### 1. HTML5 Semantikasi nima va nima uchun muhim?

Eski HTML davrida sahifalarning barcha bloklari faqat \`<div>\` va \`<span>\` teglari bilan qurilgan. Bu brauzerlar va qidiruv tizimlari (Google, Yandex) uchun sahifa qismlarini tushunishni qiyinlashtirgan.

HTML5 quyidagi asosiy **semantik** (ma'noli) teglarni joriy qildi:
- \`<header>\`: Sahifa yoki maqola sarlavhasi, logo va navigatsiya bloki.
- \`<nav>\`: Asosiy navigatsiya havolalari to'plami.
- \`<main>\`: Sahifaning yagona, takrorlanmas asosiy mazmuni.
- \`<section>\`: Mavzusi bitta bo'lgan mantiqiy bo'lim.
- \`<article>\`: Mustaqil, alohida o'qilishi mumkin bo'lgan kontent.
- \`<aside>\`: Qo'shimcha ma'lumotlar, yon panel (sidebar).
- \`<footer>\`: Sahifa poyidagi mualliflik huquqi, aloqa va ijtimoiy tarmoqlar.
`,
    codeSnippet: {
      language: 'html',
      code: `<header class="site-header">
  <div class="logo">MYTECH</div>
  <nav class="nav-links">
    <a href="/tracks">Yo'nalishlar</a>
    <a href="/lab">3D Laboratoriya</a>
  </nav>
</header>`,
      explanation: 'Ushbu kod header bloki ichida semantik jihatdan to\'g\'ri joylashgan logo va navigatsiyani ifodalaydi.'
    },
    exercise: {
      id: 'ex-fe-01',
      title: 'Semantik Web Sahifa Yaratish',
      type: 'html-css-js',
      instruction: 'Quyidagi kodda <header>, <main>, <section> va <footer> teglaridan foydalanib to\'g\'ri semantik struktura hosil qiling.',
      initialCode: `<div>
  <h1>Mening Web Sahifam</h1>
</div>
<div>
  <p>Frontend - bu veb-texnologiyalarning eng dinamik yo'nalishlaridan biri.</p>
</div>
<div>
  <small>Muallif: Shaxsiy Talaba</small>
</div>`,
      solutionCode: `<header>
  <h1>Mening Web Sahifam</h1>
</header>
<main>
  <section>
    <p>Frontend - bu veb-texnologiyalarning eng dinamik yo'nalishlaridan biri.</p>
  </section>
</main>
<footer>
  <small>Muallif: Shaxsiy Talaba</small>
</footer>`,
      hint: '<div> teglarini mos ravishda <header>, <main><section> va <footer> ga almashtiring.'
    },
    quiz: [
      {
        id: 'q-fe-01-1',
        question: 'Qaysi HTML5 tegi sahifaning yagona, markaziy mazmuni uchun ishlatiladi?',
        options: ['<article>', '<main>', '<section>', '<body>'],
        correctIndex: 1,
        explanation: '<main> tegi sahifadagi yagona, boshqa sahifalarda takrorlanmaydigan asosiy kontentni ifodalash uchun maxsus yaratilgan.'
      },
      {
        id: 'q-fe-01-2',
        question: 'Sayt menyusi va navigatsiya tugmalari uchun qaysi semantik teg eng mos keladi?',
        options: ['<aside>', '<header>', '<nav>', '<section>'],
        correctIndex: 2,
        explanation: '<nav> (Navigation so\'zidan olingan) asosiy harakatlanish havolalari uchun ajratilgan standart tegdir.'
      },
      {
        id: 'q-fe-01-3',
        question: 'Nima uchun <meta charset="UTF-8"> tegi <head> bo\'limida qo\'yilishi shart?',
        options: [
          'Sayt yuklanishini 2 barobar tezlashtirish uchun',
          'O\'zbekcha va boshqa xalqaro harflarning buzilmasdan to\'g\'ri chiqishi uchun',
          'Faqat rasmlarni siqish uchun',
          'Brauzer oynasini qoraytirish uchun'
        ],
        correctIndex: 1,
        explanation: 'UTF-8 kodlash jadvali o\'zbek tilidagi barcha o\'ziga xos harflarni (o\', g\', sh, ch) va emojilarni xatosiz ko\'rsatishni ta\'minlaydi.'
      }
    ],
    miniProject: {
      title: 'Shaxsiy Rezyume (CV) Web Sahifasi',
      description: 'O\'zingiz haqingizda to\'liq semantik HTML5 teglaridan foydalangan holda shaxsiy portfolio yoki rezyume sahifasini yarating.',
      requirements: [
        'Semantik <header> ichida ism-sharifingiz va kasbingiz bo\'lsin',
        'Navigatsiya (<nav>) orqali "Ko\'nikmalar", "Tajriba" va "Aloqa" bo\'limlariga o\'tish imkoni bo\'lsin',
        'Asosiy qism (<main>) ichida kamida 2 ta alohida <section> bo\'lsin',
        'Barcha matnlar 100% semantik to\'g\'ri teglar ichida joylashtirilsin',
        'Sahifa poyida (<footer>) ijtimoiy tarmoqlar va mualliflik huquqi ko\'rsatilsin'
      ],
      stepByStepGuide: [
        '1-qadam: <!DOCTYPE html> va <html lang="uz"> bilan boshlang.',
        '2-qadam: <head> ichiga <meta charset="UTF-8"> va <title> yozing.',
        '3-qadam: <body> ochib, uning ichida <header>, <main> va <footer> bloklarini rejalashtiring.',
        '4-qadam: <main> ichiga <section> va <article> larni qo\'shib ma\'lumotlar bilan to\'ldiring.'
      ]
    },
    criteriaToProceed: [
      'HTML5 semantik teglarining vazifasini to\'liq tushunish',
      '<div> va semantik teglar farqini amalda qo\'llay olish',
      'Mavzuni mustahkamlash testidan kamida 80% to\'plash'
    ],
    resources: [
      {
        title: 'MDN Web Docs: Semantics in HTML',
        url: 'https://developer.mozilla.org/en-US/docs/Glossary/Semantics',
        type: 'doc',
        description: 'Rasmiy Mozilla Developer Network semantika qo\'llanmasi'
      },
      {
        title: 'W3C HTML5 Specification',
        url: 'https://www.w3.org/TR/html52/',
        type: 'spec',
        description: 'Xalqaro World Wide Web Consortium HTML5 rasmiy spetsifikatsiyasi'
      }
    ]
  },
  {
    id: 'fe-beg-02',
    title: 'JavaScript Asoslari: O‘zgaruvchilar, Xotira va Operatorlar',
    slug: 'javascript-variables-memory-operators',
    durationMinutes: 30,
    level: 'Beginner',
    summary: 'JavaScript dasturlash tilida ma\'lumotlarni xotirada saqlash, const/let farqlari, identifikatorlar va qiymatlar bilan ishlash.',
    conceptExplanation: {
      whatIsIt: 'O\'zgaruvchi (Variable) — bu kompyuterning tezkor xotirasida (RAM) ma\'lumotlarni saqlash va ularga nom orqali murojaat qilish uchun ajratilgan maxsus qutidir.',
      whyNeeded: 'Har qanday dastur ma\'lumotlar bilan ishlaydi: foydalanuvchining ismi, uning yoshi, savatdagi tovarlar narxi va h.k. Ularni bir joyda saqlamasdan va qayta ishlamasdan turib birorta ham interaktiv dastur yasab bo\'lmaydi.',
      whereUsed: 'Har bir veb-saytda! Masalan, saytga kirganingizda profilingiz nomini chiqarish, savatchadagi mahsulotlar jami summasini hisoblash yoki o\'yin ochkolari (XP)ni saqlashda.',
      problemSolved: 'Ma\'lumotlarni yo\'qotmasdan vaqtincha xotirada tutib turish, ularning ustida arifmetik va mantiqiy amallar bajarish imkonini beradi.',
      realWorldAnalogy: 'Oshxonadagi shisha bankalarni tasavvur qiling. Bir bankaga "Tuz" deb etiketka yopishtirasiz va ichiga tuz solasiz. Boshqasiga "Shakar" deb yozib shakar solasiz. Bankadagi yozuv — bu o\'zgaruvchi nomi (identifier), ichidagi narsa — bu uning qiymati (value), bankaning o\'zi esa xotira bo\'lagidir.',
      keyTerminology: [
        { english: 'Variable', uzbek: 'O\'zgaruvchi', definition: 'Ma\'lumot saqlovchi xotira maydoni.' },
        { english: 'Constant (const)', uzbek: 'O\'zgarmas', definition: 'Qiymatini keyinchalik o\'zgartirib bo\'lmaydigan xavfsiz o\'zgaruvchi.' },
        { english: 'Assignment Operator (=)', uzbek: 'Tayinlash operatori', definition: 'O\'ng tomondagi qiymatni chap tomondagi o\'zgaruvchiga yuklovchi belgi.' },
        { english: 'Console', uzbek: 'Konsol', definition: 'Dasturchi uchun natijalar va xatoliklarni ko\'rsatuvchi diagnostika oynasi.' }
      ]
    },
    deepCodeAnalysis: {
      language: 'javascript',
      title: 'O\'zgaruvchini E\'lon Qilish va Konsolga Chiqarish',
      overview: 'Quyidagi kod o\'zgaruvchi yaratish, unga qiymat biriktirish va natijani ekranga (konsolga) uzatishning eng sof namunasidir. Har bir qator va har bir belgi chuqur tahlil qilingan.',
      code: `const name = "Nodir";
console.log(name);`,
      lines: [
        {
          lineNumber: 1,
          code: 'const name = "Nodir";',
          explanation: 'Xotirada "name" nomli o\'zgarmas konteyner ochiladi, unga "Nodir" matni biriktiriladi va buyruq yakunlanadi.',
          connectionToOtherLines: 'Ushbu qatorda xotiraga yozilgan "name" identifikatori 2-qatorda chaqirilib, ekranga chop etiladi.',
          whyThisApproach: 'O\'zgaruvchi qiymati dastur davomida tasodifan o\'zgarib ketmasligi uchun let emas, aynan const tanlangan.',
          whatIfModified: {
            modification: 'const o\'rniga qo\'shtirnoqsiz Nodir yozilsa yoki keyinroq name = "Ali" qilinsa',
            consequence: 'const ga yangi qiymat yuklash TypeError tashlaydi; qo\'shtirnoqsiz yozilsa ReferenceError yuz beradi.'
          },
          tokens: [
            {
              token: 'const',
              name: 'Kalit so\'z (Keyword)',
              meaning: 'Constant (o\'zgarmas) so\'zining qisqartmasi bo\'lib, qiymatini qayta o\'zgartirib bo\'lmaydigan xotira maydoni yaratadi.',
              role: 'Dastur xavfsizligini ta\'minlash: o\'zgaruvchining tasodifan qayta yozilishiga yo\'l qo\'ymaydi.',
              ruleOrBestPractice: 'JavaScriptda o\'zgaruvchi e\'lon qilishda har doim birinchi tanlov "const" bo\'lishi shart. Faqat qiymati o\'zgarishi aniq bo\'lsagina "let" ishlatiladi.',
              comparison: 'let bilan yaratilgan o\'zgaruvchining qiymatini keyinchalik o\'zgartirish mumkin; const bilan yaratilganiga esa qayta qiymat berilsa TypeError xatosi yuz beradi. Eski "var" dan esa hech qachon foydalanmaslik kerak.'
            },
            {
              token: 'name',
              name: 'Identifikator / O\'zgaruvchi nomi (Identifier)',
              meaning: 'Xotiradagi ma\'lumot saqlangan yacheykaga berilgan inson tushunadigan nom.',
              role: 'Keyingi amallarda shu ma\'lumotga oson murojaat qilish imkonini beradi.',
              ruleOrBestPractice: 'O\'zgaruvchi nomi uning nima vazifa bajarishini aniq bildirishi shart (masalan, name, userName, totalPrice). camelCase uslubida yoziladi.',
              namingConvention: 'Raqam bilan boshlanishi mumkin emas, bo\'shliq (probel) bo\'lishi mumkin emas, JavaScriptning zaxiralangan kalit so\'zlaridan (const, function, let) iborat bo\'lolmaydi.'
            },
            {
              token: '=',
              name: 'Tayinlash operatori (Assignment Operator)',
              meaning: 'Tenglikni tekshirish emas, balki o\'ng tomondagi ifoda qiymatini chap tomondagi nomga yuklash operatori.',
              role: 'Xotiradagi "name" maydonchasini "Nodir" qiymati bilan to\'ldiradi va bog\'laydi.',
              ruleOrBestPractice: 'Matematik tenglik bilan adashtirmang. Dasturlashda tenglikni tekshirish uchun "===" (qat\'iy tenglik) ishlatiladi, bitta "=" esa faqat qiymat yuklash uchun xizmat qiladi.'
            },
            {
              token: '"Nodir"',
              name: 'Matnli literal (String Literal)',
              meaning: 'String (matn) ma\'lumot turi — belgilar ketma-ketligi.',
              role: 'O\'zgaruvchiga yuklanadigan haqiqiy xom ma\'lumot.',
              ruleOrBestPractice: 'JavaScript bu so\'zni dastur buyrug\'i yoki o\'zgaruvchi deb o\'ylamasligi uchun u qo\'shtirnoq (") yoki bir tirnoq (\') ichiga olinadi. Agar tirnoqsiz Nodir deb yozilsa, JS "Nodir nomli o\'zgaruvchi bormi?" deb qidiradi va topolmay ReferenceError beradi.'
            },
            {
              token: ';',
              name: 'Nuqtali vergul (Semicolon)',
              meaning: 'Ko\'rsatma (statement) yakunlanganini bildiruvchi belgi.',
              role: 'Kompilyator yoki JavaScript dvigateliga joriy amal to\'liq tugaganini qat\'iy bildiradi.',
              ruleOrBestPractice: 'JavaScriptda qator oxirida avtomatik nuqtali vergul qo\'yish (ASI) mexanizmi bo\'lsa-da, har bir qator oxiriga o\'zingiz nuqtali vergul qo\'yish professional standartdir.'
            }
          ]
        },
        {
          lineNumber: 2,
          code: 'console.log(name);',
          explanation: 'Brauzerning dasturchi konsoliga murojaat qilib, "name" o\'zgaruvchisida saqlanayotgan "Nodir" qiymatini chop etadi.',
          connectionToOtherLines: 'Qavs ichidagi "name" argumenti 1-qatorda xotiraga kiritilgan qiymatni olib keladi.',
          whyThisApproach: 'Kodni tekshirish, natijani ko\'rish va dastur to\'g\'ri ishlayotganiga ishonch hosil qilish uchun eng tezkor vosita.',
          whatIfModified: {
            modification: 'Agar console.log("name") deb tirnoq ichida yozilsa',
            consequence: 'O\'zgaruvchi ichidagi "Nodir" emas, shunchaki harfma-harf "name" so\'zining o\'zi ekranga chiqadi.'
          },
          tokens: [
            {
              token: 'console',
              name: 'Global o\'rnatilgan obyekt (Global Object)',
              meaning: 'Brauzer va Node.js muhitidagi ishlab chiquvchilar oynasi (Developer Tools) interfeysi.',
              role: 'Dasturchiga tizim holatini, hisob-kitob natijalarini va yuz bergan xatolarni ko\'rib turish imkonini beradi.',
              ruleOrBestPractice: 'Barcha zamonaviy brauzerlarda oldindan mavjud bo\'lib, uni maxsus import qilish shart emas.'
            },
            {
              token: '.',
              name: 'Nuqta operatori (Dot / Member Access Operator)',
              meaning: 'Obyekt ichidagi xususiyat (property) yoki metod (funksiya)ga kirish operatori.',
              role: 'console obyekti ichidan aynan axborot chiqarish uchun mas\'ul "log" funksiyasini chaqirish.',
              ruleOrBestPractice: 'Obyektlar bilan ishlashning eng asosiy va qulay sintaktik usulidir.'
            },
            {
              token: 'log',
              name: 'Metod / Funksiya (Method)',
              meaning: 'Konsolga xabarlarni chop etish vazifasini bajaruvchi maxsus ichki funksiya.',
              role: 'Uzatilgan qiymatni qabul qilib, uni ekranga yoki dasturchi konsoliga standart chiqish (stdout) orqali chiqaradi.',
              ruleOrBestPractice: 'Oddiy xabarlar uchun log, ogohlantirish uchun console.warn(), xatolar uchun console.error() ishlatiladi.'
            },
            {
              token: '()',
              name: 'Chaqiruv qavslari (Call Parentheses)',
              meaning: 'Funksiyani ishga tushirish (invoke / execute) operatori.',
              role: 'Funksiyaga argument uzatadi va uning ichki algoritmini ijro etadi.',
              ruleOrBestPractice: 'Qavslarsiz faqat console.log deb yozilsa, funksiya ishga tushmaydi, balki funksiyaning o\'zi xotira obyekti sifatida qolaveradi.'
            },
            {
              token: 'name',
              name: 'Argument / Murojaat (Identifier Argument)',
              meaning: 'Funksiyaga uzatilayotgan haqiqiy ma\'lumot.',
              role: 'Oldingi qatorda yaratilgan "name" o\'zgaruvchisining xotiradagi qiymatini ("Nodir") log metodiga yetkazadi.',
              ruleOrBestPractice: 'Tirnoqsiz yozilgani sababli u o\'zgaruvchi deb qabul qilinadi va uning qiymati chiqariladi.'
            }
          ]
        }
      ],
      executionResult: {
        consoleOutput: '> Nodir',
        browserOutput: 'Konsol oynasida "Nodir" matni chop etildi.',
        whatHappensInternally: '1. V8 dvigateli xotiradan "name" uchun joy ajratadi va "Nodir" matnini ulaydi. 2. console.log chaqirilganda Call Stack ga kiritiladi, "name" qiymati o\'qib olinadi va ekranga uzatiladi. 3. Call Stack bo\'shaydi.',
        whatIfModified: [
          {
            modification: 'const o\'rniga let ishlatilsa',
            consequence: 'Dastur xatosiz ishlaydi, lekin o\'zgaruvchi qiymatini keyinroq tasodifan o\'zgartirib yuborish xavfi paydo bo\'ladi.'
          },
          {
            modification: 'name = "Nodir" dan oldin console.log(name) qilinsa',
            consequence: 'TDZ (Temporal Dead Zone) sababli ReferenceError xatosi yuzaga keladi: o\'zgaruvchi e\'lon qilinmasdan oldin unga murojaat qilib bo\'lmaydi.'
          }
        ]
      }
    },
    commonMistakes: [
      {
        title: 'Const bilan yaratilgan o\'zgaruvchi qiymatini qayta o\'zgartirish',
        wrongCode: `const userScore = 100;
userScore = 150; // XATO!`,
        errorName: 'TypeError: Assignment to constant variable.',
        whyWrong: 'const kalit so\'zi bir marta berilgan qiymatni himoyalaydi. Uni qayta tayinlash (reassign) taqiqlangan.',
        fixedCode: `let userScore = 100;
userScore = 150; // TO'G'RI!`,
        howToDebug: 'Agar qiymat dastur davomida o\'zgarishi kutilsa (masalan, o\'yin hisobi yoki taymer), const emas, "let" ishlating.'
      },
      {
        title: 'O\'zgaruvchi nomi bilan matnni adashtirish (Qo\'shtirnoq xatosi)',
        wrongCode: `const studentName = "Dilshod";
console.log("studentName"); // Natija: studentName chiqadi, Dilshod emas!`,
        errorName: 'Mantiqiy xato (Logic Bug)',
        whyWrong: 'Qo\'shtirnoq ichiga olingan har qanday narsa o\'zgaruvchi sifatida emas, oddiy matn (string) sifatida qabul qilinadi.',
        fixedCode: `const studentName = "Dilshod";
console.log(studentName); // Natija: Dilshod`,
        howToDebug: 'O\'zgaruvchi qiymatini chiqarmoqchi bo\'lsangiz, uni qo\'shtirnoqsiz yozing.'
      }
    ],
    graduatedExercises: [
      {
        id: 'ex-fe-2-easy-1',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '1-Mashq: O\'zgarmas Ism Yaratish',
        instruction: '"developerName" nomli const o\'zgaruvchi yarating va unga o\'z ismingizni qiymat sifatida bering.',
        initialCode: `// developerName o'zgaruvchisini yarating`,
        hint: 'const developerName = "Sizning Ismingiz"; shaklida yozing.',
        solutionCode: `const developerName = "Ali";`,
        solutionExplanation: 'const kalit so\'zi orqali matnli ma\'lumot xotirada saqlandi.',
        testValidation: {
          requiredSnippet: 'const developerName',
          message: 'developerName nomli const o\'zgaruvchi bo\'lishi shart.'
        }
      },
      {
        id: 'ex-fe-2-easy-2',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '2-Mashq: Qiymatni Konsolga Chiqarish',
        instruction: 'Yaratilgan o\'zgaruvchini console.log() orqali konsolga chop eting.',
        initialCode: `const coursePrice = 0; // MYTECH bepul
// Ushbu qatorda coursePrice ni konsolga chiqaring`,
        hint: 'console.log(coursePrice); buyrug\'idan foydalaning.',
        solutionCode: `const coursePrice = 0;
console.log(coursePrice);`,
        solutionExplanation: 'console.log funksiyasi o\'zgaruvchi qiymatini ekranga chiqaradi.',
        testValidation: {
          requiredSnippet: 'console.log(coursePrice)',
          message: 'console.log(coursePrice) yozilishi shart.'
        }
      },
      {
        id: 'ex-fe-2-easy-3',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '3-Mashq: O\'zgaruvchan Miqdor (let)',
        instruction: '"userLevel" nomli let o\'zgaruvchi yarating, boshlang\'ich qiymati 1 bo\'lsin. Keyingi qatorda uni 2 ga o\'zgartiring.',
        initialCode: `// let userLevel = 1 yarating va keyin 2 ga o'zgartiring`,
        hint: 'let userLevel = 1; keyin userLevel = 2; deb yozing.',
        solutionCode: `let userLevel = 1;
userLevel = 2;`,
        solutionExplanation: 'let o\'zgaruvchisi qiymatini xohlagancha o\'zgartirish mumkin.',
        testValidation: {
          requiredSnippet: 'userLevel = 2',
          message: 'userLevel qiymati 2 ga tenglashtirilishi kerak.'
        }
      },
      {
        id: 'ex-fe-2-med-1',
        difficulty: 'medium',
        difficultyLabel: "O'rtacha",
        title: '4-Mashq: Ikki Sonni Qo\'shish',
        instruction: 'Ikkita o\'zgaruvchi e\'lon qiling (num1 = 25, num2 = 75). Ularning yig\'indisini "total" o\'zgaruvchisiga saqlang va konsolga chiqaring.',
        initialCode: `// num1, num2 va total o'zgaruvchilarini yarating`,
        hint: 'const total = num1 + num2; dan foydalaning.',
        solutionCode: `const num1 = 25;
const num2 = 75;
const total = num1 + num2;
console.log(total);`,
        solutionExplanation: '+ arifmetik operatori ikkita sonni qo\'shib, natijani yangi o\'zgaruvchiga yuklaydi.',
        testValidation: {
          requiredSnippet: 'num1 + num2',
          message: 'Ikkita son qo\'shilishi kerak.'
        }
      },
      {
        id: 'ex-fe-2-med-2',
        difficulty: 'medium',
        difficultyLabel: "O'rtacha",
        title: '5-Mashq: Matnlarni Birlashtirish (Template Literals)',
        instruction: 'firstName va lastName o\'zgaruvchilarini yaratib, ularni zamonaviy backtick (`...`) formatida bitta gapga aylantiring.',
        initialCode: `const firstName = "Aziz";
const lastName = "Rahimov";
// greeting nomli o'zgaruvchi yarating: "Salom, Aziz Rahimov!"`,
        hint: 'const greeting = `Salom, ${firstName} ${lastName}!`;',
        solutionCode: `const firstName = "Aziz";
const lastName = "Rahimov";
const greeting = \`Salom, \${firstName} \${lastName}!\`;
console.log(greeting);`,
        solutionExplanation: 'Backtick (`) va ${} belgisi yordamida matn ichiga o\'zgaruvchilarni qulay joylashtirish mumkin.',
        testValidation: {
          requiredSnippet: '${firstName}',
          message: 'Template literal ${firstName} ishlatilishi kerak.'
        }
      },
      {
        id: 'ex-fe-2-hard-1',
        difficulty: 'hard',
        difficultyLabel: 'Murakkab',
        title: '6-Mashq: Do\'kon Savatchasi Hisoblagichi',
        instruction: 'Tovar narxi (itemPrice), tovar soni (itemCount) va chegirma foizini (discountPercent) hisobga olgan holda yakuniy to\'lov summasini (finalPrice) hisoblovchi dastur yozing.',
        initialCode: `const itemPrice = 50000; // so'm
const itemCount = 3;
const discountPercent = 10; // 10% chegirma

// Yakuniy summani hisoblab, console.log(finalPrice) qiling`,
        hint: 'Jami summa: itemPrice * itemCount. Chegirma: jami * (discountPercent / 100). Yakuniy: jami - chegirma.',
        solutionCode: `const itemPrice = 50000;
const itemCount = 3;
const discountPercent = 10;

const subtotal = itemPrice * itemCount;
const discountAmount = subtotal * (discountPercent / 100);
const finalPrice = subtotal - discountAmount;

console.log(finalPrice);`,
        solutionExplanation: 'Ushbu misol real elektron tijorat (E-commerce) tizimlaridagi haqiqiy biznes mantiq hisob-kitobini ko\'rsatadi.',
        testValidation: {
          requiredSnippet: 'finalPrice',
          message: 'finalPrice o\'zgaruvchisi hisoblanishi lozim.'
        }
      }
    ],
    classworkTasks: [
      {
        id: 'cw-fe-2-easy-1',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '1-Mashq: Yosh O\'zgaruvchisi va Chop Etish',
        instruction: 'const kalit so\'zi orqali "age" nomli o\'zgarmas e\'lon qiling, unga 20 qiymatini bering va console.log(age) orqali chop eting.',
        initialCode: '// Kodingizni shu yerda yozing',
        hint: 'const age = 20; va console.log(age); ko\'rinishida yozing.',
        solutionCode: 'const age = 20;\nconsole.log(age);',
        solutionExplanation: 'const o\'zgarmas 20 sonini xotiraga yuklaydi va console.log uni ekranga chiqaradi.',
        testValidation: {
          requiredSnippet: 'const age = 20;',
          message: 'Kodda "const age = 20;" e\'loni va console.log bo\'lishi shart.'
        },
        xpReward: 25
      },
      {
        id: 'cw-fe-2-easy-2',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '2-Mashq: Qiymati O\'zgaruvchi Shahar (let)',
        instruction: 'let kalit so\'zi bilan "city" o\'zgaruvchisini "Toshkent" qilib e\'lon qiling. Keyingi qatorda uni "Samarqand"ga o\'zgartiring va console.log(city) qiling.',
        initialCode: 'let city = "Toshkent";\n// Shaharni Samarqandga o\'zgartiring va chop eting',
        hint: 'city = "Samarqand"; va console.log(city); yozing.',
        solutionCode: 'let city = "Toshkent";\ncity = "Samarqand";\nconsole.log(city);',
        solutionExplanation: 'let bilan e\'lon qilingan o\'zgaruvchiga qayta yangi qiymat berish mumkin.',
        testValidation: {
          requiredSnippet: 'city = "Samarqand"',
          message: 'city qiymati "Samarqand" ga o\'zgartirilishi kerak.'
        },
        xpReward: 25
      },
      {
        id: 'cw-fe-2-med-1',
        difficulty: 'medium',
        difficultyLabel: 'O\'rtacha',
        title: '3-Mashq: Ism va Familiyani Birlashtirish',
        instruction: 'const firstName = "Nodir"; va const lastName = "Aliyev"; e\'lon qiling. Ularni birlashtirib const fullName o\'zgaruvchisiga yuklang va ekranga chiqaring.',
        initialCode: 'const firstName = "Nodir";\nconst lastName = "Aliyev";\n// fullName ni yarating va console.log qiling',
        hint: 'const fullName = `${firstName} ${lastName}`; va console.log(fullName); yozing.',
        solutionCode: 'const firstName = "Nodir";\nconst lastName = "Aliyev";\nconst fullName = `${firstName} ${lastName}`;\nconsole.log(fullName);',
        solutionExplanation: 'Ikki matnli o\'zgaruvchi birlashib, to\'liq ism-sharif hosil qiladi.',
        testValidation: {
          requiredSnippet: 'fullName',
          message: 'fullName o\'zgaruvchisi yaratilishi shart.'
        },
        xpReward: 25
      },
      {
        id: 'cw-fe-2-med-2',
        difficulty: 'medium',
        difficultyLabel: 'O\'rtacha',
        title: '4-Mashq: Balans Hisob-Kitobi',
        instruction: 'let balance = 1000; e\'lon qiling. Balansga 500 qo\'shing (balance = balance + 500 yoki balance += 500) va console.log(balance) qiling.',
        initialCode: 'let balance = 1000;\n// 500 qo\'shing va chop eting',
        hint: 'balance += 500; va console.log(balance); yozing.',
        solutionCode: 'let balance = 1000;\nbalance += 500;\nconsole.log(balance);',
        solutionExplanation: 'Mavjud o\'zgaruvchi qiymati ustida arifmetik amal bajarilib, xotirada 1500 qiymati saqlanadi.',
        testValidation: {
          requiredSnippet: '500',
          message: 'Balansga 500 qo\'shilishi kerak.'
        },
        xpReward: 25
      },
      {
        id: 'cw-fe-2-hard-1',
        difficulty: 'hard',
        difficultyLabel: 'Murakkab',
        title: '5-Mashq: Mahsulot Obyekti va Narx Hisobi',
        instruction: 'const product nomli obyekt yarating: { name: "Noutbuk", price: 800 }. Unga 12% QQS solig\'i qo\'shilgan yakuniy narxni hisoblab, console.log qiling.',
        initialCode: '// product obyekti va soliq hisobini yozing',
        hint: 'const finalPrice = product.price * 1.12; va console.log(finalPrice); qiling.',
        solutionCode: 'const product = {\n  name: "Noutbuk",\n  price: 800\n};\nconst finalPrice = product.price * 1.12;\nconsole.log(product.name, "Yakuniy narxi:", finalPrice);',
        solutionExplanation: 'Obyekt ichidagi xususiyatga nuqta orqali murojaat qilib, real soliq hisob-kitobi bajarildi.',
        testValidation: {
          requiredSnippet: 'product',
          message: 'product obyekti e\'lon qilinishi shart.'
        },
        xpReward: 35
      }
    ],
    homeworkTasks: [
      {
        id: 'hw-fe-2-task-1',
        type: 'practice',
        typeLabel: 'Mustaqil Amaliyot',
        title: '1-Vazifa: 5 Xil Ma\'lumot Turidagi O\'zgaruvchilar',
        description: 'O\'zingiz haqingizda 5 ta har xil parametrni (ism, yosh, talaba_holati, shahar, ball) to\'g\'ri nomlangan const va let o\'zgaruvchilarida e\'lon qiling va ularni formatlangan holda konsolga chiqaring.',
        requirements: [
          'Kamida 3 ta const va 2 ta let o\'zgaruvchisi ishlating',
          'Matn (String), Son (Number) va Mantiqiy (Boolean) turlaridan foydalaning',
          'camelCase nomlash standartiga qat\'iy amal qiling',
          'Har bir qatorga tushuntirish izohi (comment) yozing'
        ],
        starterCode: '// 1. Ism (String)\n// 2. Yosh (Number)\n// 3. Talaba (Boolean)\n// 4. Shahar (String)\n// 5. Ball (Number)\n',
        rubric: [
          'Nomlash qoidalariga moslik (25 ball)',
          'To\'g\'ri const / let tanlovi (25 ball)',
          'Konsolga chiroyli chop etilishi (25 ball)',
          'Koddagi izohlar va tozalik (25 ball)'
        ],
        evaluationCriteria: {
          requiredKeywords: ['const', 'let', 'console.log'],
          minCharacters: 50,
          guidance: 'Kodingizda const, let va console.log buyruqlari qatnashishi kerak.'
        },
        xpReward: 50
      },
      {
        id: 'hw-fe-2-task-2',
        type: 'practice',
        typeLabel: 'Mustaqil Amaliyot',
        title: '2-Vazifa: Geometrik Hisoblagich (Doira Yuzasi)',
        description: 'const PI = 3.14159; va const radius = 10; o\'zgaruvchilarini yarating. Doira yuzasini hisoblang (S = PI * r * r) va konsolga "Radius 10 bo\'lgan doira yuzasi: 314.159 ga teng" shaklida chiqaring.',
        requirements: [
          'PI va radius const o\'zgaruvchilari orqali berilsin',
          'Yuza formulasi to\'g\'ri hisoblansin',
          'Natija chiroyli matn bilan konsolga uzatilsin'
        ],
        starterCode: 'const PI = 3.14159;\nconst radius = 10;\n// Yuzani hisoblang va console.log qiling',
        rubric: [
          'To\'g\'ri formula (40 ball)',
          'const tamoyillari (30 ball)',
          'Konsol chiqishi (30 ball)'
        ],
        evaluationCriteria: {
          requiredKeywords: ['const PI', 'radius', 'console.log'],
          minCharacters: 40,
          guidance: 'PI va radius o\'zgaruvchilarini yarating va formulani hisoblang.'
        },
        xpReward: 50
      },
      {
        id: 'hw-fe-2-task-3',
        type: 'practice',
        typeLabel: 'Mustaqil Amaliyot',
        title: '3-Vazifa: Valyuta Konvertori',
        description: 'AQSh Dollarini O\'zbekiston So\'miga konvertatsiya qiluvchi tizim yozing. 100 USD ning so\'mdagi qiymatini hisoblab chiqaring.',
        requirements: [
          'const exchangeRate = 12850; belgilansin',
          'const usdAmount = 100; berilsin',
          'totalUzs hisoblansin va konsolga formatlangan holda chiqarilsin'
        ],
        starterCode: '// Valyuta konvertori kodini shu yerda yozing',
        rubric: [
          'O\'zgaruvchilar to\'g\'ri e\'loni (30 ball)',
          'Ko\'paytirish amali (30 ball)',
          'Tushunarli konsol xabari (40 ball)'
        ],
        evaluationCriteria: {
          requiredKeywords: ['exchangeRate', 'usdAmount', 'console.log'],
          minCharacters: 50,
          guidance: 'exchangeRate va usdAmount o\'zgaruvchilaridan foydalaning.'
        },
        xpReward: 50
      },
      {
        id: 'hw-fe-2-task-4',
        type: 'real_world',
        typeLabel: 'Real Hayot Vazifasi',
        title: '4-Vazifa: Internet-Do\'kon Savatchasi va Chek Hisobi',
        description: 'Haqiqiy e-tijorat tizimi kabi savatchadagi 3 xil mahsulotning (telefon, quloqchin, g\'ilof) narxlarini saqlang, ularga 12% QQS solig\'i va 20,000 so\'m yetkazib berish narxini qo\'shib, to\'liq to\'lov chekini konsolga jadval yoki hisobot ko\'rinishida chiqaring.',
        requirements: [
          'Mahsulot narxlari const larda belgilansin',
          'Yetkazib berish xarajati va soliq hisoblansin',
          'Umumiy yakuniy to\'lov aniq chiqarilsin'
        ],
        starterCode: '// Savatcha hisob-kitob kodi\nconst phonePrice = 3000000;\nconst headphonePrice = 450000;\nconst casePrice = 80000;\nconst shipping = 20000;\n',
        rubric: [
          'Barcha komponentlar hisobga olinganligi (40 ball)',
          'Matematik aniqlik (30 ball)',
          'Real hayotga mos hisobot (30 ball)'
        ],
        evaluationCriteria: {
          requiredKeywords: ['phonePrice', 'shipping', 'console.log'],
          minCharacters: 80,
          guidance: 'phonePrice, headphonePrice, shipping o\'zgaruvchilarini hisobga oling.'
        },
        xpReward: 75
      },
      {
        id: 'hw-fe-2-task-5',
        type: 'mini_project',
        typeLabel: 'Kichik Loyiha',
        title: '5-Vazifa: "Shaxsiy Talaba Guvohnomasi" Generator',
        description: 'Talabaning barcha o\'quv parametrlarini (Universitet nomi, Talaba ID raqami, Yo\'nalishi, Bosqichi, O\'rtacha bahosi - GPA) xotirada saqlovchi va konsolga professional formatlangan guvohnoma ko\'rinishida chiqaruvchi to\'liq mini-loyiha yozing.',
        requirements: [
          'Obyekt yoki kamida 6 ta o\'zgaruvchidan foydalanilsin',
          'Chiqarishda ramkalar yoki chiroyli ajratuvchi chiziqlar (===) ishlatilsin',
          'GPA ga qarab talaba stipendiya oladimi yoki yo\'qligi (isEligible) mantiqan hisoblansin'
        ],
        starterCode: '// "MYTECH ACADEMY" Talaba Guvohnomasi Generator\n',
        rubric: [
          'Loyiha arxitekturasi va tozaligi (40 ball)',
          'Mantiqiy shartlar va hisoblar (30 ball)',
          'Vizual formatlash (30 ball)'
        ],
        evaluationCriteria: {
          requiredKeywords: ['const', 'console.log', 'MYTECH'],
          minCharacters: 100,
          guidance: 'MYTECH so\'zi, talaba parametrlari va formatlangan konsol chiqarishi kiritilsin.'
        },
        xpReward: 100
      }
    ],
    theoryMarkdown: `
### 1. JavaScript O'zgaruvchilari Nima?

Dasturlashda barcha amallar xotirada saqlanadigan ma'lumotlar bilan bajariladi. O'zgaruvchi — bu kompyuter RAM xotirasidagi ma'lumotni ushlab turuvchi konteynerdir.

### 2. const vs let farqi:
- **\`const\`**: Bir marta qiymat berilgach, uni boshqa qiymatga o'zgartirib bo'lmaydi. Eng xavfsiz va tavsiya etilgan usul.
- **\`let\`**: Qiymati keyinchalik o'zgarishi mumkin bo'lgan o'zgaruvchilar uchun ishlatiladi (masalan: hisoblagichlar, ballar).
`,
    codeSnippet: {
      language: 'javascript',
      code: `const age = 15;
console.log(age);`,
      explanation: 'O\'zgarmas age o\'zgaruvchisi e\'lon qilindi va qiymati 15 konsolga chiqarildi.'
    },
    exercise: {
      id: 'ex-fe-02',
      title: 'O\'zgaruvchilar bilan Amallar',
      type: 'html-css-js',
      instruction: 'const orqali "speed" o\'zgaruvchisiga 60 qiymatini bering va console.log(speed) qiling.',
      initialCode: `// Ushbu yerga kodingizni yozing`,
      solutionCode: `const speed = 60;\nconsole.log(speed);`,
      hint: 'const speed = 60; va console.log(speed); yozing.'
    },
    quiz: [
      {
        id: 'q-fe-02-1',
        question: 'Qaysi kalit so\'z bilan yaratilgan o\'zgaruvchi qiymatini qayta o\'zgartirib bo\'lmaydi?',
        options: ['let', 'var', 'const', 'function'],
        correctIndex: 2,
        explanation: 'const (constant) o\'zgarmas bo\'lib, unga yangi qiymat tayinlash taqiqlanadi.'
      },
      {
        id: 'q-fe-02-2',
        question: 'const age = 15; qatoridagi "=" belgisi nima vazifani bajaradi?',
        options: [
          'Ikki qiymatning tengligini tekshiradi',
          'O\'ngdagi qiymatni chapdagi o\'zgaruvchiga tayinlaydi (yuklaydi)',
          'Matematik ayirish amalini bajaradi',
          'O\'zgaruvchini o\'chiradi'
        ],
        correctIndex: 1,
        explanation: 'Dasturlashda bitta "=" tayinlash operatori hisoblanadi, u 15 sonini age ga joylaydi.'
      }
    ],
    miniProject: {
      title: 'Interaktiv Valyuta Konvertori',
      description: 'O\'zgaruvchilar yordamida AQSh Dollarini ($) O\'zbekiston So\'miga (UZS) aylantiruvchi kichik hisoblagich yozing.',
      requirements: [
        'Valyuta kursi (exchangeRate) o\'zgaruvchisini const qilib belgilang (masalan: 12800)',
        'Konvertatsiya qilinadigan dollar miqdorini (usdAmount) kiriting',
        'Natijaviy so\'m miqdorini hisoblab, "100 USD = 1,280,000 UZS" ko\'rinishida konsolga chiqaring'
      ],
      stepByStepGuide: [
        '1-qadam: const exchangeRate = 12800; ni e\'lon qiling.',
        '2-qadam: const usdAmount = 100; ni yozing.',
        '3-qadam: const uzsResult = usdAmount * exchangeRate; orqali hisoblang.',
        '4-qadam: console.log() orqali chiroyli formatda chiqaring.'
      ]
    },
    criteriaToProceed: [
      'const va let o\'rtasidagi farqni aniq bilish',
      'Xotirada ma\'lumotlar qanday saqlanishini tushunish',
      'Mashqlarni mustaqil bajarib, konsolda natijani ko\'rish'
    ],
    resources: [
      {
        title: 'MDN Web Docs: JavaScript Grammar and Types',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types',
        type: 'doc',
        description: 'Rasmiy Mozilla JavaScript o\'zgaruvchilar qo\'llanmasi'
      }
    ]
  }
];
