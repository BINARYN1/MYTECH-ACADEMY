// ============================================================================
// MYTECH ACADEMY — DYNAMIC GAMIFICATION & PROGRESSION ENGINE
// Daily & Weekly Missions, Seasonal Battle Pass, Team Milestones & Idempotent XP
// ============================================================================

import { XPTransactionService } from './xpTransactionService';
import { loadProgress } from '../lib/storage';

export interface DynamicMission {
  id: string;
  type: 'daily' | 'weekly';
  titleUz: string;
  descriptionUz: string;
  category: 'learning' | 'debugging' | 'simulator' | 'universe' | 'ai';
  targetCount: number;
  currentCount: number;
  xpReward: number;
  isCompleted: boolean;
  isClaimed: boolean;
  expiresAt: string;
}

export interface SeasonalEvent {
  id: string;
  seasonNumber: number;
  title: string;
  titleUz: string;
  tagline: string;
  startDate: string;
  endDate: string;
  currentLevel: number;
  currentXP: number;
  maxLevel: number;
  rewards: {
    level: number;
    titleUz: string;
    xpBonus: number;
    badgeName: string;
    isClaimed: boolean;
  }[];
}

export interface PersonalGamificationStats {
  totalXP: number;
  currentStreakDays: number;
  highestStreakDays: number;
  completedMissionsCount: number;
  bugsFixedCount: number;
  simulatorExperimentsRun: number;
  universeSectorsCleared: number;
}

export interface TeamAchievement {
  id: string;
  titleUz: string;
  descriptionUz: string;
  category: 'collaboration' | 'speed' | 'mastery';
  targetMetric: number;
  currentMetric: number;
  xpPerMember: number;
  isUnlocked: boolean;
}

const GAMIFICATION_STATE_KEY = 'mytech_gamification_engine_state_v1';

export class GamificationService {
  /**
   * Generates or retrieves current day's and week's dynamic missions
   */
  public static getMissions(): DynamicMission[] {
    const todayStr = new Date().toISOString().split('T')[0];
    const saved = this.loadState();

    if (saved && saved.dateStamp === todayStr && saved.missions) {
      return saved.missions;
    }

    // Generate fresh daily missions for today
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const endOfWeek = new Date();
    endOfWeek.setDate(endOfWeek.getDate() + (7 - endOfWeek.getDay()));
    endOfWeek.setHours(23, 59, 59, 999);

    const freshMissions: DynamicMission[] = [
      {
        id: `daily-lesson-${todayStr}`,
        type: 'daily',
        titleUz: 'Kiber-Darslar Fathchisi',
        descriptionUz: 'Bugun kamida 2 ta o\'quv darsini muvaffaqiyatli yakunlang.',
        category: 'learning',
        targetCount: 2,
        currentCount: 0,
        xpReward: 60,
        isCompleted: false,
        isClaimed: false,
        expiresAt: tomorrow.toISOString()
      },
      {
        id: `daily-bug-hunter-${todayStr}`,
        type: 'daily',
        titleUz: 'Xatolar Ovchisi',
        descriptionUz: 'Bug Hunter Arenada 1 ta kod xatosini sinovdan o\'tkazib tuzating.',
        category: 'debugging',
        targetCount: 1,
        currentCount: 0,
        xpReward: 75,
        isCompleted: false,
        isClaimed: false,
        expiresAt: tomorrow.toISOString()
      },
      {
        id: `daily-simulator-${todayStr}`,
        type: 'daily',
        titleUz: 'Virtual Laboratoriya Tadqiqoti',
        descriptionUz: 'Real-World Simulyatorda 1 ta texnik tajribani bajaring.',
        category: 'simulator',
        targetCount: 1,
        currentCount: 0,
        xpReward: 50,
        isCompleted: false,
        isClaimed: false,
        expiresAt: tomorrow.toISOString()
      },
      {
        id: `weekly-universe-${todayStr.slice(0, 7)}`,
        type: 'weekly',
        titleUz: 'Koinot Qasrlari Me\'mori',
        descriptionUz: 'Ushbu haftada 3D Dunyolarning kamida 2 ta yangi sektorini egallang.',
        category: 'universe',
        targetCount: 2,
        currentCount: 0,
        xpReward: 180,
        isCompleted: false,
        isClaimed: false,
        expiresAt: endOfWeek.toISOString()
      },
      {
        id: `weekly-xp-grind-${todayStr.slice(0, 7)}`,
        type: 'weekly',
        titleUz: 'Haftalik XP Marafon',
        descriptionUz: 'Hafta davomida jami 300 XP to\'plang.',
        category: 'learning',
        targetCount: 300,
        currentCount: 0,
        xpReward: 150,
        isCompleted: false,
        isClaimed: false,
        expiresAt: endOfWeek.toISOString()
      }
    ];

    this.saveState({
      dateStamp: todayStr,
      missions: freshMissions,
      stats: saved?.stats || this.getDefaultStats()
    });

    return freshMissions;
  }

  /**
   * Progress an action trigger (e.g. 'debugging', 'simulator', 'learning', 'universe')
   */
  public static recordAction(category: DynamicMission['category'], amount: number = 1): void {
    const missions = this.getMissions();
    let updated = false;

    missions.forEach((m) => {
      if (m.category === category && !m.isCompleted) {
        m.currentCount = Math.min(m.targetCount, m.currentCount + amount);
        if (m.currentCount >= m.targetCount) {
          m.isCompleted = true;
        }
        updated = true;
      }
    });

    if (updated) {
      const state = this.loadState();
      this.saveState({
        ...state,
        missions
      });
    }
  }

