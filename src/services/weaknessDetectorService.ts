import { UserProgress, WeaknessTopic } from '../types';

/**
 * Weakness Detector Service for MYTECH ACADEMY
 * Tracks user failures in quizzes, tests, classwork and code reviews,
 * pinpoints specific conceptual gaps and generates targeted drills.
 */

export const detectAndRecordWeakness = (
  progress: UserProgress,
  weaknessData: {
    topicName: string;
    category: string;
    lessonId: string;
    lessonTitle: string;
    reason: string;
  }
): UserProgress => {
  const weaknesses = [...(progress.detectedWeaknesses || [])];
  const existingIdx = weaknesses.findIndex(w => w.lessonId === weaknessData.lessonId || w.topicName === weaknessData.topicName);

  if (existingIdx >= 0) {
    const item = weaknesses[existingIdx];
    weaknesses[existingIdx] = {
      ...item,
      mistakeCount: item.mistakeCount + 1,
      lastFailedAt: new Date().toISOString(),
      reason: weaknessData.reason || item.reason
    };
  } else {
    weaknesses.push({
      id: `weak-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      topicName: weaknessData.topicName,
      category: weaknessData.category,
      lessonId: weaknessData.lessonId,
      lessonTitle: weaknessData.lessonTitle,
      mistakeCount: 1,
      lastFailedAt: new Date().toISOString(),
      reason: weaknessData.reason,
      recommendedLessonId: weaknessData.lessonId,
      drillsCount: 0
    });
  }

  return {
    ...progress,
    detectedWeaknesses: weaknesses
  };
};

export const resolveWeakness = (
  progress: UserProgress,
  weaknessId: string
): UserProgress => {
  const current = progress.detectedWeaknesses || [];
  const updated = current.filter(w => w.id !== weaknessId);
  return {
    ...progress,
    xp: progress.xp + 30, // reward for mastering weak topic
    detectedWeaknesses: updated
  };
};

export interface WeaknessDrill {
  id: string;
  topicName: string;
  instruction: string;
  starterCode: string;
  solutionCode: string;
  explanation: string;
  requiredPattern: string;
}

export const generateDrillForWeakness = (weakness: WeaknessTopic): WeaknessDrill => {
  const nameLower = weakness.topicName.toLowerCase();

  if (nameLower.includes('doctype') || nameLower.includes('deklaratsiya')) {
    return {
      id: `drill-${weakness.id}`,
      topicName: weakness.topicName,
      instruction: 'Brauzer HTML5 standartida ishlashi uchun sahifaning birinchi qatoriga to\'g\'ri DOCTYPE deklaratsiyasini yozing.',
      starterCode: '<!-- Birinchi qatorga DOCTYPE yozing -->\n<html>\n</html>',
      solutionCode: '<!DOCTYPE html>\n<html>\n</html>',
      explanation: '<!DOCTYPE html> katta-kichik harflarga sezgir emas, ammo eng yuqorida turishi shart.',
      requiredPattern: '<!DOCTYPE html>'
    };
  }

  if (nameLower.includes('h1') || nameLower.includes('sarlavha')) {
    return {
      id: `drill-${weakness.id}`,
      topicName: weakness.topicName,
      instruction: '"MYTECH Platformasi" matnli yagona asosiy sahifa sarlavhasini (h1) to\'g\'ri oching va yoping.',
      starterCode: '<!-- h1 sarlavhasini yarating -->\n',
      solutionCode: '<h1>MYTECH Platformasi</h1>',
      explanation: '<h1> tegi juft teg bo\'lib, ochiluvchi <h1> va yopiluvchi </h1> dan iborat.',
      requiredPattern: '<h1>MYTECH Platformasi</h1>'
    };
  }

  if (nameLower.includes('href') || nameLower.includes('havola') || nameLower.includes('link')) {
    return {
      id: `drill-${weakness.id}`,
      topicName: weakness.topicName,
      instruction: 'https://mytech.uz manziliga olib boruvchi "Bizning Sayt" nomli to\'g\'ri havolani yarating.',
      starterCode: '<!-- a tegi va href atributidan foydalaning -->\n',
      solutionCode: '<a href="https://mytech.uz">Bizning Sayt</a>',
      explanation: '<a> tegida href atributi manzilni, ochilish va yopilish teglari orasidagi matn esa foydalanuvchiga ko\'rinadigan qismni belgilaydi.',
      requiredPattern: 'href="https://mytech.uz"'
    };
  }

  // Generic fallback drill
  return {
    id: `drill-${weakness.id}`,
    topicName: weakness.topicName,
    instruction: `"${weakness.topicName}" mavzusi bo'yicha namunaviy to'g'ri kodni yozing va mustahkamlang.`,
    starterCode: `<!-- ${weakness.topicName} bo'yicha toza kod yozing -->\n`,
    solutionCode: `<!-- To'g'ri yechim -->\n<div class="corrected">\n  <p>${weakness.topicName} o'zlashtirildi!</p>\n</div>`,
    explanation: weakness.reason || 'Kodni to\'g\'ri sintaksis va semantika bilan yozish talab etiladi.',
    requiredPattern: weakness.topicName
  };
};

export const ensureWeaknessDefaults = (progress: UserProgress): UserProgress => {
  if (progress.detectedWeaknesses && progress.detectedWeaknesses.length > 0) {
    return progress;
  }

  const sampleWeaknesses: WeaknessTopic[] = [
    {
      id: 'weak-h1-hierarchy',
      topicName: 'Sarlavhalar Ierarxiyasi (h1-h6)',
      category: 'HTML Semantikasi',
      lessonId: 'html-text-h1',
      lessonTitle: '<h1> Bosh Sarlavha Qoidasi',
      mistakeCount: 2,
      lastFailedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      reason: 'Sahifada birdan ortiq h1 ishlatilgan yoki sarlavha darajalari pog\'onama-pog\'ona (h1 -> h2 -> h3) o\'rniga sakrab o\'tilgan.',
      recommendedLessonId: 'html-text-h1',
      drillsCount: 0
    },
    {
      id: 'weak-tag-closing',
      topicName: 'Juft va Toq (Void) Teglar Farqi',
      category: 'HTML Sintaksisi',
      lessonId: 'html-text-br',
      lessonTitle: '<br> Qatorni Bo\'lish Elementi',
      mistakeCount: 3,
      lastFailedAt: new Date(Date.now() - 3600000 * 8).toISOString(),
      reason: '<br> yoki <hr> kabi bo\'sh teglarga noto\'g\'ri </br> yopiluvchi tegi yozilgan.',
      recommendedLessonId: 'html-text-br',
      drillsCount: 0
    }
  ];

  return {
    ...progress,
    detectedWeaknesses: sampleWeaknesses
  };
};
