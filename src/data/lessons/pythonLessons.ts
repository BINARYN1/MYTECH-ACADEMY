import { Lesson } from '../../types';

export const pythonLessons: Lesson[] = [
  {
    id: 'py-beg-01',
    title: 'Python Asoslari: O‘zgaruvchilar, Ma’lumot Turlari va Shart Operatorlari',
    slug: 'python-core-variables-datatypes-conditionals',
    durationMinutes: 25,
    level: 'Beginner',
    summary: 'Python sintaksisi, dinamik turlanish, int/float/str/bool turlari, f-satrlar va if-elif-else shart tuzilmalari.',
    conceptExplanation: {
      whatIsIt: 'Python — ingliz tiliga eng yaqin, o\'qilishi va yozilishi nihoyatda oson, kuchli va zamonaviy dasturlash tilidir.',
      whyNeeded: 'Sun\'iy intellekt (AI), mashinali o\'rganish (Machine Learning), ma\'lumotlar tahlili (Data Science) va tezkor backend xizmatlarini ishlab chiqishda Python mutlaq jahon yetakchisi hisoblanadi.',
      whereUsed: 'OpenAI (ChatGPT), Google, Netflix, NASA, Instagram — barcha texnologiya gigantlarining algoritmlari Pythonda ishlaydi.',
      problemSolved: 'Boshqa tillardagi ortiqcha murakkab sintaksisni yo\'qotadi. Masalan, C++ yoki Javada 10 qatorda yoziladigan vazifa Pythonda 2 qatorda hal bo\'ladi.',
      realWorldAnalogy: 'Python — bu dasturlashning xalqaro "ingliz tili". Unda qavslar va nuqta-vergullar o\'rniga bo\'sh joylar (indentation) ishlatiladi, shuning uchun kod xuddi kitobdek o\'qiladi.',
      keyTerminology: [
        { english: 'Indentation', uzbek: 'Xatboshi (bo\'sh joy)', definition: 'Pythonda bloklarni (if, for, def) ajratish uchun ishlatiladigan 4 ta bo\'sh joy.' },
        { english: 'Dynamic Typing', uzbek: 'Dinamik turlanish', definition: 'O\'zgaruvchi turini oldindan yozmaslik — Python o\'zi avtomatik aniqlaydi.' },
        { english: 'F-string', uzbek: 'Formatlangan satr', definition: 'Matn ichiga o\'zgaruvchilarni to\'g\'ridan-to\'g\'ri f"..." orqali qo\'shish usuli.' }
      ]
    },
    deepCodeAnalysis: {
      language: 'python',
      title: 'Pythonda O\'zgaruvchi va Shart Bajarilishi',
      overview: 'Ushbu kod o\'zgaruvchi e\'lon qilish, shartli tarmoqlanish va f-string orqali natija chiqarishni ko\'rsatadi.',
      code: `score = 85

if score >= 80:
    status = "A'lo"
else:
    status = "Qoniqarli"

print(f"Natijangiz: {status}")`,
      lines: [
        {
          lineNumber: 1,
          code: 'score = 85',
          explanation: 'score nomli o\'zgaruvchiga 85 butun soni (int) yuklanadi.',
          tokens: [
            { token: 'score', meaning: 'Identifikator (nom)', role: 'Ballni xotirada saqlovchi o\'zgaruvchi', ruleOrBestPractice: 'Kichik harflar va snake_case uslubida yoziladi.' },
            { token: '=', meaning: 'Tayinlash operatori', role: '85 sonini score ga yuklaydi', ruleOrBestPractice: 'Tenglik tekshiruvi uchun == ishlatiladi.' },
            { token: '85', meaning: 'Butun son (Integer)', role: 'Raqamli qiymat', ruleOrBestPractice: 'Qo\'shtirnoqsiz yoziladi.' }
          ]
        },
        {
          lineNumber: 3,
          code: 'if score >= 80:',
          explanation: 'Shart tekshiruvi: score 80 ga teng yoki katta ekani tekshiriladi.',
          tokens: [
            { token: 'if', meaning: 'Agar (shart operatori)', role: 'Qaror qabul qilish boshlanishi', ruleOrBestPractice: 'Mantiqiy ifodadan so\'ng albatta ikki nuqta (:) qo\'yiladi.' },
            { token: '>=', meaning: 'Katta yoki teng', role: 'Taqqoslash operatori', ruleOrBestPractice: 'Mantiqiy True yoki False qaytaradi.' },
            { token: ':', meaning: 'Ikki nuqta', role: 'Blok boshlanishini bildiradi', ruleOrBestPractice: 'Keyingi qatorda 4 ta bo\'sh joy (indentation) bo\'lishi shart.' }
          ]
        },
        {
          lineNumber: 4,
          code: '    status = "A\'lo"',
          explanation: 'Shart to\'g\'ri (True) bo\'lganda bajariladigan qator (4 ta probel ichkarida).',
          tokens: [
            { token: '    ', meaning: 'Xatboshi (Indentation)', role: 'Ushbu qator if ichida ekanini bildiradi', ruleOrBestPractice: 'Pythonda indentation qoidasini buzish IndentationError ga sabab bo\'ladi.' }
          ]
        },
        {
          lineNumber: 5,
          code: 'else:',
          explanation: 'Agar if dagi shart bajarilmasa (False bo\'lsa) ushbu blok ishga tushadi.',
          tokens: [
            { token: 'else:', meaning: 'Aks holda', role: 'Alternativ holat', ruleOrBestPractice: 'Hech qanday qo\'shimcha shart qabul qilmaydi, faqat ikki nuqta qo\'yiladi.' }
          ]
        },
        {
          lineNumber: 8,
          code: 'print(f"Natijangiz: {status}")',
          explanation: 'F-string yordamida status o\'zgaruvchisi matn ichiga joylanib, konsolga chiqariladi.',
          tokens: [
            { token: 'print()', meaning: 'Chiqarish funksiyasi', role: 'Matnni terminalga chop etadi', ruleOrBestPractice: 'Python 3 da doimo qavslar bilan ishlatiladi.' },
            { token: 'f"..."', meaning: 'Formatlangan satr (f-string)', role: 'O\'zgaruvchilarni {status} shaklida matnga kiritish', ruleOrBestPractice: 'Eng zamonaviy va tezkor usul.' }
          ]
        }
      ],
      executionResult: {
        consoleOutput: "Natijangiz: A'lo",
        browserOutput: "Natijangiz: A'lo",
        whatHappensInternally: 'Python interpretatori bytecode yaratadi, if blokida 85 >= 80 tekshiruvi True bergani uchun 4-qatordagi qiymatni oladi va terminalga chiqaradi.',
        whatIfModified: [
          {
            modification: 'score = 60 qilinsa',
            consequence: 'if sharti False bo\'ladi va else bloki ishlab, konsolga "Natijangiz: Qoniqarli" chiqadi.'
          }
        ]
      }
    },
    commonMistakes: [
      {
        title: 'Xatboshi (Indentation) qoidasini buzish',
        wrongCode: `if score >= 80:
status = "A'lo" # XATO: Bo'sh joy tashlanmagan!`,
        errorName: 'IndentationError: expected an indented block',
        whyWrong: 'Pythonda jingalak qavslar ({}) yo\'q. Qaysi kod if ga tegishli ekanini Python faqat 4 ta probel (yoki Tab) orqali biladi.',
        fixedCode: `if score >= 80:
    status = "A'lo" # TO'G'RI: 4 ta probel mavjud`,
        howToDebug: 'IndentationError chiqsa, xatolik ko\'rsatilgan qatorda Tab yoki 4 ta probel bor-yo\'qligini tekshiring.'
      }
    ],
    graduatedExercises: [
      {
        id: 'ex-py-1-easy-1',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '1-Mashq: Pythonda Ism Chop Etish',
        instruction: 'user_name o\'zgaruvchisiga o\'z ismingizni bering va print() orqali chop eting.',
        initialCode: `# user_name o'zgaruvchisini yarating va print qiling`,
        hint: 'user_name = "Ali"\nprint(user_name)',
        solutionCode: `user_name = "Ali"\nprint(user_name)`,
        solutionExplanation: 'Pythonda o\'zgaruvchi yaratish uchun kalit so\'z kerak emas, nom = qiymat kifoya.',
        testValidation: {
          requiredSnippet: 'user_name',
          message: 'user_name o\'zgaruvchisi kiritilishi shart.'
        }
      },
      {
        id: 'ex-py-1-easy-2',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '2-Mashq: Yoshni Tekshirish',
        instruction: 'age = 20 o\'zgaruvchisini yarating. Agar age >= 18 bo\'lsa "Katta yoshli" deb chiqaring.',
        initialCode: `age = 20\n# if shartini yozing`,
        hint: 'if age >= 18:\n    print("Katta yoshli")',
        solutionCode: `age = 20\nif age >= 18:\n    print("Katta yoshli")`,
        solutionExplanation: 'if sharti rost bo\'lganda ichki blok bajariladi.',
        testValidation: {
          requiredSnippet: 'if age >= 18:',
          message: 'if age >= 18: sharti yozilishi shart.'
        }
      },
      {
        id: 'ex-py-1-easy-3',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '3-Mashq: Zamonaviy F-satr',
        instruction: 'language = "Python" bo\'lsin. F-string yordamida "Men Python o\'rganmoqdaman" deb chiqaring.',
        initialCode: `language = "Python"\n# print(f"...") yozing`,
        hint: 'print(f"Men {language} o\'rganmoqdaman")',
        solutionCode: `language = "Python"\nprint(f"Men {language} o'rganmoqdaman")`,
        solutionExplanation: 'f-string qulay va o\'qilishi oson matn formatlash imkonini beradi.',
        testValidation: {
          requiredSnippet: '{language}',
          message: '{language} f-string ichida ishlatilishi kerak.'
        }
      },
      {
        id: 'ex-py-1-med-1',
        difficulty: 'medium',
        difficultyLabel: "O'rtacha",
        title: '4-Mashq: Juft yoki Toq Son',
        instruction: 'num o\'zgaruvchisi berilgan. Agar u juft bo\'lsa "Juft", aks holda "Toq" deb chiqaring (% operatori qoldiqni beradi).',
        initialCode: `num = 14\n# num % 2 tekshiruvini yozing`,
        hint: 'if num % 2 == 0:\n    print("Juft")\nelse:\n    print("Toq")',
        solutionCode: `num = 14\nif num % 2 == 0:\n    print("Juft")\nelse:\n    print("Toq")`,
        solutionExplanation: '2 ga bo\'lgandagi qoldiq 0 bo\'lsa son juft bo\'ladi.',
        testValidation: {
          requiredSnippet: 'num % 2 == 0',
          message: 'num % 2 == 0 tekshirilishi kerak.'
        }
      },
      {
        id: 'ex-py-1-med-2',
        difficulty: 'medium',
        difficultyLabel: "O'rtacha",
        title: '5-Mashq: Baholash Tizimi (elif)',
        instruction: 'score ga qarab 90 dan katta bo\'lsa "5", 70 dan katta bo\'lsa "4", aks holda "3" chiqaruvchi if-elif-else zanjirini yozing.',
        initialCode: `score = 75\n# if-elif-else zanjirini yozing`,
        hint: 'if score >= 90:\n    print("5")\nelif score >= 70:\n    print("4")\nelse:\n    print("3")',
        solutionCode: `score = 75\nif score >= 90:\n    print("5")\nelif score >= 70:\n    print("4")\nelse:\n    print("3")`,
        solutionExplanation: 'elif (else if) bir nechta shartlarni ketma-ket tekshirish imkonini beradi.',
        testValidation: {
          requiredSnippet: 'elif',
          message: 'elif kalit so\'zi ishlatilishi lozim.'
        }
      },
      {
        id: 'ex-py-1-hard-1',
        difficulty: 'hard',
        difficultyLabel: 'Murakkab',
        title: '6-Mashq: Harorat Tahlilchisi va Tavsiya',
        instruction: 'Harorat (temp) va yomg\'ir yog\'ayotganligi (is_raining) bo\'yicha foydalanuvchiga "Soyabon oling", "Issiq kiyining" yoki "Ob-havo ajoyib" deb maslahat beruvchi funksiya yozing.',
        initialCode: `temp = 12\nis_raining = True\n# Murakkab mantiqiy tekshiruv yozing`,
        hint: 'if is_raining:\n    print("Soyabon oling")\nelif temp < 15:\n    print("Issiq kiyining")\nelse:\n    print("Ob-havo ajoyib")',
        solutionCode: `temp = 12\nis_raining = True\n\nif is_raining:\n    print("Soyabon oling")\nelif temp < 15:\n    print("Issiq kiyining")\nelse:\n    print("Ob-havo ajoyib")`,
        solutionExplanation: 'Ko\'p parametrli real hayot qarorlarini qabul qiluvchi dasturlash mantiqidir.',
        testValidation: {
          requiredSnippet: 'is_raining',
          message: 'is_raining holati tekshirilishi kerak.'
        }
      }
    ],
    theoryMarkdown: `
### 1. Nima uchun Python?

Python - dunyodagi eng o'qilishi oson, qudratli va universal dasturlash tillaridan biri.
U sun'iy intellekt (AI/ML), veb backend (Django, FastAPI), avtomatlashtirish, kiberxavfsizlik va ma'lumotlar tahlilida yetakchi hisoblanadi.

### 2. O'zgaruvchilar va Ma'lumot Turlari
Python dinamik turlanuvchi (dynamically typed) til bo'lib, o'zgaruvchi turini oldindan ko'rsatish shart emas.
`,
    codeSnippet: {
      language: 'python',
      code: `score = 85
if score >= 80:
    print("A'lo")
else:
    print("Qoniqarli")`,
      explanation: 'Python shart operatorlari.'
    },
    exercise: {
      id: 'ex-py-01',
      title: 'Juft yoki Toq Sonni Aniqlash',
      type: 'python',
      instruction: 'Berilgan number o\'zgaruvchisi juft bo\'lsa "Juft", aks holda "Toq" deb konsolga chiqaring.',
      initialCode: `number = 42\nif number % 2 == 0:\n    print("Juft")\nelse:\n    print("Toq")`,
      solutionCode: `number = 42\nif number % 2 == 0:\n    print("Juft")\nelse:\n    print("Toq")`,
      hint: 'number % 2 == 0 shartidan foydalaning.'
    },
    quiz: [
      {
        id: 'q-py-01-1',
        question: 'Pythonda kod bloklarini ajratish uchun nima ishlatiladi?',
        options: ['Jingalak qavslar {}', 'Xatboshi (Indentation / 4 ta bo\'sh joy)', 'Nuqta-vergul ;', 'BEGIN va END so\'zlari'],
        correctIndex: 1,
        explanation: 'Pythonda qavslar o\'rniga toza xatboshi (indentation) standart hisoblanadi.'
      }
    ],
    miniProject: {
      title: 'Aqlli BMI (Tana Vazni Indeksi) Hisoblagichi',
      description: 'Foydalanuvchining bo\'yi va vaznini olib, uning BMI indeksini va tavsiyani (vazn yetishmovchiligi, normal, ortiqcha vazn) hisoblab beruvchi Python dasturi.',
      requirements: [
        'Vazn (weight_kg) va bo\'y (height_m) o\'zgaruvchilarini e\'lon qiling',
        'BMI formulasini hisoblang: bmi = weight_kg / (height_m ** 2)',
        'if-elif-else orqali sog\'liq holatini aniqlang va chiroyli f-string bilan chiqaring'
      ],
      stepByStepGuide: [
        '1-qadam: weight = 70 va height = 1.75 ni kiriting.',
        '2-qadam: bmi = weight / (height ** 2) ni hisoblang.',
        '3-qadam: if bmi < 18.5, elif bmi < 25, else orqali baholang.',
        '4-qadam: print(f"Sizning BMI: {bmi:.1f}") orqali chiqaring.'
      ]
    },
    criteriaToProceed: [
      'Python dinamik turlanishini tushunish',
      'Indentation qoidasini xatosiz qo\'llash',
      'F-string bilan ishlash'
    ],
    resources: [
      {
        title: 'Python Rasmiy Qo\'llanmasi',
        url: 'https://docs.python.org/3/tutorial/',
        type: 'doc',
        description: 'Rasmiy Python qo\'llanmasi'
      }
    ]
  }
];
