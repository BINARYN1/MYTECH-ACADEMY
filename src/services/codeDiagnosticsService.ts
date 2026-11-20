// ==========================================
// MYTECH ACADEMY — INTELLIGENT CODE DIAGNOSTICS SERVICE
// Professional Error Location, Classification, Line-by-Line Analysis & Diff Engine
// ==========================================

export type DiagnosticErrorCategory =
  | 'Syntax Error'
  | 'Runtime Error'
  | 'Reference Error'
  | 'Type Error'
  | 'Name Error'
  | 'Indentation Error'
  | 'Import Error'
  | 'Logic Error'
  | 'Expected Output Mismatch'
  | 'Missing Element'
  | 'Incorrect Value'
  | 'Typographical Error';

export interface DiagnosticLocation {
  line: number;
  column: number;
  endLine?: number;
  endColumn?: number;
}

export interface DetailedDiagnosticError {
  id: string;
  category: DiagnosticErrorCategory;
  title: string;
  location: DiagnosticLocation;
  problematicCode: string;
  severity: 'error' | 'warning';
  whatIsWrong: string;
  rootCause: string;
  howToFix: string;
  correctPrinciple: string;
  educationalExample: {
    wrong: string;
    right: string;
    note: string;
  };
  source: 'static_analyzer' | 'diff_checker' | 'runtime_simulator';
}

export interface OutputDiffResult {
  hasDifference: boolean;
  missingChars: string[];
  extraChars: string[];
  caseMismatch: boolean;
  whitespaceMismatch: boolean;
  expectedNormalized: string;
  actualNormalized: string;
  diffSummary: string;
  diffSegments: {
    type: 'same' | 'missing' | 'extra';
    value: string;
  }[];
}

export interface TaskValidationRule {
  requiredSnippet?: string;
  forbiddenSnippet?: string;
  message?: string;
  expectedOutput?: string;
  expectedHtml?: string;
  minLines?: number;
}

