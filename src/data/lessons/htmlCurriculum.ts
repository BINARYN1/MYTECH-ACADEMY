import { Lesson, Module, ClassworkTask, HomeworkTask, ModuleExam, Level } from '../../types';

// ==========================================
// IMPORT ATOMIC PEDAGOGICAL HTML LESSONS (1-30)
// ==========================================
import {
  lessonHtml01,
  lessonHtml02,
  lessonHtml03,
  lessonHtml04,
  lessonHtml05
} from './html/module1_intro';

import {
  lessonHtml06,
  lessonHtml07,
  lessonHtml08,
  lessonHtml09,
  lessonHtml10,
  lessonHtml11
} from './html/module2_headings';

import {
  lessonHtml12,
  lessonHtml13,
  lessonHtml14
} from './html/module3_paragraphs';

import {
  lessonHtml15,
  lessonHtml16,
  lessonHtml17,
  lessonHtml18,
  lessonHtml19,
  lessonHtml20,
  lessonHtml21,
  lessonHtml22,
  lessonHtml23,
  lessonHtml24,
  lessonHtml25
} from './html/module4_formatting';

import {
  lessonHtml26,
  lessonHtml27
} from './html/module5_media_links';

import {
  lessonHtml28,
  lessonHtml29,
  lessonHtml30
} from './html/module6_advanced';

export {
  lessonHtml01,
  lessonHtml02,
  lessonHtml03,
  lessonHtml04,
  lessonHtml05,
  lessonHtml06,
  lessonHtml07,
  lessonHtml08,
  lessonHtml09,
  lessonHtml10,
  lessonHtml11,
  lessonHtml12,
  lessonHtml13,
  lessonHtml14,
  lessonHtml15,
  lessonHtml16,
  lessonHtml17,
  lessonHtml18,
  lessonHtml19,
  lessonHtml20,
  lessonHtml21,
  lessonHtml22,
  lessonHtml23,
  lessonHtml24,
  lessonHtml25,
  lessonHtml26,
  lessonHtml27,
  lessonHtml28,
  lessonHtml29,
  lessonHtml30
};

// Helper to create atomic, comprehensive HTML lessons
interface AtomicLessonConfig {
  id: string;
  title: string;
  tagOrConcept: string;
  level: Level;
  moduleName: string;
  durationMinutes: number;
  whatIsIt: string;
  whyNeeded: string;
  whereUsed: string;
  syntax: string;
  sampleCode: string;
  visualOutput: string;
  codeExplanationLines: { line: string; explanation: string }[];
  tokenAnatomy: { token: string; explanation: string }[];
  differencesFromOthers: string;
  commonMistakes: { wrongCode: string; errorName: string; whyWrong: string; fixedCode: string }[];
  classworkSnippets: {
    cw1: { title: string; instruction: string; initial: string; solution: string; required: string; hint: string };
    cw2: { title: string; instruction: string; initial: string; solution: string; required: string; hint: string };
    cw3: { title: string; instruction: string; initial: string; solution: string; required: string; hint: string };
    cw4: { title: string; instruction: string; initial: string; solution: string; required: string; hint: string };
    cw5: { title: string; instruction: string; initial: string; solution: string; required: string; hint: string };
    cw6: { title: string; instruction: string; initial: string; solution: string; required: string; hint: string };
  };
  homeworkDescriptions: {
    hw1: { title: string; desc: string; starter: string; reqs: string[]; requiredKeyword: string };
    hw2: { title: string; desc: string; starter: string; reqs: string[]; requiredKeyword: string };
    hw3: { title: string; desc: string; starter: string; reqs: string[]; requiredKeyword: string };
    hw4: { title: string; desc: string; starter: string; reqs: string[]; requiredKeyword: string };
    hw5: { title: string; desc: string; starter: string; reqs: string[]; requiredKeyword: string };
  };
  nextLessonPreview: string;
  nextLessonId?: string;
}

export const createAtomicLesson = (cfg: AtomicLessonConfig): Lesson => {
  const classworkTasks: ClassworkTask[] = [
    {
      id: `cw-${cfg.id}-1`,
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: `1-Mashq: ${cfg.classworkSnippets.cw1.title}`,
      instruction: cfg.classworkSnippets.cw1.instruction,
      initialCode: cfg.classworkSnippets.cw1.initial,
      hint: cfg.classworkSnippets.cw1.hint,
      solutionCode: cfg.classworkSnippets.cw1.solution,
      solutionExplanation: `Ushbu mashqda ${cfg.tagOrConcept} elementining eng oddiy sintaksisi to'g'ri qo'llanilishi kerak.`,
      testValidation: {
        requiredSnippet: cfg.classworkSnippets.cw1.required,
        message: `Kodingizda '${cfg.classworkSnippets.cw1.required}' yozilishi shart!`
      },
      xpReward: 20
    },
    {
      id: `cw-${cfg.id}-2`,
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: `2-Mashq: ${cfg.classworkSnippets.cw2.title}`,
      instruction: cfg.classworkSnippets.cw2.instruction,
      initialCode: cfg.classworkSnippets.cw2.initial,
      hint: cfg.classworkSnippets.cw2.hint,
      solutionCode: cfg.classworkSnippets.cw2.solution,
      solutionExplanation: `${cfg.tagOrConcept} tarkibiga to'g'ri parametr yoki matn kiritish.`,
      testValidation: {
        requiredSnippet: cfg.classworkSnippets.cw2.required,
        message: `Kodingizda '${cfg.classworkSnippets.cw2.required}' mavjud bo'lishi lozim.`
      },
      xpReward: 20
    },
    {
      id: `cw-${cfg.id}-3`,
      difficulty: 'easy',
      difficultyLabel: 'Oson',
      title: `3-Mashq: ${cfg.classworkSnippets.cw3.title}`,
      instruction: cfg.classworkSnippets.cw3.instruction,
      initialCode: cfg.classworkSnippets.cw3.initial,
      hint: cfg.classworkSnippets.cw3.hint,
      solutionCode: cfg.classworkSnippets.cw3.solution,
      solutionExplanation: 'Standart atribut yoki teg yopilishi talab qilinadi.',
      testValidation: {
        requiredSnippet: cfg.classworkSnippets.cw3.required,
        message: `Kodingizda '${cfg.classworkSnippets.cw3.required}' qatnashishi kerak.`
      },
      xpReward: 20
    },
    {
      id: `cw-${cfg.id}-4`,
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: `4-Mashq: ${cfg.classworkSnippets.cw4.title}`,
      instruction: cfg.classworkSnippets.cw4.instruction,
      initialCode: cfg.classworkSnippets.cw4.initial,
      hint: cfg.classworkSnippets.cw4.hint,
      solutionCode: cfg.classworkSnippets.cw4.solution,
      solutionExplanation: 'Elementni boshqa kontekstda integratsiya qilish.',
      testValidation: {
        requiredSnippet: cfg.classworkSnippets.cw4.required,
        message: `Kodingizda '${cfg.classworkSnippets.cw4.required}' bo'lishi zarur.`
      },
      xpReward: 30
    },
    {
      id: `cw-${cfg.id}-5`,
      difficulty: 'medium',
      difficultyLabel: "O'rtacha",
      title: `5-Mashq: ${cfg.classworkSnippets.cw5.title}`,
      instruction: cfg.classworkSnippets.cw5.instruction,
      initialCode: cfg.classworkSnippets.cw5.initial,
      hint: cfg.classworkSnippets.cw5.hint,
      solutionCode: cfg.classworkSnippets.cw5.solution,
      solutionExplanation: 'Bir nechta qoidani to\'g\'ri birlashtirish.',
      testValidation: {
        requiredSnippet: cfg.classworkSnippets.cw5.required,
        message: `Kodingizda '${cfg.classworkSnippets.cw5.required}' talab etiladi.`
      },
      xpReward: 30
    },
    {
      id: `cw-${cfg.id}-6`,
      difficulty: 'hard',
      difficultyLabel: 'Murakkab',
      title: `6-Mashq: ${cfg.classworkSnippets.cw6.title}`,
      instruction: cfg.classworkSnippets.cw6.instruction,
      initialCode: cfg.classworkSnippets.cw6.initial,
      hint: cfg.classworkSnippets.cw6.hint,
      solutionCode: cfg.classworkSnippets.cw6.solution,
      solutionExplanation: 'Professional darajadagi Clean Code talablariga muvofiq sintaksis.',
      testValidation: {
        requiredSnippet: cfg.classworkSnippets.cw6.required,
        message: `Kodingizda '${cfg.classworkSnippets.cw6.required}' bo'lishi shart!`
      },
      xpReward: 50
    }
  ];

  const homeworkTasks: HomeworkTask[] = [
    {
      id: `hw-${cfg.id}-1`,
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: `1-Vazifa: ${cfg.homeworkDescriptions.hw1.title}`,
      description: cfg.homeworkDescriptions.hw1.desc,
      requirements: cfg.homeworkDescriptions.hw1.reqs,
      starterCode: cfg.homeworkDescriptions.hw1.starter,
      rubric: ['Teg to\'g\'ri ochilishi va yopilishi (40 ball)', 'Semantik moslik (30 ball)', 'Clean Code formati (30 ball)'],
      evaluationCriteria: {
        requiredKeywords: [cfg.homeworkDescriptions.hw1.requiredKeyword],
        minCharacters: 20,
        guidance: `Kodingizda kamida bitta ${cfg.tagOrConcept} elementi qatnashishi kerak.`
      },
      xpReward: 40
    },
    {
      id: `hw-${cfg.id}-2`,
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: `2-Vazifa: ${cfg.homeworkDescriptions.hw2.title}`,
      description: cfg.homeworkDescriptions.hw2.desc,
      requirements: cfg.homeworkDescriptions.hw2.reqs,
      starterCode: cfg.homeworkDescriptions.hw2.starter,
      rubric: ['To\'g\'ri sintaksis (50 ball)', 'Tartibli joylashuv (50 ball)'],
      evaluationCriteria: {
        requiredKeywords: [cfg.homeworkDescriptions.hw2.requiredKeyword],
        minCharacters: 30,
        guidance: 'Berilgan talablar bo\'yicha toza HTML tuzilishi kutilmoqda.'
      },
      xpReward: 40
    },
    {
      id: `hw-${cfg.id}-3`,
      type: 'practice',
      typeLabel: 'Mustaqil Amaliyot',
      title: `3-Vazifa: ${cfg.homeworkDescriptions.hw3.title}`,
      description: cfg.homeworkDescriptions.hw3.desc,
      requirements: cfg.homeworkDescriptions.hw3.reqs,
      starterCode: cfg.homeworkDescriptions.hw3.starter,
      rubric: ['Struktura tozaligi (50 ball)', 'Xatosiz yozilish (50 ball)'],
      evaluationCriteria: {
        requiredKeywords: [cfg.homeworkDescriptions.hw3.requiredKeyword],
        minCharacters: 35,
        guidance: 'Talabdagi elementlar to\'liq yozilishi shart.'
      },
      xpReward: 40
    },
    {
      id: `hw-${cfg.id}-4`,
      type: 'real_world',
      typeLabel: 'Real Hayot Vazifasi',
      title: `4-Vazifa: ${cfg.homeworkDescriptions.hw4.title}`,
      description: cfg.homeworkDescriptions.hw4.desc,
      requirements: cfg.homeworkDescriptions.hw4.reqs,
      starterCode: cfg.homeworkDescriptions.hw4.starter,
      rubric: ['Haqiqiy biznes talabiga moslik (40 ball)', 'SEO va A11y (30 ball)', 'Toza kod (30 ball)'],
      evaluationCriteria: {
        requiredKeywords: [cfg.homeworkDescriptions.hw4.requiredKeyword],
        minCharacters: 50,
        guidance: 'Haqiqiy web-sayt bo\'limi kabi to\'liq blok tuzilishi lozim.'
      },
      xpReward: 60
    },
    {
      id: `hw-${cfg.id}-5`,
      type: 'mini_project',
      typeLabel: 'Kichik Loyiha',
      title: `5-Vazifa: ${cfg.homeworkDescriptions.hw5.title}`,
      description: cfg.homeworkDescriptions.hw5.desc,
      requirements: cfg.homeworkDescriptions.hw5.reqs,
      starterCode: cfg.homeworkDescriptions.hw5.starter,
      rubric: ['Loyiha to\'liqligi (40 ball)', 'Arxitektura va semantika (30 ball)', 'Vizual tartib (30 ball)'],
      evaluationCriteria: {
        requiredKeywords: [cfg.homeworkDescriptions.hw5.requiredKeyword],
        minCharacters: 80,
        guidance: 'Bir nechta elementlarni birlashtiruvchi to\'liq mini loyiha.'
      },
      xpReward: 100
    }
  ];

  return {
    id: cfg.id,
    title: cfg.title,
    slug: cfg.id,
    durationMinutes: cfg.durationMinutes,
    level: cfg.level,
    courseName: 'Frontend Dasturlash (HTML Asoslari)',
    moduleName: cfg.moduleName,
    summary: `${cfg.tagOrConcept} — ${cfg.whatIsIt} Haqiqiy amaliyot, 6 ta sinf ishi va 5 ta mustaqil vazifa.`,
    learningObjectives: [
      `${cfg.tagOrConcept} elementining nima ekanligi va nima uchun kerakligini anglash.`,
      `Sintaksisini va har bir belgisini qatorma-qator o'rganish.`,
      `O'xshash elementlar bilan farqini bilish va xatolarni oldini olish.`,
      `6 ta interaktiv sinf ishi va 5 ta uy vazifasini topshirish.`
    ],
    theoryMarkdown: `
# ${cfg.title}

## 1. Bu nima?
${cfg.whatIsIt}

## 2. Nima uchun kerak?
${cfg.whyNeeded}

## 3. Qayerda ishlatiladi?
${cfg.whereUsed}

## 4. Sintaksisi
\`\`\`html
${cfg.syntax}
\`\`\`

## 5. O'xshash elementlardan farqi
${cfg.differencesFromOthers}
    `.trim(),
    codeSnippet: {
      language: 'html',
      code: cfg.sampleCode,
      explanation: `${cfg.tagOrConcept} elementining namunaviy to'liq qo'llanilishi.`
    },
    deepCodeAnalysis: {
      language: 'html',
      code: cfg.sampleCode,
      title: `${cfg.tagOrConcept} Qatorma-Qator Kod Tahlili`,
      overview: `Ushbu namunaviy kodda ${cfg.tagOrConcept} qatorma-qator va har bir belgisi bo'yicha tushuntirilgan.`,
      lines: cfg.codeExplanationLines.map((item, idx) => ({
        lineNumber: idx + 1,
        code: item.line,
        explanation: item.explanation
      })),
      executionResult: {
        browserOutput: cfg.visualOutput,
        whatHappensInternally: `Brauzer ushbu HTML kodni o'qib (parse qilib), DOM daraxtiga ${cfg.tagOrConcept} tugunini joylaydi va ekranda belgilangan uslubda chizadi.`
      }
    },
    todayWeLearn: {
      lessonTitle: cfg.title,
      goal: `${cfg.tagOrConcept} elementini noldan to'liq o'rganish, sintaksisini to'g'ri yozish va xatolarni bartaraf etish.`,
      concepts: [
        `${cfg.tagOrConcept} vazifasi va roli`,
        'Tegning ochilishi, yopilishi va atributlari',
        'Brauzerda aks etish xususiyatlari',
        'Keng tarqalgan xatolar va ularning yechimi'
      ],
      functionsAndKeywords: [cfg.tagOrConcept, 'HTML', 'DOM', 'Tag'],
      whatYouCanDoAtEnd: [
        `${cfg.tagOrConcept} tegidam web sahifalarda mustaqil va xatosiz foydalanish`,
        '6 ta amaliy sinf ishini testlardan o\'tkazish',
        '5 ta mustaqil uy vazifasini muvaffaqiyatli topshirish'
      ],
      prerequisitesOrConnection: 'Oldingi o\'rganilgan HTML bilimlari asosida ketma-ketlikda o\'rganiladi.',
      estimatedDurationMinutes: cfg.durationMinutes
    },
    teachingBlocks: [
      {
        conceptName: `${cfg.tagOrConcept} Anatomiyasi va Sintaksisi`,
        whatIsIt: cfg.whatIsIt,
        whyNeeded: cfg.whyNeeded,
        whereUsed: cfg.whereUsed,
        syntax: cfg.syntax,
        codeExample: cfg.sampleCode,
        lineByLineExplanation: cfg.codeExplanationLines,
        tokenAnatomy: cfg.tokenAnatomy,
        executionOutput: cfg.visualOutput,
        progressiveExamples: [
          {
            levelTitle: '1-Misol (Juda Oddiy)',
            code: cfg.syntax,
            explanation: `Eng sodda ko'rinishdagi ${cfg.tagOrConcept} sintaksisi.`,
            output: cfg.visualOutput
          },
          {
            levelTitle: '2-Misol (Biroz Murakkabroq)',
            code: cfg.sampleCode,
            explanation: `Matn va boshqa elementlar bilan uyg'unlikdagi ${cfg.tagOrConcept}.`,
            output: cfg.visualOutput
          },
          {
            levelTitle: '3-Misol (Integratsiyalashgan)',
            code: `<section class="card">\n  ${cfg.sampleCode.split('\n').join('\n  ')}\n</section>`,
            explanation: 'Katta konteyner ichida to\'liq web qism sifatida ishlatilishi.',
            output: cfg.visualOutput
          }
        ],
        commonMistakes: cfg.commonMistakes
      }
    ],
    conclusion: {
      whatLearnedToday: [
        `${cfg.tagOrConcept} elementining maqsadi va vazifasi`,
        'To\'g\'ri sintaksis va atributlar qo\'llanilishi',
        'Keng tarqalgan sintaktik xatoliklarning oldini olish'
      ],
      functionsMastered: [cfg.tagOrConcept],
      codeSkillsAcquired: [
        'Toza va valid HTML kod yozish',
        'Semantik jihatdan to\'g\'ri elementlarni tanlash'
      ],
      nextLessonPreview: cfg.nextLessonPreview,
      nextLessonId: cfg.nextLessonId
    },
    quiz: [
      {
        id: `q-${cfg.id}-1`,
        question: `${cfg.tagOrConcept} nima uchun ishlatiladi?`,
        options: [
          cfg.whatIsIt.slice(0, 75) + '...',
          'Serverga ma\'lumotlar bazasini o\'rnatish uchun',
          'Faqat ranglarni o\'zgartirish uchun',
          'JavaScript kodini kompilyatsiya qilish uchun'
        ],
        correctIndex: 0,
        explanation: `${cfg.tagOrConcept} aynan: ${cfg.whatIsIt}`
      },
      {
        id: `q-${cfg.id}-2`,
        question: `Quyidagi sintaksislardan qaysi biri ${cfg.tagOrConcept} uchun to'g'ri?`,
        options: [
          cfg.syntax.split('\n')[0] || cfg.syntax,
          `{${cfg.tagOrConcept}}`,
          `[${cfg.tagOrConcept}]`,
          `<<${cfg.tagOrConcept}>>`
        ],
        correctIndex: 0,
        explanation: `HTML standartiga muvofiq teglar burchakli qavslar (< >) ichida yoziladi.`
      },
      {
        id: `q-${cfg.id}-3`,
        question: `${cfg.tagOrConcept} bo'yicha eng keng tarqalgan xato nima?`,
        options: [
          cfg.commonMistakes[0]?.whyWrong || 'Tegni noto\'g\'ri yopish yoki sintaksisni buzish',
          'Python kodini HTML deb o\'ylash',
          'Internet tezligining sekinlashishi',
          'CSS faylini ocholmaslik'
        ],
        correctIndex: 0,
        explanation: cfg.commonMistakes[0]?.whyWrong || 'Sintaksis qoidalariga rioya qilmaslik brauzerda noto\'g\'ri ko\'rinishga olib keladi.'
      }
    ],
    classworkTasks,
    homeworkTasks,
    criteriaToProceed: [
      'Nazariya va kod tahlilini diqqat bilan o\'rganish',
      'Bilimni tekshirish testidan kamida 80% natija olish',
      '6 ta amaliy sinf ishini muvaffaqiyatli topshirish'
    ],
    resources: [
      {
        title: `MDN Web Docs: ${cfg.tagOrConcept}`,
        url: `https://developer.mozilla.org/en-US/docs/Web/HTML/Element`,
        type: 'doc',
        description: `Rasmiy Mozilla dasturchilar hujjatlarida ${cfg.tagOrConcept} spetsifikatsiyasi.`
      }
    ]
  };
};

