// ==========================================
// MYTECH ACADEMY — ADAPTIVE LEARNING & RECOMMENDATION SERVICE
// Real-time Curriculum Adaptation based on Progress, Weaknesses & XP
// ==========================================

import { UserProgress, WeaknessTopic } from '../types';

export interface AdaptiveRecommendation {
  id: string;
  type: 'next_mission' | 'remediation' | 'robotics' | 'practice_drill' | 'boss_battle';
  titleUz: string;
  descriptionUz: string;
  actionUrl: string;
  actionLabelUz: string;
  xpReward: number;
  priority: 'high' | 'medium' | 'normal';
  estimatedMinutes: number;
  reasonUz: string;
}

export interface AdaptiveProfile {
  studentLevel: number;
  masteryPercentage: number;
  currentFocusUz: string;
  primaryRecommendation: AdaptiveRecommendation;
  secondaryRecommendations: AdaptiveRecommendation[];
  hasWeaknessesToReview: boolean;
  activeWeaknessCount: number;
}

export class AdaptiveRecommendationService {
  /**
   * Analyze student's real progress and generate personalized next steps
   */
  public static analyzeAndRecommend(progress: UserProgress): AdaptiveProfile {
    const completed = progress.completedLessons || [];
    const weaknesses = progress.detectedWeaknesses || [];
    const xp = progress.xp || 0;

    const studentLevel = Math.max(1, Math.floor(xp / 250) + 1);

    const isTerminalDone = completed.includes('mission-code-city-terminal') || localStorage.getItem('mytech_mission_city_terminal_done') === 'true';
    const isNeonDone = completed.includes('mission-code-city-neon') || localStorage.getItem('mytech_mission_city_neon_done') === 'true';

    let primaryRecommendation: AdaptiveRecommendation;
    const secondaryRecommendations: AdaptiveRecommendation[] = [];

    // Case 1: Terminal mission not done yet
    if (!isTerminalDone) {
      primaryRecommendation = {
        id: 'rec_terminal_01',
        type: 'next_mission',
        titleUz: 'Code City 01: Shahar Terminalini Qayta Tiklash',
        descriptionUz: 'HTML bosh sarlavhalari va xatboshilari yordamida o\'chib qolgan markaziy terminalni qayta ishga tushiring.',
        actionUrl: '/world/code-city/mission/terminal',
        actionLabelUz: 'Missiyani Boshlash',
        xpReward: 100,
        priority: 'high',
        estimatedMinutes: 10,
        reasonUz: 'Code City dagi dastlabki missiya orqali Frontend poydevorini o\'zlashtirasiz.'
      };

      secondaryRecommendations.push({
        id: 'rec_world_map',
        type: 'practice_drill',
        titleUz: 'Virtual Dunyo Xaritasini Tadqiq Qilish',
        descriptionUz: 'Code City, Robototexnika va AI Markazi orollarining 3D panoramasini ko\'ring.',
        actionUrl: '/world',
        actionLabelUz: 'Xaritaga O\'tish',
        xpReward: 20,
        priority: 'normal',
        estimatedMinutes: 3,
        reasonUz: 'Ta\'lim olamining barcha hududlarini kashf eting.'
      });
    }
    // Case 2: Terminal done, but Neon Grid not done yet
    else if (!isNeonDone) {
      primaryRecommendation = {
        id: 'rec_neon_02',
        type: 'next_mission',
        titleUz: 'Code City 02: Neon Tarmoqni Ranglash (CSS)',
        descriptionUz: 'Tiklangan terminal oynasiga kiberpank uslubidagi ranglar, neon chegaralar va ichki oraliq qo\'shing.',
        actionUrl: '/world/code-city/mission/neon-grid',
        actionLabelUz: '2-Missiyani Boshlash',
        xpReward: 120,
        priority: 'high',
        estimatedMinutes: 12,
        reasonUz: 'HTML poydevorini muvaffaqiyatli yakunladingiz, navbat CSS dizaynga keldi.'
      };

      secondaryRecommendations.push({
        id: 'rec_robotics_intro',
        type: 'robotics',
        titleUz: 'Robototexnika: Arduino Asoslari',
        descriptionUz: 'Virtual sxemalar va mikrokontrollerlar bilan ishlashni boshlang.',
        actionUrl: '/robotics',
        actionLabelUz: 'Laboratoriyaga Kirish',
        xpReward: 50,
        priority: 'medium',
        estimatedMinutes: 15,
        reasonUz: 'Apparat ta\'minoti va elektronika bilimlaringizni kengaytiring.'
      });
    }
    // Case 3: Both missions done
    else {
      primaryRecommendation = {
        id: 'rec_robotics_track',
        type: 'robotics',
        titleUz: 'Robototexnika: Diodlar va Sxemalar',
        descriptionUz: 'SPYRAL va Wokwi simulyatorlarida interaktiv elektronika mashqlarini bajaring.',
        actionUrl: '/robotics',
        actionLabelUz: 'Mashg\'ulotga O\'tish',
        xpReward: 150,
        priority: 'high',
        estimatedMinutes: 15,
        reasonUz: 'Frontend asoslarini o\'zlashtirdingiz, endi apparat va robototexnika dunyosiga qadam qo\'ying.'
      };

      secondaryRecommendations.push({
        id: 'rec_arena_duel',
        type: 'boss_battle',
        titleUz: 'Kiber-Arena: Algoritmik Jang',
        descriptionUz: 'Virtual arenada HTML va CSS bo\'yicha sinovlardan o\'ting.',
        actionUrl: '/code-arena',
        actionLabelUz: 'Arenaga Kirish',
        xpReward: 80,
        priority: 'medium',
        estimatedMinutes: 8,
        reasonUz: 'Egallangan bilimlaringizni amaliy tezkor sinovda mustahkamlang.'
      });
    }

    // If there are recorded weaknesses, add a remediation recommendation
    if (weaknesses.length > 0) {
      const topWeakness = weaknesses[0];
      secondaryRecommendations.unshift({
        id: `rec_remediation_${topWeakness.id}`,
        type: 'remediation',
        titleUz: `Zaif Mavzuni Takrorlash: ${topWeakness.topicName}`,
        descriptionUz: `Ushbu mavzuda ${topWeakness.mistakeCount} marta noaniqlik kuzatildi: ${topWeakness.reason}`,
        actionUrl: `/lesson/${topWeakness.lessonId}`,
        actionLabelUz: 'Takrorlash',
        xpReward: 40,
        priority: 'high',
        estimatedMinutes: 5,
        reasonUz: 'Bilimdagi bo\'shliqlarni o\'z vaqtida bartaraf etish kelajakdagi murakkab mavzularni osonlashtiradi.'
      });
    }

    const masteryPercentage = Math.min(
      100,
      Math.round(((completed.length * 20 + (isTerminalDone ? 25 : 0) + (isNeonDone ? 25 : 0)) / 150) * 100)
    );

    const currentFocusUz = !isTerminalDone
      ? 'HTML5 Semantikasi va Bosh Sarlavhalar'
      : !isNeonDone
      ? 'CSS3 Neon Dizayn va Qoliplar'
      : 'Robototexnika va Mikrokontrollerlar';

    return {
      studentLevel,
      masteryPercentage,
      currentFocusUz,
      primaryRecommendation,
      secondaryRecommendations,
      hasWeaknessesToReview: weaknesses.length > 0,
      activeWeaknessCount: weaknesses.length
    };
  }
}
