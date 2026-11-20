// ==========================================
// MYTECH ACADEMY — RPG PROGRESS & GAME MASTER SERVICE
// Quests Tracking, 3D Room State, Skill Tree & AI Coach Engine
// ==========================================

import {
  Quest,
  QuestActionTrigger,
  UserRoomConfig,
  RoomItem,
  SkillBranch,
  SkillNode,
  LearningDiagnostic,
  AICoachConsultation
} from '../types/rpg';
import { INITIAL_QUESTS } from '../data/rpg/questsData';
import { ROOM_ITEMS_CATALOG, DEFAULT_USER_ROOM_CONFIG } from '../data/rpg/roomItemsData';
import { SKILL_TREE_BRANCHES } from '../data/rpg/skillTreeData';
import { UserProgress } from '../types';

const QUESTS_STORAGE_KEY = 'mytech_rpg_quests_v1';
const ROOM_STORAGE_KEY = 'mytech_rpg_room_config_v1';
const COACH_STORAGE_KEY = 'mytech_rpg_coach_history_v1';

export class RPGProgressService {
  // ==========================================
  // 1. QUEST SYSTEM ENGINE
  // ==========================================

  public static loadQuests(): Quest[] {
    try {
      const saved = localStorage.getItem(QUESTS_STORAGE_KEY);
      if (saved) {
        const parsed: Quest[] = JSON.parse(saved);
        // Merge with initial in case new quests were added
        const initialMap = new Map(INITIAL_QUESTS.map((q) => [q.id, q]));
        return parsed.map((q) => {
          const initial = initialMap.get(q.id);
          return initial ? { ...initial, ...q } : q;
        });
      }
    } catch (_) {}
    return INITIAL_QUESTS;
  }

  public static saveQuests(quests: Quest[]): void {
    try {
      localStorage.setItem(QUESTS_STORAGE_KEY, JSON.stringify(quests));
    } catch (_) {}
  }

  // Trigger quest action advancement
  public static triggerQuestAction(
    trigger: QuestActionTrigger,
    incrementCount: number = 1
  ): { updatedQuests: Quest[]; newlyCompleted: Quest[] } {
    const quests = this.loadQuests();
    const newlyCompleted: Quest[] = [];

    const updatedQuests = quests.map((q) => {
      if (q.status !== 'active') return q;
      if (q.triggerType === trigger) {
        const newCount = Math.min(q.targetCount, q.currentCount + incrementCount);
        const isNowCompleted = newCount >= q.targetCount;
        if (isNowCompleted && q.status === 'active') {
          newlyCompleted.push({ ...q, currentCount: newCount, status: 'completed' });
          return { ...q, currentCount: newCount, status: 'completed' as const };
        }
        return { ...q, currentCount: newCount };
      }
      return q;
    });

    this.saveQuests(updatedQuests);
    return { updatedQuests, newlyCompleted };
  }

  public static claimQuest(
    questId: string,
    onRewardXp: (xp: number) => void
  ): Quest[] {
    const quests = this.loadQuests();
    const updated = quests.map((q) => {
      if (q.id === questId && q.status === 'completed') {
        onRewardXp(q.xpReward);
        return { ...q, status: 'claimed' as const };
      }
      return q;
    });
    this.saveQuests(updated);
    return updated;
  }

  // ==========================================
  // 2. PERSONAL 3D ROOM ENGINE
  // ==========================================

