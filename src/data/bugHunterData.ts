// ============================================================================
// MYTECH ACADEMY — BUG HUNTER ARENA DATA & REAL TEST SUITES
// 7 Bug Categories: HTML, CSS, JavaScript, React, TypeScript, Python, API
// 4 Difficulty Tiers: Beginner, Intermediate, Advanced, Expert
// ============================================================================

export type BugCategory = 
  | 'html' 
  | 'css' 
  | 'javascript' 
  | 'react' 
  | 'typescript' 
  | 'python' 
  | 'api';

export type BugDifficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface BugTestCase {
  id: string;
  label: string;
  validate: (code: string) => boolean;
  failureReason: string;
}

export interface BugChallenge {
  id: string;
  titleUz: string;
  category: BugCategory;
  difficulty: BugDifficulty;
  timeLimitSeconds: number;
  bugDescription: string;
  expectedBehavior: string;
  brokenCode: string;
  hints: string[];
  testCases: BugTestCase[];
  xpReward: number;
  isCustomAdmin?: boolean;
}

export const BUG_HUNTER_CHALLENGES: BugChallenge[] = [
  // --------------------------------------------------------------------------
  // 1. HTML BUGS
  // --------------------------------------------------------------------------
  {
    id: 'bug-html-1',
    titleUz: 'Buzilgan Semantik Havola va Rasm Tegi',
    category: 'html',
    difficulty: 'beginner',
    timeLimitSeconds: 180,
    bugDescription: 'Rasm ekranda yuklanmayapti, alt matni yo\'q va havola noto\'g\'ri yopilgan.',
    expectedBehavior: '<img> tegi to\'g\'ri src va alt atributlariga ega bo\'lishi, <a> tegi esa matnni to\'g\'ri o\'rab yopilishi kerak.',
    brokenCode: `<!-- XATOLI KOD: Rasmni va havolani to'g'irlang -->
<div class="card">
  <img href="https://example.com/logo.png">
  <a href="https://mytech.uz">MYTECH Sayti
</div>`,
    hints: [
      '<img> tegi `href` emas, `src` atributi orqali rasm manzilini oladi.',
      'Accessibility uchun `alt="Logo"` atributini kiritish shart.',
      '<a> tegi ochilgach, matndan so\'ng </a> orqali yopilishi kerak.'
    ],
    testCases: [
      {
        id: 'tc-h1',
        label: '<img> da src atributi to\'g\'ri yozilgani',
        validate: (code) => /<img[^>]+src=["']https:\/\/example\.com\/logo\.png["']/i.test(code),
        failureReason: '<img> tegida `src="https://example.com/logo.png"` bo\'lishi shart.'
      },
      {
        id: 'tc-h2',
        label: '<img> da alt matni mavjudligi',
        validate: (code) => /<img[^>]+alt=["'][^"']+["']/i.test(code),
        failureReason: '<img> ga tavsiflovchi alt="..." atributini qo\'shing.'
      },
      {
        id: 'tc-h3',
        label: '<a> tegi to\'g\'ri yopilganligi',
        validate: (code) => /<a\s+href=[^>]+>[\s\S]*<\/a>/i.test(code),
        failureReason: '<a> tegini yopuvchi </a> tegini unutmang.'
      }
    ],
    xpReward: 60
  },

  // --------------------------------------------------------------------------
  // 2. CSS LAYOUT BUGS
  // --------------------------------------------------------------------------
  {
    id: 'bug-css-1',
    titleUz: 'Flexbox Markazlashtirish va Qatnov Xatosi',
    category: 'css',
    difficulty: 'beginner',
    timeLimitSeconds: 180,
    bugDescription: 'Elementlar konteyner markaziga tushmayapti va ekrandan chiqib ketmoqda.',
    expectedBehavior: 'Konteyner display: flex orqali ikkala o\'q bo\'yicha ham markazlashtirilishi va flex-wrap: wrap qo\'llanilishi lozim.',
    brokenCode: `/* XATOLI CSS: Markazlashtirishni to'g'irlang */
.container {
  display: block;
  align-items: center;
  justify-content: center;
  flex-wrap: nowrap;
}`,
    hints: [
      '`align-items` va `justify-content` faqat `display: flex` yoki `grid` bilan ishlaydi.',
      'Elementlar sig\'may qolganda keyingi qatorga o\'tishi uchun `flex-wrap: wrap` zarur.'
    ],
    testCases: [
      {
        id: 'tc-c1',
        label: 'display: flex sozlanganligi',
        validate: (code) => /display\s*:\s*flex/i.test(code),
        failureReason: '.container uchun `display: flex;` yozilishi shart.'
      },
      {
        id: 'tc-c2',
        label: 'flex-wrap: wrap kiritilganligi',
        validate: (code) => /flex-wrap\s*:\s*wrap/i.test(code),
        failureReason: 'Elementlar ekrandan toshib ketmasligi uchun `flex-wrap: wrap;` qiling.'
      }
    ],
    xpReward: 70
  },

  // --------------------------------------------------------------------------
  // 3. JAVASCRIPT LOGIC BUGS
  // --------------------------------------------------------------------------
  {
    id: 'bug-js-1',
    titleUz: 'Massivdagi Juft Sonlar Filtrlashidagi Xatolik',
    category: 'javascript',
    difficulty: 'intermediate',
    timeLimitSeconds: 240,
    bugDescription: 'Funksiya toq sonlarni qaytarmoqda va massivni nojo\'ya o\'zgartirmoqda (mutation).',
    expectedBehavior: '`getEvenNumbers(arr)` faqat juft sonlardan iborat yangi massiv qaytarishi lozim.',
    brokenCode: `function getEvenNumbers(arr) {
  // XATOLIK: Toq sonlar qolmoqda va 0 hisobga olinmagan
  return arr.filter(n => n % 2 === 1);
}`,
    hints: [
      'Juft sonni aniqlash uchun `n % 2 === 0` sharti tekshiriladi.',
      'Manfiy sonlarni ham to\'g\'ri tekshirish uchun `Math.abs(n) % 2 === 0` tavsiya etiladi.'
    ],
    testCases: [
      {
        id: 'tc-j1',
        label: 'Juft sonlarni to\'g\'ri aniqlash (n % 2 === 0)',
        validate: (code) => {
          try {
            const fn = new Function(`${code}; return getEvenNumbers;`)();
            const res = fn([1, 2, 3, 4, 5, 6]);
            return JSON.stringify(res) === JSON.stringify([2, 4, 6]);
          } catch {
            return false;
          }
        },
        failureReason: 'getEvenNumbers([1,2,3,4,5,6]) natijasi [2,4,6] bo\'lishi shart.'
      },
      {
        id: 'tc-j2',
        label: '0 va manfiy juft sonlar bilan ishlashi',
        validate: (code) => {
          try {
            const fn = new Function(`${code}; return getEvenNumbers;`)();
            const res = fn([-4, -3, 0, 7]);
            return JSON.stringify(res) === JSON.stringify([-4, 0]);
          } catch {
            return false;
          }
        },
        failureReason: 'getEvenNumbers([-4, -3, 0, 7]) natijasi [-4, 0] bo\'lishi kerak.'
      }
    ],
    xpReward: 90
  },

  // --------------------------------------------------------------------------
  // 4. REACT COMPONENT BUGS
  // --------------------------------------------------------------------------
  {
    id: 'bug-react-1',
    titleUz: 'React Hisoblagich: Cheksiz Re-render va State Mutatsiyasi',
    category: 'react',
    difficulty: 'advanced',
    timeLimitSeconds: 300,
    bugDescription: 'useEffect ichida dependencies ko\'rsatilmaganligi sababli cheksiz loop yuzaga kelmoqda, shuningdek state to\'g\'ridan-to\'g\'ri o\'zgartirilgan.',
    expectedBehavior: 'useEffect faqat komponent yuklanganda bir marta ishlashi yoki to\'g\'ri deps bo\'lishi va setCount(prev => prev + 1) ishlatilishi kerak.',
    brokenCode: `import React, { useState, useEffect } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);

  // XATOLIK: Cheksiz re-render chaqirmoqda
  useEffect(() => {
    setCount(count + 1);
  });

  return <div>Sanoq: {count}</div>;
}`,
    hints: [
      '`useEffect` ikkinchi parametri sifatida dependency massivini (masalan, `[]`) kiritish shart.',
      'Avvalgi qiymatga bog\'liq yangilanishda `setCount(prev => prev + 1)` funksional formasi xavfsizroq.'
    ],
    testCases: [
      {
        id: 'tc-r1',
        label: 'useEffect da dependency massivi mavjudligi',
        validate: (code) => /useEffect\s*\(\s*\(\s*\)\s*=>[\s\S]*,\s*\[[^\]]*\]\s*\)/.test(code),
        failureReason: 'useEffect chaqiruviga ikkinchi argument sifatida dependency massivi `[...]` berilishi shart.'
      },
      {
        id: 'tc-r2',
        label: 'Cheksiz loop xavfi bartaraf etilganligi',
        validate: (code) => !/useEffect\s*\(\s*\(\s*\)\s*=>\s*\{\s*setCount\([^)]+\);\s*\}\s*\)/.test(code),
        failureReason: 'Dependencies ko\'rsatilmagan useEffect ichida to\'g\'ridan-to\'g\'ri setState chaqirish taqiqlanadi.'
      }
    ],
    xpReward: 120
  },

  // --------------------------------------------------------------------------
  // 5. TYPESCRIPT TYPE BUGS
  // --------------------------------------------------------------------------
  {
    id: 'bug-ts-1',
    titleUz: 'Null/Undefined Xavfi va Type Narrowing',
    category: 'typescript',
    difficulty: 'advanced',
    timeLimitSeconds: 240,
    bugDescription: 'Foydalanuvchi profile null bo\'lishi mumkin, lekin kod tekshirmasdan to\'g\'ridan-to\'g\'ri murojaat qilmoqda.',
    expectedBehavior: '`getUserDisplayName(user)` funksiyasi null yoki undefined kelsa "Mehmon" qaytarishi, aks holda user.name ni berishi kerak.',
    brokenCode: `interface UserProfile {
  name: string;
  email?: string;
}

function getUserDisplayName(user: UserProfile | null | undefined): string {
  // XATOLIK: user null bo'lsa xatolik yuz beradi
  return user.name;
}`,
    hints: [
      'Optional chaining `user?.name` yoki ternary tekshiruv `user ? user.name : "Mehmon"` dan foydalaning.',
      'Nullish coalescing `?? "Mehmon"` orqali bo\'sh qiymatni almashtiring.'
    ],
    testCases: [
      {
        id: 'tc-ts1',
        label: 'Optional chaining yoki guard mavjudligi',
        validate: (code) => /user\?\.name|if\s*\(!user\)|user\s*\?\s*user\.name/i.test(code),
        failureReason: 'user null yoki undefined bo\'lishini tekshirish uchun `user?.name` yoki `if (!user)` ishlating.'
      },
      {
        id: 'tc-ts2',
        label: 'Null bo\'lganda fallback qaytarilishi',
        validate: (code) => /["']Mehmon["']|\?\?\s*["'][^"']+["']/i.test(code),
        failureReason: 'User mavjud bo\'lmaganda qaytariladigan matn ("Mehmon") kiritilishi shart.'
      }
    ],
    xpReward: 100
  },

  // --------------------------------------------------------------------------
  // 6. PYTHON LOGIC BUGS
  // --------------------------------------------------------------------------
  {
    id: 'bug-py-1',
    titleUz: 'Mutable Default Argument Xatosi',
    category: 'python',
    difficulty: 'advanced',
    timeLimitSeconds: 240,
    bugDescription: 'Funksiya argumentida `items=[]` yozilgani sababli barcha chaqiruvlarda bitta ro\'yxat qayta ishlatilmoqda.',
    expectedBehavior: 'Standart qiymat `items=None` bo\'lishi va funksiya ichida `if items is None: items = []` qilinishi kerak.',
    brokenCode: `# XATOLIK: O'zgaruvchan (mutable) default argument
def add_item(item, items=[]):
    items.append(item)
    return items`,
    hints: [
      'Python da standart argument sifatida `None` dan foydalanish tavsiya etiladi.',
      'Funksiya tanasida `if items is None: items = []` deb yangi ro\'yxat yarating.'
    ],
    testCases: [
      {
        id: 'tc-p1',
        label: 'items=None standart qiymati',
        validate: (code) => /def\s+add_item\s*\([^,]+,\s*items\s*=\s*None\s*\)/i.test(code),
        failureReason: 'Funksiya parametri `items=None` qilib belgilanishi shart.'
      },
      {
        id: 'tc-p2',
        label: 'None tekshiruvi va yangi ro\'yxat yaratilishi',
        validate: (code) => /if\s+items\s+is\s+None\s*:\s*items\s*=\s*\[\]/i.test(code),
        failureReason: '`if items is None: items = []` orqali yangi ro\'yxat ajratilishi lozim.'
      }
    ],
    xpReward: 110
  },

  // --------------------------------------------------------------------------
  // 7. API INTEGRATION BUGS
  // --------------------------------------------------------------------------
  {
    id: 'bug-api-1',
    titleUz: 'Fetch API: Resurs Javobini Kutish va Xatolikni Ushlash',
    category: 'api',
    difficulty: 'expert',
    timeLimitSeconds: 300,
    bugDescription: 'res.json() da await unutilgan, response.ok tekshirilmagan va try/catch yo\'q.',
    expectedBehavior: 'async/await orqali to\'liq kutish, !response.ok bo\'lsa xato tashlash va try/catch orqali xavfsiz qaytarish.',
    brokenCode: `async function fetchUserData(userId) {
  // XATOLIK: res.ok tekshirilmagan va await res.json() yo'q
  const response = await fetch('/api/user/' + userId);
  const data = response.json();
  return data;
}`,
    hints: [
      '`response.json()` Promise qaytaradi, shuning uchun `await response.json()` yozilishi shart.',
      'Serverdan 404 yoki 500 kelsa xatolikni aniqlash uchun `if (!response.ok)` tekshiring.'
    ],
    testCases: [
      {
        id: 'tc-a1',
        label: 'await response.json() qo\'llanilgani',
        validate: (code) => /await\s+response\.json\(\)/i.test(code),
        failureReason: '`response.json()` oldidan `await` yozilishi shart.'
      },
      {
        id: 'tc-a2',
        label: 'response.ok tekshiruvi mavjudligi',
        validate: (code) => /if\s*\(!response\.ok\)|response\.ok/i.test(code),
        failureReason: 'HTTP xatolarini ushlash uchun `if (!response.ok)` shartini qo\'shing.'
      }
    ],
    xpReward: 130
  }
];

const CUSTOM_BUG_CHALLENGES_KEY = 'mytech_custom_bug_challenges_v1';

export class BugHunterService {
  public static getAllChallenges(): BugChallenge[] {
    try {
      const raw = localStorage.getItem(CUSTOM_BUG_CHALLENGES_KEY);
      if (raw) {
        const custom = JSON.parse(raw);
        if (Array.isArray(custom)) {
          return [...BUG_HUNTER_CHALLENGES, ...custom];
        }
      }
    } catch (_) {}
    return BUG_HUNTER_CHALLENGES;
  }

  public static addCustomChallenge(challenge: Omit<BugChallenge, 'id'>): BugChallenge {
    const newChallenge: BugChallenge = {
      ...challenge,
      id: `custom-bug-${Date.now()}`,
      isCustomAdmin: true
    };

    try {
      const existing = this.getCustomChallenges();
      const updated = [newChallenge, ...existing];
      localStorage.setItem(CUSTOM_BUG_CHALLENGES_KEY, JSON.stringify(updated));
    } catch (_) {}

    return newChallenge;
  }

  public static getCustomChallenges(): BugChallenge[] {
    try {
      const raw = localStorage.getItem(CUSTOM_BUG_CHALLENGES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
}
