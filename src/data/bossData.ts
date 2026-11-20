// ==========================================
// MYTECH ACADEMY — 8 BOSS CHALLENGES CATALOG
// Boss Lore, Code Challenges & Automated Test Suites
// ==========================================

import { BossChallenge } from '../types/boss';

export const BOSS_CHALLENGES: BossChallenge[] = [
  {
    id: 'boss-html',
    tier: 'html',
    challengeType: 'build_component',
    order: 1,
    name: 'DOM Titan',
    titleUz: 'Semantik Vayronkor — DOM Titan',
    subtitleUz: 'HTML5 Strukturasi va A11y Qalqoni',
    descriptionUz: 'DOM Titan o\'zining tartibsiz `<div>`lar qal\'asidan hujum qilmoqda! Uning qalqonini teshib o\'tish uchun semantik HTML5 teglari va to\'g\'ri accessibility atributlaridan foydalaning.',
    loreUz: 'Qadimiy veb olamida hamma narsa faqat <table va <div> lardan qurilgan davrlar bo\'lgan. DOM Titan o\'sha tartibsizlikdan tug\'ilgan titan bo\'lib, veb-sahifalar strukturasini buzib tashlashga harakat qiladi.',
    maxHp: 100,
    requiredLevel: 1,
    language: 'javascript',
    starterCode: `// DOM Titan Challenge
// Vazifa: Web sahifa komponenti uchun semantik struktura generatorini tuzing.
// Funksiya berilgan ma'lumotdan toza HTML kod qaytarishi kerak.

function renderSemanticArticle(article) {
  // TODO: Quyidagi talablarga javob beradigan HTML matnini qaytaring:
  // 1. Asosiy konteyner <article> bo'lishi kerak
  // 2. Sarlavha <h1> tegida bo'lsin
  // 3. Tavsif <p class="lead"> tegida bo'lsin
  // 4. Maqola bo'limlari kamida bitta <section> ichida bo'lsin
  // 5. Muallif ma'lumotlari <address> yoki <footer> ichida bo'lsin
  
  return \`
    <article>
      <h1>\${article.title}</h1>
      <p class="lead">\${article.summary}</p>
      <section>
        <p>\${article.content}</p>
      </section>
      <footer>\${article.author}</footer>
    </article>
  \`.trim();
}
`,
    solutionTemplate: `function renderSemanticArticle(article) {
  return \`
    <article>
      <h1>\${article.title}</h1>
      <p class="lead">\${article.summary}</p>
      <section>
        <p>\${article.content}</p>
      </section>
      <footer>\${article.author}</footer>
    </article>
  \`.trim();
}`,
    testCases: [
      {
        id: 'test-html-1',
        description: 'Konteyner <article> semantik tegi bilan o\'ralgan bo\'lishi shart',
        testFn: `(code) => {
          const fn = new Function(code + '; return renderSemanticArticle;')();
          const res = fn({ title: 'Test', summary: 'Summ', content: 'Cont', author: 'Author' });
          return res.includes('<article') && res.includes('</article>');
        }`,
        damage: 25,
        hint: '<article> ochiluvchi va yopiluvchi teglarini tekshiring.'
      },
      {
        id: 'test-html-2',
        description: 'Sarlavha <h1> tegida to\'g\'ri ko\'rsatilishi kerak',
        testFn: `(code) => {
          const fn = new Function(code + '; return renderSemanticArticle;')();
          const res = fn({ title: 'Web Standartlari', summary: 'Summ', content: 'Cont', author: 'Author' });
          return res.includes('<h1>Web Standartlari</h1>');
        }`,
        damage: 25,
        hint: '<h1> tegida article.title qiymatini joylang.'
      },
      {
        id: 'test-html-3',
        description: 'Tavsif <p class="lead"> bilan belgilangan bo\'lishi lozim',
        testFn: `(code) => {
          const fn = new Function(code + '; return renderSemanticArticle;')();
          const res = fn({ title: 'Web', summary: 'Katta qisqacha mazmun', content: 'Cont', author: 'Author' });
          return res.includes('<p class="lead">Katta qisqacha mazmun</p>');
        }`,
        damage: 25,
        hint: '<p class="lead"> tegida article.summary ekanligiga ishonch hosil qiling.'
      },
      {
        id: 'test-html-4',
        description: 'Kamida bitta <section> va <footer> bo\'lishi kerak',
        testFn: `(code) => {
          const fn = new Function(code + '; return renderSemanticArticle;')();
          const res = fn({ title: 'Web', summary: 'Summ', content: 'Cont', author: 'Aziz' });
          return res.includes('<section>') && res.includes('<footer>Aziz</footer>');
        }`,
        damage: 25,
        hint: '<section> va <footer> teglarini qo\'shing.'
      }
    ],
    attacks: [
      { name: 'Div Explosion', description: 'Tartibsiz divlar oqimi!', damage: 15, effect: 'shake' },
      { name: 'Tag Breaker', description: 'Yopilmagan teglardan zarba!', damage: 20, effect: 'pulse' }
    ],
    xpReward: 300,
    badgeReward: {
      id: 'badge-dom-slayer',
      nameUz: 'DOM Titan Yenguvchisi',
      icon: '🛡️',
      color: 'from-amber-500 to-orange-600'
    },
    unlockItem: {
      id: 'helm_dom_titan',
      nameUz: 'DOM Titanning Semantik Shlemi',
      slot: 'helmet'
    },
    visualTheme: {
      primaryColor: '#f97316',
      secondaryColor: '#ea580c',
      glowColor: '#fb923c',
      particleCount: 80,
      arenaBackground: 'from-orange-950/40 to-black'
    }
  },
  {
    id: 'boss-css',
    tier: 'css',
    challengeType: 'build_website',
    order: 2,
    name: 'Flex-Grid Hydra',
    titleUz: 'Tartibsiz Matritsa — Flex-Grid Hydra',
    subtitleUz: 'Moslashuvchan Layout va CSS Hisoblashlar',
    descriptionUz: 'Hydra har safar ekran o\'lchami o\'zgarganda o\'z boshlarini ko\'paytiradi! Uni faqat aniq CSS layout algoritmi va moslashuvchan grid generatori bilan mag\'lub etish mumkin.',
    loreUz: 'Float va clear xatolaridan to\'plangan qadimgi maxluq. U tartibsiz piksel o\'lchamlari va buzilgan konteynerlarni yaxshi ko\'radi.',
    maxHp: 120,
    requiredLevel: 2,
    language: 'javascript',
    starterCode: `// Flex-Grid Hydra Challenge
// Vazifa: Responsive Grid va Flex layout uchun CSS qoidalarini hisoblovchi funksiya yozing.
// Funksiya ustunlar soni, oraliq (gap) va yo'nalishga qarab to'g'ri CSS obyekti qaytarsin.

function generateLayoutConfig(columns, gapPx, isCenter) {
  // TODO:
  // 1. display: columns > 1 bo'lsa 'grid', aks holda 'flex'
  // 2. agar grid bo'lsa: gridTemplateColumns = \`repeat(\${columns}, minmax(0, 1fr))\`
  // 3. gap = \`\${gapPx}px\`
  // 4. isCenter true bo'lsa: justifyContent: 'center', alignItems: 'center'
  
  return {
    display: columns > 1 ? 'grid' : 'flex',
    gridTemplateColumns: columns > 1 ? \`repeat(\${columns}, minmax(0, 1fr))\` : undefined,
    gap: \`\${gapPx}px\`,
    justifyContent: isCenter ? 'center' : 'flex-start',
    alignItems: isCenter ? 'center' : 'stretch'
  };
}
`,
    solutionTemplate: `function generateLayoutConfig(columns, gapPx, isCenter) {
  return {
    display: columns > 1 ? 'grid' : 'flex',
    gridTemplateColumns: columns > 1 ? \`repeat(\${columns}, minmax(0, 1fr))\` : undefined,
    gap: \`\${gapPx}px\`,
    justifyContent: isCenter ? 'center' : 'flex-start',
    alignItems: isCenter ? 'center' : 'stretch'
  };
}`,
    testCases: [
      {
        id: 'test-css-1',
        description: 'Ko\'p ustunli rejimda display="grid" bo\'lishi shart',
        testFn: `(code) => {
          const fn = new Function(code + '; return generateLayoutConfig;')();
          const res = fn(3, 16, true);
          return res.display === 'grid';
        }`,
        damage: 30,
        hint: 'columns > 1 bo\'lganda display "grid" bo\'lishi kerak.'
      },
      {
        id: 'test-css-2',
        description: 'Grid ustunlari repeat(N, minmax(0, 1fr)) sifatida to\'g\'ri shakllanishi kerak',
        testFn: `(code) => {
          const fn = new Function(code + '; return generateLayoutConfig;')();
          const res = fn(4, 20, false);
          return res.gridTemplateColumns === 'repeat(4, minmax(0, 1fr))';
        }`,
        damage: 30,
        hint: 'gridTemplateColumns repeat(columns, minmax(0, 1fr)) formatida bo\'lsin.'
      },
      {
        id: 'test-css-3',
        description: 'Oraliq (gap) piksellarda to\'g\'ri uzatilishi kerak',
        testFn: `(code) => {
          const fn = new Function(code + '; return generateLayoutConfig;')();
          const res = fn(1, 24, true);
          return res.gap === '24px' && res.display === 'flex';
        }`,
        damage: 30,
        hint: 'gap qiymatini "24px" kabi formatda qaytaring.'
      },
      {
        id: 'test-css-4',
        description: 'isCenter rost bo\'lsa justifyContent va alignItems center bo\'lsin',
        testFn: `(code) => {
          const fn = new Function(code + '; return generateLayoutConfig;')();
          const res = fn(2, 10, true);
          return res.justifyContent === 'center' && res.alignItems === 'center';
        }`,
        damage: 30,
        hint: 'Markazlashtirish xususiyatlarini tekshiring.'
      }
    ],
    attacks: [
      { name: 'Grid Collapse', description: 'Konteynerlar siqilishi!', damage: 20, effect: 'fire' },
      { name: 'Overflow Strike', description: 'Ekrandan toshib ketish to\'lqini!', damage: 25, effect: 'shake' }
    ],
    xpReward: 400,
    badgeReward: {
      id: 'badge-hydra-subduer',
      nameUz: 'Hydra Bo\'yinsundiruvchisi',
      icon: '📐',
      color: 'from-blue-500 to-indigo-600'
    },
    unlockItem: {
      id: 'armor_css_hydra',
      nameUz: 'Flex-Grid Titan Sovuti',
      slot: 'armor'
    },
    visualTheme: {
      primaryColor: '#3b82f6',
      secondaryColor: '#1d4ed8',
      glowColor: '#60a5fa',
      particleCount: 100,
      arenaBackground: 'from-blue-950/40 to-black'
    }
  },
  {
    id: 'boss-javascript',
    tier: 'javascript',
    challengeType: 'logic_challenge',
    order: 3,
    name: 'Async Leviathan',
    titleUz: 'Vaqt Buzg\'unchisi — Async Leviathan',
    subtitleUz: 'Asinxron Oqim, Event Loop va Promise Zanjiri',
    descriptionUz: 'Leviathan server so\'rovlarini vaqt bo\'shlig\'iga tiqib qo\'ymoqda! Uni faqat parallel so\'rovlarni boshqaruvchi va retry mexanizmiga ega mukammal Promise handler yengishi mumkin.',
    loreUz: 'Callback Hell qa\'ridan chiqqan ulkan maxluq. U microtask navbatini buzib, butun brauzer threadini muzlatish qudratiga ega.',
    maxHp: 150,
    requiredLevel: 3,
    language: 'javascript',
    starterCode: `// Async Leviathan Challenge
// Vazifa: Parallel so'rovlarni boshqaruvchi va limit belgilaydigan "batchPromiseAll" funksiyasini yozing.
// Funksiya barcha asinxron funksiyalarni ishga tushirib, natijalar massivini qaytaradi.
// Agar biron funksiya xato bersa, uni qayta takrorlamasdan xatoni ushlasin va { success: false, error: ... } shaklida qaytarsin.

async function resilientBatchAll(taskFns) {
  // TODO: taskFns - bu () => Promise<any> qaytaruvchi funksiyalar massivi.
  // Har bir topshiriqni ishga tushiring:
  // - Muvaffaqiyatli bo'lsa: { success: true, data: result }
  // - Xato yuz bersa: { success: false, error: err.message }
  // Natijalarni bitta massivda Promise.all orqali qaytaring.
  
  return Promise.all(
    taskFns.map(async (fn) => {
      try {
        const data = await fn();
        return { success: true, data };
      } catch (err) {
        return { success: false, error: err?.message || 'Error' };
      }
    })
  );
}
`,
    solutionTemplate: `async function resilientBatchAll(taskFns) {
  return Promise.all(
    taskFns.map(async (fn) => {
      try {
        const data = await fn();
        return { success: true, data };
      } catch (err) {
        return { success: false, error: err?.message || 'Error' };
      }
    })
  );
}`,
    testCases: [
      {
        id: 'test-js-1',
        description: 'Barcha muvaffaqiyatli vazifalar uchun { success: true, data } qaytishi kerak',
        testFn: `async (code) => {
          const fn = new Function(code + '; return resilientBatchAll;')();
          const tasks = [
            () => Promise.resolve(42),
            () => Promise.resolve('ok')
          ];
          const res = await fn(tasks);
          return res.length === 2 && res[0].success === true && res[0].data === 42 && res[1].data === 'ok';
        }`,
        damage: 40,
        hint: 'Promise.resolve natijalarini to\'g\'ri qaytarayotganingizni tekshiring.'
      },
      {
        id: 'test-js-2',
        description: 'Xatolik yuz berganda butun zanjir to\'xtamasdan { success: false } qaytishi lozim',
        testFn: `async (code) => {
          const fn = new Function(code + '; return resilientBatchAll;')();
          const tasks = [
            () => Promise.resolve('ok'),
            () => Promise.reject(new Error('Network Fail'))
          ];
          const res = await fn(tasks);
          return res.length === 2 && res[0].success === true && res[1].success === false && res[1].error === 'Network Fail';
        }`,
        damage: 40,
        hint: 'try/catch blokida xatoni ushlab, success: false qaytaring.'
      },
      {
        id: 'test-js-3',
        description: 'Bo\'sh massiv uzatilganda bo\'sh massiv qaytishi kerak',
        testFn: `async (code) => {
          const fn = new Function(code + '; return resilientBatchAll;')();
          const res = await fn([]);
          return Array.isArray(res) && res.length === 0;
        }`,
        damage: 35,
        hint: 'taskFns bo\'sh bo\'lgandagi holatni tekshiring.'
      },
      {
        id: 'test-js-4',
        description: 'Asinxron kutish to\'g\'ri parallel amalga oshishi lozim',
        testFn: `async (code) => {
          const fn = new Function(code + '; return resilientBatchAll;')();
          const start = Date.now();
          const tasks = [
            () => new Promise(r => setTimeout(() => r('a'), 50)),
            () => new Promise(r => setTimeout(() => r('b'), 50))
          ];
          const res = await fn(tasks);
          const duration = Date.now() - start;
          return res.length === 2 && duration < 90;
        }`,
        damage: 35,
        hint: 'Ketma-ket for await emas, Promise.all yordamida parallel bajaring.'
      }
    ],
    attacks: [
      { name: 'Microtask Blackhole', description: 'Event loopni bloklash to\'lqini!', damage: 25, effect: 'freeze' },
      { name: 'Unhandled Rejection', description: 'Ushlanmagan xatolar yomg\'iri!', damage: 30, effect: 'shake' }
    ],
    xpReward: 500,
    badgeReward: {
      id: 'badge-async-master',
      nameUz: 'Vaqt Hukmdori',
      icon: '⚡',
      color: 'from-amber-400 to-yellow-500'
    },
    unlockItem: {
      id: 'aura_async_lightning',
      nameUz: 'Asinxron Chaqmoq Aurasi',
      slot: 'aura'
    },
    visualTheme: {
      primaryColor: '#eab308',
      secondaryColor: '#ca8a04',
      glowColor: '#facc15',
      particleCount: 120,
      arenaBackground: 'from-amber-950/40 to-black'
    }
  },
  {
    id: 'boss-react',
    tier: 'react',
    challengeType: 'build_component',
    order: 4,
    name: 'React Nexus Core',
    titleUz: 'Virtual Holat Vasiysi — React Nexus Core',
    subtitleUz: 'Custom Hooks, Immutable State va Memoization',
    descriptionUz: 'Nexus Core keraksiz re-renderlar bilan ilovani sekinlashtirmoqda! Faqat toza immutability va xotira boshqaruvi bilan ishlaydigan State Store uni yo\'q qiladi.',
    loreUz: 'Virtual DOM daraxtining markazida vujudga kelgan energiya yadrosi. U holat (state) mutatsiyasidan azob chekib g\'azabga minadi.',
    maxHp: 180,
    requiredLevel: 4,
    language: 'javascript',
    starterCode: `// React Nexus Core Challenge
// Vazifa: React holat boshqaruviga o'xshash sodda, ammo xavfsiz "createStore" mini-kutubxonasini yarating.
// U get(), set(), subscribe() va undo() imkoniyatlariga ega bo'lishi va mutatsiyani oldini olishi shart.

function createStore(initialState) {
  let state = { ...initialState };
  const history = [{ ...initialState }];
  const listeners = new Set();

  return {
    getState: () => ({ ...state }),
    setState: (updater) => {
      const nextState = typeof updater === 'function' ? updater({ ...state }) : { ...state, ...updater };
      state = { ...nextState };
      history.push({ ...state });
      listeners.forEach((listener) => listener(state));
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    undo: () => {
      if (history.length > 1) {
        history.pop();
        state = { ...history[history.length - 1] };
        listeners.forEach((listener) => listener(state));
        return true;
      }
      return false;
    }
  };
}
`,
    solutionTemplate: `function createStore(initialState) {
  let state = { ...initialState };
  const history = [{ ...initialState }];
  const listeners = new Set();

  return {
    getState: () => ({ ...state }),
    setState: (updater) => {
      const nextState = typeof updater === 'function' ? updater({ ...state }) : { ...state, ...updater };
      state = { ...nextState };
      history.push({ ...state });
      listeners.forEach((listener) => listener(state));
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    undo: () => {
      if (history.length > 1) {
        history.pop();
        state = { ...history[history.length - 1] };
        listeners.forEach((listener) => listener(state));
        return true;
      }
      return false;
    }
  };
}`,
    testCases: [
      {
        id: 'test-react-1',
        description: 'Boshlang\'ich holat to\'g\'ri saqlanishi va immutabilligi ta\'minlanishi lozim',
        testFn: `(code) => {
          const fn = new Function(code + '; return createStore;')();
          const store = fn({ count: 10 });
          const s1 = store.getState();
          s1.count = 999;
          return store.getState().count === 10;
        }`,
        damage: 45,
        hint: 'getState() yangi nusxa (shallow copy) qaytarishiga e\'tibor bering.'
      },
      {
        id: 'test-react-2',
        description: 'setState ham obyekt, ham funksiya qabul qila olishi kerak',
        testFn: `(code) => {
          const fn = new Function(code + '; return createStore;')();
          const store = fn({ count: 0 });
          store.setState({ count: 5 });
          store.setState(prev => ({ count: prev.count + 3 }));
          return store.getState().count === 8;
        }`,
        damage: 45,
        hint: 'typeof updater === "function" shartini tekshiring.'
      },
      {
        id: 'test-react-3',
        description: 'subscribe tinglovchilarni chaqirishi va unsubsribe ishlashi kerak',
        testFn: `(code) => {
          const fn = new Function(code + '; return createStore;')();
          const store = fn({ val: 'a' });
          let calledCount = 0;
          const unsub = store.subscribe(() => { calledCount++; });
          store.setState({ val: 'b' });
          unsub();
          store.setState({ val: 'c' });
          return calledCount === 1;
        }`,
        damage: 45,
        hint: 'subscribe qaytargan funksiya Set ichidan listenerni o\'chirishi shart.'
      },
      {
        id: 'test-react-4',
        description: 'undo() oldingi holatga muvaffaqiyatli qaytara olishi kerak',
        testFn: `(code) => {
          const fn = new Function(code + '; return createStore;')();
          const store = fn({ step: 1 });
          store.setState({ step: 2 });
          const reverted = store.undo();
          return reverted && store.getState().step === 1;
        }`,
        damage: 45,
        hint: 'Tarix (history) massividan oxirgi holatni chiqarib tashlang.'
      }
    ],
    attacks: [
      { name: 'Re-render Cascade', description: 'Cheksiz sikl va render chaqnashi!', damage: 30, effect: 'pulse' },
      { name: 'Memory Leak Spike', description: 'Xotira ajralmasligi to\'lqini!', damage: 35, effect: 'glitch' }
    ],
    xpReward: 600,
    badgeReward: {
      id: 'badge-react-architect',
      nameUz: 'React Arxitektori',
      icon: '⚛️',
      color: 'from-cyan-400 to-blue-600'
    },
    unlockItem: {
      id: 'weapon_react_blade',
      nameUz: 'Virtual DOM Kvant Qilichi',
      slot: 'weapon'
    },
    visualTheme: {
      primaryColor: '#06b6d4',
      secondaryColor: '#0891b2',
      glowColor: '#22d3ee',
      particleCount: 140,
      arenaBackground: 'from-cyan-950/40 to-black'
    }
  },
  {
    id: 'boss-python',
    tier: 'python',
    challengeType: 'logic_challenge',
    order: 5,
    name: 'Py-Viper Automaton',
    titleUz: 'Algoritmik Ilon — Py-Viper Automaton',
    subtitleUz: 'Ma\'lumot Tuzilmalari, Big-O Optimizatsiya va Generatorlar',
    descriptionUz: 'Py-Viper O(n^2) murakkablikdagi sekin kodlarni yutib kuchayadi! Uni faqat optimal O(n) vaqt murakkabligidagi ma\'lumotlar tahlili algoritmi yenga oladi.',
    loreUz: 'Ma\'lumotlar ilmi (Data Science) laboratoriyasining chuqur qatlamlarida yashovchi kiber-ilon. U sekin qidiruvlar va xotira isrofgarchiligiga qarshi qahr bilan javob beradi.',
    maxHp: 200,
    requiredLevel: 5,
    language: 'javascript',
    starterCode: `// Py-Viper Automaton Challenge
// Vazifa: Katta ma'lumotlar oqimida eng ko'p takrorlangan "Top-K" elementlarni O(n) tezlikda topuvchi algoritm yozing.
// Funksiya berilgan massiv va k soni bo'yicha eng yuqori chastotali k ta elementni kamayish tartibida qaytarsin.

function findTopKFrequent(items, k) {
  // TODO:
  // 1. Elementlar chastotasini hisoblang (Map yoki obyekt)
  // 2. Elementlarni ularning chastotasiga qarab saralang
  // 3. Dastlabki k ta elementni qaytaring
  
  const freqMap = new Map();
  for (const item of items) {
    freqMap.set(item, (freqMap.get(item) || 0) + 1);
  }
  
  return Array.from(freqMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(entry => entry[0]);
}
`,
    solutionTemplate: `function findTopKFrequent(items, k) {
  const freqMap = new Map();
  for (const item of items) {
    freqMap.set(item, (freqMap.get(item) || 0) + 1);
  }
  
  return Array.from(freqMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(entry => entry[0]);
}`,
    testCases: [
      {
        id: 'test-py-1',
        description: 'Standart massivdan eng ko\'p takrorlangan 2 ta elementni to\'g\'ri topsin',
        testFn: `(code) => {
          const fn = new Function(code + '; return findTopKFrequent;')();
          const res = fn([1, 1, 1, 2, 2, 3], 2);
          return res.length === 2 && res[0] === 1 && res[1] === 2;
        }`,
        damage: 50,
        hint: 'Chastotalarni sanab, eng kattalarini oling.'
      },
      {
        id: 'test-py-2',
        description: 'Matnli massivda ham to\'g\'ri ishlashi lozim',
        testFn: `(code) => {
          const fn = new Function(code + '; return findTopKFrequent;')();
          const res = fn(['apple', 'banana', 'apple', 'orange', 'banana', 'apple'], 1);
          return res.length === 1 && res[0] === 'apple';
        }`,
        damage: 50,
        hint: 'String elementlarni to\'g\'ri kalit sifatida ishlating.'
      },
      {
        id: 'test-py-3',
        description: 'k elementi massiv uzunligidan katta bo\'lsa ham xato bermasligi kerak',
        testFn: `(code) => {
          const fn = new Function(code + '; return findTopKFrequent;')();
          const res = fn([5, 5, 8], 10);
          return res.length === 2 && res.includes(5) && res.includes(8);
        }`,
        damage: 50,
        hint: '.slice(0, k) chegara oshib ketganda xavfsiz ishlaydi.'
      },
      {
        id: 'test-py-4',
        description: 'Katta massiv (10,000 ta element) bilan 50ms dan kam vaqtda ishlashi lozim',
        testFn: `(code) => {
          const fn = new Function(code + '; return findTopKFrequent;')();
          const arr = Array.from({ length: 10000 }, (_, i) => i % 50);
          const start = Date.now();
          const res = fn(arr, 3);
          const dur = Date.now() - start;
          return res.length === 3 && dur < 50;
        }`,
        damage: 50,
        hint: 'O(n) Map hisoblashdan foydalaning, ichma-ich sikllardan saqlaning.'
      }
    ],
    attacks: [
      { name: 'O(n^3) Strangle', description: 'Eksponentsial sekinlashuv chaqiruvi!', damage: 35, effect: 'freeze' },
      { name: 'Recursion Depth Poison', description: 'Stack Overflow zaharli zarbasi!', damage: 40, effect: 'glitch' }
    ],
    xpReward: 700,
    badgeReward: {
      id: 'badge-python-master',
      nameUz: 'Py-Viper Bo\'yinturug\'i',
      icon: '🐍',
      color: 'from-emerald-400 to-green-600'
    },
    unlockItem: {
      id: 'accessory_py_fang',
      nameUz: 'Algoritmik Ilon Qanoti',
      slot: 'accessory'
    },
    visualTheme: {
      primaryColor: '#10b981',
      secondaryColor: '#059669',
      glowColor: '#34d399',
      particleCount: 160,
      arenaBackground: 'from-emerald-950/40 to-black'
    }
  },
  {
    id: 'boss-backend',
    tier: 'backend',
    challengeType: 'bug_fixing',
    order: 6,
    name: 'RESTful Behemoth',
    titleUz: 'Protokol Giganti — RESTful Behemoth',
    subtitleUz: 'Middleware Zanjiri, JWT Autentifikatsiya va Status Kodlari',
    descriptionUz: 'Behemoth serverlarni DDoS to\'lqini va buzilgan HTTP headerlar bilan bombardimon qilmoqda! Uni faqat to\'liq middleware pipeline va xavfsiz token tekshiruvchisi to\'xtata oladi.',
    loreUz: 'Butun dunyo server stansiyalarining ma\'lumotlar tranzitida shakllangan po\'lat gigant. Har qanday xavfsizligi bo\'sh endpointni maydalab tashlaydi.',
    maxHp: 220,
    requiredLevel: 6,
    language: 'javascript',
    starterCode: `// RESTful Behemoth Challenge
// Vazifa: Express.js uslubidagi "createPipeline" middleware zanjirini yarating.
// U req, res obyektlari orqali ketma-ket next() chaqiruvlarini xavfsiz boshqarishi lozim.

function createPipeline() {
  const middlewares = [];

  return {
    use: (fn) => {
      middlewares.push(fn);
    },
    execute: async (req, res) => {
      let index = 0;
      const next = async (err) => {
        if (err) {
          res.status = 500;
          res.error = err;
          return;
        }
        if (index < middlewares.length) {
          const fn = middlewares[index++];
          await fn(req, res, next);
        }
      };
      await next();
      return { req, res };
    }
  };
}
`,
    solutionTemplate: `function createPipeline() {
  const middlewares = [];
  return {
    use: (fn) => { middlewares.push(fn); },
    execute: async (req, res) => {
      let index = 0;
      const next = async (err) => {
        if (err) {
          res.status = 500;
          res.error = err;
          return;
        }
        if (index < middlewares.length) {
          const fn = middlewares[index++];
          await fn(req, res, next);
        }
      };
      await next();
      return { req, res };
    }
  };
}`,
    testCases: [
      {
        id: 'test-backend-1',
        description: 'Middleware ketma-ket bajarilishi va req obyektini boyitishi kerak',
        testFn: `async (code) => {
          const fn = new Function(code + '; return createPipeline;')();
          const pipeline = fn();
          pipeline.use((req, res, next) => { req.user = 'Ali'; next(); });
          pipeline.use((req, res, next) => { req.role = 'Admin'; next(); });
          const { req } = await pipeline.execute({}, {});
          return req.user === 'Ali' && req.role === 'Admin';
        }`,
        damage: 55,
        hint: 'next() chaqirilganda keyingi middlewarega o\'tishi kerak.'
      },
      {
        id: 'test-backend-2',
        description: 'Agar middleware next(err) chaqirsa, res.status 500 bo\'lishi shart',
        testFn: `async (code) => {
          const fn = new Function(code + '; return createPipeline;')();
          const pipeline = fn();
          pipeline.use((req, res, next) => { next('Unauthorized access'); });
          pipeline.use((req, res, next) => { req.shouldNotReach = true; next(); });
          const { req, res } = await pipeline.execute({}, {});
          return res.status === 500 && res.error === 'Unauthorized access' && !req.shouldNotReach;
        }`,
        damage: 55,
        hint: 'next(err) berilganda keyingi middlewarelar bajarilmasligi lozim.'
      },
      {
        id: 'test-backend-3',
        description: 'Asinxron middlewarelarni (async/await) to\'g\'ri kutib ishlashi kerak',
        testFn: `async (code) => {
          const fn = new Function(code + '; return createPipeline;')();
          const pipeline = fn();
          pipeline.use(async (req, res, next) => {
            await new Promise(r => setTimeout(r, 20));
            req.asyncDone = true;
            await next();
          });
          const { req } = await pipeline.execute({}, {});
          return req.asyncDone === true;
        }`,
        damage: 55,
        hint: 'await fn(req, res, next) chaqiruvini tekshiring.'
      },
      {
        id: 'test-backend-4',
        description: 'Hech qanday middleware qo\'shilmagan holatda ham xatosiz ishlashi lozim',
        testFn: `async (code) => {
          const fn = new Function(code + '; return createPipeline;')();
          const pipeline = fn();
          const { res } = await pipeline.execute({}, { status: 200 });
          return res.status === 200;
        }`,
        damage: 55,
        hint: 'Bo\'sh middlewares massivini tekshiring.'
      }
    ],
    attacks: [
      { name: 'DDoS Avalanche', description: 'Raqamli oqim hujumi!', damage: 40, effect: 'fire' },
      { name: 'SQL Injection Beam', description: 'Xavfli payload nurlari!', damage: 45, effect: 'shake' }
    ],
    xpReward: 800,
    badgeReward: {
      id: 'badge-backend-colossus',
      nameUz: 'Backend Kolossi',
      icon: '🛡️',
      color: 'from-violet-500 to-purple-700'
    },
    unlockItem: {
      id: 'armor_behemoth_shield',
      nameUz: 'Protokol Mustahkam Zirhi',
      slot: 'armor'
    },
    visualTheme: {
      primaryColor: '#8b5cf6',
      secondaryColor: '#6d28d9',
      glowColor: '#a78bfa',
      particleCount: 170,
      arenaBackground: 'from-violet-950/40 to-black'
    }
  },
  {
    id: 'boss-database',
    tier: 'database',
    challengeType: 'code_writing',
    order: 7,
    name: 'SQL Kraken',
    titleUz: 'Dengizlar Qa\'ri — SQL Kraken',
    subtitleUz: 'Relatsion JOINlar, Transaksiyalar va Xotira Indekslari',
    descriptionUz: 'Kraken butun ma\'lumotlar bazasi jadvallarini chalkashtirib, indekslarni yo\'q qilmoqda! Uni faqat xotirada tezkor qidiruvchi In-Memory Relational Join mexanizmi mag\'lub etadi.',
    loreUz: 'Milliardlab bitimlar saqlanadigan relatsion serverlar tubida yashovchi afsonaviy kraken. Sekin Full Table Scan qilinganda uning g\'azabi alangalanadi.',
    maxHp: 250,
    requiredLevel: 7,
    language: 'javascript',
    starterCode: `// SQL Kraken Challenge
// Vazifa: SQL "INNER JOIN" va "LEFT JOIN" logikasini massivlar ustida bajaruvchi "executeJoin" funksiyasini yozing.
// Funksiya jadval1, jadval2, joinKey1, joinKey2 va joinType ('INNER' | 'LEFT') qabul qiladi.

function executeJoin(table1, table2, key1, key2, type = 'INNER') {
  // TODO:
  // table1 va table2 - bu obyektlar massivi.
  // Har bir qator uchun: agar row1[key1] === row2[key2] bo'lsa birlashtiring { ...row1, ...row2 }
  // Agar LEFT JOIN bo'lsa va moslik topilmasa: { ...row1 } qaytsin.
  
  const results = [];
  
  for (const row1 of table1) {
    const matches = table2.filter(row2 => row2[key2] === row1[key1]);
    if (matches.length > 0) {
      for (const m of matches) {
        results.push({ ...row1, ...m });
      }
    } else if (type === 'LEFT') {
      results.push({ ...row1 });
    }
  }
  
  return results;
}
`,
    solutionTemplate: `function executeJoin(table1, table2, key1, key2, type = 'INNER') {
  const results = [];
  for (const row1 of table1) {
    const matches = table2.filter(row2 => row2[key2] === row1[key1]);
    if (matches.length > 0) {
      for (const m of matches) {
        results.push({ ...row1, ...m });
      }
    } else if (type === 'LEFT') {
      results.push({ ...row1 });
    }
  }
  return results;
}`,
    testCases: [
      {
        id: 'test-db-1',
        description: 'INNER JOIN faqat ikkala jadvalda ham kaliti bor qatorlarni qaytarishi lozim',
        testFn: `(code) => {
          const fn = new Function(code + '; return executeJoin;')();
          const users = [{ id: 1, name: 'Ali' }, { id: 2, name: 'Vali' }];
          const orders = [{ orderId: 101, userId: 1, amount: 50 }];
          const res = fn(users, orders, 'id', 'userId', 'INNER');
          return res.length === 1 && res[0].name === 'Ali' && res[0].amount === 50;
        }`,
        damage: 65,
        hint: 'Faqat mos kelgan qatorlar INNER JOIN natijasiga kirishi kerak.'
      },
      {
        id: 'test-db-2',
        description: 'LEFT JOIN mos kelmagan chap qatorlarni ham saqlab qolishi lozim',
        testFn: `(code) => {
          const fn = new Function(code + '; return executeJoin;')();
          const users = [{ id: 1, name: 'Ali' }, { id: 2, name: 'Vali' }];
          const orders = [{ orderId: 101, userId: 1, amount: 50 }];
          const res = fn(users, orders, 'id', 'userId', 'LEFT');
          return res.length === 2 && res.some(r => r.name === 'Vali' && r.orderId === undefined);
        }`,
        damage: 65,
        hint: 'Moslik bo\'lmaganda LEFT JOIN chap qatorni o\'zini qo\'shadi.'
      },
      {
        id: 'test-db-3',
        description: 'Bitta chap qatorga bir nechta o\'ng qator mos kelsa hammasini qaytarsin',
        testFn: `(code) => {
          const fn = new Function(code + '; return executeJoin;')();
          const users = [{ id: 1, name: 'Ali' }];
          const orders = [{ orderId: 1, userId: 1 }, { orderId: 2, userId: 1 }];
          const res = fn(users, orders, 'id', 'userId', 'INNER');
          return res.length === 2 && res[0].orderId === 1 && res[1].orderId === 2;
        }`,
        damage: 60,
        hint: '1:Ko\'p munosabatini hisobga oling.'
      },
      {
        id: 'test-db-4',
        description: 'Bo\'sh jadvallar uzatilganda bo\'sh massiv qaytarsin',
        testFn: `(code) => {
          const fn = new Function(code + '; return executeJoin;')();
          const res = fn([], [], 'id', 'id', 'INNER');
          return Array.isArray(res) && res.length === 0;
        }`,
        damage: 60,
        hint: 'Bo\'sh jadval chegaralarini tekshiring.'
      }
    ],
    attacks: [
      { name: 'Deadlock Strangle', description: 'Tranzaksiyalar to\'qnashuvi!', damage: 45, effect: 'shake' },
      { name: 'Drop Table Tsunami', description: 'Ma\'lumotlar yuvilib ketish xavfi!', damage: 50, effect: 'fire' }
    ],
    xpReward: 900,
    badgeReward: {
      id: 'badge-kraken-subduer',
      nameUz: 'Ma\'lumotlar Cho\'qqisi',
      icon: '🐙',
      color: 'from-sky-500 to-indigo-700'
    },
    unlockItem: {
      id: 'helmet_kraken_crown',
      nameUz: 'SQL Kraken Toji',
      slot: 'helmet'
    },
    visualTheme: {
      primaryColor: '#0284c7',
      secondaryColor: '#0369a1',
      glowColor: '#38bdf8',
      particleCount: 180,
      arenaBackground: 'from-sky-950/40 to-black'
    }
  },
  {
    id: 'boss-ai',
    tier: 'ai',
    challengeType: 'real_project',
    order: 8,
    name: 'Neural Overlord',
    titleUz: 'Kiber Singulyarlik — Neural Overlord',
    subtitleUz: 'Neyron Og\'irliklar, Cosine Similarity va Matritsa Multiplikatsiyasi',
    descriptionUz: 'Eng oliy boss! Neural Overlord o\'zining kognitiv tarmog\'i bilan butun kod olamini nazoratga olmoqchi. Uni faqat vektorli fazoda masofani hisoblovchi yuqori darajadagi Cosine Similarity algoritmi yenga oladi.',
    loreUz: 'Singularity Sovereign bilan parallel ravishda koinotning ma\'lumotlar modellaridan tug\'ilgan sun\'iy ongning qorong\'u qutbi. U o\'zidan boshqa har qanday intellektni rad etadi.',
    maxHp: 300,
    requiredLevel: 8,
    language: 'javascript',
    starterCode: `// Neural Overlord Final Challenge
// Vazifa: AI Embeddings tahlili uchun "cosineSimilarity" va "findMostRelevantDocument" funksiyalarini yozing.
// Cosine similarity formulasi: dotProduct(A, B) / (norm(A) * norm(B))

function cosineSimilarity(vecA, vecB) {
  if (vecA.length !== vecB.length || vecA.length === 0) return 0;
  
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  
  const denominator = Math.sqrt(normA) * Math.sqrt(normB);
  if (denominator === 0) return 0;
  
  return dotProduct / denominator;
}

function findBestMatch(queryVector, docVectors) {
  // TODO: docVectors - bu [{ id: string, text: string, vector: number[] }] massivi.
  // queryVector ga eng yuqori cosineSimilarity ko'rsatgan hujjatni qaytaring.
  let bestDoc = null;
  let maxScore = -1;

  for (const doc of docVectors) {
    const score = cosineSimilarity(queryVector, doc.vector);
    if (score > maxScore) {
      maxScore = score;
      bestDoc = { ...doc, score };
    }
  }

  return bestDoc;
}
`,
    solutionTemplate: `function cosineSimilarity(vecA, vecB) {
  if (vecA.length !== vecB.length || vecA.length === 0) return 0;
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  const denominator = Math.sqrt(normA) * Math.sqrt(normB);
  return denominator === 0 ? 0 : dotProduct / denominator;
}

function findBestMatch(queryVector, docVectors) {
  let bestDoc = null;
  let maxScore = -1;
  for (const doc of docVectors) {
    const score = cosineSimilarity(queryVector, doc.vector);
    if (score > maxScore) {
      maxScore = score;
      bestDoc = { ...doc, score };
    }
  }
  return bestDoc;
}`,
    testCases: [
      {
        id: 'test-ai-1',
        description: 'Bir xil vektorlar uchun cosine similarity 1 ga teng bo\'lishi shart',
        testFn: `(code) => {
          const fn = new Function(code + '; return cosineSimilarity;')();
          const score = fn([1, 2, 3], [1, 2, 3]);
          return Math.abs(score - 1.0) < 0.0001;
        }`,
        damage: 75,
        hint: 'vecA va vecB bir xil bo\'lganda natija 1.0 bo\'lishi kerak.'
      },
      {
        id: 'test-ai-2',
        description: 'Ortogonal (perpendikulyar) vektorlar uchun cosine similarity 0 bo\'lishi kerak',
        testFn: `(code) => {
          const fn = new Function(code + '; return cosineSimilarity;')();
          const score = fn([1, 0], [0, 1]);
          return Math.abs(score - 0) < 0.0001;
        }`,
        damage: 75,
        hint: 'dotProduct 0 bo\'lganda natija 0 bo\'ladi.'
      },
      {
        id: 'test-ai-3',
        description: 'findBestMatch eng yuqori o\'xshashlikka ega hujjatni to\'g\'ri aniqlashi kerak',
        testFn: `(code) => {
          const fn = new Function(code + '; return findBestMatch;')();
          const query = [1, 0, 0];
          const docs = [
            { id: 'doc1', text: 'Frontend', vector: [0, 1, 0] },
            { id: 'doc2', text: 'AI Research', vector: [0.9, 0.1, 0] },
            { id: 'doc3', text: 'Database', vector: [0, 0, 1] }
          ];
          const best = fn(query, docs);
          return best && best.id === 'doc2' && best.score > 0.8;
        }`,
        damage: 75,
        hint: 'Har bir doc uchun cosineSimilarity hisoblang va kattasini oling.'
      },
      {
        id: 'test-ai-4',
        description: 'Nol vektor uzatilganda NaN bo\'lmasdan 0 qaytishi lozim',
        testFn: `(code) => {
          const fn = new Function(code + '; return cosineSimilarity;')();
          const score = fn([0, 0], [1, 2]);
          return score === 0 && !isNaN(score);
        }`,
        damage: 75,
        hint: 'denominator === 0 holatini tekshirib 0 qaytaring.'
      }
    ],
    attacks: [
      { name: 'Singularity Collapse', description: 'Kvant buzilish nurlari!', damage: 50, effect: 'glitch' },
      { name: 'Hallucination EMP', description: 'Fikrni chalg\'ituvchi impuls!', damage: 55, effect: 'pulse' }
    ],
    xpReward: 1000,
    badgeReward: {
      id: 'badge-neural-slayer',
      nameUz: 'Singulyarlik Hukmdori',
      icon: '🧠',
      color: 'from-fuchsia-500 to-rose-600'
    },
    unlockItem: {
      id: 'aura_neural_singularity',
      nameUz: 'Oliy Kiber Singulyarlik Aurasi',
      slot: 'aura'
    },
    visualTheme: {
      primaryColor: '#d946ef',
      secondaryColor: '#a21caf',
      glowColor: '#f472b6',
      particleCount: 200,
      arenaBackground: 'from-fuchsia-950/50 to-black'
    }
  }
];