// ==========================================
// 1-MODUL: HTML BILAN TANISHUV (Darslar ./html/module1_intro.ts dan import qilingan)
// ==========================================

// Module 1 Exam
export const module1Exam: ModuleExam = {
  id: 'exam-html-mod-1',
  moduleId: 'html-mod-1',
  title: '1-Modul Bo\'yicha Sinov Imtihoni: HTML bilan tanishuv',
  description: 'Ushbu imtihon 4 qismdan iborat: Nazariya savollari, Kod tahlili, Xatoni topish va Mustaqil kod yozish topshirig\'i.',
  passScore: 80,
  durationMinutes: 25,
  part1Theory: [
    {
      id: 'm1-th-1',
      question: 'HTML qisqartmasining to\'liq ma\'nosi nima?',
      options: [
        'HyperText Markup Language',
        'High Tech Modern Language',
        'Hyper Transfer Machine Language',
        'Home Tool Markup Level'
      ],
      correctIndex: 0,
      explanation: 'HTML — HyperText Markup Language (Gipermatnli belgilash tili).'
    },
    {
      id: 'm1-th-2',
      question: '<!DOCTYPE html> deklaratsiyasining asosiy vazifasi nima?',
      options: [
        'Brauzerga sahifani zamonaviy HTML5 standartida ochishni buyurish',
        'Sahifaga rang va shriftlar qo\'shish',
        'Ma\'lumotlar bazasiga ulanish',
        'JavaScript funksiyalarini ishga tushirish'
      ],
      correctIndex: 0,
      explanation: '<!DOCTYPE html> brauzerni quirks rejimiga o\'tib ketishdan asraydi va HTML5 rejimini yoqadi.'
    },
    {
      id: 'm1-th-3',
      question: 'Quyidagi teglardan qaysi biri brauzer yorlig\'idagi (tab) sahifa nomini belgilaydi?',
      options: [
        '<title>',
        '<h1>',
        '<header>',
        '<meta>'
      ],
      correctIndex: 0,
      explanation: '<title> tegi brauzer tabida va Google qidiruvida sarlavha sifatida chiqadi.'
    },
    {
      id: 'm1-th-4',
      question: 'Foydalanuvchi ekranda ko\'radigan barcha vizual elementlar qaysi teg ichida yozilishi shart?',
      options: [
        '<body>',
        '<head>',
        '<title>',
        '<meta>'
      ],
      correctIndex: 0,
      explanation: 'Foydalanuvchi ko\'radigan barcha narsa faqat <body> ichida yoziladi.'
    }
  ],
  part2CodeAnalysis: [
    {
      id: 'm1-ca-1',
      question: 'Quyidagi kod brauzerda ochilganda ekranda nima ko\'rinadi?',
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>Mening Saytim</title>
  </head>
  <body>
    <p>Salom, MYTECH!</p>
  </body>
</html>`,
      language: 'html',
      options: [
        'Faqat "Salom, MYTECH!" matni ko\'rinadi, "Mening Saytim" esa tepa tabda bo\'ladi',
        'Ham "Mening Saytim", ham "Salom, MYTECH!" birga sahifada ko\'rinadi',
        'Hech narsa ko\'rinmaydi, xatolik beradi',
        'Faqat <!DOCTYPE html> ko\'rinadi'
      ],
      correctIndex: 0,
      explanation: '<head> ichidagi <title> faqat brauzer tabida ko\'rinadi, <body> ichidagi paragraf esa sahifa maydonida aks etadi.'
    }
  ],
  part3BugHunting: [
    {
      id: 'm1-bh-1',
      title: 'Noto\'g\'ri joylashgan Head va Body',
      description: 'Quyidagi kodda jiddiy ierarxik xato bor. Body tegi Head dan oldinga o\'tib ketgan. Uni to\'g\'rilang.',
      buggyCode: `<!DOCTYPE html>
<html>
  <body>
    <p>Xato tartib</p>
  </body>
  <head>
    <title>Mening Sahifam</title>
  </head>
</html>`,
      language: 'html',
      bugExplanation: '<head> har doim <body> dan oldin kelishi shart.',
      hint: '<head> blokini <body> dan tepaga ko\'chiring.',
      fixedCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Mening Sahifam</title>
  </head>
  <body>
    <p>Xato tartib</p>
  </body>
</html>`,
      requiredFixSnippet: '<head>\n    <title>Mening Sahifam</title>\n  </head>\n  <body>'
    }
  ],
  part4IndependentCoding: {
    id: 'm1-ic-1',
    title: 'Mustaqil Topshiriq: To\'liq HTML5 Shablonini Yaratish',
    instruction: 'Noldan boshlab to\'liq HTML5 sahifasini yozing. U quyidagilarni o\'z ichiga olishi shart: 1) <!DOCTYPE html>, 2) <html>, 3) <head> ichida <title>Imtihon Yechimi</title>, 4) <body> ichida <p>HTML Asoslarini Muaffaqiyatli O\'rgandim</p>.',
    starterCode: '<!-- Imtihon topshirig\'ini bu yerda bajaring -->\n',
    solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Imtihon Yechimi</title>
  </head>
  <body>
    <p>HTML Asoslarini Muaffaqiyatli O'rgandim</p>
  </body>
</html>`,
    language: 'html',
    requiredKeywords: ['<!DOCTYPE html>', '<head>', '<title>Imtihon Yechimi</title>', '<body>', '<p>HTML Asoslarini'],
    testCases: [
      { description: 'DOCTYPE mavjudligi', expectedSnippet: '<!DOCTYPE html>' },
      { description: 'Title to\'g\'riligi', expectedSnippet: '<title>Imtihon Yechimi</title>' },
      { description: 'Body ichidagi matn', expectedSnippet: '<p>HTML Asoslarini' }
    ]
  }
};

// ==========================================
// 2-MODUL: MATN ELEMENTLARI (20 ALOHIDA ATOMIK DARS)
// ==========================================

export const textElementDefinitions = [
  {
    tag: 'h1',
    title: '<h1> — Sahifaning Asosiy Bosh Sarlavhasi',
    whatIsIt: '<h1> — web sahifadagi eng muhim va eng katta 1-darajali sarlavha tegidir. Qidiruv botlari (SEO) uchun sahifa mavzusining bosh ko\'rsatkichidir.',
    whyNeeded: 'Har bir sahifada faqat bitta <h1> bo\'lishi shart. Google va qidiruv tizimlari aynan <h1> orqali sahifa nima haqidaligini tushunadi.',
    syntax: '<h1>Bosh Sarlavha</h1>',
    visualOutput: 'Katta qalin shriftli sarlavha (masalan: 32px bold)',
    diff: '<h1> sahifada faqat 1 ta bo\'ladi, <h2>-<h6> esa bir nechta bo\'lishi mumkin.',
    requiredSnippet: '<h1>'
  },
  {
    tag: 'h2',
    title: '<h2> — 2-Darajali Bo\'lim Sarlavhasi',
    whatIsIt: '<h2> — sahifaning asosiy bo\'limlari, modullari yoki mavzularini ajratib ko\'rsatuvchi 2-darajali sarlavhadir.',
    whyNeeded: 'Sahifadagi har bir katta qism (masalan: "Biz haqimizda", "Kurslar", "Aloqa") o\'zining <h2> sarlavhasiga ega bo\'lishi kerak.',
    syntax: '<h2>Bo\'lim Nomi</h2>',
    visualOutput: '2-darajali yirik sarlavha (masalan: 24px bold)',
    diff: '<h2> sarlavhasi <h1> dan kichikroq, lekin <h3> dan kattaroqdir.',
    requiredSnippet: '<h2>'
  },
  {
    tag: 'h3',
    title: '<h3> — 3-Darajali Quyi Sarlavha',
    whatIsIt: '<h3> — 2-darajali bo\'limlar ichidagi kichik mavzular, kartalar yoki xizmatlar sarlavhasidir.',
    whyNeeded: 'Bloklar ichidagi kartalar yoki darslar nomini ierarxik jihatdan to\'g\'ri ifodalash uchun xizmat qiladi.',
    syntax: '<h3>Kichik Mavzu Nomi</h3>',
    visualOutput: 'O\'rtacha kattalikdagi qalin sarlavha (masalan: 19px bold)',
    diff: '<h3> faqat <h2> ichidagi quyi bloklar uchun ishlatiladi, mustaqil asosiy sarlavha bo\'la olmaydi.',
    requiredSnippet: '<h3>'
  },
  {
    tag: 'h4',
    title: '<h4> — 4-Darajali Ichki Sarlavha',
    whatIsIt: '<h4> — murakkab strukturali sahifalarda <h3> ostidagi kichik bandlar va parametrlarni belgilovchi sarlavha.',
    whyNeeded: 'Katta portallar, ensiklopediyalar va murakkab dokumentatsiyalarda 4-bosqichli ierarxiyani saqlash uchun kerak.',
    syntax: '<h4>Ichki Band</h4>',
    visualOutput: 'Kichikroq qalin sarlavha (masalan: 16px bold)',
    diff: '<h4> darajasi <h3> dan past bo\'lib, faqat chuqur strukturalarda qo\'llaniladi.',
    requiredSnippet: '<h4>'
  },
  {
    tag: 'h5',
    title: '<h5> — 5-Darajali Yordamchi Sarlavha',
    whatIsIt: '<h5> — juda chuqur ierarxiyaga ega hujjatlardagi yordamchi 5-darajali sarlavha.',
    whyNeeded: 'Texnik qo\'llanmalar, ilmiy maqolalar va me\'yoriy hujjatlarda chuqur bandlarni ajratishda zarur.',
    syntax: '<h5>Yordamchi Band</h5>',
    visualOutput: 'Matnga yaqin o\'lchamdagi qalin sarlavha (masalan: 14px bold)',
    diff: '<h5> deyarli oddiy matn hajmiga teng, lekin semantik jihatdan sarlavha rolini bajaradi.',
    requiredSnippet: '<h5>'
  },
  {
    tag: 'h6',
    title: '<h6> — 6-Darajali Eng Quyi Sarlavha',
    whatIsIt: '<h6> — HTML sarlavhalar oilasining eng oxirgi va eng kichik 6-darajali a\'zosidir.',
    whyNeeded: 'Eng quyi darajadagi eslatmalar yoki qo\'shimcha kichik sarlavhalarni semantik ifodalash uchun kerak.',
    syntax: '<h6>Eng Quyi Sarlavha</h6>',
    visualOutput: 'Eng kichik sarlavha (masalan: 12px bold)',
    diff: 'HTML da <h7> mavjud emas! Sarlavhalar faqat <h1> dan <h6> gacha bo\'ladi.',
    requiredSnippet: '<h6>'
  },
  {
    tag: 'p',
    title: '<p> — Paragraf va Asosiy Matn Bloki',
    whatIsIt: '<p> — matnli paragraflarni ifodalovchi asosiy blok element. Brauzer avtomatik tarzda har bir paragrafdan oldin va keyin bo\'sh joy qoldiradi.',
    whyNeeded: 'Barcha oddiy o\'qiladigan matnlar, tavsiflar va maqolalar aynan <p> tegi ichida bo\'lishi shart.',
    syntax: '<p>Bu yerda matn yoziladi.</p>',
    visualOutput: 'Oddiy o\'qishga qulay matn bloki.',
    diff: '<p> blokli element bo\'lib, yangi qatordan boshlanadi va butun satrni egallaydi.',
    requiredSnippet: '<p>'
  },
  {
    tag: 'br',
    title: '<br> — Qatorni Bo\'lish (Line Break)',
    whatIsIt: '<br> — matn ichida yangi qatorga o\'tish (Enter bosish) vazifasini bajaruvchi toq (void) element.',
    whyNeeded: 'She\'rlar, manzillar yoki bitta paragraf ichida yangi qatorga tushish kerak bo\'lganda ishlatiladi.',
    syntax: 'Birinchi qator<br>Ikkinchi qator',
    visualOutput: 'Matn keyingi qatorga ko\'chadi.',
    diff: '<br> bo\'sh teg (void tag) bo\'lib, uning yopiluvchi </br> tegi BO\'LMAYDI.',
    requiredSnippet: '<br>'
  },
  {
    tag: 'hr',
    title: '<hr> — Mavzuviy Gorizontal Ajratuvchi Chiziq',
    whatIsIt: '<hr> (Horizontal Rule) — sahifadagi turli mavzular yoki qismlar orasiga gorizontal chiziq tortuvchi toq element.',
    whyNeeded: 'Ikki xil mavzuni vizual va semantik jihatdan bir-biridan ajratish uchun ishlatiladi.',
    syntax: '<hr>',
    visualOutput: 'Sahifa bo\'ylab gorizontal nozik chiziq.',
    diff: '<hr> ham <br> kabi bo\'sh teg bo\'lib, kontent saqlamaydi va yopiluvchi tegi yo\'q.',
    requiredSnippet: '<hr>'
  },
  {
    tag: 'strong',
    title: '<strong> — Muhim va Jiddiy Ma\'noli Qalin Matn',
    whatIsIt: '<strong> — matnga shunchaki qalin ko\'rinish emas, balki semantik jihatdan yuqori muhimlik va ahamiyat beruvchi teg.',
    whyNeeded: 'Ogohlantirishlar, xavflar yoki asosiy xulosalarni ekranni o\'quvchi qurilmalar (screen readers) ovoz bilan ta\'kidlab o\'qishi uchun kerak.',
    syntax: '<strong>Muhim Xabar!</strong>',
    visualOutput: 'Qalin (bold) qilib ko\'rsatilgan matn.',
    diff: '<b> faqat tashqi ko\'rinishni qalin qiladi, <strong> esa uning jiddiy ma\'noga egaligini brauzerga uqtiradi.',
    requiredSnippet: '<strong>'
  },
  {
    tag: 'b',
    title: '<b> — Vizual Qalinlashtirilgan Matn (Stylistic Bold)',
    whatIsIt: '<b> — matnni hech qanday maxsus semantik ahamiyatsiz, shunchaki vizual qalin qilib ko\'rsatuvchi teg.',
    whyNeeded: 'Mahsulot nomlari, kalit so\'zlar yoki e\'tiborni tortish uchun muhimlik yuklamasdan qalin qilishda qo\'llaniladi.',
    syntax: '<b>Qalin Matn</b>',
    visualOutput: 'Vizual qalin matn.',
    diff: 'Agar matn muhim bo\'lsa <strong>, shunchaki dizayn uchun qalin bo\'lsa <b> ishlatiladi.',
    requiredSnippet: '<b>'
  },
  {
    tag: 'em',
    title: '<em> — Emotsional Urg\'uli Kursiv Matn (Emphasis)',
    whatIsIt: '<em> — gapdagi so\'zga maxsus urg\'u (intonatsiya) beruvchi va uni kursiv (qiyiq) qilib ko\'rsatuvchi teg.',
    whyNeeded: 'Matn ma\'nosini o\'zgartiruvchi urg\'ularni berishda va ekranni o\'quvchilarga intonatsiyani bildirishda zarur.',
    syntax: '<em>Urg\'uli so\'z</em>',
    visualOutput: 'Kursiv (italic) ko\'rinishdagi urg\'uli matn.',
    diff: '<em> semantik intonatsiyani ifodalaydi, <i> esa shunchaki texnik qiyiq matndir.',
    requiredSnippet: '<em>'
  },
  {
    tag: 'i',
    title: '<i> — Kursiv Matn (Alternative Voice / Technical)',
    whatIsIt: '<i> — texnik atamalar, chet tildagi iboralar, fikrlar yoki taksonomik nomlarni kursiv ko\'rsatuvchi teg.',
    whyNeeded: 'Lotincha iboralar (masalan: <i>Homo sapiens</i>) yoki personaj fikrlarini ajratish uchun ishlatiladi.',
    syntax: '<i>Texnik Atama</i>',
    visualOutput: 'Qiyiq (italic) matn.',
    diff: 'Intonatsiya uchun <em>, texnik yoki chet tili uchun <i> ishlatiladi.',
    requiredSnippet: '<i>'
  },
  {
    tag: 'u',
    title: '<u> — Tagiga Chizilgan Matn (Underline)',
    whatIsIt: '<u> — matn ostiga gorizontal chiziq tortib ko\'rsatuvchi teg.',
    whyNeeded: 'Imlo xatolarini ko\'rsatish, xitoycha ismlar yoki maxsus belgilangan so\'zlar ostiga chizishda ishlatiladi.',
    syntax: '<u>Tagiga chizilgan</u>',
    visualOutput: 'Ostiga chiziq tortilgan matn.',
    diff: 'Webda tagiga chizilgan matn havolaga (link) o\'xshab qolishi mumkin, shuning uchun juda ehtiyotkorlik bilan ishlatiladi.',
    requiredSnippet: '<u>'
  },
  {
    tag: 'mark',
    title: '<mark> — Marker Bilan Bo\'yalgan Matn (Highlight)',
    whatIsIt: '<mark> — xuddi sariq marker flomaster bilan bo\'yalgandek fon rangini sariq qilib ko\'rsatuvchi teg.',
    whyNeeded: 'Qidiruv natijalarida topilgan so\'zlarni yoki eslab qolish kerak bo\'lgan iqtiboslarni belgilashda qo\'llaniladi.',
    syntax: '<mark>Belgilangan matn</mark>',
    visualOutput: 'Sariq fon bilan ajratilgan matn.',
    diff: '<mark> matnning o\'zini emas, uning orqa fonini ajratib ko\'rsatadi.',
    requiredSnippet: '<mark>'
  },
  {
    tag: 'small',
    title: '<small> — Kichik Shartlar va Huquqiy Matn',
    whatIsIt: '<small> — matn o\'lchamini bir daraja kichraytirib, mualliflik huquqi (copyright), litsenziya yoki mayda shartlarni bildiradi.',
    whyNeeded: 'Sayt pastki qismidagi (footer) mualliflik huquqi va qonuniy eslatmalar uchun semantik to\'g\'ri standart.',
    syntax: '<small>&copy; 2026 Barcha huquqlar himoyalangan.</small>',
    visualOutput: 'Kichikroq o\'lchamdagi mayda matn.',
    diff: 'Shunchaki shriftni kichraytirish emas, huquqiy va ikkinchi darajali ma\'lumot ekanini bildiradi.',
    requiredSnippet: '<small>'
  },
  {
    tag: 'del',
    title: '<del> — O\'chirilgan yoki Eskirgan Matn (Deleted)',
    whatIsIt: '<del> — matnning ustidan chiziq tortib (strikethrough), uning bekor qilinganini yoki o\'chirilganini bildiradi.',
    whyNeeded: 'Online do\'konlarda eski narxni (chegirmadan oldingi narx) ustidan chizib ko\'rsatishda juda mashhur.',
    syntax: '<del>100,000 so\'m</del>',
    visualOutput: 'Ustidan chizilgan matn (masalan: eski narx).',
    diff: '<del> o\'chirilgan narsani ko\'rsatadi, <ins> esa yangi kiritilganini ko\'rsatadi.',
    requiredSnippet: '<del>'
  },
  {
    tag: 'ins',
    title: '<ins> — Yangi Kiritilgan Matn (Inserted)',
    whatIsIt: '<ins> — hujjatga yangi qo\'shilgan yoki tuzatilgan ma\'lumotni tagiga chizib ko\'rsatuvchi teg.',
    whyNeeded: '<del> bilan birgalikda narxlar va qonun loyihalaridagi o\'zgarishlarni solishtirishda qo\'llaniladi.',
    syntax: '<ins>79,000 so\'m</ins>',
    visualOutput: 'Ostiga chizilgan yangi narx yoki qo\'shimcha.',
    diff: 'Do\'konlarda <del>Eski Narx</del> <ins>Yangi Narx</ins> birgalikda ishlatiladi.',
    requiredSnippet: '<ins>'
  },
  {
    tag: 'sub',
    title: '<sub> — Quyi Indeks (Subscript)',
    whatIsIt: '<sub> — matn yoki raqamni oddiy qatordan biroz pastroqda va kichikroq o\'lchamda ko\'rsatuvchi teg.',
    whyNeeded: 'Kimyoviy formulalar (H₂O, CO₂) va matematik indekslarni to\'g\'ri yozishda zarur.',
    syntax: 'H<sub>2</sub>O',
    visualOutput: 'H₂O (2 raqami pastda joylashadi)',
    diff: '<sub> pastga tushiradi, <sup> esa yuqoriga chiqaradi.',
    requiredSnippet: '<sub>'
  },
  {
    tag: 'sup',
    title: '<sup> — Yuqori Daraja va Indeks (Superscript)',
    whatIsIt: '<sup> — matn yoki raqamni qatordan yuqoriroqqa chiqarib, daraja yoki snoska (footnote) sifatida ko\'rsatuvchi teg.',
    whyNeeded: 'Matematik darajalar (x², E = mc²) va kitoblardagi iqtibos raqamlarini to\'g\'ri ifodalash uchun xizmat qiladi.',
    syntax: 'x<sup>2</sup> + y<sup>2</sup>',
    visualOutput: 'x² + y² (2 raqami yuqorida bo\'ladi)',
    diff: '<sup> yuqori daraja (exponent), <sub> esa quyi indeks (formula).',
    requiredSnippet: '<sup>'
  }
];

export const module2Lessons: Lesson[] = [
  lessonHtml06,
  lessonHtml07,
  lessonHtml08,
  lessonHtml09,
  lessonHtml10,
  lessonHtml11,
  lessonHtml12,
  lessonHtml13,
  lessonHtml14,
  lessonHtml15,
  lessonHtml16,
  lessonHtml17,
  lessonHtml18,
  lessonHtml19,
  lessonHtml20,
  lessonHtml21,
  lessonHtml22,
  lessonHtml23,
  lessonHtml24,
  lessonHtml25
];

// Module 2 Exam
export const module2Exam: ModuleExam = {
  id: 'exam-html-mod-2',
  moduleId: 'html-mod-2',
  title: '2-Modul Bo\'yicha Sinov Imtihoni: Matn Elementlari (h1-h6, p, br, hr, strong, b, em, mark, del, sup...)',
  description: 'HTML matn elementlari, sarlavha ierarxiyasi va semantik urg\'ular bo\'yicha 4 qismli to\'liq imtihon.',
  passScore: 80,
  durationMinutes: 30,
  part1Theory: [
    {
      id: 'm2-th-1',
      question: 'Bitta web sahifada nechta <h1> tegi bo\'lishi SEO bo\'yicha to\'g\'ri hisoblanadi?',
      options: ['Faqat 1 ta', 'Ixtiyoriy miqdorda (10-20 ta)', 'Kamida 5 ta', 'Umuman bo\'lmasligi kerak'],
      correctIndex: 0,
      explanation: 'Har bir sahifada faqat bitta <h1> tegi bo\'lishi qat\'iy SEO va semantika qoidasidir.'
    },
    {
      id: 'm2-th-2',
      question: '<strong> va <b> teglari o\'rtasidagi asosiy farq nima?',
      options: [
        '<strong> semantik jihatdan muhimlik bildiradi, <b> esa shunchaki vizual qalinlashtiradi',
        '<b> qidiruv tizimlari uchun, <strong> esa faqat telefonlar uchun',
        'Hech qanday farqi yo\'q, ikkalasi 100% bir xil',
        '<strong> faqat internet o\'chganda ishlaydi'
      ],
      correctIndex: 0,
      explanation: '<strong> muhim ma\'no yuklaydi va screen readerlar tomonidan ta\'kidlanadi, <b> esa shunchaki dizayn uchun qalin qiladi.'
    },
    {
      id: 'm2-th-3',
      question: 'Quyidagi teglardan qaysi biri yopiluvchi tegga ega EMAS (void element)?',
      options: ['<br>', '<p>', '<h1>', '<strong>'],
      correctIndex: 0,
      explanation: '<br> va <hr> bo\'sh (void) elementlar bo\'lib, ularning yopiluvchi tegi bo\'lmaydi.'
    },
    {
      id: 'm2-th-4',
      question: 'Kimyoviy suv formulasini (H₂O) to\'g\'ri yozish uchun qaysi teg ishlatiladi?',
      options: ['H<sub>2</sub>O', 'H<sup>2</sup>O', 'H<del>2</del>O', 'H<mark>2</mark>O'],
      correctIndex: 0,
      explanation: '<sub> (subscript) quyi indeks raqamlarini yozish uchun xizmat qiladi.'
    }
  ],
  part2CodeAnalysis: [
    {
      id: 'm2-ca-1',
      question: 'Quyidagi kod brauzerda qanday ko\'rinishda chiqadi?',
      code: '<p>Eski narx: <del>500,000 so\'m</del> <ins>350,000 so\'m</ins></p>',
      language: 'html',
      options: [
        '500,000 so\'m ustidan chizilgan holda, 350,000 so\'m esa ostiga chizilgan holda chiqadi',
        'Ikkala narx ham oddiy chiqadi',
        'Faqat yangi narx ko\'rinadi, eskisi o\'chib ketadi',
        'Xatolik beradi'
      ],
      correctIndex: 0,
      explanation: '<del> ustidan chizadi, <ins> esa yangi qiymat ostiga chizadi.'
    }
  ],
  part3BugHunting: [
    {
      id: 'm2-bh-1',
      title: 'Bo\'sh Tegga Noto\'g\'ri Yopilish',
      description: 'Dasturchi <br> tegini xato yopgan: <br>Matn</br>. Ushbu xatoni bartaraf eting.',
      buggyCode: '<p>Birinchi qator<br>Matn</br>Uchinchi qator</p>',
      language: 'html',
      bugExplanation: '<br> tegi toq element, unga </br> yozilmaydi.',
      hint: '</br> ni o\'chirib tashlang.',
      fixedCode: '<p>Birinchi qator<br>Matn<br>Uchinchi qator</p>',
      requiredFixSnippet: '<p>Birinchi qator<br>Matn<br>Uchinchi qator</p>'
    }
  ],
  part4IndependentCoding: {
    id: 'm2-ic-1',
    title: 'Mustaqil Topshiriq: To\'liq Formatlangan Maqola Bloki',
    instruction: 'Quyidagi elementlarni o\'z ichiga olgan mukammal matn bloki yozing: 1) <h1> sarlavhasi, 2) <hr> chizig\'i, 3) <p> ichida <strong> muhim so\'z va <em> urg\'uli so\'z, 4) <mark> bilan belgilangan kalit so\'z.',
    starterCode: '<!-- Maqola blokini bu yerda yozing -->\n',
    solutionCode: `<h1>Dasturlash Asoslari</h1>
<hr>
<p>Dasturlashda <strong>mantiq</strong> va <em>sabot</em> eng muhim omillardir. Biz <mark>kelajak kasbini</mark> o'rganamiz.</p>`,
    language: 'html',
    requiredKeywords: ['<h1>', '<hr>', '<strong>', '<em>', '<mark>'],
    testCases: [
      { description: 'h1 mavjudligi', expectedSnippet: '<h1>' },
      { description: 'hr chizig\'i', expectedSnippet: '<hr>' },
      { description: 'strong va em urg\'ulari', expectedSnippet: '<strong>' },
      { description: 'mark belgisi', expectedSnippet: '<mark>' }
    ]
  }
};

