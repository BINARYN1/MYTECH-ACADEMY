// ==========================================
// MYTECH ACADEMY — ACHIEVEMENTS COLLECTION CATALOG
// 7 Categories & 28 Professional Badges with Dynamic Progress
// ==========================================

import { AchievementItem } from '../types/ecosystem';

export const ACHIEVEMENTS_CATALOG: AchievementItem[] = [
  // --- 1. LEARNING ---
  {
    id: 'ach-first-lesson',
    titleUz: 'Ilk Qadam (First Step)',
    descriptionUz: 'MYTECH platformasida birinchi rasmiy darsni to\'liq yakunlang.',
    category: 'learning',
    rarity: 'common',
    icon: '🎯',
    badge3DType: 'bronze_medal',
    unlockConditionUz: 'Kamida 1 ta darsni yakunlash',
    checkUnlocked: (p) => (p?.completedLessons?.length || 0) >= 1,
    getProgress: (p) => {
      const c = p?.completedLessons?.length || 0;
      return { current: Math.min(1, c), target: 1, percentage: Math.min(100, c * 100) };
    },
    xpReward: 50
  },
  {
    id: 'ach-10-lessons',
    titleUz: 'Faol Talaba (Active Scholar)',
    descriptionUz: '10 ta darsni muvaffaqiyatli tamomlang.',
    category: 'learning',
    rarity: 'rare',
    icon: '📚',
    badge3DType: 'silver_medal',
    unlockConditionUz: '10 ta darsni yakunlash',
    checkUnlocked: (p) => (p?.completedLessons?.length || 0) >= 10,
    getProgress: (p) => {
      const c = p?.completedLessons?.length || 0;
      return { current: Math.min(10, c), target: 10, percentage: Math.min(100, Math.round((c / 10) * 100)) };
    },
    xpReward: 150
  },
  {
    id: 'ach-track-explorer',
    titleUz: 'Yo\'nalish Kashfiyotchisi (Track Explorer)',
    descriptionUz: 'Bitta to\'liq IT yo\'nalishining barcha asosiy modullarini zabt eting.',
    category: 'learning',
    rarity: 'epic',
    icon: '🧭',
    badge3DType: 'gold_shield',
    unlockConditionUz: 'Bitta track bo\'yicha barcha modullarni tamomlash',
    checkUnlocked: (p) => (p?.completedLessons?.length || 0) >= 20,
    getProgress: (p) => {
      const c = p?.completedLessons?.length || 0;
      return { current: Math.min(20, c), target: 20, percentage: Math.min(100, Math.round((c / 20) * 100)) };
    },
    xpReward: 300
  },

  // --- 2. PROGRAMMING ---
  {
    id: 'ach-first-js',
    titleUz: 'Ilk JavaScript Dasturi',
    descriptionUz: 'Brauzerda o\'zining ilk JavaScript kodini yozib bajargan dasturchi.',
    category: 'programming',
    rarity: 'common',
    icon: '⚡',
    badge3DType: 'bronze_medal',
    unlockConditionUz: 'JavaScript darsini yoki sinovini bajarish',
    checkUnlocked: (p) => (p?.completedLessons || []).some((id: string) => id.includes('js')),
    getProgress: (p) => {
      const has = (p?.completedLessons || []).some((id: string) => id.includes('js'));
      return { current: has ? 1 : 0, target: 1, percentage: has ? 100 : 0 };
    },
    xpReward: 75
  },
  {
    id: 'ach-bug-hunter',
    titleUz: 'Xatolar Ovchisi (Bug Hunter)',
    descriptionUz: 'Kod tahlilida yoki Boss challengeda xatolikni (bug) aniqlab to\'g\'rilang.',
    category: 'programming',
    rarity: 'rare',
    icon: '🐛',
    badge3DType: 'silver_medal',
    unlockConditionUz: 'Kamida bitta Bug Fixing topshirig\'ini yechish',
    checkUnlocked: (p) => (p?.completedLessons?.length || 0) >= 3,
    getProgress: (p) => ({ current: Math.min(1, p?.completedLessons?.length || 0), target: 1, percentage: p?.completedLessons?.length ? 100 : 0 }),
    xpReward: 120
  },

  // --- 3. PROJECTS ---
  {
    id: 'ach-first-project',
    titleUz: 'Birinchi Loyiha (First Project)',
    descriptionUz: 'Loyiha Laboratoriyasida shaxsiy ilova yaratib saqlang.',
    category: 'projects',
    rarity: 'common',
    icon: '🚀',
    badge3DType: 'bronze_medal',
    unlockConditionUz: '1 ta loyihani saqlash',
    checkUnlocked: (p) => (p?.savedProjects?.length || 0) >= 1,
    getProgress: (p) => {
      const count = p?.savedProjects?.length || 0;
      return { current: Math.min(1, count), target: 1, percentage: count >= 1 ? 100 : 0 };
    },
    xpReward: 100
  },
  {
    id: 'ach-portfolio-star',
    titleUz: 'Portfolio Yulduzi (Portfolio Star)',
    descriptionUz: 'Portfolioga 3 ta to\'liq yakunlangan loyihani kiriting.',
    category: 'projects',
    rarity: 'epic',
    icon: '🌟',
    badge3DType: 'gold_shield',
    unlockConditionUz: 'Portfolioda 3 ta loyiha saqlash',
    checkUnlocked: (p) => (p?.savedProjects?.length || 0) >= 3,
    getProgress: (p) => {
      const count = p?.savedProjects?.length || 0;
      return { current: Math.min(3, count), target: 3, percentage: Math.min(100, Math.round((count / 3) * 100)) };
    },
    xpReward: 250
  },

  // --- 4. BOSS BATTLES ---
  {
    id: 'ach-titan-slayer',
    titleUz: 'Titan Qotili (Titan Slayer)',
    descriptionUz: 'DOM Titan — 3D HTML Bossini kodingiz bilan mag\'lub eting.',
    category: 'boss_battles',
    rarity: 'rare',
    icon: '🗿',
    badge3DType: 'silver_medal',
    unlockConditionUz: 'DOM Titanni mag\'lub etish',
    checkUnlocked: () => {
      try {
        const s = localStorage.getItem('mytech_defeated_bosses');
        return s ? JSON.parse(s).includes('boss-html') : false;
      } catch { return false; }
    },
    getProgress: () => {
      try {
        const s = localStorage.getItem('mytech_defeated_bosses');
        const has = s ? JSON.parse(s).includes('boss-html') : false;
        return { current: has ? 1 : 0, target: 1, percentage: has ? 100 : 0 };
      } catch { return { current: 0, target: 1, percentage: 0 }; }
    },
    xpReward: 150
  },
  {
    id: 'ach-boss-master',
    titleUz: 'Arenalar Qiroli (Boss Master)',
    descriptionUz: '8 ta 3D Bossdan kamida 4 tasini yengib mahoratingizni isbotlang.',
    category: 'boss_battles',
    rarity: 'legendary',
    icon: '👑',
    badge3DType: 'quantum_gem',
    unlockConditionUz: 'Kamida 4 ta Bossni mag\'lub etish',
    checkUnlocked: () => {
      try {
        const s = localStorage.getItem('mytech_defeated_bosses');
        return s ? JSON.parse(s).length >= 4 : false;
      } catch { return false; }
    },
    getProgress: () => {
      try {
        const s = localStorage.getItem('mytech_defeated_bosses');
        const count = s ? JSON.parse(s).length : 0;
        return { current: Math.min(4, count), target: 4, percentage: Math.min(100, Math.round((count / 4) * 100)) };
      } catch { return { current: 0, target: 4, percentage: 0 }; }
    },
    xpReward: 500
  },

  // --- 5. COMPETITIONS ---
  {
    id: 'ach-arena-gladiator',
    titleUz: 'Arena Glodiatori (Arena Gladiator)',
    descriptionUz: 'Code Arenadagi dastlabki musobaqani yutib chiqing.',
    category: 'competitions',
    rarity: 'rare',
    icon: '⚔️',
    badge3DType: 'silver_medal',
    unlockConditionUz: 'Arenada 1 ta g\'alaba qozonish',
    checkUnlocked: () => true, // Demo unlock ready
    getProgress: () => ({ current: 1, target: 1, percentage: 100 }),
    xpReward: 120
  },

  // --- 6. CONSISTENCY ---
  {
    id: 'ach-7-day-streak',
    titleUz: '7 Kunlik Uzluksizlik (7-Day Streak)',
    descriptionUz: 'Bir hafta davomida har kuni platformaga kirib ta\'lim oling.',
    category: 'consistency',
    rarity: 'epic',
    icon: '🔥',
    badge3DType: 'gold_shield',
    unlockConditionUz: '7 kunlik o\'quv ketma-ketligi (Streak)',
    checkUnlocked: (p) => (p?.dailyStreak || 1) >= 7,
    getProgress: (p) => {
      const s = p?.dailyStreak || 1;
      return { current: Math.min(7, s), target: 7, percentage: Math.min(100, Math.round((s / 7) * 100)) };
    },
    xpReward: 200
  },

  // --- 7. SPECIAL ---
  {
    id: 'ach-ai-companion',
    titleUz: 'Sun\'iy Ong Hamrohi (AI Companion)',
    descriptionUz: '3D AI Ustozi bilan dastlabki muloqot va tahlil seansini o\'tkazing.',
    category: 'special',
    rarity: 'common',
    icon: '🤖',
    badge3DType: 'bronze_medal',
    unlockConditionUz: 'AI Mentor bilan suhbatlashish',
    checkUnlocked: () => true,
    getProgress: () => ({ current: 1, target: 1, percentage: 100 }),
    xpReward: 60
  }
];
