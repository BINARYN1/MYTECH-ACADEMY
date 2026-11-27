// ============================================================================
// MYTECH ACADEMY — LEARNING CONTEXT ENGINE
// Builds real, compact context snapshots from user progress, weaknesses & universe
// ============================================================================

import { LearningContextSnapshot, BrainQueryContext } from '../../types/aiBrain';
import { loadProgress } from '../../lib/storage';
import { getDueRevisions } from '../spacedRepetitionService';
import { UniverseProgressionService } from '../universeProgressionService';

export class LearningContextEngine {
  /**
   * Generates a real-time, privacy-safe snapshot of user's learning status
   */
  public static getContextSnapshot(contextOverride?: BrainQueryContext): LearningContextSnapshot {
    const progress = loadProgress();
    const universeState = UniverseProgressionService.getProgressionState();
    const dueRevisions = getDueRevisions(progress);

    // Extract weak topics
    const weakTopics = (progress.detectedWeaknesses || [])
      .filter((w) => w.mistakeCount > 0)
      .slice(0, 5)
      .map((w) => `${w.topicName} (${w.mistakeCount} marta xato)`);

    // Extract due revisions
    const dueList = dueRevisions.slice(0, 4).map((r) => ({
      id: r.id,
      title: r.title,
      intervalDays: r.intervalDays
    }));

    // Extract completed lessons count
    const completedLessonsCount = (progress.completedLessons || []).length;
    const completedUniverseSectorsCount = (universeState.completedNodeIds || []).length;

    // Calculate level based on XP
    const userLevel = Math.max(1, Math.floor(progress.xp / 500) + 1);

    return {
      userLevel,
      xp: progress.xp,
      enrolledTracks: progress.enrolledTracks || ['frontend'],
      completedLessonsCount,
      completedUniverseSectorsCount,
      activeWorldId: contextOverride?.worldId || universeState.activeWorldId,
      activeLessonTitle: contextOverride?.lessonTitle,
      weakTopics,
      dueRevisions: dueList,
      recentMistakes: (progress.detectedWeaknesses || []).slice(0, 3).map((w) => w.reason),
      learningGoals: [
        'Veb dasturlash va kiber-texnologiyalarni amaliy o\'rganish',
        'Toza, xavfsiz va optimallashtirilgan kod yozish ko\'nikmasi'
      ]
    };
  }

  /**
   * Compact prompt string representation (under ~200 tokens) for LLM injection
   */
  public static formatContextForPrompt(snapshot: LearningContextSnapshot): string {
    const lines: string[] = [
      `[O'QUVCHI TA'LIM KONTEKSTI]`,
      `- Bilim darajasi: ${snapshot.userLevel}-daraja (Jami XP: ${snapshot.xp})`,
      `- Yakunlangan darslar soni: ${snapshot.completedLessonsCount} ta`,
      `- Yakunlangan Koinot sektorlari: ${snapshot.completedUniverseSectorsCount} ta`
    ];

    if (snapshot.activeWorldId) {
      lines.push(`- Hozirgi faol Dunyo: ${snapshot.activeWorldId.toUpperCase()}`);
    }

    if (snapshot.activeLessonTitle) {
      lines.push(`- Hozirgi dars/topshiriq: "${snapshot.activeLessonTitle}"`);
    }

    if (snapshot.weakTopics.length > 0) {
      lines.push(`- Qayta ko'rib chiqish talab etiladigan mavzular: ${snapshot.weakTopics.join(', ')}`);
    }

    if (snapshot.dueRevisions.length > 0) {
      lines.push(`- Bugun takrorlanishi kerak bo'lgan mavzular: ${snapshot.dueRevisions.map((r) => r.title).join(', ')}`);
    }

    return lines.join('\n');
  }
}
