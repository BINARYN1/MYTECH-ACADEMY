// ==========================================
// MYTECH ACADEMY — MISSION CODE VALIDATION ENGINE
// Safe DOM Parsing, AST Checks & Progressive Socratic Hints
// ==========================================

import { AITeacherEngine } from '../../services/aiTeacherEngine';

export interface ValidationRule {
  id: string;
  label: string;
  check: (code: string, doc: Document | null) => boolean;
  errorMessage: string;
  hintLevel1: string; // High-level direction
  hintLevel2: string; // Specific tag / structure advice
  hintLevel3: string; // Scaffold / syntax snippet
}

export interface ValidationResult {
  passed: boolean;
  score: number; // 0 - 100%
  rules: {
    id: string;
    label: string;
    passed: boolean;
    errorMessage?: string;
    hintLevel1?: string;
    hintLevel2?: string;
    hintLevel3?: string;
  }[];
  activeHint?: string;
  hintLevel: number;
  generalFeedback: string;
}

export class MissionValidationService {
  /**
   * Safely parse user HTML code into a sandboxed DOM Document
   */
  public static parseHTML(code: string): Document | null {
    try {
      if (typeof window === 'undefined' || !window.DOMParser) return null;
      const parser = new DOMParser();
      // Parse as text/html; DOMParser is sandboxed and does not execute scripts
      return parser.parseFromString(code, 'text/html');
    } catch (e) {
      console.warn('DOMParser failed:', e);
      return null;
    }
  }

  /**
   * Validate HTML code against an array of rules with progressive hint support
   */
  public static validate(
    code: string,
    rules: ValidationRule[],
    currentHintLevel: number = 1
  ): ValidationResult {
    const trimmed = code.trim();
    if (!trimmed) {
      return {
        passed: false,
        score: 0,
        rules: rules.map(r => ({
          id: r.id,
          label: r.label,
          passed: false,
          errorMessage: 'Kod maydoni bo\'sh. Iltimos, topshiriq kodini kiriting.'
        })),
        activeHint: 'Kod yozishni boshlang. Misol uchun: <h1>Shahar Terminali</h1>',
        hintLevel: 1,
        generalFeedback: 'Hali hech qanday kod kiritilmadi.'
      };
    }

    const doc = this.parseHTML(trimmed);
    let passedCount = 0;
    const ruleResults = [];
    let firstFailedRule: ValidationRule | null = null;

    for (const rule of rules) {
      let isOk = false;
      try {
        isOk = rule.check(trimmed, doc);
      } catch (err) {
        isOk = false;
      }

      if (isOk) {
        passedCount++;
        ruleResults.push({
          id: rule.id,
          label: rule.label,
          passed: true
        });
      } else {
        if (!firstFailedRule) {
          firstFailedRule = rule;
        }
        ruleResults.push({
          id: rule.id,
          label: rule.label,
          passed: false,
          errorMessage: rule.errorMessage,
          hintLevel1: rule.hintLevel1,
          hintLevel2: rule.hintLevel2,
          hintLevel3: rule.hintLevel3
        });
      }
    }

    const allPassed = passedCount === rules.length;
    const score = Math.round((passedCount / rules.length) * 100);

    let activeHint = '';
    const diagnosis = AITeacherEngine.diagnoseCode(trimmed, 'html');
    if (diagnosis.hasErrors && diagnosis.issues.length > 0) {
      activeHint = `[AI Tekshiruv]: ${diagnosis.issues[0].titleUz}. ${diagnosis.issues[0].messageUz} Yechim: ${diagnosis.issues[0].fixSuggestionUz}`;
    } else if (firstFailedRule) {
      if (currentHintLevel === 1) {
        activeHint = firstFailedRule.hintLevel1;
      } else if (currentHintLevel === 2) {
        activeHint = firstFailedRule.hintLevel2;
      } else {
        activeHint = firstFailedRule.hintLevel3;
      }
    }

    let generalFeedback = '';
    if (allPassed) {
      generalFeedback = 'Ajoyib natija! Barcha arxitektura talablari 100% to\'g\'ri bajarildi. Terminal to\'liq quvvatga ulandi.';
    } else if (passedCount > 0) {
      generalFeedback = `${passedCount}/${rules.length} ta talab bajarildi. Qolgan xatolarni tuzatish uchun maslahatdan foydalaning.`;
    } else {
      generalFeedback = 'Hali talablarga javob beradigan elementlar topilmadi. Maslahatga qarab boshlang.';
    }

    return {
      passed: allPassed,
      score,
      rules: ruleResults,
      activeHint,
      hintLevel: currentHintLevel,
      generalFeedback
    };
  }

  /**
   * Helper to check tag existence and non-empty content
   */
  public static hasTagWithText(doc: Document | null, tagName: string, minLength: number = 2): boolean {
    if (!doc) return false;
    const elements = doc.querySelectorAll(tagName);
    if (!elements || elements.length === 0) return false;
    for (let i = 0; i < elements.length; i++) {
      const text = elements[i].textContent?.trim() || '';
      if (text.length >= minLength) return true;
    }
    return false;
  }

  /**
   * Helper to check attribute presence
   */
  public static hasAttribute(doc: Document | null, selector: string, attrName: string): boolean {
    if (!doc) return false;
    const el = doc.querySelector(selector);
    return el ? el.hasAttribute(attrName) : false;
  }
}
