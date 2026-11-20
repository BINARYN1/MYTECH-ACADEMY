import { Track, Level, Module, ClassworkTask, HomeworkTask } from '../types';
import { frontendLessons } from './lessons/frontendLessons';
import { backendLessons } from './lessons/backendLessons';
import { pythonLessons } from './lessons/pythonLessons';
import { csLessons } from './lessons/csLessons';
import { roboticsLessons } from './lessons/roboticsLessons';
import { allPythonLessons } from './lessons/pythonCurriculum';
import { htmlModules, allHtmlLessons } from './lessons/htmlCurriculum';

// Yordamchi dars yaratuvchi funksiya — Deep Teaching va Structured Curriculum bilan boyitilgan
const createModularLessons = (prefix: string, titleBase: string, level: Level, count = 2) => {
  return Array.from({ length: count }, (_, idx) => {
    const lessonId = `${prefix}-${level.toLowerCase()}-0${idx + 1}`;
    const partNum = idx + 1;
    const isPython = prefix.includes('py') || prefix.includes('ai') || prefix.includes('data');

    // Requirement #5: Exactly 6 classwork tasks (3 easy, 2 medium, 1 hard)
    const classworkTasks: ClassworkTask[] = [
      {
        id: `cw-${lessonId}-1`,
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: `1-Mashq: ${titleBase} O'zgaruvchisi`,
        instruction: `"${prefix}Status" nomli o'zgaruvchi yarating va unga "active" qiymatini yuklang.`,
        initialCode: '// Kodni bu yerda yozing',
        hint: isPython ? `${prefix}Status = "active"` : `const ${prefix}Status = "active";`,
        solutionCode: isPython ? `${prefix}Status = "active"` : `const ${prefix}Status = "active";`,
        solutionExplanation: 'O\'zgaruvchi xotirada joy ajratib, berilgan qiymatni saqlab qoladi.',
        testValidation: {
          requiredSnippet: `${prefix}Status`,
          message: `O'zgaruvchi nomi ${prefix}Status bo'lishi kerak.`
        },
        xpReward: 20
      },
      {
        id: `cw-${lessonId}-2`,
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: `2-Mashq: Natijani Ekranga Chiqarish`,
        instruction: `Yaratilgan "${prefix}Status" o'zgaruvchisini konsolga chop eting.`,
        initialCode: isPython ? `${prefix}Status = "active"\n# status ni chiqaring` : `const ${prefix}Status = "active";\n// status ni chiqaring`,
        hint: isPython ? `print(${prefix}Status)` : `console.log(${prefix}Status);`,
        solutionCode: isPython ? `${prefix}Status = "active"\nprint(${prefix}Status)` : `const ${prefix}Status = "active";\nconsole.log(${prefix}Status);`,
        solutionExplanation: 'Konsolga chiqarish orqali natija to\'g\'ri saqlanganini tekshirish mumkin.',
        testValidation: {
          requiredSnippet: isPython ? 'print(' : 'console.log(',
          message: 'Chiqarish buyrug\'i yozilishi shart.'
        },
        xpReward: 20
      },
      {
        id: `cw-${lessonId}-3`,
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: `3-Mashq: Mantiqiy Bayroq (Flag)`,
        instruction: `"is${prefix}Ready" nomli o'zgaruvchiga rost (${isPython ? 'True' : 'true'}) qiymatini bering.`,
        initialCode: `// is${prefix}Ready o'zgaruvchisini yarating`,
        hint: isPython ? `is${prefix}Ready = True` : `const is${prefix}Ready = true;`,
        solutionCode: isPython ? `is${prefix}Ready = True` : `const is${prefix}Ready = true;`,
        solutionExplanation: 'Mantiqiy qiymatlar shartlarni tekshirish uchun ishlatiladi.',
        testValidation: {
          requiredSnippet: `is${prefix}Ready`,
          message: `is${prefix}Ready o'zgaruvchisi kiritilishi shart.`
        },
        xpReward: 20
      },
      {
        id: `cw-${lessonId}-4`,
        difficulty: 'medium',
        difficultyLabel: 'O\'rtacha',
        title: `4-Mashq: Shartli Tarmoqlanish`,
        instruction: `Agar "score" 80 dan katta bo'lsa "Passed", aks holda "Failed" deb chiqaruvchi shart yozing.`,
        initialCode: isPython ? 'score = 85\n# if/else yozing' : 'const score = 85;\n// if/else yozing',
        hint: isPython ? `if score >= 80:\n    print("Passed")\nelse:\n    print("Failed")` : `if (score >= 80) {\n  console.log("Passed");\n} else {\n  console.log("Failed");\n}`,
        solutionCode: isPython ? `score = 85\nif score >= 80:\n    print("Passed")\nelse:\n    print("Failed")` : `const score = 85;\nif (score >= 80) {\n  console.log("Passed");\n} else {\n  console.log("Failed");\n}`,
        solutionExplanation: 'Shart operatori qaror qabul qilish jarayonini avtomatlashtiradi.',
        testValidation: {
          requiredSnippet: 'score >= 80',
          message: 'score >= 80 sharti tekshirilishi kerak.'
        },
        xpReward: 30
      },
      {
        id: `cw-${lessonId}-5`,
        difficulty: 'medium',
        difficultyLabel: 'O\'rtacha',
        title: `5-Mashq: Modulli Funksiya Yozish`,
        instruction: `Ikkita son qabul qilib, ularning ko'paytmasini qaytaruvchi "multiply" funksiyasini yozing.`,
        initialCode: '// multiply funksiyasini yarating',
        hint: isPython ? `def multiply(a, b):\n    return a * b` : `function multiply(a, b) {\n  return a * b;\n}`,
        solutionCode: isPython ? `def multiply(a, b):\n    return a * b` : `function multiply(a, b) {\n  return a * b;\n}`,
        solutionExplanation: 'Funksiyalar kodni qayta ishlatish va modullarga ajratish imkonini beradi.',
        testValidation: {
          requiredSnippet: 'multiply',
          message: 'multiply funksiyasi e\'lon qilinishi shart.'
        },
        xpReward: 30
      },
      {
        id: `cw-${lessonId}-6`,
        difficulty: 'hard',
        difficultyLabel: 'Murakkab',
        title: `6-Mashq: Ma'lumotlarni Filtrlash va Jamlash`,
        instruction: `Berilgan sonlar to'plamidagi barcha musbat sonlar yig'indisini hisoblovchi to'liq algoritm yozing.`,
        initialCode: isPython ? 'numbers = [10, -5, 20, -1, 30]\n# Musbat sonlar yig\'indisini hisoblang' : 'const numbers = [10, -5, 20, -1, 30];\n// Musbat sonlar yig\'indisini hisoblang',
        hint: 'Musbat sonlarni filtrlash va ularni jamlash zarur.',
        solutionCode: isPython
          ? `numbers = [10, -5, 20, -1, 30]\ntotal = sum(n for n in numbers if n > 0)\nprint(total)`
          : `const numbers = [10, -5, 20, -1, 30];\nconst total = numbers.filter(n => n > 0).reduce((acc, n) => acc + n, 0);\nconsole.log(total);`,
        solutionExplanation: 'Filter va reduce yordamida ma\'lumotlar oqimini samarali saralash va jamlash mumkin.',
        testValidation: {
          requiredSnippet: 'total',
          message: 'total yig\'indisi hisoblanishi kerak.'
        },
        xpReward: 50
      }
    ];

    const homeworkTasks: HomeworkTask[] = [
      {
        id: `hw-${lessonId}-1`,
        type: 'practice',
        typeLabel: 'Mustaqil Amaliyot',
        title: `1-Vazifa: ${titleBase} Ma'lumotlar Tuzilmasi`,
        description: `${titleBase} sohasiga oid 3 ta mustaqil parametrni e'lon qiling va ularni formatlangan holda konsolga chiqaring.`,
        requirements: [
          'Kamida 3 ta o\'zgaruvchidan foydalanilsin',
          'Har bir qatorga tushuntirish izohi yozilsin',
          'Natija konsolga chop etilsin'
        ],
        starterCode: isPython ? '# Ma\'lumotlarni kiriting\n' : '// Ma\'lumotlarni kiriting\n',
        rubric: ['Kod tozaligi (30 ball)', 'To\'g\'ri e\'lon (40 ball)', 'Chiqish natijasi (30 ball)'],
        evaluationCriteria: {
          requiredKeywords: [isPython ? 'print(' : 'console.log('],
          minCharacters: 30,
          guidance: 'Kodni konsolga chiqarish buyrug\'i bilan yozing.'
        },
        xpReward: 50
      },
      {
        id: `hw-${lessonId}-2`,
        type: 'practice',
        typeLabel: 'Mustaqil Amaliyot',
        title: `2-Vazifa: ${titleBase} Shartli Algoritmi`,
        description: `Berilgan qiymat holatiga qarab turli xabarlar chiqaruvchi tekshiruv algoritmini yozing.`,
        requirements: [
          'if / else mantiqiy tarmoqlanishidan foydalanilsin',
          'Chegara holatlari nazorat qilinsin'
        ],
        starterCode: isPython ? '# Shartli tekshiruv kodi\n' : '// Shartli tekshiruv kodi\n',
        rubric: ['Shart to\'g\'riligi (50 ball)', 'Struktura (50 ball)'],
        evaluationCriteria: {
          requiredKeywords: ['if', 'else'],
          minCharacters: 40,
          guidance: 'if va else shartlari ishtirok etishi shart.'
        },
        xpReward: 50
      },
      {
        id: `hw-${lessonId}-3`,
        type: 'practice',
        typeLabel: 'Mustaqil Amaliyot',
        title: `3-Vazifa: ${titleBase} Funksional Moduli`,
        description: `Kiruvchi ma'lumotlarni qabul qilib, ularni qayta ishlovchi va yakuniy natijani qaytaruvchi mustaqil funksiya tuzing.`,
        requirements: [
          'Funksiya kamida 2 ta argument qabul qilsin',
          'Qaytariladigan qiymat (return) mavjud bo\'lsin'
        ],
        starterCode: isPython ? 'def process_module(data, factor):\n    # Kodingiz\n    pass' : 'function processModule(data, factor) {\n  // Kodingiz\n}',
        rubric: ['Funksiya sintaksisi (50 ball)', 'Hisob-kitob (50 ball)'],
        evaluationCriteria: {
          requiredKeywords: ['return'],
          minCharacters: 40,
          guidance: 'Funksiya ichida return bo\'lishi kerak.'
        },
        xpReward: 50
      },
      {
        id: `hw-${lessonId}-4`,
        type: 'real_world',
        typeLabel: 'Real Hayot Vazifasi',
        title: `4-Vazifa: ${titleBase} Ishlab Chiqarish Ssenariysi`,
        description: `Haqiqiy biznes yoki ishlab chiqarish tizimida ${titleBase} qo'llanilishini ifodalovchi to'liq amaliy skript yozing.`,
        requirements: [
          'Haqiqiy ssenariy modellashtirilsin',
          'Xatoliklarni hisobga oluvchi mantiq kiritilsin',
          'Tushunarli hisobot konsolga berilsin'
        ],
        starterCode: isPython ? '# Ishlab chiqarish tizimi skripti\n' : '// Ishlab chiqarish tizimi skripti\n',
        rubric: ['Biznes mantiq (40 ball)', 'Xavfsizlik (30 ball)', 'Natija (30 ball)'],
        evaluationCriteria: {
          requiredKeywords: [isPython ? 'print(' : 'console.log('],
          minCharacters: 60,
          guidance: 'Tizim skriptini to\'liq yozib topshiring.'
        },
        xpReward: 75
      },
      {
        id: `hw-${lessonId}-5`,
        type: 'mini_project',
        typeLabel: 'Kichik Loyiha',
        title: `5-Vazifa: "${titleBase} Avtomatlashtirilgan Loyihasi"`,
        description: `${titleBase} bo'yicha ${level} darajasining barcha o'rganilgan tamoyillarini birlashtiruvchi to'liq mini-loyiha ishlab chiqing.`,
        requirements: [
          'O\'zgaruvchilar, funksiyalar va shartlar birlashtirilsin',
          'Struktura toza va Clean Code qoidalariga mos bo\'lsin',
          'Foydalanuvchiga qulay interfeys yoki konsol chiqishi bo\'lsin'
        ],
        starterCode: isPython ? '# MYTECH ACADEMY Mini-Loyihasi\n' : '// MYTECH ACADEMY Mini-Loyihasi\n',
        rubric: ['Loyiha me\'morchiligi (40 ball)', 'Algoritmik aniqlik (30 ball)', 'Clean Code (30 ball)'],
        evaluationCriteria: {
          requiredKeywords: [isPython ? 'def ' : 'function '],
          minCharacters: 80,
          guidance: 'Kamida bitta to\'liq funksiya va tizim kodi talab etiladi.'
        },
        xpReward: 100
      }
    ];

    return {
      id: lessonId,
      title: `${titleBase}: ${level} Qismi #${partNum}`,
      slug: `${prefix}-${level.toLowerCase()}-0${partNum}`,
      durationMinutes: 25 + idx * 10,
      level,
      summary: `${titleBase} bo'yicha ${level} darajadagi professional nazariya, qatorma-qator kod tahlili, xatolar anatomiyasi, 6 ta sinf ishi va 5 ta uy vazifasi.`,
      learningObjectives: [
        `${titleBase} (${level}) mavzusining arxitekturasi va asosiy qoidalarini chuqur tushunish.`,
        "Namunaviy kodni qatorma-qator va tokenlar darajasida o'rganib chiqish.",
        "6 ta amaliy sinf ishi mashqlarini mustaqil bajarib, avtotestdan o'tkazish.",
        "5 ta mustaqil va loyihaviy uy vazifalarini topshirish."
      ],
      todayWeLearn: {
        lessonTitle: `${titleBase.toUpperCase()} — ${level.toUpperCase()} #${partNum}`,
        goal: `${titleBase} bo'yicha ${level} darajadagi asosiy konsepsiyalarni chuqur o'rganish va amaliyotda qo'llash.`,
        concepts: [
          `${titleBase} sintaksisi va tuzilishi`,
          "Ma'lumotlar bilan xavfsiz va samarali ishlash",
          "Xatoliklarni bartaraf etish va Clean Code"
        ],
        functionsAndKeywords: isPython ? ['def', 'return', 'print()', 'class'] : ['const', 'function', 'console.log()', 'return'],
        whatYouCanDoAtEnd: [
          `${titleBase} bo'yicha sintaksisni to'liq tushunish`,
          "6 ta amaliy sinf ishi topshiriqlarini xatosiz yechish",
          "5 ta loyihaviy uy vazifasini topshirish"
        ],
        prerequisitesOrConnection: "Oldingi dars bilimlari asosida keyingi mantiqiy bosqich sifatida o'rganiladi.",
        estimatedDurationMinutes: 25 + idx * 10
      },
      teachingBlocks: [
        {
          conceptName: `${titleBase} Arxitekturasi va Sintaksisi`,
          whatIsIt: `${titleBase} (${level}) — zamonaviy dasturiy ta'minot yaratishda ma'lumotlarni to'g'ri qayta ishlash va barqaror tizimlarni barpo etish vositasi.`,
          whyNeeded: "Ushbu tushunchani bilmasdan turib yuqori samaradorlikka ega va xatosiz ilovalarni yaratish imkonsiz.",
          whereUsed: "Haqiqiy ishlab chiqarish (production) tizimlarida, korporativ loyihalarda va zamonaviy web/mobil platformalarda.",
          syntax: isPython ? `def ${prefix}_service(data):\n    return data` : `function ${prefix}Service(data) {\n  return data;\n}`,
          codeExample: isPython
            ? `# ${titleBase} namunasi\ndef calculate_result(value):\n    return value * 2\n\nprint("Natija:", calculate_result(50))`
            : `// ${titleBase} namunasi\nfunction calculateResult(value) {\n  return value * 2;\n}\n\nconsole.log("Natija:", calculateResult(50));`,
          lineByLineExplanation: [
            {
              line: isPython ? 'def calculate_result(value):' : 'function calculateResult(value) {',
              explanation: 'Funksiya e\'lon qilinmoqda, u tashqaridan "value" parametrini qabul qiladi.'
            },
            {
              line: isPython ? '    return value * 2' : '  return value * 2;',
              explanation: 'Qabul qilingan qiymatni 2 ga ko\'paytirib, natija sifatida qaytaradi.'
            },
            {
              line: isPython ? 'print("Natija:", calculate_result(50))' : 'console.log("Natija:", calculateResult(50));',
              explanation: 'Funksiya 50 argumenti bilan chaqirilib, konsolga chiqariladi.'
            }
          ],
          tokenAnatomy: [
            { token: isPython ? 'def' : 'function', explanation: 'Funksiya e\'loni kalit so\'zi.' },
            { token: 'return', explanation: 'Natijani funksiyadan tashqariga uzatish buyrug\'i.' },
            { token: isPython ? 'print()' : 'console.log()', explanation: 'Natijani konsolga chiqarish.' }
          ],
          executionOutput: 'Natija: 100',
          progressiveExamples: [
            {
              levelTitle: '1-Misol (Juda Oddiy)',
              code: isPython ? 'status = "Faol"\nprint(status)' : 'const status = "Faol";\nconsole.log(status);',
              explanation: 'Oddiy o\'zgaruvchi bilan ishlash.',
              output: 'Faol'
            },
            {
              levelTitle: '2-Misol (Biroz Murakkabroq)',
              code: isPython ? 'numbers = [10, 20, 30]\nprint("Jami:", sum(numbers))' : 'const numbers = [10, 20, 30];\nconsole.log("Jami:", numbers.reduce((a, b) => a + b, 0));',
              explanation: 'Ma\'lumotlar to\'plami bilan ishlash.',
              output: 'Jami: 60'
            },
            {
              levelTitle: '3-Misol (Integratsiyalashgan)',
              code: isPython
                ? 'def check_status(score):\n    return "Passed" if score >= 80 else "Failed"\nprint("Holat:", check_status(92))'
                : 'function checkStatus(score) {\n  return score >= 80 ? "Passed" : "Failed";\n}\nconsole.log("Holat:", checkStatus(92));',
              explanation: 'Shart va funksiya integratsiyasi.',
              output: 'Holat: Passed'
            }
          ],
          commonMistakes: [
            {
              wrongCode: isPython ? 'print(not_defined_var)' : 'console.log(notDefinedVar);',
              errorName: isPython ? 'NameError' : 'ReferenceError',
              whyWrong: 'E\'lon qilinmagan o\'zgaruvchiga murojaat qilish dasturni to\'xtatib qo\'yadi.',
              fixedCode: isPython ? 'defined_var = "OK"\nprint(defined_var)' : 'const definedVar = "OK";\nconsole.log(definedVar);'
            }
          ]
        }
      ],
      conclusion: {
        whatLearnedToday: [
          `${titleBase} (${level}) asosiy arxitekturasi`,
          "Toza va xatosiz kod yozish qoidalari",
          "6 ta amaliy sinf ishi mashqlarini mustaqil yechish"
        ],
        functionsMastered: isPython ? ['def', 'return', 'print()'] : ['const', 'function', 'console.log()'],
        codeSkillsAcquired: [
          "Kodni modullarga ajratish va qayta ishlatish",
          "Avtomat testlardan muvaffaqiyatli o'tish"
        ],
        nextLessonPreview: `Keyingi darsda ${titleBase} bo'yicha yanada chuqurroq amaliyot va loyihalarga o'tamiz.`,
        nextLessonId: `${prefix}-${level.toLowerCase()}-0${partNum + 1}`
      },
      classworkTasks,
      homeworkTasks,
      conceptExplanation: {
        whatIsIt: `${titleBase} (${level}) — dasturlash va tizimlar arxitekturasida ${partNum}-bosqich asosiy poydevori bo'lib, axborotni to'g'ri qayta ishlash va samarali algoritmlarni qurish usulidir.`,
        whyNeeded: `Ushbu mavzuni bilmasdan turib yuqori yuklamali va xatosiz tizimlar qurish imkonsiz. Kod toza, tezkor va xavfsiz bo'lishi aynan shu tamoyillarga bog'liq.`,
        whereUsed: `Haqiqiy ishlab chiqarish (Production) tizimlarida, yirik korporativ loyihalarda va zamonaviy web/mobile ilovalarda keng qo'llaniladi.`,
        problemSolved: `Tartibsiz kod (spaghetti code), xotira isrofi (memory leak) va kutilmagan tizim uzilishlarini bartaraf etadi.`,
        realWorldAnalogy: `Katta bino qurilishini tasavvur qiling: agar poydevor va temir-beton qoliplari aniq hisob-kitob bilan qo'yilmasa, bino qulab tushadi. ${titleBase} dagi ushbu qoidalar — aynan shu mustahkam poydevordir.`,
        keyTerminology: [
          { english: 'Architecture', uzbek: 'Arxitektura', definition: "Tizim qismlarining o'zaro mantiqiy bog'lanishi va tuzilishi." },
          { english: 'Optimization', uzbek: 'Optimallashtirish', definition: "Dasturning tezroq ishlashi va kamroq xotira sarflashini ta'minlash." },
          { english: 'Best Practices', uzbek: "Ilg'or amaliyotlar", definition: "Dunyo dasturchilari tomonidan sinovdan o'tgan eng to'g'ri andozalar." }
        ]
      },
      deepCodeAnalysis: {
        language: isPython ? 'python' : 'javascript',
        title: `${titleBase} Namunaviy Kod Tahlili`,
        overview: `Ushbu kod fragmenti ${titleBase} doirasida ma'lumotlar bilan ishlash va to'g'ri mantiqiy tuzilmani qurishni ko'rsatadi.`,
        code: isPython
          ? `# ${titleBase} - ${level}
def process_data(payload):
    result = {"status": "success", "level": "${level}"}
    return result

output = process_data({"id": 101})
print(output)`
          : `// ${titleBase} - ${level}
const config = {
  service: "${titleBase}",
  level: "${level}",
  active: true
};

function initService(options) {
  console.log("Service running:", options.service);
  return options.active;
}

initService(config);`,
        lines: [
          {
            lineNumber: 1,
            code: isPython ? `# ${titleBase} - ${level}` : `// ${titleBase} - ${level}`,
            explanation: 'Izoh (Comment) qatori — dasturchi uchun tushuntirish, kompyuter buni bajarmaydi.',
            tokens: [
              {
                token: isPython ? '#' : '//',
                meaning: 'Bir qatorli izoh belgisi',
                role: 'Kodni hujjatlashtirish va o\'quvchiga yo\'l-yo\'riq berish',
                ruleOrBestPractice: 'Murakkab kodlarni har doim qisqa va aniq izohlar bilan ta\'minlash zarur.'
              }
            ]
          },
          {
            lineNumber: 2,
            code: isPython ? 'def process_data(payload):' : 'const config = {',
            explanation: isPython
              ? 'Yangi funksiya e\'lon qilish: "def" kalit so\'zi orqali "process_data" funksiyasi ochilmoqda.'
              : 'O\'zgarmas konfiguratsiya obyekti: "config" nomli ob\'yekt xotirada yaratilmoqda.',
            tokens: [
              {
                token: isPython ? 'def' : 'const',
                meaning: isPython ? 'Funksiya e\'loni' : 'O\'zgarmas e\'loni',
                role: isPython ? 'Yangi amallar ketma-ketligini belgilaydi' : 'Xotirada himoyalangan o\'zgaruvchi yaratadi',
                ruleOrBestPractice: 'Funksiya va o\'zgaruvchi nomlari uning asl vazifasini aniq bildirishi shart.'
              }
            ]
          }
        ],
        executionResult: {
          consoleOutput: isPython
            ? `{'status': 'success', 'level': '${level}'}`
            : `Service running: ${titleBase}`,
          browserOutput: 'Kod muvaffaqiyatli ishga tushirildi. Xatoliklar aniqlanmadi.',
          whatHappensInternally: 'Dastur xotiradan zarur maydon ajratib, qiymatlarni registrga yuklaydi va funksiya chaqiruv steki (Call Stack) orqali yakuniy natijani qaytaradi.',
          whatIfModified: [
            {
              modification: 'Argument qiymati bo\'sh uzatilsa',
              consequence: 'Dastur oldindan nazorat qilinmagan bo\'lsa xatolik yuzaga kelishi mumkin, shuning uchun tekshiruv (Validation) qo\'shish lozim.'
            }
          ]
        }
      },
      commonMistakes: [
        {
          title: 'O\'zgaruvchini e\'lon qilmasdan ishlatish (ReferenceError)',
          wrongCode: isPython
            ? `print(service_name)  # E'lon qilinmagan!`
            : `serviceName = "App"; // Kalit so'zsiz global e'lon`,
          errorName: isPython ? 'NameError' : 'ReferenceError / Implicit Global',
          whyWrong: 'Dastur xotirasida mavjud bo\'lmagan identifikatorga murojaat qilish tizimni to\'xtatib qo\'yadi.',
          fixedCode: isPython
            ? `service_name = "${titleBase}"\nprint(service_name)`
            : `const serviceName = "${titleBase}";\nconsole.log(serviceName);`,
          howToDebug: 'Xatolik matnidagi qator raqamini tekshiring va o\'zgaruvchi avval e\'lon qilinganiga ishonch hosil qiling.'
        }
      ],
      graduatedExercises: [
        {
          id: `${lessonId}-easy-1`,
          difficulty: 'easy' as const,
          difficultyLabel: 'Oson' as const,
          title: `1-Mashq: ${titleBase} Boshlang'ich O'zgaruvchisi`,
          instruction: `"${prefix}Status" nomli o'zgaruvchi yarating va unga "active" qiymatini yuklang.`,
          initialCode: `// Kodni bu yerda yozing`,
          hint: isPython ? `${prefix}Status = "active"` : `const ${prefix}Status = "active";`,
          solutionCode: isPython ? `${prefix}Status = "active"` : `const ${prefix}Status = "active";`,
          solutionExplanation: 'O\'zgaruvchi xotirada joy ajratib, berilgan qiymatni saqlab qoladi.',
          testValidation: {
            requiredSnippet: `${prefix}Status`,
            message: `O'zgaruvchi nomi ${prefix}Status bo'lishi kerak.`
          }
        },
        {
          id: `${lessonId}-easy-2`,
          difficulty: 'easy' as const,
          difficultyLabel: 'Oson' as const,
          title: `2-Mashq: Natijani Ekranga Chiqarish`,
          instruction: `Yaratilgan o'zgaruvchini konsolga chop eting.`,
          initialCode: isPython ? `status = "ready"\n# status ni chiqaring` : `const status = "ready";\n// status ni chiqaring`,
          hint: isPython ? `print(status)` : `console.log(status);`,
          solutionCode: isPython ? `status = "ready"\nprint(status)` : `const status = "ready";\nconsole.log(status);`,
          solutionExplanation: 'Konsolga chiqarish orqali natija to\'g\'ri saqlanganini tekshirish mumkin.',
          testValidation: {
            requiredSnippet: isPython ? 'print(status)' : 'console.log(status)',
            message: 'Chiqarish buyrug\'i yozilishi shart.'
          }
        },
        {
          id: `${lessonId}-easy-3`,
          difficulty: 'easy' as const,
          difficultyLabel: 'Oson' as const,
          title: `3-Mashq: Mantiqiy Qiymat (Boolean)`,
          instruction: `"isReady" o'zgaruvchisiga mantiqiy rost (true) qiymatini bering.`,
          initialCode: `// isReady o'zgaruvchisini yarating`,
          hint: isPython ? `isReady = True` : `const isReady = true;`,
          solutionCode: isPython ? `isReady = True` : `const isReady = true;`,
          solutionExplanation: 'Boolean ma\'lumot turi shartli tekshiruvlar uchun asos hisoblanadi.',
          testValidation: {
            requiredSnippet: 'isReady',
            message: 'isReady identifikatori kiritilishi shart.'
          }
        },
        {
          id: `${lessonId}-med-1`,
          difficulty: 'medium' as const,
          difficultyLabel: "O'rtacha" as const,
          title: `4-Mashq: Shartli Tarmoqlanish`,
          instruction: `Agar "score" 80 dan katta bo'lsa "Passed", aks holda "Failed" deb chiqaruvchi shart yozing.`,
          initialCode: isPython ? `score = 85\n# if/else yozing` : `const score = 85;\n// if/else yozing`,
          hint: isPython ? `if score >= 80:\n    print("Passed")\nelse:\n    print("Failed")` : `if (score >= 80) {\n  console.log("Passed");\n} else {\n  console.log("Failed");\n}`,
          solutionCode: isPython ? `score = 85\nif score >= 80:\n    print("Passed")\nelse:\n    print("Failed")` : `const score = 85;\nif (score >= 80) {\n  console.log("Passed");\n} else {\n  console.log("Failed");\n}`,
          solutionExplanation: 'Shart operatori qaror qabul qilish jarayonini avtomatlashtiradi.',
          testValidation: {
            requiredSnippet: 'score >= 80',
            message: 'score >= 80 sharti tekshirilishi kerak.'
          }
        },
        {
          id: `${lessonId}-med-2`,
          difficulty: 'medium' as const,
          difficultyLabel: "O'rtacha" as const,
          title: `5-Mashq: Funksiya Yaratish`,
          instruction: `Ikkita son qabul qilib, ularning ko'paytmasini qaytaruvchi "multiply" funksiyasini yozing.`,
          initialCode: `// multiply funksiyasini yarating`,
          hint: isPython ? `def multiply(a, b):\n    return a * b` : `function multiply(a, b) {\n  return a * b;\n}`,
          solutionCode: isPython ? `def multiply(a, b):\n    return a * b` : `function multiply(a, b) {\n  return a * b;\n}`,
          solutionExplanation: 'Funksiyalar kodni qayta ishlatish va modullarga ajratish imkonini beradi.',
          testValidation: {
            requiredSnippet: 'multiply',
            message: 'multiply funksiyasi e\'lon qilinishi shart.'
          }
        },
        {
          id: `${lessonId}-hard-1`,
          difficulty: 'hard' as const,
          difficultyLabel: 'Murakkab' as const,
          title: `6-Mashq: To'liq Algoritmik Hisoblagich`,
          instruction: `Berilgan sonlar massividagi/ro'yxatidagi barcha musbat sonlar yig'indisini hisoblovchi to'liq funksiya yozing.`,
          initialCode: isPython ? `numbers = [10, -5, 20, -1, 30]\n# Musbat sonlar yig'indisini hisoblang` : `const numbers = [10, -5, 20, -1, 30];\n// Musbat sonlar yig'indisini hisoblang`,
          hint: 'Tsikl (for) orqali har bir sonni tekshiring, agar > 0 bo\'lsa yig\'indiga qo\'shing.',
          solutionCode: isPython
            ? `numbers = [10, -5, 20, -1, 30]\ntotal = sum(n for n in numbers if n > 0)\nprint(total)`
            : `const numbers = [10, -5, 20, -1, 30];\nconst total = numbers.filter(n => n > 0).reduce((acc, n) => acc + n, 0);\nconsole.log(total);`,
          solutionExplanation: 'Filter va reduce (yoki generator) yordamida ma\'lumotlar oqimini samarali saralash va jamlash mumkin.',
          testValidation: {
            requiredSnippet: 'total',
            message: 'total yig\'indisi hisoblanishi kerak.'
          }
        }
      ],
      theoryMarkdown: `
### ${titleBase} — ${level} Darajasi

Ushbu modulda siz ${titleBase} sohasining ${level} darajadagi eng zaruriy tushunchalarini, ilg'or texnikalarini va sanoat standartlarini o'rganasiz.

#### Asosiy Mavzular:
1. **Nazariy Asoslar**: Konsepsiya va arxitektura.
2. **Amaliy Qo'llanish**: Haqiqiy kod namunalari va amaliyot.
3. **Optimallashtirish**: Samaradorlik, xavfsizlik va eng yaxshi amaliyotlar (Best Practices).
4. **Resurslar**: Rasmiy hujjatlar va ochiq manbali kutubxonalar.
`,
      codeSnippet: {
        language: isPython ? 'python' : 'javascript',
        code: isPython
          ? `# ${titleBase} - ${level} namunasi\nprint("${titleBase} ${level} darajasi faol!")`
          : `// ${titleBase} - ${level} namunasi\nconsole.log("${titleBase} ${level} darajasi faol!");`,
        explanation: `${titleBase} bo'yicha namunaviy kod fragmenti.`
      },
      quiz: [
        {
          id: `q-${lessonId}-1`,
          question: `${titleBase} bo'yicha ${level} bosqichida eng muhim tamoyil nima?`,
          options: [
            'Kodni tushunmasdan ko\'chirish',
            'Toza, xavfsiz va samarali arxitektura qurish',
            'Hech qanday izoh va test yozmaslik',
            'Xatoliklarga e\'tibor bermaslik'
          ],
          correctIndex: 1,
          explanation: 'Har bir professional muhandis kod sifatini, xavfsizligini va tizimning barqaror ishlashini birlamchi o\'ringa qo\'yadi.'
        },
        {
          id: `q-${lessonId}-2`,
          question: 'Dasturda yuzaga kelgan xatolikni (bug) to\'g\'ri bartaraf etish uchun nima qilish kerak?',
          options: [
            'Barcha kodni darhol o\'chirib tashlash',
            'Xatolik xabarini diqqat bilan o\'qib, uning asl sababini tahlil qilish',
            'Kompyuterni o\'chirib yoqish',
            'Xatoni e\'tiborsiz qoldirish'
          ],
          correctIndex: 1,
          explanation: 'Stack trace va xatolik matni muammoning qayerda va nega ro\'y berganini aniq ko\'rsatadi.'
        }
      ],
      miniProject: {
        title: `${titleBase}: ${level} Amaliy Mini-Loyihasi`,
        description: `Ushbu bosqichda o'rgangan bilimlaringizni qo'llab, mustaqil kichik dastur yoki modul yarating.`,
        requirements: [
          'Dastur mantiqini toza va semantik jihatdan to\'g\'ri tashkil eting',
          'Barcha o\'zgaruvchi va funksiyalarga ma\'noli nomlar bering',
          'Kutilmagan xatoliklar (edge-cases) bo\'yicha tekshiruv qo\'shing'
        ],
        stepByStepGuide: [
          '1-qadam: Masalaning qo\'yilishini va kutilayotgan natijani belgilang.',
          '2-qadam: Boshlang\'ich ma\'lumotlar tuzilmasini e\'lon qiling.',
          '3-qadam: Asosiy qayta ishlash mantiqini yozing.',
          '4-qadam: Test holatlari bilan tekshirib, yakuniy natijani konsolga chiqaring.'
        ]
      },
      criteriaToProceed: [
        `Ushbu ${level} darajadagi nazariyani to'liq tushunish`,
        `Mustaqil amaliy topshiriqni xatosiz bajarish`,
        `Sinov testlaridan kamida 80% natija ko'rsatish`
      ],
      resources: [
        {
          title: `${titleBase} Rasmiy Hujjatlari`,
          url: 'https://developer.mozilla.org/',
          type: 'doc' as const,
          description: 'Rasmiy xalqaro ta\'limiy hujjatlar va qo\'llanmalar'
        }
      ]
    };
  });
};

