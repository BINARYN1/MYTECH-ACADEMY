import { CodeReviewResult, CodeReviewCriterion } from '../types';

/**
 * 5-Dimensional Automated Code Review Engine for MYTECH ACADEMY
 * Evaluates:
 * 1. To'g'riligi (Correctness)
 * 2. O'qilishi (Readability)
 * 3. Kod tuzilishi (Structure)
 * 4. Xavfsizligi (Security)
 * 5. Samaradorligi (Efficiency)
 */

export const reviewCode = (code: string, language: string = 'html'): CodeReviewResult => {
  const trimmed = code.trim();
  const lines = trimmed.split('\n');
  const lineCount = lines.length;

  // Defaults: Each criteria has max 20 points
  let correctnessScore = 20;
  let readabilityScore = 20;
  let structureScore = 20;
  let securityScore = 20;
  let efficiencyScore = 20;

  const correctnessDetails: string[] = [];
  const readabilityDetails: string[] = [];
  const structureDetails: string[] = [];
  const securityDetails: string[] = [];
  const efficiencyDetails: string[] = [];
  const suggestions: string[] = [];

  const lang = language.toLowerCase();

  // === 1. TO'G'RILIGI (CORRECTNESS) ===
  if (lang.includes('html')) {
    // Check for open/close tag balance
    const openTags = (trimmed.match(/<([a-z1-6]+)(?:\s+[^>]*)?>/gi) || [])
      .map(t => t.match(/<([a-z1-6]+)/i)?.[1].toLowerCase())
      .filter(t => !['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr', '!doctype'].includes(t || ''));
    
    const closeTags = (trimmed.match(/<\/([a-z1-6]+)>/gi) || [])
      .map(t => t.match(/<\/([a-z1-6]+)>/i)?.[1].toLowerCase());

    const unclosed = openTags.filter(t => t && closeTags.filter(c => c === t).length < openTags.filter(o => o === t).length);
    if (unclosed.length > 0) {
      correctnessScore -= Math.min(8, unclosed.length * 4);
      correctnessDetails.push(`Yopilmagan teglari mavjud: <${Array.from(new Set(unclosed)).join('>, <')}>`);
      suggestions.push('Har bir ochilgan juft teg o\'z vaqtida tegishli yopiluvchi teg bilan yopilishi shart.');
    } else {
      correctnessDetails.push('Barcha ochilgan HTML teglari to\'g\'ri yopilgan.');
    }

    // Check DOCTYPE in full documents
    if (trimmed.includes('<html') && !trimmed.toLowerCase().includes('<!doctype html>')) {
      correctnessScore -= 3;
      correctnessDetails.push('<!DOCTYPE html> deklaratsiyasi tushirib qoldirilgan.');
      suggestions.push('Sahifaning eng birinchi qatoriga <!DOCTYPE html> qo\'shish standart rejimni kafolatlaydi.');
    }
  } else if (lang.includes('py')) {
    // Python indentation & colons
    const missingColons = lines.filter(l => {
      const line = l.trim();
      return (line.startsWith('def ') || line.startsWith('if ') || line.startsWith('for ') || line.startsWith('while ') || line.startsWith('class ')) && !line.endsWith(':');
    });
    if (missingColons.length > 0) {
      correctnessScore -= 6;
      correctnessDetails.push(`${missingColons.length} ta blokda oxirgi ikki nuqta (:) belgisi unutilgan.`);
    } else {
      correctnessDetails.push('Bloklar va funksiya e\'lonlarida ikki nuqta (:) to\'g\'ri qo\'yilgan.');
    }
  } else {
    // JS/TS check
    const openBraces = (trimmed.match(/{/g) || []).length;
    const closeBraces = (trimmed.match(/}/g) || []).length;
    if (openBraces !== closeBraces) {
      correctnessScore -= 6;
      correctnessDetails.push(`Qavslar balansi buzilgan: ${openBraces} ta '{' va ${closeBraces} ta '}'.`);
    } else {
      correctnessDetails.push('Qavslar balansi to\'liq saqlangan.');
    }
  }

  // === 2. O'QILISHI (READABILITY) ===
  const hasIndentation = lines.some(l => l.startsWith('  ') || l.startsWith('\t'));
  if (lineCount > 3 && !hasIndentation) {
    readabilityScore -= 5;
    readabilityDetails.push('Kodda bo\'shliqlar (indentation / tab) ishlatilmagan, barcha satrlar chapga yopishib qolgan.');
    suggestions.push('Kodni o\'qishni osonlashtirish uchun ichki bloklarga 2 yoki 4 probel joy qoldiring.');
  } else {
    readabilityDetails.push('Indentation (satr boshi chekinishi) to\'g\'ri va tartibli saqlangan.');
  }

  const hasComments = lines.some(l => l.includes('//') || l.includes('<!--') || l.includes('#'));
  if (lineCount >= 6 && !hasComments) {
    readabilityScore -= 3;
    readabilityDetails.push('Kodda tushuntiruvchi izohlar (comments) mavjud emas.');
    suggestions.push('Muhim mantiqiy qismlarga qisqa tushuntiruvchi izoh yozish jamoaviy ishlashni osonlashtiradi.');
  } else {
    readabilityDetails.push('Izohlar yozilgan yoki kod yetarlicha ixcham.');
  }

  // === 3. KOD TUZILISHI (STRUCTURE) ===
  if (lang.includes('html')) {
    const hasMultipleH1 = (trimmed.match(/<h1[\s>]/gi) || []).length > 1;
    if (hasMultipleH1) {
      structureScore -= 5;
      structureDetails.push('Bitta sahifada 1 tadan ortiq <h1> tegi ishlatilgan.');
      suggestions.push('Har bir HTML sahifada faqat bitta <h1> bo\'lishi SEO va semantika bo\'yicha tavsiya etiladi.');
    } else {
      structureDetails.push('Sarlavha ierarxiyasi (h1) me\'yorga mos.');
    }

    const hasSemanticTags = /<(header|nav|main|section|article|footer|aside)[\s>]/i.test(trimmed);
    if (lineCount > 10 && !hasSemanticTags) {
      structureScore -= 4;
      structureDetails.push('Semantik teglar (<header>, <main>, <nav> va h.k.) o\'rniga faqat div lar ishlatilgan.');
      suggestions.push('Sahifa tuzilmasini semantik teglar orqali boyitish ekranni o\'qish qurilmalari (A11y) uchun foydali.');
    } else {
      structureDetails.push('Tarkibiy me\'morchilik to\'g\'ri yo\'lga qo\'yilgan.');
    }
  } else {
    structureDetails.push('Kompakt funksional va modulli strukturaga ega.');
  }

  // === 4. XAVFSIZLIGI (SECURITY) ===
  if (trimmed.includes('javascript:') || trimmed.includes('eval(') || trimmed.includes('innerHTML')) {
    securityScore -= 7;
    securityDetails.push('Xavfli konstruksiyalar (eval yoki inline javascript havolalari) aniqlandi — bu XSS xavfini oshiradi.');
    suggestions.push('Xavfsiz DOM usullaridan (textContent yoki createElement) foydalaning.');
  } else {
    securityDetails.push('Xavfli inyeksiyalar yoki eskirgan xavfli usullar aniqlanmadi.');
  }

  if (trimmed.includes('target="_blank"') && !trimmed.includes('rel="noopener')) {
    securityScore -= 3;
    securityDetails.push('target="_blank" ishlatilgan, ammo rel="noopener noreferrer" unutilgan.');
    suggestions.push('Tashqi havolalarga target="_blank" berganda albatta rel="noopener noreferrer" atributini qo\'shing.');
  }

  // === 5. SAMARADORLIGI (EFFICIENCY) ===
  if (trimmed.includes('<font') || trimmed.includes('<center>') || trimmed.includes('<strike>')) {
    efficiencyScore -= 5;
    efficiencyDetails.push('HTML5 tomonidan eskirgan (deprecated) teglar aniqlandi (<font>, <center>).');
    suggestions.push('Vizual bezaklar uchun HTML teglari emas, CSS stillaridan foydalaning.');
  } else {
    efficiencyDetails.push('Eskirgan va ortiqcha teglarsiz toza zamonaviy sintaksis.');
  }

  if (lineCount > 25 && !trimmed.includes('class=') && !trimmed.includes('id=')) {
    efficiencyScore -= 3;
    efficiencyDetails.push('Katta kod hajmida identifikator yoki sinflar ishlatilmagan.');
  } else {
    efficiencyDetails.push('Elementlarga murojaat qilish samarali tashkil etilgan.');
  }

  // Clamp scores
  correctnessScore = Math.max(0, Math.min(20, correctnessScore));
  readabilityScore = Math.max(0, Math.min(20, readabilityScore));
  structureScore = Math.max(0, Math.min(20, structureScore));
  securityScore = Math.max(0, Math.min(20, securityScore));
  efficiencyScore = Math.max(0, Math.min(20, efficiencyScore));

  const overallScore = correctnessScore + readabilityScore + structureScore + securityScore + efficiencyScore;

  let rating: 'A\'lo' | 'Yaxshi' | 'Qoniqarli' | 'Qayta ishlash kerak';
  if (overallScore >= 90) rating = 'A\'lo';
  else if (overallScore >= 75) rating = 'Yaxshi';
  else if (overallScore >= 60) rating = 'Qoniqarli';
  else rating = 'Qayta ishlash kerak';

  const getVerdict = (s: number): 'A' | 'B' | 'C' | 'D' => {
    if (s >= 18) return 'A';
    if (s >= 15) return 'B';
    if (s >= 12) return 'C';
    return 'D';
  };

  const criteria: {
    correctness: CodeReviewCriterion;
    readability: CodeReviewCriterion;
    structure: CodeReviewCriterion;
    security: CodeReviewCriterion;
    efficiency: CodeReviewCriterion;
  } = {
    correctness: {
      score: correctnessScore,
      verdict: getVerdict(correctnessScore),
      label: 'To\'g\'riligi',
      feedback: correctnessScore >= 18 ? 'Sintaksis to\'liq to\'g\'ri va xatosiz.' : 'Sintaksis va teglar muvozanatida tuzatishlar kerak.',
      details: correctnessDetails
    },
    readability: {
      score: readabilityScore,
      verdict: getVerdict(readabilityScore),
      label: 'O\'qilishi',
      feedback: readabilityScore >= 18 ? 'Kod chiroyli formatlangan, o\'qish juda qulay.' : 'Bo\'shliqlar va izohlarni tartibga solish tavsiya etiladi.',
      details: readabilityDetails
    },
    structure: {
      score: structureScore,
      verdict: getVerdict(structureScore),
      label: 'Kod Tuzilishi',
      feedback: structureScore >= 18 ? 'Ierarxiya va me\'moriy qoidalar to\'g\'ri tuzilgan.' : 'Sarlavhalar va bloklar ierarxiyasini yaxshilang.',
      details: structureDetails
    },
    security: {
      score: securityScore,
      verdict: getVerdict(securityScore),
      label: 'Xavfsizligi',
      feedback: securityScore >= 18 ? 'Xavfsizlik talablariga to\'liq javob beradi.' : 'Potentsial zaifliklar va xavfli atributlar tekshirilishi kerak.',
      details: securityDetails
    },
    efficiency: {
      score: efficiencyScore,
      verdict: getVerdict(efficiencyScore),
      label: 'Samaradorligi',
      feedback: efficiencyScore >= 18 ? 'Zamonaviy HTML5 standartlariga mos va samarali.' : 'Eskirgan teglarni zamonaviy muqobillariga almashtiring.',
      details: efficiencyDetails
    }
  };

  return {
    id: `rev-${Date.now()}`,
    analyzedAt: new Date().toISOString(),
    overallScore,
    rating,
    language: lang,
    criteria,
    summary: `Kodingiz 5 mezon bo'yicha tahlil qilindi: umumiy ball ${overallScore}/100 (${rating}).`,
    suggestions: suggestions.length > 0 ? suggestions : ['Kodingiz Clean Code standartlariga to\'liq javob beradi. Barakalla!']
  };
};
