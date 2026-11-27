// ============================================================================
// MYTECH ACADEMY — CODE INTELLIGENCE SERVICE
// Deep Code Analysis, Line-by-Line Explanation, React Debugger & Bug Diagnostics
// ============================================================================

import { AIClient } from '../aiClient';
import { AIMemoryManager } from './aiMemoryManager';

export interface CodeDiagnosisResult {
  hasError: boolean;
  problemSummary: string;
  rootCause: string;
  recommendedFix: string;
  pedagogicalLesson: string;
  fixedCodeSnippet?: string;
}

export class CodeIntelligenceService {
  /**
   * Explain code line by line with clear pedagogical insights
   */
  public static async explainCodeLineByLine(
    code: string,
    language: string = 'javascript'
  ): Promise<string> {
    const prompt = `Quyidagi ${language.toUpperCase()} kodini satrma-satr tahlil qilib, har bir qismning vazifasini o'quvchiga tushunarli qilib tushuntirib ber:

\`\`\`${language}
${code}
\`\`\`
Iltimos, javobni quyidagi tuzilmada ber:
1. Kodning umumiy vazifasi
2. Satrma-satr tushuntirish
3. E'tibor berish kerak bo'lgan muhim nuqtalar`.trim();

    const res = await AIClient.requestAI({
      prompt,
      systemPrompt: 'Sen professional dasturlash o\'qituvchisisan. Kodni tushunarli va ravon o\'zbek tilida tushuntir.',
      modelTier: 'Advanced',
      maxTokens: 900
    });

    return res.text;
  }

  /**
   * Diagnose bugs, syntax errors, and runtime exceptions
   */
  public static async diagnoseBug(
    code: string,
    errorMessage: string,
    language: string = 'javascript'
  ): Promise<CodeDiagnosisResult> {
    const prompt = `Ushbu ${language.toUpperCase()} kodida quyidagi xatolik yuz berdi:
XATOLIK MATNI: "${errorMessage}"

KOD:
\`\`\`${language}
${code}
\`\`\`

Iltimos, xatolikni chuqur tahlil qil va quyidagi JSON formatida javob ber:
{
  "problemSummary": "Xatolikning qisqa mazmuni",
  "rootCause": "Nima uchun bu xatolik yuz berganining tub sababi",
  "recommendedFix": "Xatoni bartaraf etish uchun qanday o'zgartirish kiritish kerak",
  "pedagogicalLesson": "Kelgusida bu kabi xatolarga yo'l qo'ymaslik uchun nimalarga e'tibor berish kerak",
  "fixedCodeSnippet": "To'g'rilangan toza kod"
}`.trim();

    try {
      const res = await AIClient.requestAI({
        prompt,
        systemPrompt: 'Faqat to\'g\'ri JSON formatida javob beradigan Senior Debugging Engine.',
        modelTier: 'Advanced',
        maxTokens: 800
      });

      // Parse JSON from response
      const jsonMatch = res.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        // Automatically save mistake to memory
        AIMemoryManager.recordMistake(language, parsed.problemSummary || errorMessage);

        return {
          hasError: true,
          problemSummary: parsed.problemSummary || 'Sintaktik yoki mantiqiy xatolik aniqlandi',
          rootCause: parsed.rootCause || 'Noma\'lum xatolik',
          recommendedFix: parsed.recommendedFix || 'Kodni qayta tekshiring',
          pedagogicalLesson: parsed.pedagogicalLesson || 'Sintaksis qoidalariga rioya qiling',
          fixedCodeSnippet: parsed.fixedCodeSnippet
        };
      }
    } catch (_) {}

    // Fallback diagnosis
    return {
      hasError: true,
      problemSummary: 'Koddagi xatolik qayd etildi',
      rootCause: errorMessage || 'Kompilyatsiya yoki ijro xatoligi',
      recommendedFix: 'O\'zgaruvchilar va qavslar to\'g\'ri yopilganligini tekshiring.',
      pedagogicalLesson: 'Dasturlashda har bir qavs va nuqta-vergul qat\'iy nazorat qilinishi kerak.'
    };
  }

  /**
   * Specialized React debugging (Hooks, Re-renders, Props, State)
   */
  public static async debugReactApp(
    componentCode: string,
    errorStack?: string
  ): Promise<string> {
    const prompt = `Ushbu React komponentini tahlil qil va yuz bergan muammoni aniqla:
XATOLIK: ${errorStack || 'Noma\'lum React ogohlantirishi / xatoligi'}

KOMPONENT KODI:
\`\`\`tsx
${componentCode}
\`\`\`

Tahlil davomida:
1. Hook qoidalariga rioya qilinganmi (Rules of Hooks)?
2. Cheksiz qayta chizilish (Infinite re-render loop) xavfi bormi?
3. useEffect dependency massivi to'g'rimi?
4. Clean code va performance takliflarini ber.`.trim();

    const res = await AIClient.requestAI({
      prompt,
      systemPrompt: 'Sen Senior React Architect va Performance Audit mutaxassisisan.',
      modelTier: 'Expert',
      maxTokens: 1000
    });

    return res.text;
  }
}