// ==========================================
// 3-MODUL: HAVOLALAR VA RASMLAR (7 DARS)
// ==========================================

export const linkAndImageDefinitions = [
  {
    tag: 'a',
    title: '<a> — Giperhavola (Anchor) Asosi',
    whatIsIt: '<a> (Anchor) — boshqa sahifaga, saytga yoki sahifa ichidagi bo\'limga o\'tuvchi giperhavola elementidir.',
    whyNeeded: 'Internetning butun maqsadi va "World Wide Web" tushunchasi sahifalarning bir-biriga havolalar orqali bog\'lanishiga asoslanadi.',
    syntax: '<a href="https://mytech.uz">MYTECH Platformasiga o\'tish</a>',
    visualOutput: 'Ko\'k rangli tagiga chizilgan chertiladigan havola matni.',
    diff: '<a> href atributisiz oddiy matnga aylanib qoladi. Shuning uchun href uning eng asosiy atributidir.',
    requiredSnippet: '<a href='
  },
  {
    tag: 'href',
    title: 'href Atributi — Havola Manzili',
    whatIsIt: 'href (Hypertext Reference) — foydalanuvchi bosganda qaysi URL manzilga, ichki faylga yoki email/telefonga o\'tishni belgilovchi atribut.',
    whyNeeded: 'Tashqi saytlarga (https://...), ichki fayllarga (about.html), bo\'limlarga (#section) yoki qo\'ng\'iroqqa (tel:...) yo\'naltirish uchun kerak.',
    syntax: '<a href="tel:+998901234567">Bizga qo\'ng\'iroq qiling</a>',
    visualOutput: 'Chertilganda telefon qilish dialogi ochiladi.',
    diff: 'Nisbiy manzil (sahifa.html) loyiha ichidagi faylni, mutlaq manzil (https://...) esa tashqi butun manzilni bildiradi.',
    requiredSnippet: 'href='
  },
  {
    tag: 'target',
    title: 'target Atributi va Xavfsiz rel="noopener"',
    whatIsIt: 'target="_blank" — havolani yangi oynada (tabda) ochish uchun ishlatiladi.',
    whyNeeded: 'Foydalanuvchi sizning saytingizdan chiqib ketmasligi uchun tashqi havolalarga target="_blank" beriladi.',
    syntax: '<a href="https://google.com" target="_blank" rel="noopener noreferrer">Google</a>',
    visualOutput: 'Yangi yorliqda ochiluvchi xavfsiz havola.',
    diff: 'target="_blank" ishlatilganda xavfsizlik (tabnabbing xakerlik hujumi) uchun doimo rel="noopener noreferrer" qo\'shilishi shart!',
    requiredSnippet: 'target="_blank"'
  },
  {
    tag: 'img',
    title: '<img> — Bo\'sh (Void) Rasm Tegi',
    whatIsIt: '<img> — web sahifada tasvirlar, fotosuratlar va illyustratsiyalarni ko\'rsatish uchun xizmat qiluvchi toq element.',
    whyNeeded: 'Web vizual dunyo. Rasmlarsiz zamonaviy sahifani tasavvur qilib bo\'lmaydi.',
    syntax: '<img src="rasm.jpg" alt="MYTECH Logotipi" width="200" height="100">',
    visualOutput: 'Ekranda chizilgan tasvir.',
    diff: '<img> tegi bo\'sh teg (void) hisoblanadi. Uning yopiluvchi </img> tegi BO\'LMAYDI.',
    requiredSnippet: '<img'
  },
  {
    tag: 'src',
    title: 'src Atributi — Tasvir Manbasi',
    whatIsIt: 'src (Source) — rasm faylining qayerda saqlanayotganini (URL yoki papka yo\'li) ko\'rsatuvchi majburiy atribut.',
    whyNeeded: 'Agar src ko\'rsatilmasa yoki fayl yo\'li xato bo\'lsa, rasm ochilmaydi va buzilgan belgi chiqadi.',
    syntax: '<img src="images/banner.png" alt="Banner rasmi">',
    visualOutput: 'Ko\'rsatilgan yo\'ldagi rasm.',
    diff: 'src bo\'lmasa rasm yuklanmaydi. Havoladagi href kabi, bu rasmning asosiy manzilidir.',
    requiredSnippet: 'src='
  },
  {
    tag: 'alt',
    title: 'alt Atributi — Muqobil Matn, SEO va A11y',
    whatIsIt: 'alt (Alternative Text) — agar rasm yuklanmasa yoki ko\'zi ojiz foydalanuvchi screen readerdan foydalansa, rasm mazmunini so\'z bilan tushuntiruvchi atribut.',
    whyNeeded: 'Google rasmlar qidiruvi (SEO) va qulaylik (Accessibility / A11y) standartlari bo\'yicha har bir rasmda alt bo\'lishi shart.',
    syntax: '<img src="avatar.jpg" alt="Dasturchi Nodirbekning fotosurati">',
    visualOutput: 'Rasm ostidagi ko\'rinmas semantik tavsif.',
    diff: 'alt shunchaki matn emas, ko\'zi ojiz insonlar dunyoni eshitishi uchun ko\'prikdir.',
    requiredSnippet: 'alt='
  },
  {
    tag: 'img-dimensions',
    title: 'width va height Atributlari va CLS Oldini Olish',
    whatIsIt: 'width va height — rasmning eni va bo\'yini piksellarda belgilovchi atributlar.',
    whyNeeded: 'Rasm yuklangunga qadar sahifaning sakrab ketishining (CLS — Cumulative Layout Shift) oldini oladi va tezlikni oshiradi.',
    syntax: '<img src="logo.png" alt="Logo" width="180" height="60">',
    visualOutput: 'Aniq proporsional o\'lchamdagi rasm.',
    diff: 'HTML dagi width va height brauzerga oldindan joy ajratishni buyuradi.',
    requiredSnippet: 'width='
  }
];