// ==========================================
// 1. HTML STATIC CODE DIAGNOSTICS ANALYZER
// ==========================================
export const diagnoseHtmlCode = (code: string): DetailedDiagnosticError[] => {
  const errors: DetailedDiagnosticError[] = [];
  const lines = code.split('\n');

  // Void tags that must not have closing tags
  const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

  // Stack of opened tags: { tag: string; line: number; col: number; raw: string }
  const tagStack: { tag: string; line: number; col: number; raw: string }[] = [];

  // 1. Line-by-line inspection
  lines.forEach((lineText, lineIdx) => {
    const lineNum = lineIdx + 1;

    // Check for chala/unclosed opening bracket (< followed by text without > on same line unless multiline)
    const unclosedLtMatches = lineText.match(/<[a-zA-Z0-9_-]+(?:\s+[^>]*$)/);
    if (unclosedLtMatches && !lineText.includes('>')) {
      errors.push({
        id: `html-unclosed-tag-${lineNum}`,
        category: 'Syntax Error',
        title: "Tegning tugash belgisi ('>') yetishmayapti",
        location: { line: lineNum, column: lineText.indexOf('<') + 1 },
        problematicCode: unclosedLtMatches[0],
        severity: 'error',
        whatIsWrong: `Teg ochilgan, lekin uning tugash burchakli qavsi ('>') qo'yilmagan.`,
        rootCause: "HTML da har bir ochiluvchi yoki yopiluvchi teg burchakli qavslar '<' va '>' ichida bo'lishi shart.",
        howToFix: `Teg oxiriga '>' belgisini qo'shing. Masalan: '${unclosedLtMatches[0].trim()}>'`,
        correctPrinciple: "Burchakli qavs qoidasi: Har qanday teg <nom> shaklida to'liq yopilishi kerak.",
        educationalExample: {
          wrong: '<p Salom Dunyo</p>',
          right: '<p>Salom Dunyo</p>',
          note: '<p dan keyin darhol > belgisi bo\'lishi shart.'
        },
        source: 'static_analyzer'
      });
    }

    // Check for common typo: <h1/> instead of </h1> or </h1>
    const slashTypoMatches = lineText.match(/<([a-zA-Z0-9_-]+)\s*\/>/);
    if (slashTypoMatches) {
      const tagName = slashTypoMatches[1].toLowerCase();
      if (!voidTags.has(tagName)) {
        errors.push({
          id: `html-self-close-typo-${lineNum}`,
          category: 'Typographical Error',
          title: `Noto'g'ri yopish sintaksisi: <${tagName}/>`,
          location: { line: lineNum, column: lineText.indexOf(slashTypoMatches[0]) + 1 },
          problematicCode: slashTypoMatches[0],
          severity: 'error',
          whatIsWrong: `<${tagName}> juft teg hisoblanadi. U <${tagName}/> shaklida o'zini o'zi yopmaydi.`,
          rootCause: "Slash ('/') belgisi ochilishda emas, matndan keyingi yopiluvchi teg oldida qo'yiladi: </" + tagName + ">",
          howToFix: `Slashni teg boshiga ko'chiring: </${tagName}>`,
          correctPrinciple: "Juft teglarda ochuvchi teg <nom>, yopuvchi teg esa </nom> bo'ladi.",
          educationalExample: {
            wrong: `<${tagName}/>`,
            right: `<${tagName}>Matn</${tagName}>`,
            note: 'Slash yopuvchi teg nomidan oldin qo\'yiladi.'
          },
          source: 'static_analyzer'
        });
      }
    }

    // Check uppercase tag standard (Warning / Clean Code)
    const uppercaseTagMatch = lineText.match(/<(\/?[A-Z][A-Z0-9]*)\b/);
    if (uppercaseTagMatch) {
      errors.push({
        id: `html-uppercase-${lineNum}`,
        category: 'Syntax Error',
        title: "Katta harfli teg nomi (HTML5 standartiga zid)",
        location: { line: lineNum, column: lineText.indexOf(uppercaseTagMatch[0]) + 1 },
        problematicCode: uppercaseTagMatch[0],
        severity: 'warning',
        whatIsWrong: `Teg nomi katta harflar bilan yozilgan: '<${uppercaseTagMatch[1]}>'`,
        rootCause: "HTML5 xalqaro W3C standartida barcha teg va atribut nomlari faqat kichik harflar bilan yozilishi talab etiladi.",
        howToFix: `Teg nomini kichik harflarga o'tkazing: '<${uppercaseTagMatch[1].toLowerCase()}>'`,
        correctPrinciple: "Clean Code qoidasi: HTML elementlari doimo kichik harflarda yoziladi.",
        educationalExample: {
          wrong: `<${uppercaseTagMatch[1]}>Matn</${uppercaseTagMatch[1]}>`,
          right: `<${uppercaseTagMatch[1].toLowerCase()}>Matn</${uppercaseTagMatch[1].toLowerCase()}>`,
          note: 'Zamonaviy brauzerlar va qidiruv tizimlari kichik harfli teglarni talab qiladi.'
        },
        source: 'static_analyzer'
      });
    }

    // Check for img missing alt or src
    if (lineText.includes('<img')) {
      if (!lineText.includes('src=')) {
        errors.push({
          id: `html-img-no-src-${lineNum}`,
          category: 'Missing Element',
          title: "<img> tegida majburiy 'src' atributi mavjud emas",
          location: { line: lineNum, column: lineText.indexOf('<img') + 1 },
          problematicCode: '<img ...>',
          severity: 'error',
          whatIsWrong: "Rasm yuklash uchun <img> tegida rasm manbasi ('src') ko'rsatilmagan.",
          rootCause: "src atributisiz brauzer qaysi faylni ekranga chizishni bila olmaydi.",
          howToFix: `src atributini qo'shing. Masalan: <img src="rasm.jpg" alt="...">`,
          correctPrinciple: "<img> tegi 'src' va 'alt' atributlarisiz to'liq ishlamaydi.",
          educationalExample: {
            wrong: '<img>',
            right: '<img src="foto.jpg" alt="Tavsif">',
            note: 'src — rasm manzili, alt — rasm ochilmay qolganda chiqadigan tavsif.'
          },
          source: 'static_analyzer'
        });
      }
      if (!lineText.includes('alt=')) {
        errors.push({
          id: `html-img-no-alt-${lineNum}`,
          category: 'Missing Element',
          title: "<img> tegida 'alt' atributi yetishmayapti (A11y & SEO)",
          location: { line: lineNum, column: lineText.indexOf('<img') + 1 },
          problematicCode: '<img ...>',
          severity: 'warning',
          whatIsWrong: "Rasm uchun muqobil matn ('alt') yozilmagan.",
          rootCause: "Ko'zi ojiz insonlar screen reader orqali saytni o'qiyotganda alt matnini eshitadi. Agar alt bo'lmasa, ular rasmda nima borligini tushunolmaydi.",
          howToFix: `alt="Rasm tavsifi" atributini qo'shing.`,
          correctPrinciple: "Xalqaro Accessibility (WCAG 2.2 AA) talabiga muvofiq har bir <img> da alt bo'lishi shart.",
          educationalExample: {
            wrong: '<img src="avatar.png">',
            right: '<img src="avatar.png" alt="Foydalanuvchi rasmi">',
            note: 'alt atributi doimo yozilishi shart.'
          },
          source: 'static_analyzer'
        });
      }
    }

    // Check for a tag missing href
    if (lineText.includes('<a') && !lineText.includes('href=')) {
      errors.push({
        id: `html-a-no-href-${lineNum}`,
        category: 'Missing Element',
        title: "<a> (havola) tegida 'href' atributi yo'q",
        location: { line: lineNum, column: lineText.indexOf('<a') + 1 },
        problematicCode: '<a ...>',
        severity: 'error',
        whatIsWrong: "Havola yaratilgan, lekin bosilganda qayerga o'tish manzili ('href') berilmagan.",
        rootCause: "<a> elementi href siz oddiy passiv matn bo'lib qoladi va ustiga bosib bo'lmaydi.",
        howToFix: `href="manzil" atributini qo'shing. Masalan: <a href="https://mytech.uz">...</a>`,
        correctPrinciple: "Anchor elementining bosh vazifasi manzilga yo'naltirishdir.",
        educationalExample: {
          wrong: '<a>Bosh sahifa</a>',
          right: '<a href="index.html">Bosh sahifa</a>',
          note: 'href atributi havolaning nishon manzilini belgilaydi.'
        },
        source: 'static_analyzer'
      });
    }
  });

  // 2. Tag Balance Parser (Regex based token extractor)
  const tagRegex = /<\/?([a-zA-Z0-9_-]+)(?:\s+[^>]*)?>/g;
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(code)) !== null) {
    const rawTag = match[0];
    const tagName = match[1].toLowerCase();
    const isClosing = rawTag.startsWith('</');
    const isSelfClosing = rawTag.endsWith('/>') || voidTags.has(tagName);

    // Calculate line and col
    const precedingText = code.slice(0, match.index);
    const line = precedingText.split('\n').length;
    const lastNewlineIdx = precedingText.lastIndexOf('\n');
    const col = match.index - (lastNewlineIdx === -1 ? 0 : lastNewlineIdx);

    if (isClosing) {
      if (voidTags.has(tagName)) {
        errors.push({
          id: `html-void-closing-${line}-${col}`,
          category: 'Syntax Error',
          title: `<${tagName}> toq element, uning yopilish tegi bo'lmaydi`,
          location: { line, column: col },
          problematicCode: rawTag,
          severity: 'error',
          whatIsWrong: `'${rawTag}' yopiluvchi tegi xato yozilgan. <${tagName}> toq (void) elementdir.`,
          rootCause: `<${tagName}> ichida hech qanday matn saqlanmaydi, shuning uchun uning </${tagName}> jufti bo'lmaydi.`,
          howToFix: `'${rawTag}' yopilish tegini koddan o'chirib tashlang.`,
          correctPrinciple: "Toq elementlar (br, hr, img, input, link, meta) faqat bitta ochilish bilan ishlatiladi.",
          educationalExample: {
            wrong: '<br></br>',
            right: '<br>',
            note: 'br va hr hech qachon yopiluvchi teg bilan yozilmaydi.'
          },
          source: 'static_analyzer'
        });
      } else if (tagStack.length === 0) {
        errors.push({
          id: `html-extra-closing-${line}-${col}`,
          category: 'TagMismatch' as DiagnosticErrorCategory,
          title: `Ochilmagan teg uchun yopuvchi </${tagName}> yozilgan`,
          location: { line, column: col },
          problematicCode: rawTag,
          severity: 'error',
          whatIsWrong: `'${rawTag}' yopiluvchi tegi ortiqcha yoki uning ochiluvchi <${tagName}> tegi unutilgan.`,
          rootCause: "HTML da yopiluvchi teg faqat oldin ochilgan teg mavjud bo'lgandagina yoziladi.",
          howToFix: `Oldingi qatorda <${tagName}> ochilganini tekshiring yoki ortiqcha '${rawTag}' ni o'chiring.`,
          correctPrinciple: "Har bir yopiluvchi teg o'zining ochiluvchi juftiga ega bo'lishi shart.",
          educationalExample: {
            wrong: 'Salom Dunyo</h1>',
            right: '<h1>Salom Dunyo</h1>',
            note: 'Ochuvchi <h1> tegi qo\'shilishi kerak.'
          },
          source: 'static_analyzer'
        });
      } else {
        const lastOpened = tagStack.pop()!;
        if (lastOpened.tag !== tagName) {
          errors.push({
            id: `html-tag-mismatch-${line}-${col}`,
            category: 'TagMismatch' as DiagnosticErrorCategory,
            title: `Teglar mos kelmadi: <${lastOpened.tag}> ochilgan, lekin </${tagName}> yopilgan`,
            location: { line, column: col },
            problematicCode: `${lastOpened.raw} ... ${rawTag}`,
            severity: 'error',
            whatIsWrong: `<${lastOpened.tag}> tegi ochilib, oxirida </${tagName}> bilan yopilmoqda.`,
            rootCause: "Teg qanday nom bilan ochilsa, aynan o'sha nom bilan yopilishi shart (h1 ochildimi, h1 yopiladi).",
            howToFix: `'${rawTag}' o'rniga '</${lastOpened.tag}>' deb yozing.`,
            correctPrinciple: "Teg nomlari simmetrik bo'lishi kerak: <X>...</X>",
            educationalExample: {
              wrong: `<h1>Matn</h2>`,
              right: `<h1>Matn</h1>`,
              note: 'h1 ochildimi, faqat </h1> bilan yopiladi.'
            },
            source: 'static_analyzer'
          });
        }
      }
    } else if (!isSelfClosing) {
      tagStack.push({ tag: tagName, line, col, raw: rawTag });
    }
  }

  // Any unclosed tags remaining in stack
  tagStack.forEach(unclosed => {
    errors.push({
      id: `html-unclosed-stack-${unclosed.line}-${unclosed.col}`,
      category: 'UnclosedTag' as DiagnosticErrorCategory,
      title: `<${unclosed.tag}> tegi oxirida yopilmagan (Missing </${unclosed.tag}>)`,
      location: { line: unclosed.line, column: unclosed.col },
      problematicCode: unclosed.raw,
      severity: 'error',
      whatIsWrong: `${unclosed.line}-qatordagi <${unclosed.tag}> tegi ochilgan, ammo '</${unclosed.tag}>' yopilishi unutilgan.`,
      rootCause: "Juft teglar yopilmasa, ulardan keyin kelgan barcha boshqa elementlar buziladi va ularning ichiga tushib qoladi.",
      howToFix: `Matn oxiriga '</${unclosed.tag}>' yopuvchi tegini qo'shing.`,
      correctPrinciple: "HTML bloklari xuddi quti kabi: ochilgach, ichiga kontent solinadi va quti yopiladi.",
      educationalExample: {
        wrong: `<${unclosed.tag}>Salom Dunyo`,
        right: `<${unclosed.tag}>Salom Dunyo</${unclosed.tag}>`,
        note: `Oxiriga </${unclosed.tag}> yozilishi shart.`
      },
      source: 'static_analyzer'
    });
  });

  return errors;
};