  /**
   * Claim reward for completed mission with anti-duplicate XP protection
   */
  public static async claimMissionReward(
    missionId: string,
    userId?: string
  ): Promise<{ success: boolean; awardedXP: number; message: string }> {
    const missions = this.getMissions();
    const mission = missions.find((m) => m.id === missionId);

    if (!mission) {
      return { success: false, awardedXP: 0, message: 'Missiya topilmadi.' };
    }

    if (!mission.isCompleted) {
      return { success: false, awardedXP: 0, message: 'Missiya hali to\'liq bajarilmagan.' };
    }

    if (mission.isClaimed) {
      return { success: false, awardedXP: 0, message: 'Mukofot allaqachon olingan.' };
    }

    // Idempotent XP Claim
    const txId = `mission_reward_${mission.id}`;
    const claimResult = await XPTransactionService.claimIdempotentXP(
      txId,
      'quest_reward',
      mission.id,
      mission.xpReward,
      userId
    );

    if (claimResult.success) {
      mission.isClaimed = true;
      const state = this.loadState();
      this.saveState({
        ...state,
        missions
      });
      return {
        success: true,
        awardedXP: claimResult.awardedAmount,
        message: `Tabriklaymiz! +${claimResult.awardedAmount} XP muvaffaqiyatli qo'shildi.`
      };
    }

    return { success: false, awardedXP: 0, message: 'Takroriy mukofot olish taqiqlangan.' };
  }

  /**
   * Get Active Seasonal Event
   */
  public static getActiveSeason(): SeasonalEvent {
    const progress = loadProgress();
    const userXP = progress.xp || 0;
    const seasonLevel = Math.min(10, Math.max(1, Math.floor(userXP / 300) + 1));

    return {
      id: 'season-1-genesis',
      seasonNumber: 1,
      title: 'Genesis Code Awakening',
      titleUz: '1-Mavsum: Dasturlash Uyg\'onishi',
      tagline: 'Platformaning birinchi rasmiy kiber-mavsumi va maxsus mukofotlar',
      startDate: '2026-11-01',
      endDate: '2026-12-31',
      currentLevel: seasonLevel,
      currentXP: userXP,
      maxLevel: 10,
      rewards: [
        { level: 1, titleUz: 'Boshlang\'ich Kiber-Bosh kiyim', xpBonus: 50, badgeName: 'Genesis Pioneer', isClaimed: true },
        { level: 2, titleUz: 'Neon Terminal Mavzusi', xpBonus: 75, badgeName: 'Terminal Hacker', isClaimed: seasonLevel >= 2 },
        { level: 3, titleUz: 'Bug Hunter Oltin Quroli', xpBonus: 100, badgeName: 'Bug Slayer', isClaimed: seasonLevel >= 3 },
        { level: 5, titleUz: 'Virtual 3D Laboratoriya Kaliti', xpBonus: 150, badgeName: 'Lab Master', isClaimed: seasonLevel >= 5 },
        { level: 10, titleUz: 'Cyber Architect Grand Unvoni', xpBonus: 500, badgeName: 'Cyber Grandmaster', isClaimed: seasonLevel >= 10 }
      ]
    };
  }

  /**
   * Team achievements list
   */
  public static getTeamAchievements(): TeamAchievement[] {
    return [
      {
        id: 'team-ach-1',
        titleUz: 'Alfa Jamoasi: 1,000 XP Marrasi',
        descriptionUz: 'Jamoa umumiy hisobida 1,000 XP to\'plash.',
        category: 'collaboration',
        targetMetric: 1000,
        currentMetric: 740,
        xpPerMember: 100,
        isUnlocked: false
      },
      {
        id: 'team-ach-2',
        titleUz: 'Xatolar Qotillari: 50 ta Bug',
        descriptionUz: 'Jamoa bilan hamkorlikda 50 ta xatoni bartaraf etish.',
        category: 'mastery',
        targetMetric: 50,
        currentMetric: 38,
        xpPerMember: 150,
        isUnlocked: false
      },
      {
        id: 'team-ach-3',
        titleUz: 'Ekspress Yechim: 120 soniya',
        descriptionUz: 'Jamoaviy topshiriqni 2 daqiqadan kam vaqtda bajarish.',
        category: 'speed',
        targetMetric: 1,
        currentMetric: 1,
        xpPerMember: 80,
        isUnlocked: true
      }
    ];
  }

  private static getDefaultStats(): PersonalGamificationStats {
    const progress = loadProgress();
    return {
      totalXP: progress.xp || 0,
      currentStreakDays: progress.dailyStreak || 1,
      highestStreakDays: Math.max(progress.dailyStreak || 1, 5),
      completedMissionsCount: 3,
      bugsFixedCount: 4,
      simulatorExperimentsRun: 2,
      universeSectorsCleared: 1
    };
  }

  private static loadState(): any {
    try {
      const raw = localStorage.getItem(GAMIFICATION_STATE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  private static saveState(state: any): void {
    try {
      localStorage.setItem(GAMIFICATION_STATE_KEY, JSON.stringify(state));
    } catch (_) {}
  }
}