  public static loadRoomConfig(): UserRoomConfig {
    try {
      const saved = localStorage.getItem(ROOM_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (_) {}
    return DEFAULT_USER_ROOM_CONFIG;
  }

  public static saveRoomConfig(config: UserRoomConfig): void {
    try {
      localStorage.setItem(ROOM_STORAGE_KEY, JSON.stringify(config));
    } catch (_) {}
  }

  public static isItemUnlocked(
    item: RoomItem,
    userLevel: number,
    userXp: number
  ): boolean {
    return userLevel >= item.unlockLevel || userXp >= item.unlockXpRequired;
  }

  // ==========================================
  // 3. SKILL TREE DYNAMIC GRAPH ENGINE
  // ==========================================

  public static computeSkillBranches(completedLessons: string[]): SkillBranch[] {
    const completedSet = new Set(completedLessons);

    return SKILL_TREE_BRANCHES.map((branch) => {
      const nodeStatusMap = new Map<string, SkillNode['status']>();

      const nodes = branch.nodes.map((node) => {
        // Calculate mastery percentage based on associated lessons
        let completedCount = 0;
        if (node.associatedLessonIds.length > 0) {
          completedCount = node.associatedLessonIds.filter((id) => completedSet.has(id)).length;
        }

        const isFullyCompleted =
          node.associatedLessonIds.length > 0
            ? completedCount === node.associatedLessonIds.length
            : completedCount > 0;

        const masteryPercentage =
          node.associatedLessonIds.length > 0
            ? Math.round((completedCount / node.associatedLessonIds.length) * 100)
            : 0;

        // Check prerequisites
        const allPrereqsMet = node.prerequisites.every((prereqId) => {
          const prereqStatus = nodeStatusMap.get(prereqId);
          return prereqStatus === 'completed';
        });

        let status: SkillNode['status'] = 'locked';
        if (isFullyCompleted) {
          status = 'completed';
        } else if (completedCount > 0) {
          status = 'in_progress';
        } else if (node.prerequisites.length === 0 || allPrereqsMet) {
          status = 'available';
        } else {
          status = 'locked';
        }

        nodeStatusMap.set(node.id, status);

        return {
          ...node,
          masteryPercentage,
          status
        };
      });

      return {
        ...branch,
        nodes
      };
    });
  }

  // ==========================================
  // 4. AI PERSONAL COACH DIAGNOSTICS & GEMINI
  // ==========================================

  public static generateLearningDiagnostic(
    userProgress: UserProgress,
    quests: Quest[],
    skillBranches: SkillBranch[]
  ): LearningDiagnostic {
    const xp = userProgress.xp || 0;
    const overallLevel = Math.max(1, Math.floor(xp / 250) + 1);
    const completedCount = userProgress.completedLessons?.length || 0;

    // Detect weak topics from detectedWeaknesses or quiz mistakes
    const weakTopics: string[] = [];
    if (userProgress.detectedWeaknesses && userProgress.detectedWeaknesses.length > 0) {
      userProgress.detectedWeaknesses.forEach((w) => weakTopics.push(w.topicName));
    }
    if (weakTopics.length === 0) {
      weakTopics.push('Sintaksis aniqligi', 'CSS Selektorlar');
    }

    // Detect strong topics
    const strongTopics = ['HTML Hujjat Tuzilishi', 'Asosiy Teglar (h1, p)'];

    // Identify next recommended lesson
    const nextRecommendedLesson = {
      id: 'html-06-h1',
      titleUz: 'HTML h1 Sarlavha Elementi',
      reasonUz: 'Boshlang\'ich bilimlarni mustahkamlash va birinchi amaliy matn tuzilmasini yaratish uchun.'
    };

    const recommendedQuests = quests
      .filter((q) => q.status === 'active')
      .slice(0, 3)
      .map((q) => q.titleUz);

    return {
      totalXp: xp,
      overallLevel,
      completedLessonsCount: completedCount,
      activeTrackName: 'Frontend Veb Dasturlash',
      studyStreakDays: userProgress.dailyStreak || 1,
      weakTopics,
      strongTopics,
      nextRecommendedLesson,
      recommendedQuests
    };
  }

  public static async consultAICoach(
    query: string,
    diagnostic: LearningDiagnostic
  ): Promise<AICoachConsultation> {
    const apiKey =
      localStorage.getItem('mytech_gemini_api_key') ||
      import.meta.env.VITE_GEMINI_API_KEY ||
      '';

    const systemPrompt = `
Sen MYTECH ACADEMY platformasining "AI Personal Coach" (Shaxsiy IT Murabbiy)san.
O'quvchi ma'lumotlari:
- Level: ${diagnostic.overallLevel} (${diagnostic.totalXp} XP)
- Tugatilgan darslar: ${diagnostic.completedLessonsCount} ta
- Yo'nalish: ${diagnostic.activeTrackName}
- Zaif tomonlar: ${diagnostic.weakTopics.join(', ')}
- Kuchli tomonlar: ${diagnostic.strongTopics.join(', ')}

Vazifang:
1. O'quvchining savoliga qisqa, samimiy va professional o'zbek tilida javob ber (maksimum 3 ta gap).
2. Bugun va bu hafta nimalarga e'tibor qaratishi bo'yicha 2 ta aniq o'quv rejasini quyidagi formatda ber:
[PLAN: 1-vazifa | 2-vazifa]
3. O'quvchiga ortiqcha falsafasiz, haqiqiy koderlik ruhiyati beruvchi bitta motivatsion maslahat ber:
[ADVICE: maslahat matni]
`.trim();

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
      const payload = {
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemPrompt}\n\nO'quvchi murojaati: "${query}"` }]
          }
        ],
        generationConfig: { temperature: 0.7, maxOutputTokens: 300 }
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error(`API HTTP ${res.status}`);

      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

      let reply = rawText;
      let planItems: string[] = [
        'Bugun HTML h1 va h2 teglarining farqini amalda sinab ko\'ring.',
        'MYLANG bo\'limida 5 ta yangi IT so\'zini o\'rganing.'
      ];
      let advice = 'Kichik, lekin har kungi intizomli qadamlar yirik loyihalarning asosidir!';

      const planMatch = rawText.match(/\[PLAN:\s*(.*?)\]/i);
      if (planMatch) {
        planItems = planMatch[1].split('|').map((s: string) => s.trim());
        reply = reply.replace(/\[PLAN:.*?\]/gi, '').trim();
      }

      const adviceMatch = rawText.match(/\[ADVICE:\s*(.*?)\]/i);
      if (adviceMatch) {
        advice = adviceMatch[1].trim();
        reply = reply.replace(/\[ADVICE:.*?\]/gi, '').trim();
      }

      return {
        id: 'coach_' + Date.now(),
        query,
        replyUz: reply || 'Siz bilan har kuni reja tuzishga tayyorman!',
        studyPlanSuggestions: planItems,
        motivationalAdvice: advice,
        timestamp: Date.now()
      };
    } catch (err) {
      console.warn('AI Coach fallback used:', err);
      return {
        id: 'coach_' + Date.now(),
        query,
        replyUz: `Salom! Siz hozirda ${diagnostic.overallLevel}-darajadasiz. Bugungi eng muhim vazifangiz — "${diagnostic.nextRecommendedLesson.titleUz}" darsini yakunlashdir.`,
        studyPlanSuggestions: [
          'Kunlik 1 ta dars va 3 ta mashqni bajaring.',
          'Zaif mavzularni qayta takrorlang.'
        ],
        motivationalAdvice: 'Hech qachon xatolardan qo\'rqmang, xatolar — o\'sish belgisidir!',
        timestamp: Date.now()
      };
    }
  }
}