const buildModulesForTrack = (
  prefix: string,
  titleBase: string,
  customBeginnerLessons: typeof frontendLessons = []
): { [key in Level]: Module[] } => {
  const levels: Level[] = ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Professional'];
  const result: any = {};

  levels.forEach((lvl, idx) => {
    let lessons = [];
    if (lvl === 'Beginner' && customBeginnerLessons.length > 0) {
      lessons = customBeginnerLessons.filter(l => l.level === 'Beginner');
      if (lessons.length === 0) lessons = customBeginnerLessons.slice(0, 2);
    } else if (lvl === 'Intermediate' && customBeginnerLessons.some(l => l.level === 'Intermediate')) {
      lessons = customBeginnerLessons.filter(l => l.level === 'Intermediate');
    } else {
      lessons = createModularLessons(prefix, titleBase, lvl, 2);
    }

    result[lvl] = [
      {
        id: `mod-${prefix}-${lvl.toLowerCase()}-1`,
        title: `${lvl} Moduli: ${titleBase} Asoslari va Amaliyot`,
        description: `${titleBase} yo'nalishida ${lvl} bosqichini muvaffaqiyatli o'zlashtirish dasturi.`,
        level: lvl,
        lessons: lessons,
        moduleExam: {
          title: `${titleBase} (${lvl}) Sinov Imtihoni`,
          passScore: 80,
          questions: [
            {
              id: `q-mod-${prefix}-${lvl}-1`,
              question: `${titleBase} bo'yicha ${lvl} darajadagi eng muhim tamoyil nima?`,
              options: ['Toza va samarali kod yozish', 'Faqat nusxa ko\'chirish', 'Test yozmaslik', 'Xatolarni e\'tiborsiz qoldirish'],
              correctIndex: 0,
              explanation: 'Har bir professional muhandis toza arxitektura va samarali kod yozishga intilishi lozim.'
            }
          ]
        }
      }
    ];
  });

  return result;
};

