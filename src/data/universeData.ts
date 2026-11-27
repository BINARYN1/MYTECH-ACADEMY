// ============================================================================
// MYTECH ACADEMY — 10 LEARNING WORLDS CURRICULUM & 3D UNIVERSE DATA
// Fully interactive worlds, 3D waypoints, live validation & progression
// ============================================================================

import { LearningWorld, LearningWorldId } from '../types/universe';

export const LEARNING_WORLDS: Record<LearningWorldId, LearningWorld> = {
  // --------------------------------------------------------------------------
  // 1. HTML WORLD — WEB GENESIS CITADEL
  // --------------------------------------------------------------------------
  html: {
    id: 'html',
    name: 'Web Genesis Citadel',
    titleUz: 'HTML5 Dunyosi — Veb Poydevori Qasri',
    tagline: 'Internet arxitekturasining asosi va semantik poydevor',
    category: 'Veb Poydevori',
    description: 'Barcha kiber-tizimlar va veb-saytlar HTML semantik skeletidan boshlanadi. Qasr minoralarini qayta tiklang va veb me\'mori unvoniga erishing.',
    accentColor: '#E44D26',
    emissiveColor: '#F16529',
    galaxyCoords: [-4.5, 0.5, 1.2],
    unlockedLevel: 1,
    shape: 'citadel',
    sectors: [
      {
        id: 'html-s1-skeleton',
        title: 'Document Foundation',
        titleUz: '1-Sektor: Hujjat Poydevori',
        subtitle: 'Boshlang\'ich HTML5 standarti va skeleti',
        type: 'lesson',
        coordinates: [-2, 0.4, -1],
        description: 'Veb-sahifaning poydevori bo\'lgan <!DOCTYPE html>, <html>, <head> va <body> teglarini to\'g\'ri joylashtiring.',
        xpReward: 60,
        lessonId: 'html-01',
        language: 'html',
        starterCode: `<!-- 1-TOPSHIRIQ: HTML5 Boshlang'ich Skeletini tuzing -->
<!DOCTYPE html>
<html lang="uz">
  <head>
    <title>Mening Birinchi Sahifam</title>
  </head>
  <body>
    <!-- <body> ichiga birinchi sarlavha yozing -->
    <h1>Salom, MYTECH Universe!</h1>
  </body>
</html>`,
        objective: 'HTML5 standart skeletini yaratish va uning ichiga birinchi sarlavhani kiritish.',
        theorySummary: 'Har bir veb-sahifa <!DOCTYPE html> bilan boshlanadi. <html> butun sahifani o\'z ichiga oladi, <head> sahifa metama\'lumotlarini, <body> esa ekranda ko\'rinadigan tarkibni saqlaydi.',
        hints: [
          '<body> tegining ichida kamida bitta <h1> tegi bo\'lishi kerak.',
          '<title> tegi esa <head> ichida joylashadi.'
        ],
        validationRules: [
          {
            id: 'has-doctype',
            label: '<!DOCTYPE html> e\'loni mavjudligi',
            check: (code) => /<!DOCTYPE\s+html>/i.test(code),
            errorMessage: 'Sahifa boshida <!DOCTYPE html> e\'lon qilinishi shart.'
          },
          {
            id: 'has-body',
            label: '<body> tegi mavjudligi',
            check: (code) => /<body[\s\S]*<\/body>/i.test(code),
            errorMessage: '<body> va </body> teglari to\'g\'ri yopilishi kerak.'
          },
          {
            id: 'has-h1',
            label: '<h1> bosh sarlavha kiritilgani',
            check: (code) => /<h1[\s\S]*<\/h1>/i.test(code),
            errorMessage: '<body> ichida <h1>...</h1> sarlavhasini yozing.'
          }
        ]
      },
      {
        id: 'html-s2-headings',
        title: 'Typography Monolith',
        titleUz: '2-Sektor: Matn va Ierarxiya Monoliti',
        subtitle: 'Sarlavhalar (h1-h6) va matn xatboshilari (<p>)',
        type: 'challenge',
        coordinates: [-0.8, 1.1, -0.2],
        description: 'Shahar xabarlar tizimi uchun to\'g\'ri vizual ierarxiyada sarlavha va matn qismlarini yarating.',
        xpReward: 80,
        requiredNodeId: 'html-s1-skeleton',
        lessonId: 'html-06',
        language: 'html',
        starterCode: `<!-- 2-TOPSHIRIQ: Sarlavhalar va Xatboshilar -->
<main>
  <!-- 1. Asosiy nomni h1 da yozing -->
  
  <!-- 2. Bo'lim nomini h2 da yozing -->

  <!-- 3. Mazmunni p tegi ichida yozing -->

</main>`,
        objective: 'Ierarxiya qoidasiga ko\'ra bitta <h1>, kamida bitta <h2> va kamida bitta <p> matnini shakllantirish.',
        theorySummary: 'Qidiruv tizimlari (SEO) va insonlar sahifani tushunishi uchun <h1> eng muhim mavzu, <h2> bo\'limlar uchun, <p> esa oddiy matnlar uchun ishlatiladi.',
        hints: [
          '<h1>Shahar Yangiliklari</h1> kabi asosiy nom kiriting.',
          'Keyin <h2>Kiber-Xavfsizlik</h2> va <p>Tizimlar barqaror ishlamoqda.</p> ni qo\'shing.'
        ],
        validationRules: [
          {
            id: 'has-h1',
            label: 'Asosiy <h1> sarlavha',
            check: (code) => /<h1[^>]*>.+<\/h1>/i.test(code),
            errorMessage: '<h1> tegi ichida matn yozilishi kerak.'
          },
          {
            id: 'has-h2',
            label: 'Bo\'lim <h2> sarlavhasi',
            check: (code) => /<h2[^>]*>.+<\/h2>/i.test(code),
            errorMessage: 'Kamida bitta <h2> bo\'lim sarlavhasini kiriting.'
          },
          {
            id: 'has-paragraph',
            label: 'Matn xatboshisi (<p>)',
            check: (code) => /<p[^>]*>.+<\/p>/i.test(code),
            errorMessage: '<p> tegi orqali xatboshi matnini kiriting.'
          }
        ]
      },
      {
        id: 'html-s3-semantic',
        title: 'Semantic Sanctuary',
        titleUz: '3-Sektor: Semantik Arxitektura Maskani',
        subtitle: 'header, nav, main, section, footer teglari',
        type: 'challenge',
        coordinates: [0.6, 1.8, 0.4],
        description: 'Sahifani <header>, <nav>, <section> va <footer> kabi ma\'noli semantik bloklar yordamida loyihalashtiring.',
        xpReward: 100,
        requiredNodeId: 'html-s2-headings',
        lessonId: 'html-28',
        language: 'html',
        starterCode: `<!-- 3-TOPSHIRIQ: Semantik HTML Maketi -->
<header>
  <h1>MYTECH Citadel</h1>
  <nav>
    <a href="#home">Bosh sahifa</a>
    <a href="#about">Biz haqimizda</a>
  </nav>
</header>

<main>
  <!-- <section> oching va uning ichiga h2 va p yozing -->
  
</main>

<footer>
  <p>&copy; 2026 MYTECH ACADEMY</p>
</footer>`,
        objective: 'Zamonaviy semantik HTML teglarini to\'g\'ri tuzish.',
        theorySummary: 'Semantik HTML teglari brauzerlarga, ovozli o\'quvchilarga (screen readers) va Google qidiruv botlariga sahifa tuzilmasini aniq tushunish imkonini beradi.',
        hints: [
          '<main> ichiga <section><h2>Bo\'lim</h2><p>Matn</p></section> blokini kiriting.'
        ],
        validationRules: [
          {
            id: 'has-header-nav',
            label: '<header> va <nav> mavjudligi',
            check: (code) => /<header[\s\S]*<nav[\s\S]*<\/nav>[\s\S]*<\/header>/i.test(code),
            errorMessage: '<header> ichida <nav> menyusi saqlanishi kerak.'
          },
          {
            id: 'has-section',
            label: '<main> ichidagi <section> bloki',
            check: (code) => /<main[\s\S]*<section[\s\S]*<\/section>[\s\S]*<\/main>/i.test(code),
            errorMessage: '<main> ichida <section> bo\'limi ochilishi shart.'
          },
          {
            id: 'has-footer',
            label: '<footer> tegi mavjudligi',
            check: (code) => /<footer[\s\S]*<\/footer>/i.test(code),
            errorMessage: 'Sahifa oxirida <footer> bo\'lishi shart.'
          }
        ]
      },
      {
        id: 'html-s4-media',
        title: 'Media & Hyperlink Nexus',
        titleUz: '4-Sektor: Media va Havolalar Tuguni',
        subtitle: '<img> va <a> teglari, alt atributi',
        type: 'checkpoint',
        coordinates: [1.8, 1.2, -0.6],
        description: 'Web sahifaga rasm joylashtiring va tashqi manzilga ulanuvchi xavfsiz havolalarni sozlang.',
        xpReward: 90,
        requiredNodeId: 'html-s3-semantic',
        lessonId: 'html-26',
        language: 'html',
        starterCode: `<!-- 4-TOPSHIRIQ: Rasm va Havola qo'shish -->
<section>
  <h2>Kiber-Portfel Rasm Galereyasi</h2>
  
  <!-- 1. <img> tegi orqali rasm joylang (src va alt bo'lishi shart) -->
  
  <!-- 2. <a> tegi orqali havola bering (href va target="_blank") -->

</section>`,
        objective: 'Rasmlarni alt matni bilan va havolalarni xavfsiz target atributlari bilan integratsiya qilish.',
        theorySummary: '<img> tegi juftsiz (void) teg hisoblanadi. alt atributi rasm yuklanmaganda yoki imkoniyati cheklanganlar uchun zarur.',
        hints: [
          '<img src="https://picsum.photos/400" alt="Texnologiya rasmi" />',
          '<a href="https://mytech.uz" target="_blank">Batafsil</a>'
        ],
        validationRules: [
          {
            id: 'has-img-alt',
            label: '<img> tegi va alt atributi',
            check: (code) => /<img\s+[^>]*src=["'][^"']+["'][^>]*alt=["'][^"']+["'][^>]*>/i.test(code) || /<img\s+[^>]*alt=["'][^"']+["'][^>]*src=["'][^"']+["'][^>]*>/i.test(code),
            errorMessage: '<img> tegida ham "src", ham "alt" atributi to\'liq bo\'lishi kerak.'
          },
          {
            id: 'has-link-blank',
            label: '<a> tegi va target="_blank"',
            check: (code) => /<a\s+[^>]*href=["'][^"']+["'][^>]*target=["']_blank["'][^>]*>/i.test(code) || /<a\s+[^>]*target=["']_blank["'][^>]*href=["'][^"']+["'][^>]*>/i.test(code),
            errorMessage: '<a> tegi "href" va target="_blank" atributlariga ega bo\'lishi kerak.'
          }
        ]
      },
      {
        id: 'html-s5-forms',
        title: 'Input & Control Terminal',
        titleUz: '5-Sektor: Shakllar va Boshqaruv Markazi',
        subtitle: '<form>, <input>, <label>, <button>',
        type: 'challenge',
        coordinates: [2.5, 0.5, 0.8],
        description: 'Foydalanuvchi ma\'lumotlarini kiritish uchun interaktiv ariza formasi va tugmasini barpo eting.',
        xpReward: 120,
        requiredNodeId: 'html-s4-media',
        language: 'html',
        starterCode: `<!-- 5-TOPSHIRIQ: Foydalanuvchi Ro'yxat Shakli -->
<form action="/submit" method="POST">
  <!-- 1. Ism kiritish uchun label va text input -->

  <!-- 2. Email kiritish uchun label va email input -->

  <!-- 3. Jo'natish tugmasi (type="submit") -->

</form>`,
        objective: 'To\'liq funksional HTML formasi, tegishli label va submit tugmasini yaratish.',
        theorySummary: '<form> ma\'lumotlarni serverga yuborish konteyneridir. Har bir <input> o\'zining <label> yorlig\'iga ega bo\'lishi a11y (accessibility) uchun majburiydir.',
        hints: [
          '<label for="name">Ism:</label><input type="text" id="name" required />',
          '<input type="email" id="email" required />',
          '<button type="submit">Tasdiqlash</button>'
        ],
        validationRules: [
          {
            id: 'has-form',
            label: '<form> mavjudligi',
            check: (code) => /<form[\s\S]*<\/form>/i.test(code),
            errorMessage: '<form> va </form> teglari bo\'lishi shart.'
          },
          {
            id: 'has-inputs',
            label: 'Text va Email kiritish maydonlari',
            check: (code) => /<input[^>]*type=["']text["']/i.test(code) && /<input[^>]*type=["']email["']/i.test(code),
            errorMessage: 'Ham type="text", ham type="email" inputlari bo\'lishi kerak.'
          },
          {
            id: 'has-submit-button',
            label: 'Submit tugmasi',
            check: (code) => /<button[^>]*type=["']submit["'][^>]*>[\s\S]*<\/button>/i.test(code) || /<input[^>]*type=["']submit["'][^>]*>/i.test(code),
            errorMessage: 'Formada type="submit" bo\'lgan tugma bo\'lishi shart.'
          }
        ]
      },
      {
        id: 'html-s6-boss-project',
        title: 'Genesis Reactor Boss Project',
        titleUz: '6-Sektor: Kiber-Reaktor Bosh Boshqarmasi (Boss)',
        subtitle: 'HTML5 to\'liq sintez loyihasi',
        type: 'boss',
        coordinates: [0, 2.6, 0],
        description: 'HTML Dunyosining cho\'qqisi! O\'rgangan barcha teglaringizni birlashtirib, Code City markaziy reaktorini ishga tushiruvchi to\'liq portal yarating.',
        xpReward: 250,
        requiredNodeId: 'html-s5-forms',
        language: 'html',
        starterCode: `<!DOCTYPE html>
<html lang="uz">
<head>
  <title>Code City Reaktor Nazorati</title>
</head>
<body>
  <!-- Kiber-Reaktor Portalini to'liq semantik tarzda quring:
    1. <header> (h1 va nav bilan)
    2. <main> (<section> va <img> bilan)
    3. <form> (boshqaruv parolini kiritish va submit tugmasi bilan)
    4. <footer> (mualliflik huquqi bilan)
  -->

</body>
</html>`,
        objective: 'HTML World ning yakuniy Boss Loyihasi: Barcha semantik va interaktiv elementlarni bitta sahifaga mujassam etish.',
        theorySummary: 'Ushbu loyihani yakunlaganingizdan so\'ng, siz HTML World ni to\'liq fath etib, CSS Metropolis Dunyosiga yo\'l ochasiz.',
        hints: [
          '<header><h1>Reaktor</h1><nav><a href="#run">Ishga tushirish</a></nav></header>',
          '<main><section><h2>Holat</h2><img src="reactor.jpg" alt="Reaktor" /><form><button type="submit">Yoqish</button></form></section></main>',
          '<footer><p>MYTECH 2026</p></footer>'
        ],
        validationRules: [
          {
            id: 'boss-structure',
            label: 'To\'liq semantik bloklar (header, main, footer)',
            check: (code) => /<header[\s\S]*<\/header>/i.test(code) && /<main[\s\S]*<\/main>/i.test(code) && /<footer[\s\S]*<\/footer>/i.test(code),
            errorMessage: '<header>, <main> va <footer> bloklari birgalikda bo\'lishi shart.'
          },
          {
            id: 'boss-interactive',
            label: 'Form va rasm integratsiyasi',
            check: (code) => /<img\s+[^>]*>/i.test(code) && /<form[\s\S]*<button[\s\S]*<\/form>/i.test(code),
            errorMessage: 'Reaktor sahifasida <img> va <form> tugmasi mavjud bo\'lishi kerak.'
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 2. CSS WORLD — NEON GRID METROPOLIS
  // --------------------------------------------------------------------------
  css: {
    id: 'css',
    name: 'Neon Grid Metropolis',
    titleUz: 'CSS3 Dunyosi — Neon Tarmoq Megapolisi',
    tagline: 'Vizual estetika, kiber-uslublar va moslashuvchan maketlar',
    category: 'Vizual Estetika',
    description: 'Ranglar, neon soyalar, CSS Grid va Flexbox yordamida shaharga hayot bag\'ishlang.',
    accentColor: '#264DE4',
    emissiveColor: '#2965F1',
    galaxyCoords: [-2.8, 1.8, 2.5],
    unlockedLevel: 1,
    shape: 'torus',
    sectors: [
      {
        id: 'css-s1-selectors',
        title: 'Selector Core',
        titleUz: '1-Sektor: Selektorlar va Ranglar',
        subtitle: 'Class, ID va CSS rang xossalari',
        type: 'lesson',
        coordinates: [-1.5, 0.5, 0],
        description: 'Elementlarga class berish va ularni CSS orqali bezash.',
        xpReward: 70,
        language: 'css',
        starterCode: `/* 1-TOPSHIRIQ: Klass va ID orqali bezash */
.neon-box {
  background-color: #0d1527;
  color: #38bdf8;
  padding: 20px;
  border: 1px solid #38bdf8;
}`,
        objective: 'CSS selektorlarini qo\'llab, neon uslubidagi kartani shakllantirish.',
        theorySummary: 'Class selektorlari (.nom) bir nechta elementga, ID (#nom) esa bitta noyob elementga qo\'llanadi.',
        hints: ['padding va border xossalarini to\'g\'ri bering.'],
        validationRules: [
          {
            id: 'has-class-color',
            label: 'color va background xossalari',
            check: (code) => /color\s*:/i.test(code) && /background/i.test(code),
            errorMessage: 'Matn rangi (color) va orqa fon (background) belgilanishi shart.'
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 3. JAVASCRIPT WORLD — NEURAL LOGIC CORE
  // --------------------------------------------------------------------------
  javascript: {
    id: 'javascript',
    name: 'Neural Logic Core',
    titleUz: 'JavaScript Dunyosi — Neyron Mantiq Markazi',
    tagline: 'Dinamik o\'zgarishlar, DOM manipulyatsiyasi va asinxron oqim',
    category: 'Mantiq va Interaktivlik',
    description: 'Veb sahifaga jon kirituvchi dasturlash tili. O\'zgaruvchilar, funksiyalar va asinxron so\'rovlar.',
    accentColor: '#F7DF1E',
    emissiveColor: '#E5C700',
    galaxyCoords: [-0.5, 2.8, 0.8],
    unlockedLevel: 2,
    shape: 'octahedron',
    sectors: [
      {
        id: 'js-s1-variables',
        title: 'Logic Gateway',
        titleUz: '1-Sektor: Mantiq Darvozasi',
        subtitle: 'const, let va funksiyalar',
        type: 'lesson',
        coordinates: [-1, 0, 0],
        description: 'O\'zgaruvchilar va hisoblash funksiyasini yozing.',
        xpReward: 80,
        language: 'javascript',
        starterCode: `// 1-TOPSHIRIQ: Quvvat hisoblovchi funksiya yozing
function calculatePower(current, voltage) {
  return current * voltage;
}

console.log(calculatePower(5, 220));`,
        objective: 'Matematik hisoblovchi toza funksiya tuzish.',
        theorySummary: 'JavaScript da funksiyalar kiruvchi parametrlarni qabul qilib, hisoblangan natijani qaytaradi.',
        hints: ['return operatoridan foydalaning.'],
        validationRules: [
          {
            id: 'has-func',
            label: 'calculatePower funksiyasi',
            check: (code) => /function\s+calculatePower/i.test(code) || /calculatePower\s*=\s*\(/i.test(code),
            errorMessage: 'calculatePower funksiyasini e\'lon qiling.'
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 4. REACT WORLD — COMPONENT NEXUS
  // --------------------------------------------------------------------------
  react: {
    id: 'react',
    name: 'Component Nexus',
    titleUz: 'React Dunyosi — Komponentlar Tuguni',
    tagline: 'Qayta ishlatiluvchi UI, useState, useEffect va Virtual DOM',
    category: 'Frontend Freymvork',
    description: 'Zamonaviy interfeyslarni komponentlar orqali yaratish markazi.',
    accentColor: '#61DAFB',
    emissiveColor: '#00B4D8',
    galaxyCoords: [1.8, 2.2, 1.5],
    unlockedLevel: 2,
    shape: 'icosahedron',
    sectors: [
      {
        id: 'react-s1-component',
        title: 'First Component Spire',
        titleUz: '1-Sektor: Birinchi Komponent',
        subtitle: 'Props va JSX sintaksisi',
        type: 'lesson',
        coordinates: [0, 0, 0],
        description: 'React funksional komponentini yarating.',
        xpReward: 90,
        language: 'javascript',
        starterCode: `function StatusBadge({ status }) {
  return <div className="badge">{status}</div>;
}`,
        objective: 'Props qabul qiluvchi funksional komponent yozish.',
        theorySummary: 'React komponentlari JSX qaytaruvchi mustaqil JavaScript funksiyalaridir.',
        hints: ['Props larni qavs ichida qabul qiling.'],
        validationRules: [
          {
            id: 'has-react-func',
            label: 'Komponent e\'loni',
            check: (code) => /function\s+StatusBadge/i.test(code) || /StatusBadge\s*=/i.test(code),
            errorMessage: 'StatusBadge komponentini e\'lon qiling.'
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 5. PYTHON WORLD — PYODIDE HIGHLANDS
  // --------------------------------------------------------------------------
  python: {
    id: 'python',
    name: 'Pyodide Highlands',
    titleUz: 'Python Dunyosi — Algoritm Cho\'qqisi',
    tagline: 'Sun\'iy intellekt, ma\'lumotlar tahlili va sodda sintaksis',
    category: 'Umumiy Til va AI',
    description: 'Brauzer ichidagi haqiqiy CPython WebAssembly orqali algoritmlarni mashq qiling.',
    accentColor: '#3776AB',
    emissiveColor: '#FFD43B',
    galaxyCoords: [3.8, 1.2, -0.5],
    unlockedLevel: 1,
    shape: 'citadel',
    sectors: [
      {
        id: 'py-s1-intro',
        title: 'Interpreter Peak',
        titleUz: '1-Sektor: Interpretator Cho\'qqisi',
        subtitle: 'print(), o\'zgaruvchilar va f-string',
        type: 'lesson',
        coordinates: [0, 0, 0],
        description: 'Python da o\'zgaruvchilarni e\'lon qiling va f-string orqali natija chiqaring.',
        xpReward: 75,
        lessonId: 'py-intro-01',
        language: 'python',
        starterCode: `# 1-TOPSHIRIQ: Python F-String
nom = "MYTECH Universe"
daraja = 1

# Quyida f-string orqali chop eting:
print(f"Xush kelibsiz: {nom}, Hozirgi darajangiz: {daraja}")`,
        objective: 'Haqiqiy CPython interpretatorida f-string yordamida ma\'lumot chop etish.',
        theorySummary: 'Python da f"..." satrlari o\'zgaruvchilarni to\'g\'ridan-to\'g\'ri matn ichiga joylash imkonini beradi.',
        hints: ['print(f"...") formatidan foydalaning.'],
        validationRules: [
          {
            id: 'has-py-print',
            label: 'print() funksiyasi',
            check: (code) => /print\s*\(f?["'].*["']\)/i.test(code),
            errorMessage: 'print() orqali matnni chiqaring.'
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 6. BACKEND WORLD — SUBTERRANEAN SERVER VAULT
  // --------------------------------------------------------------------------
  backend: {
    id: 'backend',
    name: 'Subterranean Vault',
    titleUz: 'Backend Dunyosi — Server va Baza Arxivi',
    tagline: 'REST API, ma\'lumotlar bazasi, RLS va autentifikatsiya',
    category: 'Server & Database',
    description: 'Foydalanuvchi ma\'lumotlarini xavfsiz saqlovchi va API so\'rovlarini boshqaruvchi server markazi.',
    accentColor: '#10B981',
    emissiveColor: '#059669',
    galaxyCoords: [4.2, -1.0, 1.8],
    unlockedLevel: 2,
    shape: 'dodecahedron',
    sectors: [
      {
        id: 'be-s1-api',
        title: 'API Gateway Chamber',
        titleUz: '1-Sektor: API Shlyuz Palatasi',
        subtitle: 'JSON va HTTP Status kodlari',
        type: 'lesson',
        coordinates: [0, 0, 0],
        description: 'REST API endpointi uchun JSON javobini shakllantiring.',
        xpReward: 85,
        language: 'javascript',
        starterCode: `const response = {
  status: 200,
  message: "Tizim muvaffaqiyatli ulandi",
  data: { uptime: "99.9%" }
};`,
        objective: 'Standart REST API JSON strukturasi.',
        theorySummary: '200 OK — muvaffaqiyatli so\'rov, 401 — ruxsatsiz, 500 — server xatosi.',
        hints: ['JSON obyektini to\'g\'ri yozing.'],
        validationRules: [
          {
            id: 'has-status-200',
            label: 'Status 200 javobi',
            check: (code) => /status:\s*200/.test(code),
            errorMessage: 'status: 200 bo\'lishi kerak.'
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 7. AI WORLD — QUANTUM ARCHON CITADEL
  // --------------------------------------------------------------------------
  ai: {
    id: 'ai',
    name: 'Quantum Archon Citadel',
    titleUz: 'Sun\'iy Intellekt Dunyosi — Kvant Saroyi',
    tagline: 'Katta modellar, prompt muhandisligi va neyron to‘rlar',
    category: 'Sun\'iy Intellekt',
    description: 'Gemini, GPT va Claude modellarini boshqarish, kiber-xarakterlar va avtonom agentlar.',
    accentColor: '#A855F7',
    emissiveColor: '#9333EA',
    galaxyCoords: [2.5, -2.5, 0.4],
    unlockedLevel: 3,
    shape: 'octahedron',
    sectors: [
      {
        id: 'ai-s1-prompting',
        title: 'Prompt Synthesizer',
        titleUz: '1-Sektor: Prompt Muhandisligi Sintezi',
        subtitle: 'System Prompt, Role, Guardrails',
        type: 'lesson',
        coordinates: [0, 0, 0],
        description: 'AI modeliga qat\'iy xavfsizlik va o\'qituvchilik rolining tizim ko\'rsatmasini bering.',
        xpReward: 110,
        language: 'javascript',
        starterCode: `const systemInstruction = {
  role: "Senior IT Ustoz",
  language: "uz",
  rule: "O'quvchiga tayyor kodni tashlama, savollar orqali yo'naltir"
};`,
        objective: 'Sokratik metod bo\'yicha mukammal AI tizim ko\'rsatmasini tuzish.',
        theorySummary: 'System prompt modelning o\'zini qanday tutishini va qanday chegaralarda javob berishini belgilaydi.',
        hints: ['role va rule xossalarini kiriting.'],
        validationRules: [
          {
            id: 'has-role',
            label: 'Role xossasi',
            check: (code) => /role\s*:/i.test(code),
            errorMessage: 'role xossasi kiritilishi shart.'
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 8. ROBOTICS WORLD — MECHATRONICS ARCHIPELAGO
  // --------------------------------------------------------------------------
  robotics: {
    id: 'robotics',
    name: 'Mechatronics Archipelago',
    titleUz: 'Robototexnika Dunyosi — Mexatronika Oroldoshi',
    tagline: 'Arduino, ESP32, datchiklar, motorlar va simulyatsiya',
    category: 'Hardware & Embedded',
    description: 'Haqiqiy mikrokontrollerlar kodi, pinlar sozlanishi va apparat boshqaruvi.',
    accentColor: '#14B8A6',
    emissiveColor: '#0D9488',
    galaxyCoords: [-0.5, -3.2, 1.2],
    unlockedLevel: 1,
    shape: 'torus',
    sectors: [
      {
        id: 'rob-s1-blink',
        title: 'Photon Spark Station',
        titleUz: '1-Sektor: LED Chiroq va Pinlar',
        subtitle: 'pinMode, digitalWrite va delay',
        type: 'lesson',
        coordinates: [0, 0, 0],
        description: 'Arduino da LED chiroqni 1 soniya yonib, 1 soniya o\'chirish kodini yozing.',
        xpReward: 80,
        lessonId: 'rob-01',
        language: 'cpp',
        starterCode: `void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(1000);
  digitalWrite(13, LOW);
  delay(1000);
}`,
        objective: 'Mikrokontroller poydevori: Pinlarni sozlash va davriy boshqarish.',
        theorySummary: 'pinMode(pin, OUTPUT) signal chiqarishga tayyorlaydi. digitalWrite(pin, HIGH) 5V kuchlanish beradi.',
        hints: ['pinMode va digitalWrite buyruqlarini tekshiring.'],
        validationRules: [
          {
            id: 'has-pinmode',
            label: 'pinMode sozlanishi',
            check: (code) => /pinMode\s*\(\s*13\s*,\s*OUTPUT\s*\)/i.test(code),
            errorMessage: 'pinMode(13, OUTPUT); qatori bo\'lishi shart.'
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 9. CYBER TECHNOLOGY WORLD — KIBER-QALQON FORTRESS
  // --------------------------------------------------------------------------
  cyber: {
    id: 'cyber',
    name: 'Cyber Sentinel Fortress',
    titleUz: 'Kiber-Xavfsizlik Dunyosi — Qalqon Qal\'asi',
    tagline: 'Kriptografiya, tarmoq xavfsizligi, SQL Injection va XSS himoyasi',
    category: 'Axborot Xavfsizligi',
    description: 'Zaifliklarni aniqlash, parollarni xesh-lash va tizimlarni himoya qilish.',
    accentColor: '#EF4444',
    emissiveColor: '#DC2626',
    galaxyCoords: [-3.2, -2.4, -1.5],
    unlockedLevel: 2,
    shape: 'octahedron',
    sectors: [
      {
        id: 'cyber-s1-hash',
        title: 'Cryptographic Gate',
        titleUz: '1-Sektor: Kriptografik Darvoza',
        subtitle: 'SHA-256 xeshlash va tuz (Salt)',
        type: 'lesson',
        coordinates: [0, 0, 0],
        description: 'Ochiq matnli parollarni bazaga saqlamaslik qoidasini tatbiq eting.',
        xpReward: 90,
        language: 'javascript',
        starterCode: `// Parolni xavfsiz xeshlash tamoyili
const securityRule = {
  plainTextPasswordAllowed: false,
  hashAlgorithm: "bcrypt_or_argon2",
  saltRounds: 12
};`,
        objective: 'Kiber-xavfsizlik tamoyillari: Parollarni hech qachon ochiq saqlamaslik.',
        theorySummary: 'Xesh funksiyalari bir tomonlama matematik o\'zgartirish bo\'lib, uni teskarisiga qaytarib bo\'lmaydi.',
        hints: ['plainTextPasswordAllowed: false bo\'lishi shart.'],
        validationRules: [
          {
            id: 'has-no-plaintext',
            label: 'Ochiq parollarni taqiqlash',
            check: (code) => /plainTextPasswordAllowed\s*:\s*false/i.test(code),
            errorMessage: 'plainTextPasswordAllowed: false bo\'lishi kerak.'
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 10. GAME DEVELOPMENT WORLD — COSMIC ENGINE HORIZON
  // --------------------------------------------------------------------------
  gamedev: {
    id: 'gamedev',
    name: 'Cosmic Engine Horizon',
    titleUz: 'O\'yin Dasturlash Dunyosi — Kosmik Dvigatel',
    tagline: 'Fizika, 3D koordinatalar, render sikli va to\'qnashuvlar',
    category: 'O\'yin Texnologiyalari',
    description: 'Three.js, WebGL va Canvas yordamida interaktiv o\'yin olamlarini yaratish.',
    accentColor: '#EC4899',
    emissiveColor: '#DB2777',
    galaxyCoords: [-4.2, -0.2, -2.5],
    unlockedLevel: 3,
    shape: 'sphere',
    sectors: [
      {
        id: 'game-s1-loop',
        title: 'Game Loop Generator',
        titleUz: '1-Sektor: O\'yin Sikli Reaktori',
        subtitle: 'requestAnimationFrame va vaqt delta (dt)',
        type: 'lesson',
        coordinates: [0, 0, 0],
        description: 'Haqiqiy 60 kadr/soniya (FPS) o\'yin siklini ishga tushiring.',
        xpReward: 100,
        language: 'javascript',
        starterCode: `function gameLoop(timestamp) {
  // 1. Ob'ektlar holatini yangilash (update)
  // 2. Sahroga qayta chizish (render)
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);`,
        objective: 'Kadrlar yangilanishini uzluksiz boshqaruvchi game loop yaratish.',
        theorySummary: 'requestAnimationFrame brauzer ekran yangilanish chastotasiga (60Hz / 120Hz) mos ravishda ishlaydi.',
        hints: ['requestAnimationFrame chaqiruvini tekshiring.'],
        validationRules: [
          {
            id: 'has-raf',
            label: 'requestAnimationFrame mavjudligi',
            check: (code) => /requestAnimationFrame/i.test(code),
            errorMessage: 'requestAnimationFrame funksiyasi chaqirilishi shart.'
          }
        ]
      }
    ]
  }
};

export const UNIVERSE_WORLDS_LIST: LearningWorld[] = Object.values(LEARNING_WORLDS);
