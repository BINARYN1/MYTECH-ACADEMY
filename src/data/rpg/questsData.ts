// ==========================================
// MYTECH ACADEMY — RPG QUESTS REPOSITORY
// Daily, Weekly and Special Milestone Quests
// ==========================================

import { Quest } from '../../types/rpg';

export const INITIAL_QUESTS: Quest[] = [
  // ==========================================
  // 1. KUNDALIK MISSIYALAR (DAILY QUESTS)
  // ==========================================
  {
    id: 'daily_lesson_1',
    type: 'daily',
    titleUz: 'Boshlang\'ich Kod Sinovi',
    descriptionUz: 'HTML yoki dasturlash bo\'yicha bitta yangi darsni muvaffaqiyatli yakunlang.',
    difficulty: 'easy',
    xpReward: 50,
    triggerType: 'complete_lesson',
    targetCount: 1,
    currentCount: 0,
    status: 'active',
    deadlineUz: 'Bugun soat 23:59 gacha',
    category: 'coding',
    icon: '💻'
  },
  {
    id: 'daily_vocab_10',
    type: 'daily',
    titleUz: 'Xorijiy So\'zlar Ustasi',
    descriptionUz: 'MYLANG bo\'limida 5 ta yangi xorijiy so\'zni SRS kartochkalari orqali takrorlang.',
    difficulty: 'easy',
    xpReward: 40,
    triggerType: 'learn_vocab_words',
    targetCount: 5,
    currentCount: 0,
    status: 'active',
    deadlineUz: 'Bugun soat 23:59 gacha',
    category: 'language',
    icon: '📚'
  },
  {
    id: 'daily_listening_1',
    type: 'daily',
    titleUz: 'Oltin Quloq (Listening Challenge)',
    descriptionUz: 'MYLANG Vocabulary & Listening Challenge mini-o\'yinida kamida 1 ta bosqichni yutib chiqing.',
    difficulty: 'medium',
    xpReward: 60,
    triggerType: 'complete_listening_challenge',
    targetCount: 1,
    currentCount: 0,
    status: 'active',
    deadlineUz: 'Bugun soat 23:59 gacha',
    category: 'language',
    icon: '🎧'
  },
  {
    id: 'daily_coach_consult',
    type: 'daily',
    titleUz: 'Murabbiy Maslahati',
    descriptionUz: 'AI Personal Coach bilan kunlik o\'quv rejasini muhokama qiling.',
    difficulty: 'easy',
    xpReward: 30,
    triggerType: 'consult_ai_coach',
    targetCount: 1,
    currentCount: 0,
    status: 'active',
    deadlineUz: 'Bugun soat 23:59 gacha',
    category: 'system',
    icon: '🧠'
  },

  // ==========================================
  // 2. HAFTALIK MISSIYALAR (WEEKLY QUESTS)
  // ==========================================
  {
    id: 'weekly_lessons_5',
    type: 'weekly',
    titleUz: 'Haftalik Kod Marafonchisi',
    descriptionUz: 'Bir hafta davomida kamida 5 ta to\'liq dars va amaliy topshiriqlarni yakunlang.',
    difficulty: 'medium',
    xpReward: 180,
    triggerType: 'complete_lesson',
    targetCount: 5,
    currentCount: 0,
    status: 'active',
    deadlineUz: 'Yakshanba soat 23:59 gacha',
    category: 'coding',
    icon: '⚡'
  },
  {
    id: 'weekly_skill_node',
    type: 'weekly',
    titleUz: 'Bilimlar Cho\'qqisi',
    descriptionUz: 'Skill Tree (Bilimlar Daraxti)da kamida 2 ta yangi ko\'nikma tugunini muvaffaqiyatli oching.',
    difficulty: 'hard',
    xpReward: 200,
    triggerType: 'unlock_skill_node',
    targetCount: 2,
    currentCount: 0,
    status: 'active',
    deadlineUz: 'Yakshanba soat 23:59 gacha',
    category: 'system',
    icon: '🌳'
  },
  {
    id: 'weekly_room_customizer',
    type: 'weekly',
    titleUz: '3D Xona Arxitektori',
    descriptionUz: 'Personal 3D Room xonangizga yangi texnologik mebel yoki monitor joylashtiring va saqlang.',
    difficulty: 'easy',
    xpReward: 100,
    triggerType: 'customize_room',
    targetCount: 1,
    currentCount: 0,
    status: 'active',
    deadlineUz: 'Yakshanba soat 23:59 gacha',
    category: 'creative',
    icon: '🛋️'
  },

  // ==========================================
  // 3. MAXSUS MISSIYALAR (SPECIAL MILESTONES)
  // ==========================================
  {
    id: 'special_first_milestone',
    type: 'special',
    titleUz: 'Dasturchilik Qasamyodi',
    descriptionUz: 'Platformada ilk 200 XP yig\'ib, shaxsiy 3D xonangizni birinchi marta faollashtiring.',
    difficulty: 'medium',
    xpReward: 250,
    triggerType: 'complete_lesson',
    targetCount: 3,
    currentCount: 0,
    status: 'active',
    category: 'system',
    icon: '🏆'
  },
  {
    id: 'special_polyglot_coder',
    type: 'special',
    titleUz: 'Poliglot Dasturchi',
    descriptionUz: 'MYLANG bo\'limida 20 ta so\'z o\'rganing va 3 ta listening challenge bajaring.',
    difficulty: 'legendary',
    xpReward: 400,
    triggerType: 'complete_listening_challenge',
    targetCount: 3,
    currentCount: 0,
    status: 'active',
    category: 'language',
    icon: '👑'
  }
];
