// ==========================================
// MYTECH ACADEMY — INTELLIGENCE ANALYTICS SERVICE
// Calculates 8-Domain Skill Radar, Mastery Index & Weakness Diagnostics
// ==========================================

import { UserProgress } from '../types';

export interface TechSkillProficiency {
  domain: string;
  key: 'html' | 'css' | 'javascript' | 'react' | 'python' | 'backend' | 'database' | 'ai';
  score: number; // 0 - 100%
  levelTitle: string;
  completedTasks: number;
  totalTasks: number;
  color: string;
}

export interface WeaknessDiagnostic {
  domain: string;
  topicUz: string;
  descriptionUz: string;
  severity: 'low' | 'medium' | 'high';
  actionableStepUz: string;
  recommendedRoute: string;
}

export interface IntelligenceReport {
  studentIqIndex: number; // e.g. 100 - 160
  masteryTitleUz: string;
  totalStudyHours: number;
  codeLinesEstimated: number;
  completedQuizzesCount: number;
  defeatedBossesCount: number;
  skills: TechSkillProficiency[];
  weaknesses: WeaknessDiagnostic[];
  strengths: string[];
}

export class IntelligenceAnalyticsService {
  /**
   * Calculate full intelligence report based on real user progress and local logs
   */
  static generateReport(progress: UserProgress | null): IntelligenceReport {
    const completed = progress?.completedLessons || [];
    const defeatedBosses: string[] = (() => {
      try {
        const s = localStorage.getItem('mytech_defeated_bosses');
        return s ? JSON.parse(s) : [];
      } catch {
        return [];
      }
    })();

    // Count completions per domain
    const htmlCount = completed.filter((id) => id.includes('html') || id.includes('module')).length;
    const cssCount = completed.filter((id) => id.includes('css')).length;
    const jsCount = completed.filter((id) => id.includes('js') || id.includes('javascript')).length;
    const reactCount = completed.filter((id) => id.includes('react')).length;
    const pythonCount = completed.filter((id) => id.includes('python')).length;
    const backendCount = completed.filter((id) => id.includes('backend') || id.includes('node')).length;
    const dbCount = completed.filter((id) => id.includes('database') || id.includes('sql')).length;
    const aiCount = completed.filter((id) => id.includes('ai') || id.includes('ml')).length;

    // Helper to compute score with baseline bonus
    const calcScore = (count: number, hasBossDefeated: boolean, baseWeight: number = 10) => {
      const bossBonus = hasBossDefeated ? 25 : 0;
      const raw = count * baseWeight + bossBonus;
      return Math.min(100, Math.max(15, raw));
    };

    const getLevelTitle = (score: number) => {
      if (score >= 85) return 'Master (Katta Mutaxassis)';
      if (score >= 65) return 'Advanced (Ilg\'or)';
      if (score >= 40) return 'Intermediate (O\'rta)';
      return 'Novice (Boshlovchi)';
    };

    const skills: TechSkillProficiency[] = [
      {
        domain: 'HTML5 & A11y',
        key: 'html',
        score: calcScore(htmlCount, defeatedBosses.includes('boss-html'), 12),
        levelTitle: getLevelTitle(calcScore(htmlCount, defeatedBosses.includes('boss-html'), 12)),
        completedTasks: htmlCount + (defeatedBosses.includes('boss-html') ? 1 : 0),
        totalTasks: 10,
        color: '#f97316'
      },
      {
        domain: 'CSS3 & Responsive',
        key: 'css',
        score: calcScore(cssCount, defeatedBosses.includes('boss-css'), 12),
        levelTitle: getLevelTitle(calcScore(cssCount, defeatedBosses.includes('boss-css'), 12)),
        completedTasks: cssCount + (defeatedBosses.includes('boss-css') ? 1 : 0),
        totalTasks: 10,
        color: '#3b82f6'
      },
      {
        domain: 'JavaScript ES6+',
        key: 'javascript',
        score: calcScore(jsCount, defeatedBosses.includes('boss-javascript'), 14),
        levelTitle: getLevelTitle(calcScore(jsCount, defeatedBosses.includes('boss-javascript'), 14)),
        completedTasks: jsCount + (defeatedBosses.includes('boss-javascript') ? 1 : 0),
        totalTasks: 12,
        color: '#eab308'
      },
      {
        domain: 'React & Virtual DOM',
        key: 'react',
        score: calcScore(reactCount, defeatedBosses.includes('boss-react'), 15),
        levelTitle: getLevelTitle(calcScore(reactCount, defeatedBosses.includes('boss-react'), 15)),
        completedTasks: reactCount + (defeatedBosses.includes('boss-react') ? 1 : 0),
        totalTasks: 12,
        color: '#06b6d4'
      },
      {
        domain: 'Python & Algoritmlar',
        key: 'python',
        score: calcScore(pythonCount, defeatedBosses.includes('boss-python'), 14),
        levelTitle: getLevelTitle(calcScore(pythonCount, defeatedBosses.includes('boss-python'), 14)),
        completedTasks: pythonCount + (defeatedBosses.includes('boss-python') ? 1 : 0),
        totalTasks: 12,
        color: '#10b981'
      },
      {
        domain: 'Backend & REST API',
        key: 'backend',
        score: calcScore(backendCount, defeatedBosses.includes('boss-backend'), 15),
        levelTitle: getLevelTitle(calcScore(backendCount, defeatedBosses.includes('boss-backend'), 15)),
        completedTasks: backendCount + (defeatedBosses.includes('boss-backend') ? 1 : 0),
        totalTasks: 10,
        color: '#8b5cf6'
      },
      {
        domain: 'SQL & Database',
        key: 'database',
        score: calcScore(dbCount, defeatedBosses.includes('boss-database'), 16),
        levelTitle: getLevelTitle(calcScore(dbCount, defeatedBosses.includes('boss-database'), 16)),
        completedTasks: dbCount + (defeatedBosses.includes('boss-database') ? 1 : 0),
        totalTasks: 8,
        color: '#0284c7'
      },
      {
        domain: 'Sun\'iy Ong & AI Prompting',
        key: 'ai',
        score: calcScore(aiCount, defeatedBosses.includes('boss-ai'), 18),
        levelTitle: getLevelTitle(calcScore(aiCount, defeatedBosses.includes('boss-ai'), 18)),
        completedTasks: aiCount + (defeatedBosses.includes('boss-ai') ? 1 : 0),
        totalTasks: 8,
        color: '#d946ef'
      }
    ];

    // Calculate Average Score & Kiber IQ Index
    const avgScore = Math.round(skills.reduce((sum, s) => sum + s.score, 0) / skills.length);
    const studentIqIndex = Math.round(95 + (avgScore / 100) * 45); // 95 - 140 scale

    let masteryTitleUz = 'Boshlang\'ich Kod Izlanuvchisi';
    if (studentIqIndex >= 135) masteryTitleUz = 'Kiber Intellekt Arxitektori (Grandmaster)';
    else if (studentIqIndex >= 120) masteryTitleUz = 'Ilg\'or Algoritmik Tahlilchi (Senior)';
    else if (studentIqIndex >= 110) masteryTitleUz = 'Mustaqil Amaliy Dasturchi (Middle)';

    // Strengths
    const strengths = skills
      .filter((s) => s.score >= 50)
      .map((s) => `${s.domain} (${s.score}%)`);

    // Weaknesses Diagnostics
    const weaknesses: WeaknessDiagnostic[] = [];
    const lowestSkills = [...skills].sort((a, b) => a.score - b.score).slice(0, 3);

    for (const lowest of lowestSkills) {
      if (lowest.score < 60) {
        if (lowest.key === 'javascript') {
          weaknesses.push({
            domain: lowest.domain,
            topicUz: 'Asinxron Dasturlash va Event Loop',
            descriptionUz: 'Promise zanjiri va microtask navbatlarida amaliy tajriba yetishmayapti.',
            severity: 'high',
            actionableStepUz: 'Async Leviathan boss arenasida amaliy test topshiriqlarini bajaring.',
            recommendedRoute: '/boss-battle/boss-javascript'
          });
        } else if (lowest.key === 'react') {
          weaknesses.push({
            domain: lowest.domain,
            topicUz: 'Custom Hooks & Immutable State',
            descriptionUz: 'Holatni (state) mutatsiyasiz boshqarishda qo\'shimcha mashq zarur.',
            severity: 'medium',
            actionableStepUz: 'React Nexus Core arenasida state management topshirig\'ini yeching.',
            recommendedRoute: '/boss-battle/boss-react'
          });
        } else if (lowest.key === 'database') {
          weaknesses.push({
            domain: lowest.domain,
            topicUz: 'Relatsion JOINlar va Xotira Indekslari',
            descriptionUz: 'SQL so\'rovlarida bog\'lanishlar samaradorligini oshirish kerak.',
            severity: 'medium',
            actionableStepUz: 'SQL Kraken arenasida In-Memory Join mashqini bajaring.',
            recommendedRoute: '/boss-battle/boss-database'
          });
        } else {
          weaknesses.push({
            domain: lowest.domain,
            topicUz: `${lowest.domain} Amaliyoti`,
            descriptionUz: 'Ushbu yo\'nalishda kamroq dars yakunlangan.',
            severity: 'low',
            actionableStepUz: 'Mavzu bo\'yicha darslarni yakunlab XP to\'plang.',
            recommendedRoute: '/courses'
          });
        }
      }
    }

    return {
      studentIqIndex,
      masteryTitleUz,
      totalStudyHours: Math.max(2, Math.round((progress?.xp || 0) / 120)),
      codeLinesEstimated: Math.max(50, (progress?.xp || 0) * 4),
      completedQuizzesCount: completed.length,
      defeatedBossesCount: defeatedBosses.length,
      skills,
      weaknesses,
      strengths: strengths.length > 0 ? strengths : ['HTML5 Asoslari (30%)']
    };
  }
}
