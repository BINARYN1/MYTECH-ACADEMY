// ============================================================================
// MYTECH ACADEMY — CAREER INTELLIGENCE SERVICE
// Real learning progress analysis, skill gap detection & career readiness reporting
// ============================================================================

import { CAREER_PATHS, CareerPathId, CareerPathDefinition, CareerSkill } from '../data/careerIntelligenceData';
import { loadProgress } from '../lib/storage';
import { UniverseProgressionService } from './universeProgressionService';

export interface SkillProgressItem {
  skill: CareerSkill;
  isMastered: boolean;
  completionPercent: number;
}

export interface CareerReadinessReport {
  path: CareerPathDefinition;
  readinessPercent: number;
  readinessLevel: 'Boshlang\'ich' | 'O\'rganish Bosqichida' | 'Junior Amaliyotchi' | 'Bozorga Tayyor';
  masteredSkillsCount: number;
  totalSkillsCount: number;
  skillsProgress: SkillProgressItem[];
  skillGaps: CareerSkill[];
  recommendedNextActions: string[];
}

export class CareerIntelligenceService {
  /**
   * Generates a verified career readiness report based on real learning data
   */
  public static getReadinessReport(pathId: CareerPathId): CareerReadinessReport {
    const path = CAREER_PATHS[pathId] || CAREER_PATHS.frontend;
    const progress = loadProgress();
    const universeState = UniverseProgressionService.getProgressionState();

    const completedLessonIds = new Set(progress.completedLessons || []);
    const completedNodeIds = new Set(universeState.completedNodeIds || []);

    const skillsProgress: SkillProgressItem[] = path.skills.map((skill) => {
      // Check if linked lessons are completed
      const totalLinked = skill.linkedLessonIds.length;
      if (totalLinked === 0) {
        // Fallback check against level
        const userLevel = Math.max(1, Math.floor(progress.xp / 500) + 1);
        const isMastered = userLevel >= skill.requiredLevel;
        return {
          skill,
          isMastered,
          completionPercent: isMastered ? 100 : Math.round((userLevel / skill.requiredLevel) * 100)
        };
      }

      const completedCount = skill.linkedLessonIds.filter((id) => completedLessonIds.has(id)).length;
      const isMastered = completedCount === totalLinked;
      const pct = Math.round((completedCount / totalLinked) * 100);

      return {
        skill,
        isMastered,
        completionPercent: pct
      };
    });

    const masteredSkillsCount = skillsProgress.filter((s) => s.isMastered).length;
    const totalSkillsCount = skillsProgress.length;
    const readinessPercent = totalSkillsCount > 0 ? Math.round((masteredSkillsCount / totalSkillsCount) * 100) : 0;

    let readinessLevel: CareerReadinessReport['readinessLevel'] = 'Boshlang\'ich';
    if (readinessPercent >= 90) readinessLevel = 'Bozorga Tayyor';
    else if (readinessPercent >= 70) readinessLevel = 'Junior Amaliyotchi';
    else if (readinessPercent >= 35) readinessLevel = 'O\'rganish Bosqichida';

    const skillGaps = skillsProgress.filter((s) => !s.isMastered).map((s) => s.skill);

    const recommendedNextActions: string[] = [];
    if (skillGaps.length > 0) {
      recommendedNextActions.push(`"${skillGaps[0].name}" mavzusi bo'yicha dars va amaliy topshiriqlarni yakunlang.`);
    }
    if (path.recommendedProjects.length > 0) {
      recommendedNextActions.push(`"${path.recommendedProjects[0]}" loyihasini Portfolio bo'limida yarating.`);
    }

    return {
      path,
      readinessPercent,
      readinessLevel,
      masteredSkillsCount,
      totalSkillsCount,
      skillsProgress,
      skillGaps,
      recommendedNextActions
    };
  }

  /**
   * Get all career reports summary
   */
  public static getAllReportsSummary(): Record<CareerPathId, { titleUz: string; percent: number; level: string }> {
    const result = {} as any;
    (Object.keys(CAREER_PATHS) as CareerPathId[]).forEach((id) => {
      const rep = this.getReadinessReport(id);
      result[id] = {
        titleUz: rep.path.titleUz,
        percent: rep.readinessPercent,
        level: rep.readinessLevel
      };
    });
    return result;
  }
}
