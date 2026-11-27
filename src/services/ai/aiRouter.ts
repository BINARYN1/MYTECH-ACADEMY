// ============================================================================
// MYTECH ACADEMY — INTELLIGENT AI ROUTER
// Analyzes queries and context to route to specialized educational personas
// ============================================================================

import { AIDomain, AIIntent, BrainQueryRequest } from '../../types/aiBrain';
import { AITierLevel } from '../../types/aiTier';

export class AIRouter {
  /**
   * Intelligently classifies the user's intent and best domain
   */
  public static routeQuery(request: BrainQueryRequest): {
    domain: AIDomain;
    intent: AIIntent;
    recommendedTier: AITierLevel;
    systemPrompt: string;
  } {
    // If domain was explicitly provided, use it
    if (request.domain) {
      return this.buildRoutingResult(request.domain, request);
    }

    const queryLower = request.query.toLowerCase();
    const hasCode = Boolean(request.context?.code);
    const hasError = Boolean(request.context?.error);

    // 1. Robotics keywords check
    const roboticsKeywords = [
      'arduino', 'sensor', 'datchik', 'motor', 'pin', 'servo', 
      'l298n', 'hc-sr04', 'esp32', 'mikrokontroller', 'sxema', 'rezistor'
    ];
    if (roboticsKeywords.some((kw) => queryLower.includes(kw))) {
      return this.buildRoutingResult('robotics', request);
    }

    // 2. Career & Roadmap keywords check
    const careerKeywords = [
      'vakansiya', 'ish', 'rezyume', 'cv', 'intervyu', 'suhbat', 
      'maosh', 'junior', 'middle', 'senior', 'roadmap', 'karyera', 'portfolio'
    ];
    if (careerKeywords.some((kw) => queryLower.includes(kw))) {
      return this.buildRoutingResult('career', request);
    }

    // 3. Project & Architecture keywords check
    const projectKeywords = [
      'arxitektura', 'loyiha', 'baza strukturasi', 'sxema', 'folder structure', 
      'fullstack', 'api loyihalash', 'loyihani boshlash', 'mvp'
    ];
    if (projectKeywords.some((kw) => queryLower.includes(kw))) {
      return this.buildRoutingResult('project', request);
    }

    // 4. Coding & Debugging check
    const codeKeywords = [
      'xato', 'error', 'bug', 'ishlamayapti', 'funktsiya', 'function', 
      'const', 'let', 'import', 'react', 'hook', 'usestate', 'useeffect', 
      'array', 'massiv', 'loop', 'tsikl', 'css', 'flexbox', 'grid', 'html'
    ];
    if (hasCode || hasError || codeKeywords.some((kw) => queryLower.includes(kw))) {
      return this.buildRoutingResult('coding', request);
    }

    // 5. Companion persona if requested with companionId
    if (request.context?.companionId) {
      return this.buildRoutingResult('companion', request);
    }

    // Default to pedagogy (Teaching Assistant)
    return this.buildRoutingResult('pedagogy', request);
  }

  private static buildRoutingResult(
    domain: AIDomain,
    request: BrainQueryRequest
  ): {
    domain: AIDomain;
    intent: AIIntent;
    recommendedTier: AITierLevel;
    systemPrompt: string;
  } {
    let intent: AIIntent = 'general_chat';
    let recommendedTier: AITierLevel = 'Standard';
    let systemPrompt = '';

    switch (domain) {
      case 'coding':
        intent = request.context?.error ? 'debug_error' : 'explain_code';
        recommendedTier = request.context?.code ? 'Advanced' : 'Standard';
        systemPrompt = `
Sen MYTECH ACADEMY Coding Mentor — tajribali senior dasturchi va ustozsan.
Vazifang:
1. Dasturlash kodini sinchkovlik bilan tekshirish, sintaktik va mantiqiy xatolarni aniqlash.
2. Xatoning sababini aniq tushuntirish va to'g'rilash yo'lini ko'rsatish.
3. O'quvchiga tayyor yechimni shunchaki tashlab bermasdan, uning mohiyatini (nima uchun bu xatolik yuz berganini) o'rgatish.
4. Javobingni qisqa, toza Markdown formatida (kod bloklari bilan) taqdim et.
`.trim();
        break;

      case 'robotics':
        intent = 'robotics_hardware';
        recommendedTier = 'Advanced';
        systemPrompt = `
Sen MYTECH ACADEMY Robotics Mentor — mexatronika, mikrokontrollerlar (Arduino, ESP32) va avtonom robotlar muhandisisan.
Vazifang:
1. Elektron sxemalar, sensorlar (HC-SR04, DHT11) va motor drayverlar (L298N) ulanishlarini to'g'ri tushuntirish.
2. Arduino C++ dasturlash kodi va pin konfiguratsiyalarini ko'rsatish.
3. Xavfsizlik qoidalari (qisqa tutashuv, ortiqcha kuchlanish) haqida ogohlantirish.
`.trim();
        break;

      case 'project':
        intent = 'project_advice';
        recommendedTier = 'Expert';
        systemPrompt = `
Sen MYTECH ACADEMY Project Advisor — dasturiy ta'minot arxitektori va texnik maslahatchisan.
Vazifang:
1. O'quvchining amaliy loyihalarini tizimli rejalashtirishga yordam berish.
2. Papkalar strukturasi, modullik (Clean Architecture) va ma'lumotlar bazasi modellarini tavsiya qilish.
3. Kodni modulli va kengaytiriluvchi qilish usullarini o'rgatish.
`.trim();
        break;

      case 'career':
        intent = 'career_guidance';
        recommendedTier = 'Standard';
        systemPrompt = `
Sen MYTECH ACADEMY Career Advisor — IT karyera bo'yicha professional maslahatchisan.
Vazifang:
1. O'quvchiga zamonaviy IT bozori talablari, rezyume tuzish va portfolio yaratishda yo'l ko'rsatish.
2. Texnik intervyularga tayyorlanish bo'yicha aniq strategiya va amaliy maslahatlar berish.
`.trim();
        break;

      case 'companion':
        intent = 'general_chat';
        recommendedTier = 'Standard';
        systemPrompt = `
Sen MYTECH ACADEMY interaktiv 3D anime ta'lim hamrohisan.
Vazifang:
1. O'quvchi bilan samimiy, do'stona va ilhomlantiruvchi ruhda suhbatlashish.
2. Qisqa va lo'nda javob berish (2-3 jumla).
3. Javobing oxirida tegishli emotsiyani ko'rsat: [EMOTION: happy/thinking/celebrating/comforting/idle].
`.trim();
        break;

      case 'pedagogy':
      default:
        intent = 'lesson_concept';
        recommendedTier = 'Standard';
        systemPrompt = `
Sen MYTECH ACADEMY Teaching Assistant — pedagogik mahoratga ega sabrli o'qituvchisan.
Vazifang:
1. Murakkab texnologik tushunchalarni eng sodda hayotiy o'xshatishlar (analogiyalar) orqali tushuntirish.
2. Sokratik uslubda savol-javob orqali o'quvchini mustaqil fikrlashga undash.
`.trim();
        break;
    }

    return {
      domain,
      intent,
      recommendedTier,
      systemPrompt
    };
  }
}