const buildPythonTrackLevels = (): { [key in Level]: Module[] } => {
  const beginner = allPythonLessons.filter(l => l.level === 'Beginner');
  const elementary = allPythonLessons.filter(l => l.level === 'Elementary');
  const intermediate = allPythonLessons.filter(l => l.level === 'Intermediate');
  const advanced = allPythonLessons.filter(l => l.level === 'Advanced');
  const professional = allPythonLessons.filter(l => l.level === 'Professional');

  return {
    Beginner: [
      {
        id: 'mod-py-beg-1',
        title: '1-2 Modullar: Python Bilan Tanishuv & O\'zgaruvchilar',
        description: 'print(), izohlar, o\'zgaruvchilar va ma\'lumot turlari (int, float, str, bool, type casting).',
        level: 'Beginner',
        lessons: beginner.length > 0 ? beginner : allPythonLessons.slice(0, 9),
        moduleExam: {
          title: 'Python Beginner Sinov Imtihoni',
          passScore: 80,
          questions: [
            {
              id: 'q-py-beg-exam-1',
              question: 'print("A", "B", sep="-") kodi qanday natija beradi?',
              options: ['A B', 'A-B', 'AB', 'Xato beradi'],
              correctIndex: 1,
              explanation: 'sep="-" oraliqdagi bo\'sh joyni defis bilan almashtiradi: A-B.'
            }
          ]
        }
      }
    ],
    Elementary: [
      {
        id: 'mod-py-elem-1',
        title: '3-5 Modullar: Input, Operatorlar, Shartlar va Sikllar',
        description: 'input(), arifmetik va taqqoslash operatorlari, if/elif/else va while/for sikllari.',
        level: 'Elementary',
        lessons: elementary.length > 0 ? elementary : allPythonLessons.slice(9, 19),
        moduleExam: {
          title: 'Python Elementary Sinov Imtihoni',
          passScore: 80,
          questions: [
            {
              id: 'q-py-elem-exam-1',
              question: 'Pythonda "break" operatori nima vazifa bajaradi?',
              options: ['Siklni to\'xtatib, undan chiqadi', 'Keyingi qadamga o\'tkazadi', 'Dasturni o\'chiradi', 'Xatolik chiqaradi'],
              correctIndex: 0,
              explanation: 'break sikl bajarilishini muddatidan oldin to\'xtatadi.'
            }
          ]
        }
      }
    ],
    Intermediate: [
      {
        id: 'mod-py-inter-1',
        title: '6-7 Modullar: Ma\'lumotlar Tuzilmalari va Funksiyalar',
        description: 'Lists, Tuples, Dictionaries, Sets va def funksiyalari, return, scope, lambda.',
        level: 'Intermediate',
        lessons: intermediate.length > 0 ? intermediate : allPythonLessons.slice(19, 28),
        moduleExam: {
          title: 'Python Intermediate Sinov Imtihoni',
          passScore: 80,
          questions: [
            {
              id: 'q-py-inter-exam-1',
              question: 'Lug\'atda (Dictionary) elementlar qanday ko\'rinishda saqlanadi?',
              options: ['Faqat indekslar bo\'yicha', 'Kalit va qiymat (key-value) juftligi', 'Tartibsiz sonlar', 'Faqat matnlar'],
              correctIndex: 1,
              explanation: 'Lug\'atlar {key: value} formatida ishlaydi.'
            }
          ]
        }
      }
    ],
    Advanced: [
      {
        id: 'mod-py-adv-1',
        title: '8-9 Modullar: Fayllar, Istisnolar va OOP',
        description: 'with open, try/except/finally, Class, Object, __init__, self va vorislik.',
        level: 'Advanced',
        lessons: advanced.length > 0 ? advanced : allPythonLessons.slice(28, 33),
        moduleExam: {
          title: 'Python Advanced Sinov Imtihoni',
          passScore: 80,
          questions: [
            {
              id: 'q-py-adv-exam-1',
              question: 'Klassda yangi obyekt yaratilganda avtomatik ishga tushuvchi metod nima?',
              options: ['def start()', 'def __init__()', 'def new()', 'def create()'],
              correctIndex: 1,
              explanation: '__init__ bu Python dagi maxsus konstruktor metodidir.'
            }
          ]
        }
      }
    ],
    Professional: [
      {
        id: 'mod-py-pro-1',
        title: '10-Modul: Amaliy Loyihalar & API Integratsiyasi',
        description: 'REST API, requests, SQLite va to\'liq Student Management System yakuniy loyihasi.',
        level: 'Professional',
        lessons: professional.length > 0 ? professional : allPythonLessons.slice(33, 36),
        moduleExam: {
          title: 'Python Professional Yakuniy Diplom Imtihoni',
          passScore: 85,
          questions: [
            {
              id: 'q-py-pro-exam-1',
              question: 'API bilan ishlashda qaysi format xalqaro standart hisoblanadi?',
              options: ['CSV', 'JSON', 'TXT', 'DOCX'],
              correctIndex: 1,
              explanation: 'REST API lar ma\'lumot almashish uchun JSON formatidan foydalanadi.'
            }
          ]
        }
      }
    ]
  };
};