export const module3Lessons: Lesson[] = linkAndImageDefinitions.map((def, idx) => {
  const nextDef = linkAndImageDefinitions[idx + 1];
  return createAtomicLesson({
    id: `html-media-${def.tag}`,
    title: def.title,
    tagOrConcept: def.title,
    level: 'Elementary',
    moduleName: '3-Modul: Havolalar va rasmlar',
    durationMinutes: 18,
    whatIsIt: def.whatIsIt,
    whyNeeded: def.whyNeeded,
    whereUsed: 'Barcha web saytlarda multimedia va navigatsiya oqimini ta\'minlashda.',
    syntax: def.syntax,
    sampleCode: `<section class="media-box">\n  ${def.syntax}\n</section>`,
    visualOutput: def.visualOutput,
    codeExplanationLines: [
      { line: def.syntax, explanation: `${def.title} qoidalariga mos namunaviy sintaksis.` }
    ],
    tokenAnatomy: [
      { token: def.tag, explanation: 'Kalit teg yoki atribut nomi.' }
    ],
    differencesFromOthers: def.diff,
    commonMistakes: [
      {
        wrongCode: def.tag === 'img' ? '<img></img>' : '<a>Havola</a>',
        errorName: 'Atribut yoki yopilish xatosi',
        whyWrong: def.diff,
        fixedCode: def.syntax
      }
    ],
    classworkSnippets: {
      cw1: { title: `${def.tag} Yaratish`, instruction: 'Namunadagi to\'g\'ri sintaksisni yozing.', initial: '', solution: def.syntax, required: def.requiredSnippet, hint: def.syntax },
      cw2: { title: 'Paragraf Bilan', instruction: `<p> ichida ushbu elementni joylashtiring.`, initial: '', solution: `<p>${def.syntax}</p>`, required: def.requiredSnippet, hint: `<p>${def.syntax}</p>` },
      cw3: { title: 'Xatolikni Tuzatish', instruction: 'To\'g\'ri atribut va formatni saqlang.', initial: def.syntax.toLowerCase(), solution: def.syntax, required: def.requiredSnippet, hint: def.syntax },
      cw4: { title: 'O\'zbekcha Tavsif', instruction: 'O\'zbekcha toza matn bilan kodni yozing.', initial: '', solution: def.syntax, required: def.requiredSnippet, hint: def.syntax },
      cw5: { title: 'Blok ichida', instruction: 'Elementni to\'liq blok ichida e\'lon qiling.', initial: '', solution: `<div>${def.syntax}</div>`, required: def.requiredSnippet, hint: 'div ichida' },
      cw6: { title: 'Clean Code Standarti', instruction: 'Barcha talablar bajarilgan to\'liq toza kod yozing.', initial: '', solution: def.syntax, required: def.requiredSnippet, hint: def.syntax }
    },
    homeworkDescriptions: {
      hw1: { title: `Mustaqil ${def.tag} vazifasi`, desc: `${def.title} bo'yicha 3 ta turli amaliy misol yozing.`, starter: '', reqs: ['To\'g\'ri atributlar'], requiredKeyword: def.requiredSnippet },
      hw2: { title: 'SEO va A11y tahlili', desc: 'Qidiruv tizimlari va qulaylik nuqtai nazaridan to\'g\'ri kod shakllantiring.', starter: '', reqs: ['To\'liq parametrlar'], requiredKeyword: def.requiredSnippet },
      hw3: { title: 'Interaktiv blok', desc: 'Foydalanuvchi uchun qulay havolalar yoki rasmlar galereyasi yarating.', starter: '', reqs: ['Kamida 2 ta element'], requiredKeyword: def.requiredSnippet },
      hw4: { title: 'Real hayotdagi portfolio qismi', desc: 'O\'z portfoliongiz uchun rasm va havolalar blokini birlashtiring.', starter: '', reqs: ['Integratsiya'], requiredKeyword: def.requiredSnippet },
      hw5: { title: 'Mini Rasm va Havola Loyihasi', desc: 'Rasmlar, tavsiflar va tashqi havolalardan iborat to\'liq kartochka yarating.', starter: '', reqs: ['To\'liq kartochka'], requiredKeyword: def.requiredSnippet }
    },
    nextLessonPreview: nextDef ? `Keyingi dars: ${nextDef.title}` : '3-Modul yakunlandi! 4-Modul: Ro\'yxatlar sari oldinga!',
    nextLessonId: nextDef ? `html-media-${nextDef.tag}` : 'html-list-ul'
  });
});

export const module3Exam: ModuleExam = {
  id: 'exam-html-mod-3',
  moduleId: 'html-mod-3',
  title: '3-Modul Bo\'yicha Sinov Imtihoni: Havolalar va Rasmlar (a, href, target, img, src, alt)',
  description: 'Web havolalar xavfsizligi va rasmlar optimizatsiyasi bo\'yicha 4 qismli sinov imtihoni.',
  passScore: 80,
  durationMinutes: 25,
  part1Theory: [
    {
      id: 'm3-th-1',
      question: 'target="_blank" ishlatilganda xavfsizlik uchun qaysi atribut qo\'shilishi shart?',
      options: ['rel="noopener noreferrer"', 'class="external"', 'type="secure"', 'download="true"'],
      correctIndex: 0,
      explanation: 'rel="noopener noreferrer" xavfli tabnabbing hujumini to\'xtatadi.'
    },
    {
      id: 'm3-th-2',
      question: '<img> tegida alt atributining asosiy vazifasi nima?',
      options: [
        'Rasm yuklanmaganda chiqadigan va ko\'zi ojizlar uchun ekranni o\'quvchi qurilmalar o\'qiydigan muqobil matn',
        'Rasmning fayl hajmini kichraytirish',
        'Rasmga ramka (border) berish',
        'Rasmni avtomatik qirqish'
      ],
      correctIndex: 0,
      explanation: 'alt atributi Accessibility (A11y) va SEO ning eng muhim omilidir.'
    }
  ],
  part2CodeAnalysis: [
    {
      id: 'm3-ca-1',
      question: 'Quyidagi kodda qanday xatolik mavjud?',
      code: '<img src="myphoto.jpg"></img>',
      language: 'html',
      options: [
        '<img> bo\'sh teg (void), unga </img> yopiluvchisi yozilmaydi va alt atributi unutilgan',
        'Rasm formati xato',
        'src atributi o\'rniga href yozilishi kerak',
        'Hech qanday xato yo\'q'
      ],
      correctIndex: 0,
      explanation: '<img> toq element va unda doimo alt bo\'lishi shart.'
    }
  ],
  part3BugHunting: [
    {
      id: 'm3-bh-1',
      title: 'Buzilgan Havola Sintaksisi',
      description: 'Dasturchi havolaga manzil yozishda href o\'rniga src yozib qo\'ygan. Buni to\'g\'rilang.',
      buggyCode: '<a src="https://mytech.uz">MYTECH</a>',
      language: 'html',
      bugExplanation: '<a> tegida manzil href atributi orqali beriladi.',
      hint: 'src ni href ga almashtiring.',
      fixedCode: '<a href="https://mytech.uz">MYTECH</a>',
      requiredFixSnippet: '<a href="https://mytech.uz">MYTECH</a>'
    }
  ],
  part4IndependentCoding: {
    id: 'm3-ic-1',
    title: 'Mustaqil Topshiriq: Xavfsiz Tashqi Havola va Rasm',
    instruction: 'Yangi yorliqda ochiluvchi Google havolasi (target va rel bilan) hamda alt va o\'lchamlari ko\'rsatilgan to\'g\'ri <img> elementini yozing.',
    starterCode: '<!-- Kodni bu yerda yozing -->\n',
    solutionCode: `<a href="https://google.com" target="_blank" rel="noopener noreferrer">Google</a>
<img src="logo.png" alt="Google Logotipi" width="150" height="50">`,
    language: 'html',
    requiredKeywords: ['target="_blank"', 'rel="noopener noreferrer"', '<img', 'alt=', 'width='],
    testCases: [
      { description: 'Xavfsiz target', expectedSnippet: 'target="_blank"' },
      { description: 'Rasm va alt', expectedSnippet: 'alt=' }
    ]
  }
};

// ==========================================
// 4-MODUL: RO'YXATLAR (6 DARS)
// ==========================================

export const listElementDefinitions = [
  { tag: 'ul', title: '<ul> — Tartiblanmagan (Markerli) Ro\'yxat', syntax: '<ul>\n  <li>Birinchi</li>\n  <li>Ikkinchi</li>\n</ul>', desc: 'Markerli (nuqtali) tartibga ega ro\'yxatlar uyi.' },
  { tag: 'ol', title: '<ol> — Tartiblangan (Raqamli) Ro\'yxat', syntax: '<ol>\n  <li>1-qadam</li>\n  <li>2-qadam</li>\n</ol>', desc: 'Raqamlar (1, 2, 3...) yoki harflar bilan ketma-ketlik bildiruvchi ro\'yxat.' },
  { tag: 'li', title: '<li> — Ro\'yxat Elementi (List Item)', syntax: '<li>Ro\'yxat elementi</li>', desc: '<ul> yoki <ol> ning ichidagi har bitta alohida qator elementi.' },
  { tag: 'dl', title: '<dl> — Ta\'riflar Ro\'yxati (Description List)', syntax: '<dl>\n  <dt>HTML</dt>\n  <dd>Gipermatnli belgilash tili</dd>\n</dl>', desc: 'Atamalar va ularning tushuntirishlarini birlashtiruvchi lug\'at shaklidagi ro\'yxat.' },
  { tag: 'dt', title: '<dt> — Ta\'rif Atamasi (Description Term)', syntax: '<dt>Atama Nomi</dt>', desc: '<dl> ichidagi tushuntirilayotgan termin nomi.' },
  { tag: 'dd', title: '<dd> — Atama Tavsifi (Description Details)', syntax: '<dd>Atamaning batafsil tushuntirishi</dd>', desc: '<dt> atamasining izohi yoki ma\'nosi.' }
];

