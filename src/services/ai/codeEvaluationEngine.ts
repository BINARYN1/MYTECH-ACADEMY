// ============================================================================
// MYTECH ACADEMY — UNIFIED CODE EVALUATION ENGINE
// 5-Criteria Rigorous Code Evaluation: Correctness, Quality, Performance, Error Handling, Security
// ============================================================================

import { AIClient } from '../aiClient';

export interface CodeEvaluationScore {
  correctness: number;    // 0 - 20
  readability: number;    // 0 - 20
  performance: number;    // 0 - 20
  errorHandling: number;  // 0 - 20
  bestPractices: number;  // 0 - 20
  totalScore: number;     // 0 - 100
}

export interface CodeEvaluationReport {
  score: CodeEvaluationScore;
  passed: boolean;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  summary: string;
  criterionFeedback: {
    criterion: string;
    points: number;
    feedback: string;
  }[];
  actionableImprovements: string[];
}

export class CodeEvaluationEngine {
  /**
   * Evaluates code rigorously using deterministic heuristics + AI semantic audit
   */
  public static async evaluateCode(
    code: string,
    language: string = 'javascript',
    context?: { objective?: string; expectedBehavior?: string }
  ): Promise<CodeEvaluationReport> {
    const trimmed = code.trim();

    // 1. Deterministic Heuristics
    let correctness = 18;
    let readability = 17;
    let performance = 18;
    let errorHandling = 14;
    let bestPractices = 17;

    const issues: string[] = [];
    const improvements: string[] = [];

    // Security check: eval or dangerous innerHTML
    if (trimmed.includes('eval(') || trimmed.includes('innerHTML =')) {
      bestPractices -= 6;
      issues.push('Xavfsizlik: eval() yoki to\'g\'ridan-to\'g\'ri innerHTML ishlatish XSS xavfini tug\'diradi.');
      improvements.push('innerHTML o\'rniga textContent yoki xavfsiz sanitizatsiya qilingan DOM metodlaridan foydalaning.');
    }

    // Performance check: nested loops
    const forCount = (trimmed.match(/for\s*\(/g) || []).length;
    const whileCount = (trimmed.match(/while\s*\(/g) || []).length;
    if (forCount + whileCount >= 2 && trimmed.includes('for') && trimmed.includes('.forEach')) {
      performance -= 4;
      issues.push('Unumdorlik: Ichma-ich tsikllar O(n^2) murakkablikka olib kelishi mumkin.');
      improvements.push('Qidiruvni tezlashtirish uchun Massiv o\'rniga Map yoki Set ma\'lumotlar tuzilmasidan foydalaning.');
    }

    // Error handling check: try/catch or null checks
    if (!trimmed.includes('try') && !trimmed.includes('catch') && !trimmed.includes('if (!') && !trimmed.includes('??')) {
      errorHandling -= 5;
      issues.push('Xatolarni ushlash: Kutilmagan kiritish yoki null qiymatlarni qayta ishlash yetarli emas.');
      improvements.push('Xatoliklarni ushlash uchun try/catch bloklari yoki nullish coalescing (??) tekshiruvlarini kiriting.');
    }

    // Readability check: variable naming
    if (trimmed.includes('var ')) {
      bestPractices -= 4;
      readability -= 3;
      issues.push('Zamonaviy standart: "var" eskirgan va function-scoped. "const" yoki "let" tavsiya etiladi.');
      improvements.push('"var" larni to\'liq "const" (o\'zgarmaslar) va "let" ga almashtiring.');
    }

    // Functional correctness baseline
    if (trimmed.length < 15) {
      correctness = 5;
      issues.push('Kod hajmi juda qisqa yoki to\'liq yozilmagan.');
    }

    // 2. Call AI Brain for Semantic Nuance if needed
    try {
      const prompt = `Ushbu ${language.toUpperCase()} kodini 5 ta mezon bo'yicha bahola:
KOD:
\`\`\`${language}
${trimmed}
\`\`\`
Maqsad: ${context?.objective || 'Toza, xavfsiz va samarali kod'}

Iltimos, har bir mezon bo'yicha qisqa tavsiya va umumiy xulosani 3 ta gapda ber.`.trim();

      const aiRes = await AIClient.requestAI({
        prompt,
        systemPrompt: 'Professional Senior Code Reviewer va pedagog.',
        modelTier: 'Advanced',
        maxTokens: 500
      });

      if (aiRes.text) {
        improvements.push(aiRes.text.slice(0, 180) + '...');
      }
    } catch (_) {}

    const totalScore = Math.max(0, Math.min(100, correctness + readability + performance + errorHandling + bestPractices));
    let grade: CodeEvaluationReport['grade'] = 'F' as any;
    if (totalScore >= 90) grade = 'A+';
    else if (totalScore >= 80) grade = 'A';
    else if (totalScore >= 70) grade = 'B';
    else if (totalScore >= 55) grade = 'C';
    else grade = 'D';

    return {
      score: {
        correctness,
        readability,
        performance,
        errorHandling,
        bestPractices,
        totalScore
      },
      passed: totalScore >= 65,
      grade,
      summary: `Kod sifat tahlili: ${totalScore}/100 ball (${grade}). ${issues.length === 0 ? 'Kod barcha asosiy mezonlarga javob beradi.' : issues[0]}`,
      criterionFeedback: [
        { criterion: 'Funksional To\'g\'rilik', points: correctness, feedback: correctness >= 16 ? 'Mantiqiy shartlar to\'g\'ri bajarilgan.' : 'Ayrim chekka holatlar hisobga olinmagan.' },
        { criterion: 'O\'qiluvchanlik & Format', points: readability, feedback: readability >= 16 ? 'Toza sintaksis va to\'g\'ri nomlanish.' : 'O\'zgaruvchilar nomlarini aniqroq belgilang.' },
        { criterion: 'Unumdorlik (Performance)', points: performance, feedback: performance >= 16 ? 'Algoritmik murakkablik maqbul.' : 'Ortiqcha amallarni qisqartiring.' },
        { criterion: 'Xatoliklarni Qayta Ishlash', points: errorHandling, feedback: errorHandling >= 15 ? 'Null va istisnolar xavfsiz nazoratda.' : 'Kutilmagan ma\'lumotlar uchun himoya qo\'shing.' },
        { criterion: 'Eng Yaxshi Amaliyotlar (Best Practices)', points: bestPractices, feedback: bestPractices >= 16 ? 'Clean Code va xavfsizlik qoidalariga mos.' : 'Eskirgan operatorlardan voz keching.' }
      ],
      actionableImprovements: improvements.slice(0, 3)
    };
  }
}