const buildFrontendTrackLevels = (): { [key in Level]: Module[] } => {
  return {
    Beginner: [htmlModules[0], htmlModules[1]], // Mod 1: HTML bilan tanishuv (5 dars) + Mod 2: Matn elementlari (20 atomik dars)
    Elementary: [htmlModules[2], htmlModules[3]], // Mod 3: Havolalar va rasmlar (7 dars) + Mod 4: Ro'yxatlar (6 dars)
    Intermediate: [htmlModules[4], htmlModules[5]], // Mod 5: Jadvallar (8 dars) + Mod 6: Formalar (11 dars)
    Advanced: [htmlModules[6], htmlModules[7]], // Mod 7: Semantik HTML (8 dars) + Mod 8: Media (6 dars)
    Professional: [htmlModules[8]] // Mod 9: HTML chuqur bilimlari va Real Loyihalar (7 dars)
  };
};

export const TRACKS: Track[] = [
  {
    id: 'python',
    name: 'Python Programming (Master Curriculum)',
    uzName: 'Python Dasturlash (To\'liq Kurs)',
    shortDesc: 'Noldan professionalgacha: print(), o\'zgaruvchilar, sikllar, funksiyalar, OOP, fayllar, API va SQLite.',
    description: '10 ta modul va 36 ta darsdan iborat to\'liq o\'quv dasturi. Har bir dars "Bugun nimalarni o\'rganamiz?", qatorma-qator tushuntirish, 6 ta sinf ishi va 5 ta uy vazifasini o\'z ichiga oladi.',
    accentColor: '#06b6d4',
    badge: 'Python / AI',
    icon: 'Terminal',
    threeDType: 'neural',
    techStack: ['Python 3', 'print()', 'Variables', 'OOP', 'FastAPI', 'SQLite', 'Pyodide'],
    totalModules: 10,
    totalLessons: 36,
    levels: buildPythonTrackLevels()
  },
  {
    id: 'frontend',
    name: 'Frontend Development (Granular HTML & UI Master)',
    uzName: 'Frontend Dasturlash (HTML Atomik O\'quv Dasturi)',
    shortDesc: 'Noldan boshlovchilar uchun: 9 ta modul, 78 ta atomik dars, 6 ta sinf ishi, 5 ta uy vazifasi va har bir modul imtihoni.',
    description: 'Hech qanday boshlang\'ich bilimsiz, eng oddiy elementdan boshlab o\'rganing: har bir teg alohida dars (h1-h6, p, br, hr, strong, b, em, i, u, mark, small, del, ins, sub, sup, a, img, ul, ol, dl, table, form, semantik teglar, media va real loyihalar).',
    accentColor: '#00f0ff',
    badge: 'HTML5 / UI',
    icon: 'Layout',
    threeDType: 'browser',
    techStack: ['HTML5', 'Semantic Web', 'A11y', 'SEO', 'W3C Clean Code', 'Forms', 'Media'],
    totalModules: 9,
    totalLessons: 78,
    levels: buildFrontendTrackLevels()
  },
  {
    id: 'backend',
    name: 'Backend & Systems',
    uzName: 'Backend va Tizimlar',
    shortDesc: 'Yuqori yuklamali serverlar, REST/GraphQL API lar va mikroxizmatlar.',
    description: 'Node.js, Express, Python FastAPI, Java Spring, C++, C#, PHP, Go, Rust, RESTful API, GraphQL va mikroxizmatlar arxitekturasi.',
    accentColor: '#10b981',
    badge: 'Server / API',
    icon: 'Server',
    threeDType: 'server',
    techStack: ['Node.js', 'Python', 'Go', 'Rust', 'Express', 'FastAPI', 'GraphQL', 'REST'],
    totalModules: 18,
    totalLessons: 52,
    levels: buildModulesForTrack('be', 'Backend Dasturlash', backendLessons)
  },
  {
    id: 'database',
    name: 'Database Engineering',
    uzName: 'Ma’lumotlar Bazasi Muhandisligi',
    shortDesc: 'Relyatsion va NoSQL bazalar, indekslash, SQL optimallashtirish va kesh.',
    description: 'PostgreSQL, MySQL, MongoDB, Redis, Supabase, Firebase, tranzaksiyalar (ACID), replikatsiya va sharding.',
    accentColor: '#3b82f6',
    badge: 'SQL / NoSQL',
    icon: 'Database',
    threeDType: 'database',
    techStack: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Firebase', 'Prisma'],
    totalModules: 12,
    totalLessons: 36,
    levels: buildModulesForTrack('db', 'Ma’lumotlar Bazasi')
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    uzName: 'Mobil Dasturlash',
    shortDesc: 'iOS va Android uchun krossplatforma va nativ mobil ilovalar.',
    description: 'Flutter & Dart, React Native, Kotlin (Android Jetpack Compose), Swift (iOS SwiftUI).',
    accentColor: '#ec4899',
    badge: 'iOS / Android',
    icon: 'Smartphone',
    threeDType: 'model3d',
    techStack: ['Flutter', 'Dart', 'React Native', 'Kotlin', 'Swift', 'Jetpack Compose', 'SwiftUI'],
    totalModules: 14,
    totalLessons: 42,
    levels: buildModulesForTrack('mob', 'Mobil Dasturlash')
  },
  {
    id: 'ai-ml',
    name: 'AI, Data Science & Machine Learning',
    uzName: 'Sun’iy Intellekt va Mashinali O‘rganish',
    shortDesc: 'Neyron tarmoqlar, Deep Learning, LLM, kompyuter ko\'rishi va Python data tahlil.',
    description: 'Python, NumPy, Pandas, Scikit-Learn, PyTorch, TensorFlow, Computer Vision, NLP, Transformers va LLM larni qo\'llash.',
    accentColor: '#a855f7',
    badge: 'AI / Neural',
    icon: 'Brain',
    threeDType: 'neural',
    techStack: ['Python', 'PyTorch', 'TensorFlow', 'NumPy', 'Pandas', 'OpenCV', 'HuggingFace'],
    totalModules: 16,
    totalLessons: 48,
    levels: buildModulesForTrack('ai', 'Sun’iy Intellekt va Neyron Tarmoqlar', pythonLessons)
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity & Ethical Hacking',
    uzName: 'Kiberxavfsizlik va Himoya',
    shortDesc: 'Qonuniy laboratoriyalar orqali tizimlarni xavfsiz himoyalash va audit.',
    description: 'Tarmoq xavfsizligi, penetratsiya testlari (faqat ruxsat berilgan laboratoriyalarda), kriptografiya, OWASP Top 10, Linux xavfsizligi.',
    accentColor: '#ef4444',
    badge: 'Security / Defense',
    icon: 'ShieldCheck',
    threeDType: 'security',
    techStack: ['Wireshark', 'Kali Linux', 'Burp Suite', 'Cryptography', 'OWASP', 'Nmap'],
    totalModules: 12,
    totalLessons: 34,
    levels: buildModulesForTrack('cyber', 'Kiberxavfsizlik va Himoya')
  },
  {
    id: 'devops',
    name: 'DevOps & Cloud Engineering',
    uzName: 'DevOps va Bulut Texnologiyalari',
    shortDesc: 'Linux tizimlari, Docker konteynerlar, CI/CD va bulutli infratuzilma.',
    description: 'Linux Server, Docker, Kubernetes, GitHub Actions, AWS, GCP, Terraform va monitoring tizimlari (Prometheus, Grafana).',
    accentColor: '#f97316',
    badge: 'Cloud / CI-CD',
    icon: 'Cloud',
    threeDType: 'network',
    techStack: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Terraform', 'Prometheus'],
    totalModules: 13,
    totalLessons: 38,
    levels: buildModulesForTrack('devops', 'DevOps va Cloud')
  },
  {
    id: 'robotics',
    name: 'Robotics, IoT & Embedded Systems',
    uzName: 'Robototexnika, IoT va O‘rnatma Tizimlar',
    shortDesc: 'Arduino, ESP32, Raspberry Pi, sensorlar, motorlar va IoT avtomatlashtirish.',
    description: 'Mikrokontrollerlar (ATmega, ESP32, ARM), C++, elektronika va xavfsizlik, raqamli/analog signallar, servomotorlar va simsiz aloqa (WiFi/BLE).',
    accentColor: '#eab308',
    badge: 'Hardware / IoT',
    icon: 'Cpu',
    threeDType: 'robot',
    techStack: ['Arduino', 'ESP32', 'Raspberry Pi', 'C++', 'IoT', 'Sensors', 'Robotics'],
    totalModules: 14,
    totalLessons: 40,
    levels: buildModulesForTrack('rob', 'Robototexnika va Mikrokontrollerlar', roboticsLessons)
  },
  {
    id: 'three-d',
    name: '3D Web, WebGL & Graphics',
    uzName: '3D Web, WebGL va Grafika',
    shortDesc: 'Three.js, WebGL, 3D modellashtirish, shaderlar va interaktiv animatsiyalar.',
    description: 'Three.js, React Three Fiber, GLSL Shaders, WebGL arxitekturasi, Blender 3D modellashtirish, fizika dvigatellari (Cannon.js / Rapier).',
    accentColor: '#06b6d4',
    badge: '3D / WebGL',
    icon: 'Box',
    threeDType: 'model3d',
    techStack: ['Three.js', 'React Three Fiber', 'WebGL', 'GLSL', 'Blender', 'Drei'],
    totalModules: 12,
    totalLessons: 35,
    levels: buildModulesForTrack('three', '3D Web va Grafika')
  },
  {
    id: 'design',
    name: 'UI/UX Design & Product Thinking',
    uzName: 'UI/UX Dizayn va Mahsulot Fikrlashi',
    shortDesc: 'Figma, foydalanuvchi tajribasi (UX), dizayn tizimlari va prototiplash.',
    description: 'Figma komponentlari, Auto-layout, Tipografiya va Rang nazariyasi, Wireframing, UX tadqiqotlar va Dizayn tizimlari (Design Tokens).',
    accentColor: '#8b5cf6',
    badge: 'Design / UX',
    icon: 'Palette',
    threeDType: 'browser',
    techStack: ['Figma', 'UI Design', 'UX Research', 'Design Systems', 'Prototyping'],
    totalModules: 10,
    totalLessons: 30,
    levels: buildModulesForTrack('des', 'UI/UX Dizayn')
  },
  {
    id: 'game-dev',
    name: 'Game Development',
    uzName: 'O‘yin Dasturlash (Game Dev)',
    shortDesc: '2D va 3D o\'yin fizikasi, mexanikalari va o\'yin dvigatellari.',
    description: 'Unity & C#, Unreal Engine & C++/Blueprints, fizika, audio, render pipeline va o\'yin sun\'iy intellekti.',
    accentColor: '#14b8a6',
    badge: 'Game / Engine',
    icon: 'Gamepad2',
    threeDType: 'model3d',
    techStack: ['Unity', 'C#', 'Unreal Engine', 'C++', 'Physics', 'Game AI'],
    totalModules: 12,
    totalLessons: 34,
    levels: buildModulesForTrack('game', 'O‘yin Dasturlash')
  },
  {
    id: 'computer-science',
    name: 'Computer Science & Software Engineering',
    uzName: 'Kompyuter Ilmlari va Dasturiy Muhandislik',
    shortDesc: 'Algoritmlar, ma’lumotlar tuzilmasi, OS, tarmoqlar va arxitektura.',
    description: 'Big-O murakkabligi, ma\'lumotlar tuzilmasi (Stack, Queue, BST, Graph), operatsion tizimlar, TCP/IP tarmoqlari, Git/GitHub, sinov (Testing) va kod auditi.',
    accentColor: '#6366f1',
    badge: 'CS / Algorithms',
    icon: 'Terminal',
    threeDType: 'network',
    techStack: ['Algorithms', 'Data Structures', 'Operating Systems', 'Networking', 'Git', 'Testing'],
    totalModules: 16,
    totalLessons: 50,
    levels: buildModulesForTrack('cs', 'Kompyuter Ilmlari', csLessons)
  }
];