export const module4Lessons: Lesson[] = listElementDefinitions.map((def, idx) => {
  const nextDef = listElementDefinitions[idx + 1];
  return createAtomicLesson({
    id: `html-list-${def.tag}`,
    title: def.title,
    tagOrConcept: `<${def.tag}> Tegi`,
    level: 'Elementary',
    moduleName: '4-Modul: Ro\'yxatlar',
    durationMinutes: 16,
    whatIsIt: def.desc,
    whyNeeded: 'Ro\'yxatlar menyular, bosqichlar va parametrlarni qulay o\'qish uchun zarur.',
    whereUsed: 'Navigatsiya panellari, ko\'nikmalar ro\'yxati va lug\'atlarda.',
    syntax: def.syntax,
    sampleCode: def.syntax,
    visualOutput: 'Ekranda chiroyli markirovka qilingan ro\'yxat.',
    codeExplanationLines: [
      { line: def.syntax.split('\n')[0], explanation: `${def.tag} tegining ochilishi.` }
    ],
    tokenAnatomy: [{ token: def.tag, explanation: 'Ro\'yxat tegi.' }],
    differencesFromOthers: '<ul> — tartibsiz (nuqtali), <ol> — tartibli (raqamli), <dl> — lug\'at.',
    commonMistakes: [
      {
        wrongCode: '<p><li>Xato</li></p>',
        errorName: 'Noto\'g\'ri joylashuv',
        whyWrong: '<li> faqat <ul> yoki <ol> ichida yashashi mumkin.',
        fixedCode: '<ul><li>To\'g\'ri</li></ul>'
      }
    ],
    classworkSnippets: {
      cw1: { title: `${def.tag} Yaratish`, instruction: 'Namunaviy ro\'yxat elementini yozing.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax },
      cw2: { title: '3 ta element', instruction: 'Ro\'yxatni 3 ta qator bilan to\'ldiring.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax },
      cw3: { title: 'Tuzatish', instruction: 'Teglarni to\'g\'ri yoping.', initial: def.syntax.toLowerCase(), solution: def.syntax, required: `<${def.tag}`, hint: def.syntax },
      cw4: { title: 'Dasturlash tillari', instruction: 'HTML, CSS, JS ro\'yxatini tuzing.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax },
      cw5: { title: 'Ichma-ich ro\'yxat', instruction: 'Ro\'yxat strukturasini chuqurlashtiring.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax },
      cw6: { title: 'Clean Ro\'yxat', instruction: 'Standartlarga mos toza ro\'yxat tuzilmasi.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax }
    },
    homeworkDescriptions: {
      hw1: { title: 'Sevimli taomlar ro\'yxati', desc: '3 ta sevimli taomingiz ro\'yxatini tuzing.', starter: '', reqs: ['To\'g\'ri ro\'yxat'], requiredKeyword: `<${def.tag}` },
      hw2: { title: 'O\'rganish rejam', desc: '5 ta qadamdan iborat rejani shakllantiring.', starter: '', reqs: ['5 ta band'], requiredKeyword: `<${def.tag}` },
      hw3: { title: 'IT terminlar lug\'ati', desc: '3 ta atamani tushuntiruvchi ta\'riflar ro\'yxati tuzing.', starter: '', reqs: ['Atamalar'], requiredKeyword: `<${def.tag}` },
      hw4: { title: 'Navigatsiya menyusi skeleti', desc: 'Sayt menyusi uchun ro\'yxat yarating.', starter: '', reqs: ['Menyu'], requiredKeyword: `<${def.tag}` },
      hw5: { title: 'Mini Ro\'yxatlar Sahifasi', desc: 'ul, ol va dl ni bitta sahifada birlashtiring.', starter: '', reqs: ['To\'liq sahifa'], requiredKeyword: `<${def.tag}` }
    },
    nextLessonPreview: nextDef ? `Keyingi dars: ${nextDef.title}` : '4-Modul yakunlandi! 5-Modul: Jadvallar sari!',
    nextLessonId: nextDef ? `html-list-${nextDef.tag}` : 'html-table-base'
  });
});

export const module4Exam: ModuleExam = {
  id: 'exam-html-mod-4',
  moduleId: 'html-mod-4',
  title: '4-Modul Bo\'yicha Sinov Imtihoni: Ro\'yxatlar (ul, ol, li, dl, dt, dd)',
  description: 'Tartiblangan, tartiblanmagan va ta\'riflar ro\'yxatlari bo\'yicha 4 qismli imtihon.',
  passScore: 80,
  durationMinutes: 25,
  part1Theory: [
    {
      id: 'm4-th-1',
      question: 'Raqamlar (1, 2, 3...) bilan chiqadigan ro\'yxat qaysi teg bilan boshlanadi?',
      options: ['<ol>', '<ul>', '<dl>', '<list>'],
      correctIndex: 0,
      explanation: '<ol> (Ordered List) — tartiblangan raqamli ro\'yxatdir.'
    }
  ],
  part2CodeAnalysis: [
    {
      id: 'm4-ca-1',
      question: '<li> tegi to\'g\'ridan-to\'g\'ri qaysi teglar ichida kelishi shart?',
      code: '<ul>\n  <li>Olmalar</li>\n</ul>',
      language: 'html',
      options: ['Faqat <ul> yoki <ol> ichida', 'Har qanday teg ichida', 'Faqat <p> ichida', 'Faqat <head> ichida'],
      correctIndex: 0,
      explanation: '<li> (List item) faqat <ul> yoki <ol> bolasi bo\'lishi shart.'
    }
  ],
  part3BugHunting: [
    {
      id: 'm4-bh-1',
      title: 'Xato joylashgan ro\'yxat',
      description: 'Dasturchi <ul> ni unutilib, <li> larni shunchaki <p> ichiga solgan. Buni <ul> bilan to\'g\'rilang.',
      buggyCode: '<p><li>HTML</li><li>CSS</li></p>',
      language: 'html',
      bugExplanation: '<li> faqat <ul> yoki <ol> ichida yoziladi.',
      hint: '<p> o\'rniga <ul> qo\'ying.',
      fixedCode: '<ul><li>HTML</li><li>CSS</li></ul>',
      requiredFixSnippet: '<ul><li>HTML</li><li>CSS</li></ul>'
    }
  ],
  part4IndependentCoding: {
    id: 'm4-ic-1',
    title: 'Mustaqil Topshiriq: To\'liq Kurslar Rejasi',
    instruction: '<ol> ichida kamida 3 ta <li> bo\'lgan tartiblangan dasturlash rejasini yozing.',
    starterCode: '<!-- Rejani bu yerda yozing -->\n',
    solutionCode: `<ol>
  <li>HTML Asoslari</li>
  <li>CSS Stilizatsiyasi</li>
  <li>JavaScript Mantiqi</li>
</ol>`,
    language: 'html',
    requiredKeywords: ['<ol>', '<li>HTML Asoslari</li>', '</ol>'],
    testCases: [{ description: 'ol mavjudligi', expectedSnippet: '<ol>' }]
  }
};

// ==========================================
// 5-MODUL: JADVALLAR (8 DARS)
// ==========================================

export const tableElementDefinitions = [
  { tag: 'table', title: '<table> — Jadval Asosi', syntax: '<table>\n  <tr><td>Ma\'lumot</td></tr>\n</table>', desc: 'Jadval strukturasining bosh boshqaruvchi tegi.' },
  { tag: 'tr', title: '<tr> — Jadval Qatori (Table Row)', syntax: '<tr>\n  <td>Katakcha</td>\n</tr>', desc: 'Jadvalning gorizontal qatori.' },
  { tag: 'th', title: '<th> — Jadval Sarlavha Katakchasi', syntax: '<th>Ustun Nomi</th>', desc: 'Jadval ustunining qalin va markazlashgan sarlavhasi.' },
  { tag: 'td', title: '<td> — Jadval Ma\'lumot Katakchasi', syntax: '<td>Qiymat</td>', desc: 'Jadvaldagi oddiy ma\'lumotlar katakchasi.' },
  { tag: 'caption', title: '<caption> — Jadval Nomi', syntax: '<caption>Oylik Hisobot</caption>', desc: 'Jadvalning rasmiy sarlavha nomi.' },
  { tag: 'thead-tbody', title: '<thead>, <tbody>, <tfoot> — Jadval Qismlari', syntax: '<thead><tr><th>№</th></tr></thead>\n<tbody><tr><td>1</td></tr></tbody>\n<tfoot><tr><td>Jami</td></tr></tfoot>', desc: 'Jadvalni bosh, tana va xulosa qismlariga ajratuvchi semantik teglar.' },
  { tag: 'colspan', title: 'colspan — Ustunlarni Birlashtirish', syntax: '<td colspan="2">2 ta ustun kengligida</td>', desc: 'Katakchaning gorizontaliga bir nechta ustunni egallashi.' },
  { tag: 'rowspan', title: 'rowspan — Qatorlarni Birlashtirish', syntax: '<td rowspan="2">2 ta qator balandligida</td>', desc: 'Katakchaning vertikaliga bir nechta qatorni egallashi.' }
];

export const module5Lessons: Lesson[] = tableElementDefinitions.map((def, idx) => {
  const nextDef = tableElementDefinitions[idx + 1];
  return createAtomicLesson({
    id: `html-table-${def.tag}`,
    title: def.title,
    tagOrConcept: def.title,
    level: 'Intermediate',
    moduleName: '5-Modul: Jadvallar',
    durationMinutes: 20,
    whatIsIt: def.desc,
    whyNeeded: 'Ma\'lumotlar, narxlar jadvali va hisobotlarni tartibli katakchalarda aks ettirishda kerak.',
    whereUsed: 'Statistika, foydalanuvchilar ro\'yxati, moliyaviy hisobotlar va dars jadvallarida.',
    syntax: def.syntax,
    sampleCode: `<table border="1">\n  ${def.syntax}\n</table>`,
    visualOutput: 'Katakchalarga ajratilgan aniq jadval.',
    codeExplanationLines: [
      { line: def.syntax.split('\n')[0], explanation: `${def.title} sintaksisi.` }
    ],
    tokenAnatomy: [{ token: def.tag, explanation: 'Jadval elementi.' }],
    differencesFromOthers: '<th> — qalin sarlavha, <td> — oddiy katakcha, colspan — eniga, rowspan — bo\'yiga.',
    commonMistakes: [
      {
        wrongCode: '<table><td>Tr siz katakcha</td></table>',
        errorName: '<tr> siz katakcha',
        whyWrong: '<td> yoki <th> faqat <tr> (qator) ichida yozilishi shart.',
        fixedCode: '<table><tr><td>To\'g\'ri</td></tr></table>'
      }
    ],
    classworkSnippets: {
      cw1: { title: `${def.tag} Yaratish`, instruction: 'Jadval blokini to\'g\'ri tuzing.', initial: '', solution: def.syntax, required: def.tag.includes('span') ? 'span=' : `<${def.tag.split('-')[0]}`, hint: def.syntax },
      cw2: { title: 'Katakcha qo\'shish', instruction: '2 ta katakchali qator yozing.', initial: '', solution: def.syntax, required: 'td', hint: def.syntax },
      cw3: { title: 'Tuzatish', instruction: 'Qator va katakchalarni to\'g\'rilang.', initial: '', solution: def.syntax, required: 'tr', hint: def.syntax },
      cw4: { title: 'Narxlar Jadvali', instruction: 'Mahsulot va narx katakchalarini e\'lon qiling.', initial: '', solution: def.syntax, required: 'td', hint: def.syntax },
      cw5: { title: 'Semantik jadval', instruction: 'thead va tbody bilan boyiting.', initial: '', solution: def.syntax, required: 'table', hint: def.syntax },
      cw6: { title: 'Mukammal Jadval', instruction: 'Barcha qoidalariga rioya qilingan toza jadval.', initial: '', solution: def.syntax, required: 'table', hint: def.syntax }
    },
    homeworkDescriptions: {
      hw1: { title: 'Haftalik Dars Jadvali', desc: 'Hafta kunlari va fanlar jadvalini tuzing.', starter: '', reqs: ['Kamida 3 ta qator'], requiredKeyword: 'table' },
      hw2: { title: 'Oylik Xarajatlar Jadvali', desc: 'Xarajatlar, summa va sanalar jadvalini yarating.', starter: '', reqs: ['<th> va <td>'], requiredKeyword: 'table' },
      hw3: { title: 'Colspan bilan birlashtirilgan sarlavha', desc: '2 ta ustunni birlashtiruvchi sarlavha katakchasi yozing.', starter: '', reqs: ['colspan'], requiredKeyword: 'colspan' },
      hw4: { title: 'Futbol Ligasi Jadvali', desc: 'Komandalar, o\'yinlar va ochkolar jadvali.', starter: '', reqs: ['Aniq ustunlar'], requiredKeyword: 'table' },
      hw5: { title: 'Mini Ma\'lumotlar Bazasi Jadvali', desc: 'thead, tbody, tfoot va birlashtirilgan katakchalarga ega to\'liq jadval loyihasi.', starter: '', reqs: ['Mukammal jadval'], requiredKeyword: 'table' }
    },
    nextLessonPreview: nextDef ? `Keyingi dars: ${nextDef.title}` : '5-Modul yakunlandi! 6-Modul: Formalar sari oldinga!',
    nextLessonId: nextDef ? `html-table-${nextDef.tag}` : 'html-form-tag'
  });
});

export const module5Exam: ModuleExam = {
  id: 'exam-html-mod-5',
  moduleId: 'html-mod-5',
  title: '5-Modul Bo\'yicha Sinov Imtihoni: Jadvallar (table, tr, th, td, colspan, rowspan)',
  description: 'Jadval arxitekturasi va katakchalarni birlashtirish bo\'yicha 4 qismli imtihon.',
  passScore: 80,
  durationMinutes: 25,
  part1Theory: [
    {
      id: 'm5-th-1',
      question: 'Ikkita ustunni gorizontaliga bitta katakchaga birlashtirish uchun qaysi atribut ishlatiladi?',
      options: ['colspan="2"', 'rowspan="2"', 'merge="2"', 'grid="2"'],
      correctIndex: 0,
      explanation: 'colspan — ustunlarni (columns) birlashtiradi.'
    }
  ],
  part2CodeAnalysis: [
    {
      id: 'm5-ca-1',
      question: '<th> tegi <td> dan qanday farq qiladi?',
      code: '<tr><th>Ism</th><td>Nodir</td></tr>',
      language: 'html',
      options: [
        '<th> sarlavha katakchasi bo\'lib, avtomatik qalin va o\'rtada bo\'ladi',
        'Farqi yo\'q',
        '<th> faqat rasmlar uchun',
        '<td> faqat sonlar uchun'
      ],
      correctIndex: 0,
      explanation: '<th> sarlavha ma\'nosiga ega va shrifti qalin bo\'ladi.'
    }
  ],
  part3BugHunting: [
    {
      id: 'm5-bh-1',
      title: 'Qatorsiz (tr siz) Jadval',
      description: 'Katakchalar <tr> siz yozilgan. Ularni <tr> ichiga oling.',
      buggyCode: '<table><td>A</td><td>B</td></table>',
      language: 'html',
      bugExplanation: 'Katakchalar faqat <tr> ichida bo\'lishi shart.',
      hint: '<td> larni <tr> bilan o\'rang.',
      fixedCode: '<table><tr><td>A</td><td>B</td></tr></table>',
      requiredFixSnippet: '<table><tr><td>A</td><td>B</td></tr></table>'
    }
  ],
  part4IndependentCoding: {
    id: 'm5-ic-1',
    title: 'Mustaqil Topshiriq: To\'liq Jadval Tuzish',
    instruction: '1 ta sarlavha qatori (<th>) va 1 ta ma\'lumot qatori (<td>) bo\'lgan to\'liq <table> yozing.',
    starterCode: '<!-- Jadvalni bu yerda yozing -->\n',
    solutionCode: `<table>
  <tr>
    <th>№</th>
    <th>Kurs Nomi</th>
  </tr>
  <tr>
    <td>1</td>
    <td>HTML Asoslari</td>
  </tr>
</table>`,
    language: 'html',
    requiredKeywords: ['<table>', '<tr>', '<th>', '<td>', '</table>'],
    testCases: [{ description: 'table mavjudligi', expectedSnippet: '<table>' }]
  }
};

// ==========================================
// 6-MODUL: FORMALAR (11 DARS)
// ==========================================

export const formElementDefinitions = [
  { tag: 'form', title: '<form> — Ma\'lumot Yig\'ish Formasi', syntax: '<form action="/submit" method="POST">\n  <!-- Maydonlar -->\n</form>', desc: 'Foydalanuvchidan ma\'lumotlarni serverga yuborish uchun qabul qiluvchi konteyner.' },
  { tag: 'input', title: '<input> — Kiritish Maydoni Asosi', syntax: '<input type="text" name="username">', desc: 'Barcha turdagi matn, parol, son va sanalarni kiritish uchun universal bo\'sh teg.' },
  { tag: 'label', title: '<label> — Maydon Nomi va for Atributi', syntax: '<label for="user-email">Email manzilingiz:</label>\n<input type="email" id="user-email">', desc: 'Input maydonining rasmiy sarlavha yorlig\'i. Bosilganda inputga fokus beradi.' },
  { tag: 'button', title: '<button> — Harakat va Yuborish Tugmasi', syntax: '<button type="submit">Yuborish</button>', desc: 'Formani topshirish (submit), tozalash (reset) yoki JavaScript hodisalarini ishga tushiruvchi tugma.' },
  { tag: 'textarea', title: '<textarea> — Ko\'p Qatorli Matn Maydoni', syntax: '<textarea rows="4" cols="50" placeholder="Fikringizni yozing..."></textarea>', desc: 'Izohlar, xabarlar va uzun matnlar kiritish uchun mo\'ljallangan maydon.' },
  { tag: 'select-option', title: '<select> va <option> — Ochiluvchi Tanlov Ro\'yxati', syntax: '<select name="country">\n  <option value="uz">O\'zbekiston</option>\n  <option value="kz">Qozog\'iston</option>\n</select>', desc: 'Bir nechta variantlar orasidan birini yoki bir nechtasini tanlash uchun ro\'yxat.' },
  { tag: 'fieldset-legend', title: '<fieldset> va <legend> — Maydonlarni Guruhlash', syntax: '<fieldset>\n  <legend>Shaxsiy Ma\'lumotlar</legend>\n  <input type="text" placeholder="Ism">\n</fieldset>', desc: 'Bog\'liq form maydonlarini ramka va sarlavha bilan chiroyli guruhlovchi teglar.' },
  { tag: 'types-basic', title: 'Input Turlari: text, password, email, number', syntax: '<input type="text" placeholder="Ism">\n<input type="password" placeholder="Parol">\n<input type="email" placeholder="Email">\n<input type="number" placeholder="Yosh">', desc: 'Asosiy kiritish turlari va ularning ma\'lumotlar validatsiyasi.' },
  { tag: 'types-choice', title: 'Input Turlari: checkbox va radio', syntax: '<input type="checkbox" id="agree">\n<label for="agree">Roziman</label>\n<input type="radio" name="gender" value="male"> Erkak', desc: 'Bir nechta tanlov (checkbox) yoki yagona variant tanlash (radio).' },
  { tag: 'types-actions', title: 'Input Turlari: submit, reset, file, color, date', syntax: '<input type="file">\n<input type="date">\n<input type="color">\n<input type="submit" value="Saqlash">', desc: 'Fayl yuklash, sana, rang tanlash va formani yuborish inputlari.' },
  { tag: 'attributes', title: 'Input Atributlari: placeholder, required, disabled, readonly', syntax: '<input type="text" placeholder="Ismingiz" required>\n<input type="text" value="O\'zgarmas" readonly>', desc: 'Maydonlarni majburiy qilish (required), yordamchi matn berish (placeholder) va cheklash.' }
];

export const module6Lessons: Lesson[] = formElementDefinitions.map((def, idx) => {
  const nextDef = formElementDefinitions[idx + 1];
  return createAtomicLesson({
    id: `html-form-${def.tag}`,
    title: def.title,
    tagOrConcept: def.title,
    level: 'Intermediate',
    moduleName: '6-Modul: Formalar',
    durationMinutes: 20,
    whatIsIt: def.desc,
    whyNeeded: 'Ro\'yxatdan o\'tish, kirish (login), qidiruv, buyurtma berish va fikr-mulohaza yuborish uchun zarur.',
    whereUsed: 'Dunyoning barcha interaktiv web-ilovalarida foydalanuvchi ma\'lumotlarini yig\'ishda.',
    syntax: def.syntax,
    sampleCode: `<form class="my-form">\n  ${def.syntax}\n</form>`,
    visualOutput: 'Foydalanuvchi ma\'lumot kiritishi mumkin bo\'lgan interaktiv forma maydoni.',
    codeExplanationLines: [
      { line: def.syntax.split('\n')[0], explanation: `${def.title} namunaviy sintaksisi.` }
    ],
    tokenAnatomy: [{ token: def.tag, explanation: 'Forma elementi yoki atributi.' }],
    differencesFromOthers: 'Oddiy matnlar faqat o\'qish uchun, formalar esa foydalanuvchi bilan ikki tomonlama muloqot uchun.',
    commonMistakes: [
      {
        wrongCode: '<label>Email</label><input type="email">',
        errorName: 'Label for bog\'lanmagan',
        whyWrong: '<label for="id"> va <input id="id"> bir-biriga id orqali bog\'lanishi A11y uchun shart.',
        fixedCode: '<label for="em">Email</label><input type="email" id="em">'
      }
    ],
    classworkSnippets: {
      cw1: { title: `${def.tag} Yaratish`, instruction: 'Forma elementini to\'g\'ri yozing.', initial: '', solution: def.syntax, required: def.tag.includes('type') ? 'type=' : def.tag.includes('select') ? 'select' : def.tag.split('-')[0], hint: def.syntax },
      cw2: { title: 'Forma ichida', instruction: '<form> ichida ushbu elementni joylashtiring.', initial: '<form></form>', solution: `<form>\n  ${def.syntax}\n</form>`, required: 'form', hint: def.syntax },
      cw3: { title: 'Tuzatish', instruction: 'Atributlarni to\'g\'ri formatga keltiring.', initial: '', solution: def.syntax, required: 'input', hint: def.syntax },
      cw4: { title: 'Kirish Formasi', instruction: 'Foydalanuvchi login maydoni qatorini yozing.', initial: '', solution: def.syntax, required: 'input', hint: def.syntax },
      cw5: { title: 'Majburiy Maydon', instruction: 'required atributi bilan forma yarating.', initial: '', solution: def.syntax, required: 'required', hint: 'required atributi' },
      cw6: { title: 'Mukammal Forma', instruction: 'Barcha Clean Code talablariga mos toza forma yozing.', initial: '', solution: def.syntax, required: 'form', hint: def.syntax }
    },
    homeworkDescriptions: {
      hw1: { title: 'Ro\'yxatdan o\'tish maydoni', desc: 'Ism va email maydonlarini to\'g\'ri label bilan yozing.', starter: '', reqs: ['label va input'], requiredKeyword: 'input' },
      hw2: { title: 'Parol maydoni xavfsizligi', desc: 'Yulduzcha bo\'lib yashirinuvchi parol maydoni yarating.', starter: '', reqs: ['type="password"'], requiredKeyword: 'password' },
      hw3: { title: 'Fikr-mulohaza formasi', desc: 'textarea va submit tugmali forma yarating.', starter: '', reqs: ['textarea'], requiredKeyword: 'textarea' },
      hw4: { title: 'Mamlakat tanlash ro\'yxati', desc: 'select va option bilan shahar yoki davlat tanlash yarating.', starter: '', reqs: ['select'], requiredKeyword: 'select' },
      hw5: { title: 'To\'liq Kirish va Ro\'yxatdan O\'tish Loyihasi', desc: 'Barcha o\'rganilgan maydonlarni qamrab oluvchi professional forma loyihasi.', starter: '', reqs: ['To\'liq forma'], requiredKeyword: 'form' }
    },
    nextLessonPreview: nextDef ? `Keyingi dars: ${nextDef.title}` : '6-Modul yakunlandi! 7-Modul: Semantik HTML sari oldinga!',
    nextLessonId: nextDef ? `html-form-${nextDef.tag}` : 'html-sem-header'
  });
});

export const module6Exam: ModuleExam = {
  id: 'exam-html-mod-6',
  moduleId: 'html-mod-6',
  title: '6-Modul Bo\'yicha Sinov Imtihoni: Formalar va Kiritish Maydonlari (form, input, label, button, select...)',
  description: 'Interaktiv veb formalar, maydon turlari va validatsiya bo\'yicha 4 qismli imtihon.',
  passScore: 80,
  durationMinutes: 30,
  part1Theory: [
    {
      id: 'm6-th-1',
      question: '<label for="xyz"> atributi <input> dagi qaysi atribut bilan bir xil bo\'lishi shart?',
      options: ['id="xyz"', 'name="xyz"', 'class="xyz"', 'type="xyz"'],
      correctIndex: 0,
      explanation: '<label for="id"> har doim <input id="id"> bilan bog\'lanadi.'
    },
    {
      id: 'm6-th-2',
      question: 'Bir nechta variant orasidan faqat BITTASINI tanlash uchun qaysi input turi ishlatiladi?',
      options: ['type="radio"', 'type="checkbox"', 'type="text"', 'type="button"'],
      correctIndex: 0,
      explanation: 'Bir xil name ga ega type="radio" lar orasidan faqat 1 tasi tanlanadi.'
    }
  ],
  part2CodeAnalysis: [
    {
      id: 'm6-ca-1',
      question: 'Quyidagi maydonga foydalanuvchi ma\'lumot kiritmasdan formani yuborishi mumkinmi?',
      code: '<input type="text" name="ism" required>',
      language: 'html',
      options: [
        'Yo\'q, required atributi tufayli brauzer to\'ldirishni talab qiladi',
        'Ha, bemalol yubora oladi',
        'Faqat raqam yozib yuborishi mumkin',
        'Xatolik beradi'
      ],
      correctIndex: 0,
      explanation: 'required atributi maydon bo\'sh qolmasligini kafolatlaydi.'
    }
  ],
  part3BugHunting: [
    {
      id: 'm6-bh-1',
      title: 'Label va Input Bog\'lanishi Buzilgan',
      description: 'Dasturchi label for ni input id siga bog\'lashni unutgan. Buni to\'g\'rilang.',
      buggyCode: '<label for="pochta">Email:</label><input type="text">',
      language: 'html',
      bugExplanation: 'Inputga id="pochta" qo\'shilishi shart.',
      hint: 'input ichiga id="pochta" yozing.',
      fixedCode: '<label for="pochta">Email:</label><input type="text" id="pochta">',
      requiredFixSnippet: '<label for="pochta">Email:</label><input type="text" id="pochta">'
    }
  ],
  part4IndependentCoding: {
    id: 'm6-ic-1',
    title: 'Mustaqil Topshiriq: To\'liq Kirish (Login) Formasi',
    instruction: 'label bilan bog\'langan email inputi, parol inputi (type="password") va yuborish tugmasi (<button type="submit">) bo\'lgan to\'liq <form> yozing.',
    starterCode: '<!-- Login formasini bu yerda yozing -->\n',
    solutionCode: `<form action="/login" method="POST">
  <label for="user-email">Email:</label>
  <input type="email" id="user-email" required>
  <label for="user-pass">Parol:</label>
  <input type="password" id="user-pass" required>
  <button type="submit">Tizimga Kirish</button>
</form>`,
    language: 'html',
    requiredKeywords: ['<form', 'type="email"', 'type="password"', '<button type="submit">', '</form>'],
    testCases: [{ description: 'form mavjudligi', expectedSnippet: '<form' }]
  }
};

// ==========================================
// 7-MODUL: SEMANTIK HTML (8 DARS)
// ==========================================

export const semanticDefinitions = [
  { tag: 'header', title: '<header> — Sahifa yoki Bo\'lim Bosh Qismi', syntax: '<header>\n  <h1>Sayt Nomi</h1>\n  <nav><!-- Menyu --></nav>\n</header>', desc: 'Logotip, sarlavha va asosiy navigatsiyani birlashtiruvchi yuqori shlyapa bloki.' },
  { tag: 'nav', title: '<nav> — Asosiy Navigatsiya Menyusi', syntax: '<nav>\n  <a href="/">Bosh sahifa</a>\n  <a href="/courses">Kurslar</a>\n</nav>', desc: 'Sayt bo\'ylab asosiy harakatlanish havolalarini saqlovchi semantik menyu.' },
  { tag: 'main', title: '<main> — Sahifaning Yagona Asosiy Qismi', syntax: '<main>\n  <h1>Asosiy Mavzu</h1>\n  <p>Sahifaning yagona betakror kontenti.</p>\n</main>', desc: 'Har bir sahifada faqat 1 marta keladigan, takrorlanmas asosiy mag\'iz.' },
  { tag: 'section', title: '<section> — Mavzuviy Bo\'lim', syntax: '<section>\n  <h2>Bizning Xizmatlar</h2>\n  <p>Xizmatlar tavsifi...</p>\n</section>', desc: 'Mavzuviy jihatdan guruhlangan mustaqil bo\'lim (o\'z sarlavhasiga ega bo\'lishi shart).' },
  { tag: 'article', title: '<article> — Mustaqil To\'liq Maqola', syntax: '<article>\n  <h2>IT Yangiliklari</h2>\n  <p>Sun\'iy intellekt rivoji...</p>\n</article>', desc: 'Boshqa joyga ko\'chirilganda ham o\'z ma\'nosini yo\'qotmaydigan mustaqil maqola yoki post.' },
  { tag: 'aside', title: '<aside> — Yon Panel va Qo\'shimcha Ma\'lumot', syntax: '<aside>\n  <h3>Tavsiya etilgan darslar</h3>\n</aside>', desc: 'Asosiy kontentga bilvosita bog\'liq bo\'lgan yon ustun (sidebar) yoki eslatma.' },
  { tag: 'footer', title: '<footer> — Sahifa yoki Bo\'lim Quyi Qismi', syntax: '<footer>\n  <p>&copy; 2026 MYTECH ACADEMY. Barcha huquqlar himoyalangan.</p>\n</footer>', desc: 'Mualliflik huquqi, ijtimoiy tarmoqlar va kontaktlar joylashadigan yakuniy blok.' },
  { tag: 'figure-details', title: '<figure>, <figcaption>, <details>, <summary>', syntax: '<figure>\n  <img src="tabiat.jpg" alt="Tabiat">\n  <figcaption>1-rasm: Go\'zal tog\'lar manzarasi</figcaption>\n</figure>\n<details>\n  <summary>Ko\'proq bilish</summary>\n  <p>Yashirin tafsilotlar ochildi.</p>\n</details>', desc: 'Izohli rasmlar va ochilib-yopiluvchi interaktiv akkordeon bloklar.' }
];

export const module7Lessons: Lesson[] = semanticDefinitions.map((def, idx) => {
  const nextDef = semanticDefinitions[idx + 1];
  return createAtomicLesson({
    id: `html-sem-${def.tag}`,
    title: def.title,
    tagOrConcept: def.title,
    level: 'Advanced',
    moduleName: '7-Modul: Semantik HTML',
    durationMinutes: 22,
    whatIsIt: def.desc,
    whyNeeded: 'Google qidiruv botlari (SEO), ko\'zi ojizlar qurilmalari (Screen Reader) va toza kod arxitekturasi uchun zarur.',
    whereUsed: 'Dunyoning barcha zamonaviy professional veb-saytlarida.',
    syntax: def.syntax,
    sampleCode: def.syntax,
    visualOutput: 'Semantik jihatdan mukammal tuzilgan sayt bo\'lagi.',
    codeExplanationLines: [
      { line: def.syntax.split('\n')[0], explanation: `${def.title} e'lon qilinishi.` }
    ],
    tokenAnatomy: [{ token: def.tag, explanation: 'Semantik teg.' }],
    differencesFromOthers: 'Oddiy <div> hech qanday ma\'no bildirmaydi, semantik teglar esa o\'z nomi bilan vazifasini aniq aytib turadi.',
    commonMistakes: [
      {
        wrongCode: '<div class="header"><div><p>Hamma narsa div</p></div></div>',
        errorName: '"Div soup" (Div sho\'rvasi)',
        whyWrong: 'Hamma narsani div bilan yozish SEO va A11y ni nobud qiladi.',
        fixedCode: '<header><nav>...</nav></header>'
      }
    ],
    classworkSnippets: {
      cw1: { title: `${def.tag} Yaratish`, instruction: 'Semantik blokni to\'g\'ri yozing.', initial: '', solution: def.syntax, required: `<${def.tag.split('-')[0]}`, hint: def.syntax },
      cw2: { title: 'Sarlavha bilan', instruction: 'Semantik blok ichiga tegishli sarlavha qo\'ying.', initial: '', solution: def.syntax, required: `<${def.tag.split('-')[0]}`, hint: def.syntax },
      cw3: { title: 'Tuzatish', instruction: 'Div o\'rniga to\'g\'ri semantik teg qo\'ying.', initial: '', solution: def.syntax, required: `<${def.tag.split('-')[0]}`, hint: def.syntax },
      cw4: { title: 'Navigatsiya bilan', instruction: 'Elementni to\'g\'ri joylashtiring.', initial: '', solution: def.syntax, required: `<${def.tag.split('-')[0]}`, hint: def.syntax },
      cw5: { title: 'SEO Semantika', instruction: 'SEO talablariga mos semantik kod.', initial: '', solution: def.syntax, required: `<${def.tag.split('-')[0]}`, hint: def.syntax },
      cw6: { title: 'Mukammal Semantik Sahifa', instruction: 'Barcha semantik qoidalarga mos toza blok.', initial: '', solution: def.syntax, required: `<${def.tag.split('-')[0]}`, hint: def.syntax }
    },
    homeworkDescriptions: {
      hw1: { title: 'Sayt Bosh Qismi (Header)', desc: 'header va nav bilan boyitilgan yuqori blok yarating.', starter: '', reqs: ['header va nav'], requiredKeyword: 'header' },
      hw2: { title: 'Asosiy Yangilik Maqolasi', desc: 'article va section yordamida maqola tuzing.', starter: '', reqs: ['article'], requiredKeyword: 'article' },
      hw3: { title: 'Yon panel (Sidebar)', desc: 'aside tegi orqali yordamchi tavsiyalar panelini yarating.', starter: '', reqs: ['aside'], requiredKeyword: 'aside' },
      hw4: { title: 'Akkordeon Savol-Javob (FAQ)', desc: 'details va summary orqali ochiluvchi FAQ bo\'limi quring.', starter: '', reqs: ['details va summary'], requiredKeyword: 'details' },
      hw5: { title: 'To\'liq Semantik Web-Sahifa Skeleti', desc: 'header, nav, main, section, article, aside va footer qatnashgan 100% semantik veb sahifa skeleti.', starter: '', reqs: ['To\'liq semantika'], requiredKeyword: 'main' }
    },
    nextLessonPreview: nextDef ? `Keyingi dars: ${nextDef.title}` : '7-Modul yakunlandi! 8-Modul: Media elementlari sari!',
    nextLessonId: nextDef ? `html-sem-${nextDef.tag}` : 'html-media-audio'
  });
});

export const module7Exam: ModuleExam = {
  id: 'exam-html-mod-7',
  moduleId: 'html-mod-7',
  title: '7-Modul Bo\'yicha Sinov Imtihoni: Semantik HTML (header, nav, main, section, article, footer...)',
  description: 'Zamonaviy HTML5 semantikasi, SEO va Accessibility me\'morchiligi bo\'yicha 4 qismli imtihon.',
  passScore: 80,
  durationMinutes: 30,
  part1Theory: [
    {
      id: 'm7-th-1',
      question: 'Bitta HTML sahifada nechta <main> tegi bo\'lishi mumkin?',
      options: ['Faqat 1 ta yagona', 'Ixtiyoriy miqdorda', 'Kamida 3 ta', 'Umuman bo\'lmasligi kerak'],
      correctIndex: 0,
      explanation: '<main> sahifaning takrorlanmas asosiy qismi bo\'lib, sahifada faqat bitta bo\'lishi shart.'
    }
  ],
  part2CodeAnalysis: [
    {
      id: 'm7-ca-1',
      question: 'Ochiluvchi va yopiluvchi FAQ savol-javob akkordeoni yaratish uchun qaysi teglar ishlatiladi?',
      code: '<details><summary>Savol</summary><p>Javob</p></details>',
      language: 'html',
      options: ['<details> va <summary>', '<open> va <close>', '<faq> va <answer>', '<dropdown>'],
      correctIndex: 0,
      explanation: '<details> va <summary> HTML5 ning nativ interaktiv akkordeon elementlaridir.'
    }
  ],
  part3BugHunting: [
    {
      id: 'm7-bh-1',
      title: 'Semantikasiz Div Sho\'rvasi',
      description: 'Quyidagi kodda hamma narsa div bilan yozilgan. Uni <header> va <nav> teglari bilan to\'g\'rilang.',
      buggyCode: '<div class="header"><div class="nav"><a href="/">Bosh</a></div></div>',
      language: 'html',
      bugExplanation: 'Semantik header va nav teglaridan foydalanish shart.',
      hint: 'div larni header va nav ga almashtiring.',
      fixedCode: '<header><nav><a href="/">Bosh</a></nav></header>',
      requiredFixSnippet: '<header><nav><a href="/">Bosh</a></nav></header>'
    }
  ],
  part4IndependentCoding: {
    id: 'm7-ic-1',
    title: 'Mustaqil Topshiriq: To\'liq Semantik Skelet',
    instruction: '<header>, <nav>, <main>, <section> va <footer> dan iborat to\'liq semantik sahifa yozing.',
    starterCode: '<!-- Semantik skeletni bu yerda yozing -->\n',
    solutionCode: `<header>
  <h1>MYTECH Blog</h1>
  <nav><a href="/">Bosh sahifa</a></nav>
</header>
<main>
  <section>
    <h2>Frontend Yangiliklari</h2>
    <p>HTML5 semantikasi o'rganildi.</p>
  </section>
</main>
<footer>
  <p>&copy; 2026 MYTECH</p>
</footer>`,
    language: 'html',
    requiredKeywords: ['<header>', '<nav>', '<main>', '<section>', '<footer>'],
    testCases: [{ description: 'header va main mavjudligi', expectedSnippet: '<header>' }]
  }
};

// ==========================================
// 8-MODUL: MEDIA ELEMENTLARI (6 DARS)
// ==========================================

export const mediaElementDefinitions = [
  { tag: 'audio', title: '<audio> va controls — Ovozli Fayllar', syntax: '<audio controls>\n  <source src="musiqa.mp3" type="audio/mpeg">\n  Brauzeringiz audioni qo\'llamaydi.\n</audio>', desc: 'Sahifaga qo\'shiqlar, podkastlar va audio darslarni joylash tegi.' },
  { tag: 'video', title: '<video>, poster va autoplay — Video Pleyer', syntax: '<video width="640" height="360" controls poster="muqova.jpg">\n  <source src="dars.mp4" type="video/mp4">\n  Brauzeringiz videoni qo\'llamaydi.\n</video>', desc: 'Web sahifada yuqori sifatli video darslar va videolarni ijro etuvchi o\'rnatilgan pleyer.' },
  { tag: 'source', title: '<source> — Bir Nechta Formatdagi Media Manbalari', syntax: '<source src="video.webm" type="video/webm">\n<source src="video.mp4" type="video/mp4">', desc: 'Turli brauzerlar har xil formatlarni qo\'llagani uchun bir nechta formatni taklif qiluvchi teg.' },
  { tag: 'iframe', title: '<iframe> — Tashqi Kontentni O\'rnatish (Embed)', syntax: '<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Video" allowfullscreen></iframe>', desc: 'YouTube videolar, Google xaritalar va tashqi web sahifalarni o\'z saytingiz ichida ko\'rsatish oynasi.' },
  { tag: 'canvas', title: '<canvas> — Dinamik 2D/3D Chizish Maydoni', syntax: '<canvas id="myCanvas" width="400" height="200"></canvas>', desc: 'JavaScript orqali o\'yinlar, animatsiyalar va grafiklar chizish uchun mo\'ljallangan maydon.' },
  { tag: 'svg', title: '<svg> — Sifatini Yo\'qotmaydigan Vektorli Grafika', syntax: '<svg width="100" height="100">\n  <circle cx="50" cy="50" r="40" stroke="cyan" stroke-width="3" fill="none" />\n</svg>', desc: 'Kattalashtirilganda xiralashmaydigan (piksellashmaydigan) matematik vektorli ikonkalar va shakllar.' }
];

export const module8Lessons: Lesson[] = mediaElementDefinitions.map((def, idx) => {
  const nextDef = mediaElementDefinitions[idx + 1];
  return createAtomicLesson({
    id: `html-media-${def.tag}`,
    title: def.title,
    tagOrConcept: def.title,
    level: 'Advanced',
    moduleName: '8-Modul: Media elementlari',
    durationMinutes: 20,
    whatIsIt: def.desc,
    whyNeeded: 'Zamonaviy interfeyslarda video, audio, vektorli ikonkalar va interaktiv xaritalarni taqdim etishda zarur.',
    whereUsed: 'YouTube pleyerlari, Spotify audio ilovalari, Canva va barcha zamonaviy veb platformalarda.',
    syntax: def.syntax,
    sampleCode: def.syntax,
    visualOutput: 'Ekranda ishga tushadigan multimedia elementi.',
    codeExplanationLines: [
      { line: def.syntax.split('\n')[0], explanation: `${def.title} e'lon qilinishi.` }
    ],
    tokenAnatomy: [{ token: def.tag, explanation: 'Media tegi.' }],
    differencesFromOthers: 'Oddiy rasm o\'zgarmaydi, media esa pleyer, xarita yoki dinamik grafika sifatida ishlaydi.',
    commonMistakes: [
      {
        wrongCode: '<audio src="track.mp3"></audio>',
        errorName: 'controls unutilgan',
        whyWrong: 'controls atributi berilmasa, audio pleyer ekranda ko\'rinmaydi.',
        fixedCode: '<audio src="track.mp3" controls></audio>'
      }
    ],
    classworkSnippets: {
      cw1: { title: `${def.tag} Yaratish`, instruction: 'Media elementini to\'g\'ri yozing.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax },
      cw2: { title: 'Controls atributi', instruction: 'Foydalanuvchi tugmalari bilan ta\'minlang.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax },
      cw3: { title: 'Tuzatish', instruction: 'Media tegini xatosiz yoping.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax },
      cw4: { title: 'YouTube iframe', instruction: 'Tashqi kontent ramkasi kodini yozing.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax },
      cw5: { title: 'SVG Doira', instruction: 'Vektorli grafika e\'lon qiling.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax },
      cw6: { title: 'Mukammal Media', instruction: 'Barcha standartlarga mos toza media kodi.', initial: '', solution: def.syntax, required: `<${def.tag}`, hint: def.syntax }
    },
    homeworkDescriptions: {
      hw1: { title: 'O\'quv Podkasti Pleyeri', desc: 'Audio darslik uchun controls va bir nechta source li pleyer quring.', starter: '', reqs: ['audio controls'], requiredKeyword: 'audio' },
      hw2: { title: 'Video Kurs Pleyeri', desc: 'poster va o\'lchamlari bilan to\'liq video pleyer yarating.', starter: '', reqs: ['video controls'], requiredKeyword: 'video' },
      hw3: { title: 'Saytga Google Xarita O\'rnatish', desc: 'Ofis manzilini ko\'rsatuvchi xavfsiz iframe kodini yozing.', starter: '', reqs: ['iframe'], requiredKeyword: 'iframe' },
      hw4: { title: 'SVG Logotip Loyihasi', desc: 'Doira va to\'rtburchakdan iborat vektorli logotip kodi yozing.', starter: '', reqs: ['svg'], requiredKeyword: 'svg' },
      hw5: { title: 'Multimedia Portali Mini Loyihasi', desc: 'Audio, video, YouTube iframe va SVG birlashgan boy media sahifa yarating.', starter: '', reqs: ['To\'liq media sahifa'], requiredKeyword: 'video' }
    },
    nextLessonPreview: nextDef ? `Keyingi dars: ${nextDef.title}` : '8-Modul yakunlandi! 9-Modul: HTML Chuqur Bilimlari sari!',
    nextLessonId: nextDef ? `html-media-${nextDef.tag}` : 'html-adv-global-attrs'
  });
});

export const module8Exam: ModuleExam = {
  id: 'exam-html-mod-8',
  moduleId: 'html-mod-8',
  title: '8-Modul Bo\'yicha Sinov Imtihoni: Media Elementlari (audio, video, iframe, svg, canvas)',
  description: 'Multimedia elementlari va vektorli grafika integratsiyasi bo\'yicha 4 qismli imtihon.',
  passScore: 80,
  durationMinutes: 25,
  part1Theory: [
    {
      id: 'm8-th-1',
      question: '<video> yoki <audio> tegida play/pause tugmalari ekranda chiqishi uchun qaysi atribut shart?',
      options: ['controls', 'autoplay', 'loop', 'muted'],
      correctIndex: 0,
      explanation: 'controls atributisiz brauzer boshqaruv tugmalarini ko\'rsatmaydi.'
    }
  ],
  part2CodeAnalysis: [
    {
      id: 'm8-ca-1',
      question: 'Quyidagi kodda video yuklangunga qadar qanday rasm ko\'rinib turadi?',
      code: '<video poster="muqova.jpg" controls></video>',
      language: 'html',
      options: ['muqova.jpg rasmi (poster sifatida)', 'Qora ekran', 'Oq ekran', 'Video darhol boshlanadi'],
      correctIndex: 0,
      explanation: 'poster atributi video boshlangunga qadar muqova rasmini ko\'rsatadi.'
    }
  ],
  part3BugHunting: [
    {
      id: 'm8-bh-1',
      title: 'Ko\'rinmaydigan Audio Pleyer',
      description: 'Audio kodi yozilgan, ammo sahifada play tugmasi ko\'rinmayapti. Uni to\'g\'rilang.',
      buggyCode: '<audio src="audio.mp3"></audio>',
      language: 'html',
      bugExplanation: 'controls atributi qo\'shilishi shart.',
      hint: '<audio controls src="audio.mp3"></audio>',
      fixedCode: '<audio controls src="audio.mp3"></audio>',
      requiredFixSnippet: '<audio controls'
    }
  ],
  part4IndependentCoding: {
    id: 'm8-ic-1',
    title: 'Mustaqil Topshiriq: Video Pleyer va SVG Belgisi',
    instruction: 'controls va poster atributli <video> pleyeri hamda doira chizuvchi <svg> elementini yozing.',
    starterCode: '<!-- Media kodini bu yerda yozing -->\n',
    solutionCode: `<video controls poster="cover.jpg" width="400">
  <source src="lesson.mp4" type="video/mp4">
</video>
<svg width="50" height="50">
  <circle cx="25" cy="25" r="20" fill="cyan" />
</svg>`,
    language: 'html',
    requiredKeywords: ['<video', 'controls', '<source', '<svg'],
    testCases: [{ description: 'video mavjudligi', expectedSnippet: '<video' }]
  }
};

// ==========================================
// 9-MODUL: HTML CHUQUR BILIMLARI VA REAL LOYIHALAR (7 DARS)
// ==========================================

export const advancedDefinitions = [
  { tag: 'global-attrs', title: 'Global Atributlar: id, class, style, title, hidden', syntax: '<div id="main-card" class="card active" title="Maslahat matni" hidden>Kontent</div>', desc: 'Har qanday HTML elementiga qo\'llanilishi mumkin bo\'lgan umumiy global atributlar.' },
  { tag: 'data-attrs', title: 'Maxsus data-* Atributlari Bilan Ishlash', syntax: '<button data-user-id="1042" data-role="admin">Boshqaruv</button>', desc: 'JavaScript va CSS uchun element ichida yashirin maxsus ma\'lumotlarni saqlash usuli.' },
  { tag: 'a11y', title: 'Accessibility (A11y), ARIA Rollar va Maxsus Qulaylik', syntax: '<button aria-label="Menyuni yopish" role="button">X</button>', desc: 'Jismoniy imkoniyati cheklanganlar uchun saytni to\'laqonli qulay qilish san\'ati.' },
  { tag: 'seo', title: 'SEO va Meta Teglar: Open Graph va Twitter Cards', syntax: '<meta name="description" content="Eng yaxshi IT akademiyasi">\n<meta property="og:title" content="MYTECH ACADEMY">\n<meta property="og:image" content="https://mytech.uz/preview.jpg">', desc: 'Google va ijtimoiy tarmoqlarda sayt havolasi tashlanganda chiroyli rasm va tavsif chiqishi sirlari.' },
  { tag: 'best-practices', title: 'Clean Code, W3C Validator va Eng Yaxshi Amaliyotlar', syntax: '<!DOCTYPE html>\n<html lang="uz">\n  <!-- 2 probel indentation, kichik harfli teglar va barcha yopilgan juftliklar -->\n</html>', desc: 'Dunyo darajasidagi senior dasturchilar rioya qiladigan HTML gigiyenasi.' },
  { tag: 'proj-portfolio', title: '1-Real Loyiha: Shaxsiy Dasturchi Portfoliosi Skeleti', syntax: '<header>\n  <h1>Nodirbek — Frontend Muhandis</h1>\n</header>\n<main>\n  <section id="about">...</section>\n  <section id="projects">...</section>\n</main>', desc: 'Rezyume, loyihalar va kontaktlar jamlangan haqiqiy shaxsiy veb-portfolio me\'morchiligi.' },
  { tag: 'proj-dashboard', title: '2-Real Loyiha: Analitika va Boshqaruv Paneli (Dashboard)', syntax: '<div class="dashboard-layout">\n  <aside class="sidebar"><!-- Menyu --></aside>\n  <main class="content"><!-- Statistik kartalar va jadvallar --></main>\n</div>', desc: 'Zamonaviy SaaS va CRM tizimlarining admin paneli skeleti.' }
];

export const module9Lessons: Lesson[] = advancedDefinitions.map((def, idx) => {
  const nextDef = advancedDefinitions[idx + 1];
  return createAtomicLesson({
    id: `html-adv-${def.tag}`,
    title: def.title,
    tagOrConcept: def.title,
    level: 'Professional',
    moduleName: '9-Modul: HTML chuqur bilimlari va Real Loyihalar',
    durationMinutes: 25,
    whatIsIt: def.desc,
    whyNeeded: 'Juniorlikdan haqiqiy Senior darajaga o\'tish va real production loyihalar yaratish uchun zarur.',
    whereUsed: 'Dunyoning eng yirik IT kompaniyalari (Google, Meta, Apple, Stripe) standartlarida.',
    syntax: def.syntax,
    sampleCode: def.syntax,
    visualOutput: 'Mukammal, professional, W3C tasdiqlangan HTML arxitekturasi.',
    codeExplanationLines: [
      { line: def.syntax.split('\n')[0], explanation: `${def.title} bo'yicha toza kod namunasi.` }
    ],
    tokenAnatomy: [{ token: def.tag, explanation: 'Ilg\'or HTML tushunchasi.' }],
    differencesFromOthers: 'Boshlang\'ich HTML shunchaki elementlarni chizadi, professional HTML esa SEO, tezlik va qulaylikni ta\'minlaydi.',
    commonMistakes: [
      {
        wrongCode: '<div id="card" id="card">Bir nechta bir xil ID</div>',
        errorName: 'Takrorlangan ID (Duplicate ID)',
        whyWrong: 'id butun sahifada mutlaqo betakror (unique) bo\'lishi shart! Takrorlanish uchun class ishlatiladi.',
        fixedCode: '<div class="card">Class bilan takrorlash</div>'
      }
    ],
    classworkSnippets: {
      cw1: { title: `${def.tag} Yaratish`, instruction: 'Ilg\'or standartdagi toza kod yozing.', initial: '', solution: def.syntax, required: def.tag.includes('data') ? 'data-' : def.tag.includes('proj') ? '<main' : 'class', hint: def.syntax },
      cw2: { title: 'data-* atributi', instruction: 'Elementga maxsus data parametrini biriktiring.', initial: '', solution: def.syntax, required: 'data-', hint: 'data-id="10"' },
      cw3: { title: 'A11y va ARIA', instruction: 'Tugmaga aria-label qo\'shing.', initial: '', solution: def.syntax, required: 'aria-', hint: 'aria-label' },
      cw4: { title: 'Open Graph Meta', instruction: 'og:title meta tegini e\'lon qiling.', initial: '', solution: def.syntax, required: 'property="og:', hint: 'og:title' },
      cw5: { title: 'Portfolio bo\'limi', instruction: 'Portfolio loyihalari uchun toza section yarating.', initial: '', solution: def.syntax, required: 'section', hint: 'section id="projects"' },
      cw6: { title: 'Clean Code Yakuni', instruction: '100% W3C standartiga mos yakuniy kod.', initial: '', solution: def.syntax, required: 'DOCTYPE', hint: 'To\'liq HTML5 hujjati' }
    },
    homeworkDescriptions: {
      hw1: { title: 'Data atributlari bilan mahsulotlar', desc: 'data-price va data-category bo\'lgan 3 ta kartochka yarating.', starter: '', reqs: ['data-* atributlari'], requiredKeyword: 'data-' },
      hw2: { title: 'Accessibility A11y Auditi', desc: 'aria-label va semantik rollarga ega interfeys bloki quring.', starter: '', reqs: ['aria rollari'], requiredKeyword: 'aria-' },
      hw3: { title: 'Telegram / Facebook Ulashish Metasi', desc: 'Saytingiz Telegramda chiroyli ko\'rinishi uchun barcha Open Graph meta teglarini yozing.', starter: '', reqs: ['og:title, og:image'], requiredKeyword: 'og:' },
      hw4: { title: 'Shaxsiy Dasturchi Portfoliosi Loyihasi', desc: 'Header, About, Projects, Skills va Contact bo\'limlaridan iborat to\'liq shaxsiy sayt skeletini yarating.', starter: '', reqs: ['To\'liq portfolio'], requiredKeyword: 'section' },
      hw5: { title: 'Yakuniy HTML Bitiruv Ishi (Flagship Project)', desc: '9 ta modulning barcha 80+ bilimlarini birlashtiruvchi to\'liq korporativ sayt skeleti.', starter: '<!-- MYTECH ACADEMY HTML Flagship Bitiruv Ishi -->\n', reqs: ['Barcha modullar integratsiyasi'], requiredKeyword: '<!DOCTYPE html>' }
    },
    nextLessonPreview: nextDef ? `Keyingi dars: ${nextDef.title}` : 'Tabriklaymiz! Siz HTML Kursining Barcha 9 Modulini va 80+ Atomik Darsini Muvaffaqiyatli Tugatdingiz! Final Imtihonini Topshiring!',
    nextLessonId: nextDef ? `html-adv-${nextDef.tag}` : undefined
  });
});

export const module9Exam: ModuleExam = {
  id: 'exam-html-mod-9',
  moduleId: 'html-mod-9',
  title: '9-Modul va HTML Kursining Yakuniy Katta Bitiruv Imtihoni',
  description: 'Global atributlar, A11y, SEO, Meta teglar va to\'liq web sayt me\'morchiligi bo\'yicha yakuniy 4 qismli katta imtihon.',
  passScore: 85,
  durationMinutes: 40,
  part1Theory: [
    {
      id: 'm9-th-1',
      question: 'Bitta HTML sahifada bitta "id" qiymati necha marta takrorlanishi mumkin?',
      options: ['Faqat 1 marta (id mutlaqo yagona bo\'lishi shart)', 'Cheksiz marta', 'Kamida 5 marta', 'Ixtiyoriy'],
      correctIndex: 0,
      explanation: 'id butun sahifada mutlaqo noyob (unique) bo\'lishi shart. Takrorlanish uchun class ishlatiladi.'
    },
    {
      id: 'm9-th-2',
      question: 'Telegram yoki Facebookda sayt havolasi ulashilganda chiroyli rasm va tavsif chiqishi uchun qaysi texnologiya kerak?',
      options: ['Open Graph (og:title, og:image) meta teglari', 'CSS flexbox', 'JavaScript alert', 'SQL so\'rovi'],
      correctIndex: 0,
      explanation: 'Open Graph protokoli ijtimoiy tarmoqlardagi boy prevyu (rich preview) kartalarini ta\'minlaydi.'
    }
  ],
  part2CodeAnalysis: [
    {
      id: 'm9-ca-1',
      question: 'Quyidagi buttonda aria-label nima vazifani bajaradi?',
      code: '<button aria-label="Qidiruv oynasini yopish"><svg>...</svg></button>',
      language: 'html',
      options: [
        'Tugma ichida matn bo\'lmasa ham, ko\'zi ojizlar uchun ovoz chiqarib tugma vazifasini o\'qib beradi',
        'Tugmani qizil rangga bo\'yaydi',
        'Tugmani bosib bo\'lmaydigan qiladi',
        'Hech qanday vazifasi yo\'q'
      ],
      correctIndex: 0,
      explanation: 'aria-label vizual matnsiz (masalan ikonka) tugmalarga ekranni o\'quvchi qurilmalar uchun ma\'no beradi.'
    }
  ],
  part3BugHunting: [
    {
      id: 'm9-bh-1',
      title: 'Takrorlangan ID va Xato Sintaksis',
      description: 'Dasturchi 2 ta elementga bir xil id="card" bergan. Buni to\'g\'ri class ga o\'zgartiring.',
      buggyCode: '<div id="card">1</div><div id="card">2</div>',
      language: 'html',
      bugExplanation: 'Bir xil nomli guruhlar uchun id emas, class ishlatilishi shart.',
      hint: 'id="card" larni class="card" ga almashtiring.',
      fixedCode: '<div class="card">1</div><div class="card">2</div>',
      requiredFixSnippet: '<div class="card">1</div><div class="card">2</div>'
    }
  ],
  part4IndependentCoding: {
    id: 'm9-ic-1',
    title: 'Yakuniy Bitiruv Topshirig\'i: To\'liq W3C Standartidagi Sahifa',
    instruction: '<!DOCTYPE html>, lang="uz", UTF-8 meta, viewport, SEO title, Open Graph og:title, semantik <header>, <main>, <section> va <footer> ga ega professional ishlab chiqarish (production) darajasidagi kod yozing.',
    starterCode: '<!-- HTML Bitiruv Ishini bu yerda yozing -->\n',
    solutionCode: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MYTECH ACADEMY — Professional Dasturlash</title>
  <meta property="og:title" content="MYTECH ACADEMY">
</head>
<body>
  <header>
    <h1>MYTECH ACADEMY</h1>
    <nav><a href="/">Bosh Sahifa</a></nav>
  </header>
  <main>
    <section>
      <h2>HTML5 Bitiruv Loyihasi</h2>
      <p>Barcha 9 ta modul to'liq o'zlashtirildi!</p>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 MYTECH. Barcha huquqlar himoyalangan.</p>
  </footer>
</body>
</html>`,
    language: 'html',
    requiredKeywords: ['<!DOCTYPE html>', 'lang="uz"', 'charset="UTF-8"', 'viewport', '<header>', '<main>', '<footer>'],
    testCases: [{ description: 'To\'liq HTML5 hujjati', expectedSnippet: '<!DOCTYPE html>' }]
  }
};

// ==========================================
// 9 TA TO'LIQ MODULNI JAMLAB EKSPORT QILISH
// ==========================================

export const htmlModules: Module[] = [
  {
    id: 'html-mod-1',
    title: '1-Modul: HTML bilan tanishuv',
    description: 'HTML nima, qanday ishlaydi, hujjat skeleti, <!DOCTYPE html>, <html>, <head>, <title> va <body>.',
    level: 'Beginner',
    lessons: [lessonHtml01, lessonHtml02, lessonHtml03, lessonHtml04, lessonHtml05],
    moduleExam: module1Exam
  },
  {
    id: 'html-mod-2',
    title: '2-Modul: Matn elementlari',
    description: 'Har bir element alohida atomik dars: h1, h2, h3, h4, h5, h6, p, br, hr, strong, b, em, i, u, mark, small, del, ins, sub, sup.',
    level: 'Beginner',
    lessons: module2Lessons,
    moduleExam: module2Exam
  },
  {
    id: 'html-mod-3',
    title: '3-Modul: Havolalar va rasmlar',
    description: 'a, href, target, xavfsiz rel="noopener", img, src, alt, width va height atributlari.',
    level: 'Elementary',
    lessons: module3Lessons,
    moduleExam: module3Exam
  },
  {
    id: 'html-mod-4',
    title: '4-Modul: Ro\'yxatlar',
    description: 'ul (markerli), ol (raqamli), li, dl (ta\'riflar lug\'ati), dt va dd.',
    level: 'Elementary',
    lessons: module4Lessons,
    moduleExam: module4Exam
  },
  {
    id: 'html-mod-5',
    title: '5-Modul: Jadvallar',
    description: 'table, tr, th, td, caption, thead, tbody, tfoot, colspan va rowspan orqali katakchalarni birlashtirish.',
    level: 'Intermediate',
    lessons: module5Lessons,
    moduleExam: module5Exam
  },
  {
    id: 'html-mod-6',
    title: '6-Modul: Formalar',
    description: 'form, input, label, button, textarea, select, option, fieldset, legend, input turlari va atributlari.',
    level: 'Intermediate',
    lessons: module6Lessons,
    moduleExam: module6Exam
  },
  {
    id: 'html-mod-7',
    title: '7-Modul: Semantik HTML',
    description: 'header, nav, main, section, article, aside, footer, figure, figcaption, time, details va summary.',
    level: 'Advanced',
    lessons: module7Lessons,
    moduleExam: module7Exam
  },
  {
    id: 'html-mod-8',
    title: '8-Modul: Media elementlari',
    description: 'audio, video, poster, autoplay, controls, source, iframe, canvas va sifatini yo\'qotmaydigan svg.',
    level: 'Advanced',
    lessons: module8Lessons,
    moduleExam: module8Exam
  },
  {
    id: 'html-mod-9',
    title: '9-Modul: HTML chuqur bilimlari va Real Loyihalar',
    description: 'Global atributlar, data-*, Accessibility (A11y), SEO, Meta teglar, Clean Code, Portfolio va Dashboard loyihalari.',
    level: 'Professional',
    lessons: module9Lessons,
    moduleExam: module9Exam
  }
];

export const allHtmlLessons: Lesson[] = [
  lessonHtml01,
  lessonHtml02,
  lessonHtml03,
  lessonHtml04,
  lessonHtml05,
  ...module2Lessons,
  ...module3Lessons,
  ...module4Lessons,
  ...module5Lessons,
  ...module6Lessons,
  ...module7Lessons,
  ...module8Lessons,
  ...module9Lessons
];