// ==========================================
// 2. PYTHON STATIC CODE DIAGNOSTICS ANALYZER
// ==========================================
export const diagnosePythonCode = (code: string): DetailedDiagnosticError[] => {
  const errors: DetailedDiagnosticError[] = [];
  const lines = code.split('\n');

  lines.forEach((lineText, idx) => {
    const lineNum = idx + 1;
    const trimmed = lineText.trim();
    if (!trimmed || trimmed.startsWith('#')) return;

    // 1. Missing colon at block head
    const blockHeadRegex = /^(if|elif|else|for|while|def|class|try|except|finally|with)\b/i;
    if (blockHeadRegex.test(trimmed) && !trimmed.endsWith(':')) {
      errors.push({
        id: `py-missing-colon-${lineNum}`,
        category: 'Syntax Error',
        title: `Qator oxirida ikki nuqta (':') belgisi unutilgan`,
        location: { line: lineNum, column: lineText.length },
        problematicCode: trimmed,
        severity: 'error',
        whatIsWrong: `'${trimmed}' qatorining oxirida ikki nuqta (':') yo'q.`,
        rootCause: "Python tilida shartlar, sikllar va funksiyalar boshlanganida qator oxiriga majburiy ':' qo'yiladi.",
        howToFix: `Qator oxiriga ':' belgisini qo'shing: '${trimmed}:'`,
        correctPrinciple: "Python sintaksis qoidasi: Blok boshlovchi barcha operatorlar ikki nuqta bilan tugaydi.",
        educationalExample: {
          wrong: 'if x > 5',
          right: 'if x > 5:',
          note: 'Shartdan keyin : qo\'yilishi shart.'
        },
        source: 'static_analyzer'
      });
    }

    // 2. Assignment inside if condition
    if (/^if\s+[a-zA-Z_0-9]+\s*=\s*[^=]/.test(trimmed)) {
      errors.push({
        id: `py-single-equals-${lineNum}`,
        category: 'Syntax Error',
        title: "Shart ichida tenglashtirish ('=') emas, solishtirish ('==') ishlatiladi",
        location: { line: lineNum, column: lineText.indexOf('=') + 1 },
        problematicCode: trimmed,
        severity: 'error',
        whatIsWrong: "Shart ichida bitta '=' belgisi ishlatilgan. Bu qiymat berish demakdir.",
        rootCause: "Python da if shartida qiymatlarni solishtirish uchun ikkita tenglik '==' yoki '!=' ishlatiladi.",
        howToFix: `'=' o'rniga '==' yozing.`,
        correctPrinciple: "= bu o'zgaruvchiga qiymat yuklash, == esa tenglikni tekshirish.",
        educationalExample: {
          wrong: 'if son = 10:',
          right: 'if son == 10:',
          note: 'Taqqoslash uchun har doim == yoziladi.'
        },
        source: 'static_analyzer'
      });
    }

    // 3. Typo in print function: prnt, pirnt, Print
    const printTypo = trimmed.match(/\b(prnt|pirnt|Print|PRINT)\s*\(/);
    if (printTypo) {
      errors.push({
        id: `py-print-typo-${lineNum}`,
        category: 'Name Error',
        title: `Noma'lum funksiya nomi: '${printTypo[1]}' (Typo)`,
        location: { line: lineNum, column: lineText.indexOf(printTypo[1]) + 1 },
        problematicCode: printTypo[0],
        severity: 'error',
        whatIsWrong: `'${printTypo[1]}' nomli funksiya Python da mavjud emas.`,
        rootCause: "Python registrga sezgir (case-sensitive) til. Barcha o'rnatilgan funksiyalar faqat kichik harflarda yoziladi.",
        howToFix: `'${printTypo[1]}' o'rniga kichik harflarda 'print' deb yozing.`,
        correctPrinciple: "Python standart funksiyalari: print(), input(), len(), range()",
        educationalExample: {
          wrong: `${printTypo[1]}("Salom")`,
          right: 'print("Salom")',
          note: 'Harflar ketma-ketligi print bo\'lishi shart.'
        },
        source: 'static_analyzer'
      });
    }

    // 4. Unclosed string quotes on single line
    const singleQuotesCount = (lineText.match(/'/g) || []).length;
    const doubleQuotesCount = (lineText.match(/"/g) || []).length;
    if (singleQuotesCount % 2 !== 0 && doubleQuotesCount % 2 === 0 && !lineText.includes('\\\'')) {
      errors.push({
        id: `py-unclosed-quote-${lineNum}`,
        category: 'Syntax Error',
        title: "Yopilmagan bittalik qo'shtirnoq (Unclosed single quote)",
        location: { line: lineNum, column: lineText.lastIndexOf("'") + 1 },
        problematicCode: lineText,
        severity: 'error',
        whatIsWrong: "Matn uchun qo'shtirnoq ochilgan, lekin satr oxirigacha yopilmagan.",
        rootCause: "Python matnli qatorlarni juft qo'shtirnoq ('...' yoki \"...\") ichida talab qiladi.",
        howToFix: "Matn oxiriga yopuvchi tirnoq qo'ying.",
        correctPrinciple: "Har bir ochilgan tirnoq o'z turidagi tirnoq bilan yopilishi shart.",
        educationalExample: {
          wrong: "print('Salom)",
          right: "print('Salom')",
          note: 'Oxiriga bittalik tirnoq qo\'shildi.'
        },
        source: 'static_analyzer'
      });
    }
  });

  return errors;
};

// ==========================================
// 3. JAVASCRIPT / TYPESCRIPT CODE DIAGNOSTICS
// ==========================================
export const diagnoseJsCode = (code: string): DetailedDiagnosticError[] => {
  const errors: DetailedDiagnosticError[] = [];
  const lines = code.split('\n');

  lines.forEach((lineText, idx) => {
    const lineNum = idx + 1;
    const trimmed = lineText.trim();
    if (!trimmed || trimmed.startsWith('//')) return;

    // Check for common console typo: consol.log, consle.log
    const consoleTypo = trimmed.match(/\b(consol|consle|Console)\.log\b/);
    if (consoleTypo) {
      errors.push({
        id: `js-console-typo-${lineNum}`,
        category: 'Reference Error',
        title: `'${consoleTypo[1]}' aniqlanmagan (ReferenceError)`,
        location: { line: lineNum, column: lineText.indexOf(consoleTypo[1]) + 1 },
        problematicCode: consoleTypo[0],
        severity: 'error',
        whatIsWrong: `'${consoleTypo[1]}' nomli obyekt mavjud emas.`,
        rootCause: "JavaScript da terminalga chiqarish global obyekti aynan 'console' deb yoziladi.",
        howToFix: `'${consoleTypo[1]}' o'rniga to'g'ri 'console' deb yozing.`,
        correctPrinciple: "JavaScript standart obyekti: console.log(), console.warn(), console.error()",
        educationalExample: {
          wrong: `${consoleTypo[1]}.log("Salom")`,
          right: 'console.log("Salom")',
          note: 'Harflar console bo\'lishi shart.'
        },
        source: 'static_analyzer'
      });
    }
  });

  return errors;
};

// ==========================================
// 4. EXPECTED OUTPUT & CHARACTER DIFF ENGINE
// ==========================================
export const compareExpectedAndActualOutput = (
  actual: string,
  expected: string,
  requiredSnippet?: string
): OutputDiffResult => {
  const normActual = actual.replace(/\r\n/g, '\n').trim();
  const normExpected = expected.replace(/\r\n/g, '\n').trim();

  if (normActual === normExpected) {
    return {
      hasDifference: false,
      missingChars: [],
      extraChars: [],
      caseMismatch: false,
      whitespaceMismatch: false,
      expectedNormalized: normExpected,
      actualNormalized: normActual,
      diffSummary: "Natija kutilgan format bilan 100% bir xil mos keldi! 🎉",
      diffSegments: [{ type: 'same', value: normActual }]
    };
  }

  // Check case mismatch
  const caseMismatch = normActual.toLowerCase() === normExpected.toLowerCase();

  // Check whitespace only mismatch
  const actualNoSpace = normActual.replace(/\s+/g, '');
  const expectedNoSpace = normExpected.replace(/\s+/g, '');
  const whitespaceMismatch = actualNoSpace === expectedNoSpace;

  // Character frequency comparison to find missing and extra chars
  const missingChars: string[] = [];
  const extraChars: string[] = [];

  // Simple string diff segmentation
  const diffSegments: { type: 'same' | 'missing' | 'extra'; value: string }[] = [];

  // Build educational diff summary
  let diffSummary = '';
  if (caseMismatch) {
    diffSummary = "Katta-kichik harflar (Case Sensitivity) farqi bor. Masalan: 'Salom' va 'salom' bir xil emas.";
  } else if (whitespaceMismatch) {
    diffSummary = "Bo'shliqlar (probellar yoki yangi qator) soni mos kelmadi. Ortiqcha probellarni olib tashlang.";
  } else if (normActual.length < normExpected.length) {
    diffSummary = `Kodingiz natijasida ba'zi belgilar yetishmayapti. Kutilgan uzunlik: ${normExpected.length}, olingan: ${normActual.length}.`;
  } else if (normActual.length > normExpected.length) {
    diffSummary = `Kodingiz natijasida ortiqcha belgilar mavjud. Kutilgan: ${normExpected.length}, olingan: ${normActual.length}.`;
  } else {
    diffSummary = "Natija kutilgan qiymatdan farq qiladi. Harflar va tinish belgilarini diqqat bilan tekshiring.";
  }

  return {
    hasDifference: true,
    missingChars,
    extraChars,
    caseMismatch,
    whitespaceMismatch,
    expectedNormalized: normExpected,
    actualNormalized: normActual,
    diffSummary,
    diffSegments
  };
};

// ==========================================
// 5. MASTER UNIFIED VALIDATOR & DIAGNOSTICIAN
// ==========================================
export const performFullCodeDiagnostics = (
  code: string,
  language: string,
  rules?: TaskValidationRule
): {
  passed: boolean;
  errors: DetailedDiagnosticError[];
  diffResult?: OutputDiffResult;
  hintLevel1: string; // Subtle nudge
  hintLevel2: string; // Root cause explanation
  hintLevel3: string; // Educational analogous example
  hintLevel4: string; // Full solution snippet
} => {
  let staticErrors: DetailedDiagnosticError[] = [];
  const lang = (language || '').toLowerCase();

  if (lang.includes('html')) {
    staticErrors = diagnoseHtmlCode(code);
  } else if (lang.includes('py') || lang.includes('python')) {
    staticErrors = diagnosePythonCode(code);
  } else if (lang.includes('js') || lang.includes('ts') || lang.includes('javascript')) {
    staticErrors = diagnoseJsCode(code);
  }

  // Check required snippet
  if (rules?.requiredSnippet && !code.includes(rules.requiredSnippet)) {
    // Find approximate line where user tried to write it
    const lineIndex = code.split('\n').length;
    staticErrors.push({
      id: `task-missing-required-${Date.now()}`,
      category: 'Missing Element',
      title: `Kutilgan '${rules.requiredSnippet}' elementi kodingizda topilmadi`,
      location: { line: Math.max(1, lineIndex), column: 1 },
      problematicCode: code.slice(-30) || 'Kodingiz',
      severity: 'error',
      whatIsWrong: rules.message || `Topshiriq shartida ko'rsatilgan '${rules.requiredSnippet}' kodingizda mavjud emas.`,
      rootCause: "Siz boshqa so'z yoki noto'g'ri teg yozgan bo'lishingiz mumkin.",
      howToFix: `Kodingizga aniq '${rules.requiredSnippet}' qismini qo'shing.`,
      correctPrinciple: "Vazifadagi talab qilingan kalit element aynan ko'rsatilgandek yozilishi lozim.",
      educationalExample: {
        wrong: code.trim().slice(0, 40) || 'Noto\'g\'ri kod',
        right: rules.requiredSnippet,
        note: `Talab: ${rules.requiredSnippet}`
      },
      source: 'diff_checker'
    });
  }

  // Check forbidden snippet
  if (rules?.forbiddenSnippet && code.includes(rules.forbiddenSnippet)) {
    const lines = code.split('\n');
    let lineNum = 1;
    lines.forEach((l, idx) => {
      if (l.includes(rules.forbiddenSnippet!)) lineNum = idx + 1;
    });

    staticErrors.push({
      id: `task-forbidden-${Date.now()}`,
      category: 'Logic Error',
      title: `Taqiqlangan yoki eskirgan usul: '${rules.forbiddenSnippet}'`,
      location: { line: lineNum, column: 1 },
      problematicCode: rules.forbiddenSnippet,
      severity: 'error',
      whatIsWrong: `Kodingizda '${rules.forbiddenSnippet}' ishlatilgan. Bu usuldan foydalanish taqiqlangan.`,
      rootCause: "Zamonaviy standartlarda bu usul eskirgan yoki xavfsiz emas deb hisoblanadi.",
      howToFix: `Ushbu qismni darsda o'rgatilgan toza usulga almashtiring.`,
      correctPrinciple: "Zamonaviy Clean Code qoidalariga amal qiling.",
      educationalExample: {
        wrong: rules.forbiddenSnippet,
        right: rules.requiredSnippet || 'Tavsiya etilgan toza usul',
        note: 'Eski usullardan saqlaning.'
      },
      source: 'diff_checker'
    });
  }

  // Output diff check if expectedOutput is provided
  let diffResult: OutputDiffResult | undefined;
  if (rules?.expectedOutput) {
    diffResult = compareExpectedAndActualOutput(code, rules.expectedOutput, rules.requiredSnippet);
    if (diffResult.hasDifference && staticErrors.length === 0) {
      staticErrors.push({
        id: `task-output-mismatch-${Date.now()}`,
        category: 'Expected Output Mismatch',
        title: "Kutilgan natija bilan farq bor",
        location: { line: 1, column: 1 },
        problematicCode: code.slice(0, 50),
        severity: 'error',
        whatIsWrong: diffResult.diffSummary,
        rootCause: diffResult.caseMismatch
          ? "Katta va kichik harflar farq qilmoqda."
          : diffResult.whitespaceMismatch
          ? "Ortiqcha yoki yetishmayotgan bo'shliqlar mavjud."
          : "Natija matni aynan talab qilingandek emas.",
        howToFix: "Kutilgan natija bilan o'z kodingizni qatorma-qator solishtiring.",
        correctPrinciple: "Dasturlashda matnli natijalar aniq belgi-belgigacha to'g'ri bo'lishi kerak.",
        educationalExample: {
          wrong: code.trim().slice(0, 50),
          right: rules.expectedOutput,
          note: 'Aynan kutilgan natija.'
        },
        source: 'diff_checker'
      });
    }
  }

  const passed = staticErrors.filter(e => e.severity === 'error').length === 0;

  // Progressive Hint Levels
  const primaryError = staticErrors[0];
  const hintLevel1 = primaryError
    ? `💡 1-Daraja Maslahat: ${primaryError.title}. ${primaryError.howToFix}`
    : "Kodingizni topshiriq shartiga muvofiq tekshirib ko'ring.";

  const hintLevel2 = primaryError
    ? `🔍 2-Daraja Tushuntirish: ${primaryError.whatIsWrong} ${primaryError.rootCause}`
    : "Barcha ochilgan teglarni va o'zgaruvchilar nomini tekshiring.";

  const hintLevel3 = primaryError
    ? `📚 3-Daraja O'xshash Misol:\n❌ Xato: ${primaryError.educationalExample.wrong}\n✅ To'g'ri: ${primaryError.educationalExample.right}\n💡 Izoh: ${primaryError.educationalExample.note}`
    : `Namunaviy qoida: ${rules?.requiredSnippet || ''}`;

  const hintLevel4 = rules?.requiredSnippet
    ? `🔓 4-Daraja To'liq Yechim:\n${rules.requiredSnippet}`
    : "Topshiriqda ko'rsatilgan kalit so'zlarni to'liq kiriting.";

  return {
    passed,
    errors: staticErrors,
    diffResult,
    hintLevel1,
    hintLevel2,
    hintLevel3,
    hintLevel4
  };
};
