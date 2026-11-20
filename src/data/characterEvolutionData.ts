// ==========================================
// MYTECH ACADEMY — CHARACTER EVOLUTION & ITEMS CATALOG
// 5 Evolution Stages & 25+ RPG Equipment Items
// ==========================================

import { EquipmentItem, EvolutionStage } from '../types/characterEvolution';

export const EVOLUTION_STAGES: EvolutionStage[] = [
  {
    stage: 1,
    titleUz: 'Neofit Kodchi (Neophyte Coder)',
    minLevel: 1,
    maxLevel: 10,
    descriptionUz: 'Dasturlash olamiga ilk qadam qo\'ygan izlanuvchi. Boshlang\'ich engil kiber kostyum va tayanch sensorlar.',
    auraEffect: 'Yumshoq moviy pulsatsiya',
    baseColor: '#38bdf8'
  },
  {
    stage: 2,
    titleUz: 'Kiberjangchi (Cyber Warrior)',
    minLevel: 11,
    maxLevel: 20,
    descriptionUz: 'Sintaksis va algoritmlar jangida toblangan dasturchi. Zirhlangan titan qoplamasi va neon yashil energiya kanallari.',
    auraEffect: 'Zaryadlangan zumrad plazma',
    baseColor: '#10b981'
  },
  {
    stage: 3,
    titleUz: 'Algoritmik Ritsar (Algorithmic Knight)',
    minLevel: 21,
    maxLevel: 30,
    descriptionUz: 'Murakkab ma\'lumotlar tuzilmalarini zabt etgan ritsar. Holografik visor, qotishma plash va binafsha plazma qalqoni.',
    auraEffect: 'Binafsha kvant maydoni',
    baseColor: '#8b5cf6'
  },
  {
    stage: 4,
    titleUz: 'Kvant Arxitektori (Quantum Architect)',
    minLevel: 31,
    maxLevel: 40,
    descriptionUz: 'Butun tizimlar va serverlar arxitekturasini loyihalaydigan master. Gravitatsion levitatsiya qanotlari va oltin nurlar.',
    auraEffect: 'Oltin nurlanish to\'lqini',
    baseColor: '#f59e0b'
  },
  {
    stage: 5,
    titleUz: 'Oliy Singulyarlik Hukmdori (Singularity Sovereign)',
    minLevel: 41,
    maxLevel: 50,
    descriptionUz: 'Sun\'iy ong va kiber fazoni to\'liq boshqaradigan afsonaviy oliy daraja. Koinot materiyasi va cheksiz singulyarlik yadrosi.',
    auraEffect: 'Kvant singulyarlik chaqnashlari',
    baseColor: '#ec4899'
  }
];

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  // --- HELMETS ---
  {
    id: 'helm_starter_visor',
    nameUz: 'Neofit Optik Ko\'zoynagi',
    descriptionUz: 'Boshlovchi dasturchilar uchun kod sintaksisini yorituvchi kiber ko\'zoynak.',
    slot: 'helmet',
    unlockLevel: 1,
    rarity: 'common',
    icon: '🥽',
    visual: { color: '#0284c7', meshType: 'visor', glowColor: '#38bdf8' },
    bonusStats: { bossDamageBonusPercent: 2, xpBonusPercent: 2, shieldBonus: 10 }
  },
  {
    id: 'helm_dom_titan',
    nameUz: 'DOM Titanning Semantik Shlemi',
    descriptionUz: 'HTML DOM Titanini yenggan qahramonlarga beriladigan mustahkam tosh-po\'lat shlem.',
    slot: 'helmet',
    unlockLevel: 5,
    rarity: 'rare',
    icon: '🪖',
    visual: { color: '#ea580c', meshType: 'heavy_helm', glowColor: '#fb923c' },
    bonusStats: { bossDamageBonusPercent: 5, xpBonusPercent: 4, shieldBonus: 25 }
  },
  {
    id: 'helm_hologram_crown',
    nameUz: 'Algoritmik Kvant Toji',
    descriptionUz: 'Katta algoritmlarni boshqaruvchi neyro-toji.',
    slot: 'helmet',
    unlockLevel: 15,
    rarity: 'epic',
    icon: '👑',
    visual: { color: '#9333ea', meshType: 'crown', glowColor: '#c084fc' },
    bonusStats: { bossDamageBonusPercent: 10, xpBonusPercent: 8, shieldBonus: 40 }
  },
  {
    id: 'helmet_kraken_crown',
    nameUz: 'SQL Kraken Afsonaviy Toji',
    descriptionUz: 'Ma\'lumotlar bazasi qirolining chuqur dengizlar nuri bilan yaltiraydigan toji.',
    slot: 'helmet',
    unlockLevel: 30,
    rarity: 'legendary',
    icon: '💎',
    visual: { color: '#06b6d4', meshType: 'crown_legend', glowColor: '#67e8f9' },
    bonusStats: { bossDamageBonusPercent: 18, xpBonusPercent: 15, shieldBonus: 70 }
  },

  // --- ARMORS ---
  {
    id: 'armor_starter_suit',
    nameUz: 'Standart Neopren Kostyum',
    descriptionUz: 'Erkin harakatlanish uchun mo\'ljallangan yengil kiber kostyum.',
    slot: 'armor',
    unlockLevel: 1,
    rarity: 'common',
    icon: '🥋',
    visual: { color: '#334155', meshType: 'light_suit', glowColor: '#64748b' },
    bonusStats: { bossDamageBonusPercent: 2, xpBonusPercent: 2, shieldBonus: 15 }
  },
  {
    id: 'armor_css_hydra',
    nameUz: 'Flex-Grid Titan Sovuti',
    descriptionUz: 'CSS Hydra terisidan tayyorlangan, har qanday tartibsiz zarbaga moslashuvchan zirh.',
    slot: 'armor',
    unlockLevel: 8,
    rarity: 'rare',
    icon: '🛡️',
    visual: { color: '#2563eb', meshType: 'plate_armor', glowColor: '#60a5fa' },
    bonusStats: { bossDamageBonusPercent: 6, xpBonusPercent: 5, shieldBonus: 35 }
  },
  {
    id: 'armor_behemoth_shield',
    nameUz: 'Protokol Mustahkam Zirhi',
    descriptionUz: 'RESTful Behemothdan olingan temir-po\'lat kiber mech zirhi.',
    slot: 'armor',
    unlockLevel: 22,
    rarity: 'epic',
    icon: '🦾',
    visual: { color: '#7c3aed', meshType: 'heavy_mech', glowColor: '#a78bfa' },
    bonusStats: { bossDamageBonusPercent: 12, xpBonusPercent: 10, shieldBonus: 60 }
  },
  {
    id: 'armor_singularity_chitin',
    nameUz: 'Oliy Singulyarlik Zirhi',
    descriptionUz: 'Koinot qora tuynugi kabi barcha xatolarni o\'ziga singdiruvchi afsonaviy zirh.',
    slot: 'armor',
    unlockLevel: 42,
    rarity: 'legendary',
    icon: '🌌',
    visual: { color: '#e11d48', meshType: 'singularity_armor', glowColor: '#fb7185' },
    bonusStats: { bossDamageBonusPercent: 22, xpBonusPercent: 20, shieldBonus: 100 }
  },

  // --- WEAPONS ---
  {
    id: 'weapon_code_stylus',
    nameUz: 'Optik Kod Ruchkasi',
    descriptionUz: 'Ekran va havoda kod sintaksisini chizuvchi lazerli stilus.',
    slot: 'weapon',
    unlockLevel: 1,
    rarity: 'common',
    icon: '🖊️',
    visual: { color: '#0ea5e9', meshType: 'stylus', glowColor: '#38bdf8' },
    bonusStats: { bossDamageBonusPercent: 4, xpBonusPercent: 2, shieldBonus: 5 }
  },
  {
    id: 'weapon_react_blade',
    nameUz: 'Virtual DOM Kvant Qilichi',
    descriptionUz: 'React Nexus Core mag\'lub etilganda ochiladigan, re-renderlarni kesuvchi kvant qilich.',
    slot: 'weapon',
    unlockLevel: 12,
    rarity: 'rare',
    icon: '🗡️',
    visual: { color: '#06b6d4', meshType: 'laser_blade', glowColor: '#22d3ee' },
    bonusStats: { bossDamageBonusPercent: 10, xpBonusPercent: 6, shieldBonus: 20 }
  },
  {
    id: 'weapon_cyber_scythe',
    nameUz: 'Kiber Sintaksis O\'rog\'i',
    descriptionUz: 'Eski va ortiqcha kodlarni bir zumda tozalovchi plazma o\'roq.',
    slot: 'weapon',
    unlockLevel: 25,
    rarity: 'epic',
    icon: '⚔️',
    visual: { color: '#a855f7', meshType: 'scythe', glowColor: '#d8b4fe' },
    bonusStats: { bossDamageBonusPercent: 16, xpBonusPercent: 12, shieldBonus: 35 }
  },
  {
    id: 'weapon_singularity_staff',
    nameUz: 'Singulyarlik Hassa-Qadami',
    descriptionUz: 'Neyron tarmoqlar og\'irliklarini o\'zgartiruvchi afsonaviy hassa.',
    slot: 'weapon',
    unlockLevel: 45,
    rarity: 'legendary',
    icon: '🪄',
    visual: { color: '#f43f5e', meshType: 'magic_staff', glowColor: '#fda4af' },
    bonusStats: { bossDamageBonusPercent: 25, xpBonusPercent: 20, shieldBonus: 60 }
  },

  // --- AURAS ---
  {
    id: 'aura_beginner_glow',
    nameUz: 'Boshlang\'ich Moviy Yorug\'lik',
    descriptionUz: 'O\'rganishga ishtiyoqmand o\'quvchini o\'rab turuvchi yengil nur.',
    slot: 'aura',
    unlockLevel: 2,
    rarity: 'common',
    icon: '✨',
    visual: { color: '#38bdf8', meshType: 'ring_aura', particleIntensity: 20 },
    bonusStats: { bossDamageBonusPercent: 2, xpBonusPercent: 5, shieldBonus: 10 }
  },
  {
    id: 'aura_async_lightning',
    nameUz: 'Asinxron Chaqmoq Aurasi',
    descriptionUz: 'Async Leviathanni yenggan o\'quvchini o\'rab turuvchi elektr zaryadlari.',
    slot: 'aura',
    unlockLevel: 10,
    rarity: 'rare',
    icon: '⚡',
    visual: { color: '#eab308', meshType: 'lightning_aura', particleIntensity: 50 },
    bonusStats: { bossDamageBonusPercent: 8, xpBonusPercent: 10, shieldBonus: 25 }
  },
  {
    id: 'aura_neural_singularity',
    nameUz: 'Oliy Kiber Singulyarlik Aurasi',
    descriptionUz: 'Neural Overlordni tor-mor qilgan dasturchi atrofida aylanuvchi kvant nurlar.',
    slot: 'aura',
    unlockLevel: 35,
    rarity: 'legendary',
    icon: '🌀',
    visual: { color: '#d946ef', meshType: 'singularity_aura', particleIntensity: 120 },
    bonusStats: { bossDamageBonusPercent: 20, xpBonusPercent: 25, shieldBonus: 80 }
  },

  // --- ACCESSORIES ---
  {
    id: 'acc_codex_holopad',
    nameUz: 'Kiber Qo\'llanma Holopadi',
    descriptionUz: 'Barcha dasturlash sintaksislarini xotirada saqlovchi mini-planshet.',
    slot: 'accessory',
    unlockLevel: 3,
    rarity: 'common',
    icon: '📱',
    visual: { color: '#10b981', meshType: 'holopad' },
    bonusStats: { bossDamageBonusPercent: 3, xpBonusPercent: 4, shieldBonus: 10 }
  },
  {
    id: 'accessory_py_fang',
    nameUz: 'Py-Viper Algoritmik Qanotlari',
    descriptionUz: 'Kiber ilon ustidan qozonilgan g\'alaba ramzi bo\'lgan neon qanotlar.',
    slot: 'accessory',
    unlockLevel: 18,
    rarity: 'epic',
    icon: '🪽',
    visual: { color: '#059669', meshType: 'wings', glowColor: '#34d399' },
    bonusStats: { bossDamageBonusPercent: 12, xpBonusPercent: 10, shieldBonus: 35 }
  },
  {
    id: 'acc_time_capsule',
    nameUz: 'Xotira Kvant Kapsulasi',
    descriptionUz: 'Katta hajmdagi ma\'lumotlar oqimini tozalovchi magnit artefakt.',
    slot: 'accessory',
    unlockLevel: 28,
    rarity: 'legendary',
    icon: '🔮',
    visual: { color: '#ec4899', meshType: 'orb', glowColor: '#f472b6' },
    bonusStats: { bossDamageBonusPercent: 18, xpBonusPercent: 18, shieldBonus: 65 }
  }
];

export const getEvolutionStageByLevel = (level: number): EvolutionStage => {
  return EVOLUTION_STAGES.find((s) => level >= s.minLevel && level <= s.maxLevel) || EVOLUTION_STAGES[0];
};
