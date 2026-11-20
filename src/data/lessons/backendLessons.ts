import { Lesson } from '../../types';

export const backendLessons: Lesson[] = [
  {
    id: 'be-beg-01',
    title: 'Node.js va Express: RESTful API Arxitekturasi Asoslari',
    slug: 'nodejs-express-restful-api-basics',
    durationMinutes: 30,
    level: 'Beginner',
    summary: 'Mijoz-Server (Client-Server) modeli, HTTP metodlari (GET, POST, PUT, DELETE), status kodlari va Express routeri.',
    conceptExplanation: {
      whatIsIt: 'RESTful API — bu frontend (sayt yoki mobil ilova) va backend (server) o\'rtasida ma\'lumot almashish uchun xalqaro standart qoidalar to\'plamidir.',
      whyNeeded: 'Frontend ma\'lumotlar bazasiga (Database) to\'g\'ridan-to\'g\'ri ulana olmaydi (bu xavfsizlik nuqtai nazaridan halokatli). Shuning uchun server xavfsiz "darvoza" vazifasini o\'taydi va API orqali ma\'lumot beradi.',
      whereUsed: 'Telegram, Instagram, Payme, Uzum, YouTube — barcha zamonaviy ilovalar ma\'lumotlarni serverdan aynan REST API orqali oladi.',
      problemSolved: 'Frontend va backendni bir-biriga bog\'liq qilmasdan alohida rivojlantirish imkonini beradi. Bitta backend API orqali ham veb, ham iOS, ham Android ilovalari ishlay oladi.',
      realWorldAnalogy: 'Restorandagi ofitsiantni tasavvur qiling: siz (mijoz / frontend) taomnomadan ovqat tanlaysiz va buyurtmani ofitsiantga (API) berasiz. Ofitsiant oshxonaga (server / ma\'lumotlar bazasi) borib taomni olib keladi va sizga topshiradi. Siz oshxonaga to\'g\'ridan-to\'g\'ri kirmaysiz!',
      keyTerminology: [
        { english: 'Client-Server Model', uzbek: 'Mijoz-Server modeli', definition: 'So\'rov yuboruvchi (mijoz) va unga javob qaytaruvchi (server) arxitekturasi.' },
        { english: 'Endpoint', uzbek: 'Yakuniy manzil (yo\'l)', definition: 'API da muayyan ma\'lumot yoki amalga olib boruvchi URL (masalan: /api/students).' },
        { english: 'Status Code', uzbek: 'Holat kodi', definition: 'Server javobining natijasini anglatuvchi 3 xonali son (200, 201, 404, 500).' }
      ]
    },
    deepCodeAnalysis: {
      language: 'javascript',
      title: 'Express REST API Serveri',
      overview: 'Ushbu kod Express freymvorki yordamida to\'liq ishlaydigan REST API serverini ishga tushiradi va talabalar ro\'yxatini qaytaradi.',
      code: `const express = require('express');
const app = express();

app.use(express.json());

app.get('/api/students', (req, res) => {
  res.status(200).json({ success: true, data: [] });
});

app.listen(5000, () => {
  console.log('Server 5000-portda ishlamoqda');
});`,
      lines: [
        {
          lineNumber: 1,
          code: "const express = require('express');",
          explanation: 'Express kutubxonasini loyihaga import qiladi.',
          tokens: [
            { token: 'require()', meaning: 'CommonJS modul importi', role: 'Tashqi paketni yuklash', ruleOrBestPractice: 'Node.js da keng qo\'llaniladi.' }
          ]
        },
        {
          lineNumber: 2,
          code: 'const app = express();',
          explanation: 'Express ilovasining yangi nusxasini (instance) yaratadi.',
          tokens: [
            { token: 'app', meaning: 'Ilova obyekti', role: 'Barcha marshrutlar va sozlamalar shu obyektga biriktiriladi', ruleOrBestPractice: 'Odatda "app" deb nomlanadi.' }
          ]
        },
        {
          lineNumber: 4,
          code: 'app.use(express.json());',
          explanation: 'Kelayotgan so\'rovlarning (Request) JSON tanasini avtomatik tahlil qilib, req.body ga aylantiruvchi oraliq dastur (middleware).',
          tokens: [
            { token: 'express.json()', meaning: 'JSON parser', role: 'POST va PUT dagi JSON ma\'lumotlarni o\'qish', ruleOrBestPractice: 'API loyihalarda eng yuqorida turishi shart.' }
          ]
        },
        {
          lineNumber: 6,
          code: "app.get('/api/students', (req, res) => {",
          explanation: 'GET metodli marshrut (endpoint) yaratadi. Foydalanuvchi ushbu URL ga kirganda funksiya ishga tushadi.',
          tokens: [
            { token: 'app.get', meaning: 'HTTP GET so\'rovi eshituvchisi', role: 'Ma\'lumot o\'qish so\'rovini qabul qilish', ruleOrBestPractice: 'GET so\'rovida ma\'lumotlar bazasiga o\'zgartirish kiritilmasligi kerak (faqat o\'qish).' }
          ]
        },
        {
          lineNumber: 7,
          code: '  res.status(200).json({ success: true, data: [] });',
          explanation: 'Mijozga 200 OK maqomi bilan JSON formatida javob qaytaradi.',
          tokens: [
            { token: 'res.status(200)', meaning: 'HTTP 200 Muvaffaqiyat kodi', role: 'So\'rov a\'lo darajada bajarilganini bildirish', ruleOrBestPractice: 'To\'g\'ri status kodlarni qo\'yish API madaniyatining asosi.' }
          ]
        },
        {
          lineNumber: 10,
          code: 'app.listen(5000, () => { ... });',
          explanation: 'Serverni 5000-tarmoq portida kutish rejimiga o\'tkazadi.',
          tokens: [
            { token: '5000', meaning: 'Port raqami', role: 'Tarmoqdagi unikal eshik raqami', ruleOrBestPractice: '1024 dan katta bo\'lgan bo\'sh port tanlanadi.' }
          ]
        }
      ],
      executionResult: {
        consoleOutput: 'Server 5000-portda ishlamoqda',
        browserOutput: '{"success":true,"data":[]}',
        whatHappensInternally: 'Operatsion tizimda TCP soketi ochiladi, 5000-port tinglanadi va kelgan har bir HTTP so\'rovi router jadvali orqali req/res obyektlari shaklida ishlanadi.',
        whatIfModified: [
          {
            modification: 'app.use(express.json()) yozilmasa',
            consequence: 'POST so\'rovlarida yuborilgan ma\'lumot req.body ichida "undefined" bo\'lib qoladi.'
          }
        ]
      }
    },
    commonMistakes: [
      {
        title: 'Server javobini yubormasdan (res.send/json) so\'rovni osib qo\'yish',
        wrongCode: `app.get('/api/data', (req, res) => {
  console.log("So'rov keldi!");
  // res.json() yoki res.send() unutilgan!
});`,
        errorName: 'Client Timeout Bug',
        whyWrong: 'Agar server javob qaytarmasa, mijoz (brauzer) javob kutib qotib qoladi va oxiri "Request Timeout" xatosini beradi.',
        fixedCode: `app.get('/api/data', (req, res) => {
  console.log("So'rov keldi!");
  res.status(200).json({ message: "Qabul qilindi" });
});`,
        howToDebug: 'Har bir endpoint oxirida albatta res.status(...).json(...) yoki res.send(...) chaqirilganini tekshiring.'
      }
    ],
    graduatedExercises: [
      {
        id: 'ex-be-1-easy-1',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '1-Mashq: Express Ilovasini Yaratish',
        instruction: 'express kutubxonasini chaqiring va app nomli express nusxasini e\'lon qiling.',
        initialCode: `// express va app ni e'lon qiling`,
        hint: 'const express = require("express"); const app = express();',
        solutionCode: `const express = require('express');
const app = express();`,
        solutionExplanation: 'Express ilovasining boshlang\'ich asosidir.',
        testValidation: {
          requiredSnippet: 'const app = express()',
          message: 'app = express() chaqirilishi kerak.'
        }
      },
      {
        id: 'ex-be-1-easy-2',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '2-Mashq: Oddiy GET So\'rovi',
        instruction: '"/api/ping" manziliga GET so\'rovi kelganda "pong" deb javob beruvchi marshrut yozing.',
        initialCode: `// app.get('/api/ping', ...) yozing`,
        hint: 'app.get("/api/ping", (req, res) => res.send("pong"));',
        solutionCode: `app.get('/api/ping', (req, res) => {
  res.send('pong');
});`,
        solutionExplanation: 'res.send orqali matnli javob yuborildi.',
        testValidation: {
          requiredSnippet: '/api/ping',
          message: '/api/ping manzili bo\'lishi kerak.'
        }
      },
      {
        id: 'ex-be-1-easy-3',
        difficulty: 'easy',
        difficultyLabel: 'Oson',
        title: '3-Mashq: Serverni Ishga Tushirish (listen)',
        instruction: 'Serverni 3000-portda tinglashga qo\'ying.',
        initialCode: `// app.listen yozing`,
        hint: 'app.listen(3000, () => console.log("Tayyor"));',
        solutionCode: `app.listen(3000, () => {
  console.log('Server tayyor');
});`,
        solutionExplanation: 'listen metodi berilgan portda so\'rovlarni qabul qila boshlaydi.',
        testValidation: {
          requiredSnippet: 'app.listen(3000',
          message: 'app.listen(3000) chaqirilishi kerak.'
        }
      },
      {
        id: 'ex-be-1-med-1',
        difficulty: 'medium',
        difficultyLabel: "O'rtacha",
        title: '4-Mashq: JSON Javob Qaytarish',
        instruction: '"/api/stats" endpointida { users: 500, active: true } JSON obyektini 200 status kodi bilan qaytaring.',
        initialCode: `// app.get('/api/stats', ...) ni to'ldiring`,
        hint: 'res.status(200).json({ users: 500, active: true });',
        solutionCode: `app.get('/api/stats', (req, res) => {
  res.status(200).json({ users: 500, active: true });
});`,
        solutionExplanation: 'Zamonaviy API lar 99% holatda JSON formatida ma\'lumot uzatadi.',
        testValidation: {
          requiredSnippet: 'res.status(200).json',
          message: 'res.status(200).json ishlatilishi lozim.'
        }
      },
      {
        id: 'ex-be-1-med-2',
        difficulty: 'medium',
        difficultyLabel: "O'rtacha",
        title: '5-Mashq: POST So\'rovi va Validatsiya',
        instruction: '"/api/users" manziliga POST so\'rovi kelganda req.body ichidagi "username" bor-yo\'qligini tekshiring, agar yo\'q bo\'lsa 400 xatolik bering.',
        initialCode: `app.post('/api/users', (req, res) => {
  // username tekshiruvini yozing
});`,
        hint: 'if (!req.body.username) return res.status(400).json({ error: "Username kiritilmadi" });',
        solutionCode: `app.post('/api/users', (req, res) => {
  if (!req.body.username) {
    return res.status(400).json({ error: 'Username kiritilmadi' });
  }
  res.status(201).json({ success: true, username: req.body.username });
});`,
        solutionExplanation: 'Server har doim mijozdan kelgan ma\'lumotlarni tekshirishi (validate) shart.',
        testValidation: {
          requiredSnippet: 'status(400)',
          message: '400 status kodi kiritilishi shart.'
        }
      },
      {
        id: 'ex-be-1-hard-1',
        difficulty: 'hard',
        difficultyLabel: 'Murakkab',
        title: '6-Mashq: To\'liq CRUD (Read, Create, Delete) Routeri',
        instruction: 'Xotiradagi massiv bilan ishlovchi GET /api/todos, POST /api/todos va DELETE /api/todos/:id marshrutlarini o\'z ichiga olgan to\'liq API yozing.',
        initialCode: `let todos = [{ id: 1, text: "Backend o'rganish" }];
// GET, POST va DELETE routerlarini yozing`,
        hint: 'DELETE da req.params.id bo\'yicha massivdan filter qilib olib tashlang.',
        solutionCode: `let todos = [{ id: 1, text: "Backend o'rganish" }];

app.get('/api/todos', (req, res) => {
  res.status(200).json(todos);
});

app.post('/api/todos', (req, res) => {
  const newTodo = { id: Date.now(), text: req.body.text };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.delete('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.status(200).json({ success: true });
});`,
        solutionExplanation: 'Bu real loyihalardagi eng ko\'p ishlatiladigan REST CRUD arxitekturasidir.',
        testValidation: {
          requiredSnippet: 'req.params.id',
          message: 'req.params.id ishlatilishi lozim.'
        }
      }
    ],
    theoryMarkdown: `
### 1. Backend nima va u qanday ishlaydi?

Backend - bu ilovaning "miya" qismi bo'lib, serverda ishlaydi. U quyidagi vazifalarni bajaradi:
- Biznes mantiqni (hisob-kitoblar, tekshiruvlar) bajarish
- Ma'lumotlar bazasi (Database) bilan xavfsiz aloqa o'rnatish
- Avtorizatsiya va foydalanuvchi huquqlarini tekshirish
- Frontendga JSON formatida ma'lumot uzatish (API)
`,
    codeSnippet: {
      language: 'javascript',
      code: `const express = require('express');
const app = express();
app.use(express.json());

app.get('/api/students', (req, res) => {
  res.status(200).json({ success: true, count: 2 });
});

app.listen(5000);`,
      explanation: 'Express REST serveri namunasi.'
    },
    quiz: [
      {
        id: 'q-be-01-1',
        question: 'HTTP da yangi ma\'lumot yaratish uchun qaysi metod ishlatiladi?',
        options: ['GET', 'POST', 'PUT', 'DELETE'],
        correctIndex: 1,
        explanation: 'POST metodi serverda yangi resurs yaratish uchun xalqaro standartdir.'
      },
      {
        id: 'q-be-01-2',
        question: '404 status kodi nimani anglatadi?',
        options: ['Muvaffaqiyatli', 'Serverda ichki xato', 'So\'ralgan resurs topilmadi', 'Ruxsat berilmagan'],
        correctIndex: 2,
        explanation: '404 Not Found — so\'ralgan manzil yoki resurs serverda mavjud emasligini bildiradi.'
      }
    ],
    miniProject: {
      title: 'Kutubxona Kitoblari REST API',
      description: 'Kitoblarni ro\'yxatini ko\'rish, yangi kitob qo\'shish va kitobni o\'chirish imkonini beruvchi to\'liq REST API xizmatini yarating.',
      requirements: [
        'GET /api/books orqali barcha kitoblarni olish',
        'POST /api/books orqali yangi kitob (nomi va muallifi) qo\'shish',
        'DELETE /api/books/:id orqali kitobni o\'chirish',
        'Xatoliklar uchun to\'g\'ri HTTP status kodlaridan (200, 201, 400, 404) foydalanish'
      ],
      stepByStepGuide: [
        '1-qadam: express ilovasini yarating va express.json() ni qo\'shing.',
        '2-qadam: books massivini yarating.',
        '3-qadam: GET va POST endpointlarini tuzing.',
        '4-qadam: DELETE endpointini qo\'shib, test qilib ko\'ring.'
      ]
    },
    criteriaToProceed: [
      'HTTP metodlari va status kodlari farqini bilish',
      'Express da marshrutlash (routing) qila olish',
      'Test savollaridan 80% natija to\'plash'
    ],
    resources: [
      {
        title: 'Express.js Rasmiy Hujjatlari',
        url: 'https://expressjs.com/',
        type: 'doc',
        description: 'Express.js rasmiy qo\'llanmasi'
      }
    ]
  }
];
