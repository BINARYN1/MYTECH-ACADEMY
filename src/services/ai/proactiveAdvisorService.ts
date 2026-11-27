// ============================================================================
// MYTECH ACADEMY — PROACTIVE LEARNING ADVISOR
// Generates intelligent, data-driven next steps based on real user progress & weaknesses
// ============================================================================

import { ProactiveRecommendation } from '../../types/aiBrain';
import { loadProgress } from '../../lib/storage';
import { getDueRevisions } from '../spacedRepetitionService';
import { UniverseProgressionService } from '../universeProgressionService';
import { LEARNING_WORLDS } from '../../data/universeData';

export class ProactiveAdvisorService {
  /**
   * Generates prioritized proactive recommendations based on real learning data
   */
  public static getRecommendations(): ProactiveRecommendation[] {
    const progress = loadProgress();
    const universeState = UniverseProgressionService.getProgressionState();
    const recommendations: ProactiveRecommendation[] = [];

    // 1. Spaced Repetition Due Check (High Priority)
    const dueItems = getDueRevisions(progress);
    if (dueItems.length > 0) {
      const topDue = dueItems[0];
      recommendations.push({
        id: `rec-rev-${topDue.id}`,
        type: 'spaced_revision',
        title: `Bilimni Mustahkamlash: ${topDue.title}`,
        description: `Ushbu mavzu bo'yicha SuperMemo SM-2 takrorlash vaqti keldi (${dueItems.length} ta mavzu kutmoqda).`,
        reason: 'Uzoq muddatli xotirada saqlash uchun o\'z vaqtida takrorlash zarur.',
        targetRoute: '/progress',
        priority: 'high',
        xpReward: 35
      });
    }

    // 2. Weakness Topic Check (High Priority)
    const criticalWeakness = (progress.detectedWeaknesses || []).find(
      (w) => w.mistakeCount >= 2
    );
    if (criticalWeakness) {
      recommendations.push({
        id: `rec-weak-${criticalWeakness.id}`,
        type: 'weakness_drill',
        title: `Bo'shliqni Yopish: ${criticalWeakness.topicName}`,
        description: `Siz ushbu mavzuda ${criticalWeakness.mistakeCount} marta qiyinchilikka duch keldingiz. Maxsus mashq orqali ko'nikmani oshiring.`,
        reason: criticalWeakness.reason || 'Mavzuni to\'liq o\'zlashtirish zarur.',
        targetRoute: criticalWeakness.lessonId ? `/lesson/${criticalWeakness.lessonId}` : '/progress',
        priority: 'high',
        xpReward: 50
      });
    }

    // 3. Learning Universe Next Sector Check (Medium Priority)
    const activeWorld = LEARNING_WORLDS[universeState.activeWorldId || 'html'];
    if (activeWorld) {
      const nextUncompletedSector = activeWorld.sectors.find(
        (s) => !universeState.completedNodeIds.includes(s.id)
      );
      if (nextUncompletedSector) {
        recommendations.push({
          id: `rec-uni-${nextUncompletedSector.id}`,
          type: 'universe_sector',
          title: `3D Dunyo Sektori: ${nextUncompletedSector.title}`,
          description: `${activeWorld.name} qasrining navbatdagi sektorini (${nextUncompletedSector.titleUz}) oching va kod yozing.`,
          reason: 'Koinot kiber-arxitekturasini bosqichma-bosqich tiklash.',
          targetRoute: `/world/${activeWorld.id}`,
          priority: 'medium',
          xpReward: nextUncompletedSector.xpReward
        });
      }
    }

    // 4. Next Lesson in Main Track (Fallback / Standard Priority)
    const completedCount = (progress.completedLessons || []).length;
    recommendations.push({
      id: 'rec-curriculum-next',
      type: 'next_lesson',
      title: 'Darslar Dasturi Bo\'yicha Ilgarilash',
      description: `Hozirgacha ${completedCount} ta dars muvaffaqiyatli yakunlandi. Yangi darsga o'ting va yangi ko'nikmalarni egallang.`,
      reason: 'Muntazam o\'rganish doimiy o\'sish garovidir.',
      targetRoute: '/tracks',
      priority: 'medium',
      xpReward: 40
    });

    return recommendations;
  }
}
