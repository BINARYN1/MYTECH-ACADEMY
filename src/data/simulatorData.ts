// ============================================================================
// MYTECH ACADEMY — 8 REAL-WORLD LABORATORIES & EXPERIMENTS DATA
// ============================================================================

import { SimulatorLabMeta, SimulatorLabId } from '../types/simulator';

export const SIMULATOR_LABS: Record<SimulatorLabId, SimulatorLabMeta> = {
  // 1. FRONTEND DEVELOPMENT LAB
  frontend: {
    id: 'frontend',
    name: 'Frontend Development Lab',
    nameUz: 'Frontend Sinov Laboratoriyasi',
    category: 'Veb UI & DOM',
    description: 'Interaktiv DOM elementlari, CSS Flexbox/Grid xossalari va jonli rendering sinovlari.',
    accentColor: '#38BDF8',
    experiments: [
      {
        id: 'exp-fe-1',
        labId: 'frontend',
        titleUz: '1-Tajriba: Dinamik Flexbox & Alignment Sinovi',
        tagline: 'CSS Flexbox yo\'nalishlari va markazlashtirish mexanizmi',
        difficulty: 'beginner',
        objective: 'Konteynerdagi elementlarni display: flex, justify-content: space-between va align-items: center qilib joylashtiring.',
        theorySummary: 'Flexbox bir o\'lchovli tartiblash tizimi bo\'lib, elementlarni asosiy (main-axis) va ko\'ndalang (cross-axis) o\'qlar bo\'yicha bir xil taqsimlash imkonini beradi.',
        starterConfig: {
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'stretch',
          gap: 12
        },
        steps: [
          { id: 'fe-s1', instruction: 'justifyContent ni "space-between" ga o\'zgartiring.', expectedCondition: 'justifyContent === "space-between"', isCompleted: false },
          { id: 'fe-s2', instruction: 'alignItems ni "center" qiling.', expectedCondition: 'alignItems === "center"', isCompleted: false },
          { id: 'fe-s3', instruction: 'Elementlar orasidagi masofani (gap) 16px qiling.', expectedCondition: 'gap >= 16', isCompleted: false }
        ],
        xpReward: 80
      }
    ]
  },

  // 2. BACKEND ARCHITECTURE LAB
  backend: {
    id: 'backend',
    name: 'Backend Architecture Lab',
    nameUz: 'Backend Arxitektura Laboratoriyasi',
    category: 'REST API & Microservices',
    description: 'HTTP metodlari (GET, POST, PUT, DELETE), status kodlari (200, 201, 400, 404, 500) va middleware zanjiri.',
    accentColor: '#10B981',
    experiments: [
      {
        id: 'exp-be-1',
        labId: 'backend',
        titleUz: '1-Tajriba: REST API Marshrutlari va Status Kodlari',
        tagline: 'To\'g\'ri HTTP status kodlari bilan xavfsiz javob qaytarish',
        difficulty: 'intermediate',
        objective: 'Foydalanuvchi yaratish marshrutida (POST /api/users) 201 Created va tokenli javob yuborishni sozlang.',
        theorySummary: 'Muvaffaqiyatli resurs yaratilganda 200 emas, 201 Created status kodi va yaratilgan obyekt ID si qaytarilishi kerak.',
        starterConfig: {
          endpoint: '/api/users',
          method: 'POST',
          payload: { username: 'cyber_student', email: 'student@mytech.uz' },
          authHeader: 'Bearer valid_jwt_token',
          expectedStatus: 201
        },
        steps: [
          { id: 'be-s1', instruction: 'HTTP Metodini "POST" qilib belgilang.', expectedCondition: 'method === "POST"', isCompleted: false },
          { id: 'be-s2', instruction: 'Status kodini 201 (Created) ga o\'rnating.', expectedCondition: 'status === 201', isCompleted: false },
          { id: 'be-s3', instruction: 'Request payload validligini tekshiring.', expectedCondition: 'payloadValid === true', isCompleted: false }
        ],
        xpReward: 90
      }
    ]
  },

  // 3. DATABASE LAB
  database: {
    id: 'database',
    name: 'Database Lab',
    nameUz: 'Ma\'lumotlar Bazasi Laboratoriyasi',
    category: 'SQL & Indexing',
    description: 'Relatsion jadvallar, JOIN operatsiyalari, indekslash va tranzaksiyalar (ACID).',
    accentColor: '#F59E0B',
    experiments: [
      {
        id: 'exp-db-1',
        labId: 'database',
        titleUz: '1-Tajriba: INNER JOIN va Guruhlash (GROUP BY)',
        tagline: 'Foydalanuvchilar va ularning loyihalari bo\'yicha analitik SQL so\'rovi',
        difficulty: 'intermediate',
        objective: 'users va projects jadvallarini JOIN qilib, har bir user nechta loyiha yaratganini aniqlang.',
        theorySummary: 'INNER JOIN ikkita jadvaldagi mos keluvchi qatorlarni birlashtiradi. COUNT(*) va GROUP BY esa agregat statistikani hisoblaydi.',
        starterConfig: {
          query: 'SELECT users.name, COUNT(projects.id) AS project_count FROM users JOIN projects ON users.id = projects.user_id GROUP BY users.name;',
          tableA: 'users',
          tableB: 'projects'
        },
        steps: [
          { id: 'db-s1', instruction: 'JOIN shartida users.id = projects.user_id ni ko\'rsating.', expectedCondition: 'hasJoinCondition', isCompleted: false },
          { id: 'db-s2', instruction: 'COUNT(projects.id) agregat funksiyasini yozing.', expectedCondition: 'hasCount', isCompleted: false },
          { id: 'db-s3', instruction: 'GROUP BY users.name bilan guruhlang.', expectedCondition: 'hasGroupBy', isCompleted: false }
        ],
        xpReward: 95
      }
    ]
  },

  // 4. NETWORKING LAB
  networking: {
    id: 'networking',
    name: 'Networking Lab',
    nameUz: 'Tarmoq va Protokollar Laboratoriyasi',
    category: 'TCP/IP, DNS & HTTP/3',
    description: '3-bosqichli TCP Handshake (SYN, SYN-ACK, ACK), DNS yechish va paketlar trassirovkasi.',
    accentColor: '#6366F1',
    experiments: [
      {
        id: 'exp-net-1',
        labId: 'networking',
        titleUz: '1-Tajriba: 3-Way TCP Handshake Simulyatsiyasi',
        tagline: 'Mijoz va server o\'rtasida barqaror ulanish o\'rnatish',
        difficulty: 'intermediate',
        objective: 'Ketma-ket SYN -> SYN-ACK -> ACK paketlarini yuborib ulanishni tasdiqlang.',
        theorySummary: 'TCP protokoli ishonchli ma\'lumot yetkazish uchun har bir ulanishni 3 tomonlama salomlashuv orqali sinxronlashtiradi.',
        starterConfig: {
          step1_syn: false,
          step2_syn_ack: false,
          step3_ack: false,
          connectionState: 'CLOSED'
        },
        steps: [
          { id: 'net-s1', instruction: 'Mijozdan SYN paketini serverga yuboring.', expectedCondition: 'synSent', isCompleted: false },
          { id: 'net-s2', instruction: 'Serverning SYN-ACK javobini qabul qiling.', expectedCondition: 'synAckReceived', isCompleted: false },
          { id: 'net-s3', instruction: 'Ulanishni yakunlash uchun ACK yuboring (ESTABLISHED).', expectedCondition: 'ackSent', isCompleted: false }
        ],
        xpReward: 100
      }
    ]
  },

  // 5. CYBERSECURITY LEARNING LAB
  cybersecurity: {
    id: 'cybersecurity',
    name: 'Cybersecurity Learning Lab',
    nameUz: 'Kiber-Xavfsizlik Laboratoriyasi',
    category: 'AppSec & Cryptography',
    description: 'SQL Injection, XSS himoyasi, SHA-256 hash yaratish va JWT token tuzilishi.',
    accentColor: '#EF4444',
    experiments: [
      {
        id: 'exp-sec-1',
        labId: 'cybersecurity',
        titleUz: '1-Tajriba: XSS Hujumini Sanitizatsiya Qilish',
        tagline: 'Foydalanuvchi kiritgan zararli script teglarini zararsizlantirish',
        difficulty: 'intermediate',
        objective: '<script>alert(1)</script> kabi kiber-hujumni HTML Entity encoding orqali xavfsiz holatga keltiring.',
        theorySummary: 'Cross-Site Scripting (XSS) foydalanuvchi kiritgan skript brauzerda to\'g\'ridan-to\'g\'ri bajarilganda sodir bo\'ladi. Sanitizatsiya belgilar (&lt; va &gt;) ni xavfsiz kodga aylantiradi.',
        starterConfig: {
          rawInput: '<script>alert("Hacked!")</script>',
          sanitizedOutput: '',
          isSafe: false
        },
        steps: [
          { id: 'sec-s1', instruction: '< va > belgilarini &lt; va &gt; ga almashtiring.', expectedCondition: 'escapedHtml', isCompleted: false },
          { id: 'sec-s2', instruction: 'Inline onerror/onload atributlarini tozalang.', expectedCondition: 'strippedAttributes', isCompleted: false }
        ],
        xpReward: 110
      }
    ]
  },

  // 6. ROBOTICS SIMULATION LAB
  robotics: {
    id: 'robotics',
    name: 'Robotics Simulation Lab',
    nameUz: 'Robototexnika Simulyator Laboratoriyasi',
    category: 'Hardware & Microcontrollers',
    description: 'Arduino UNO, GPIO pinlar, HC-SR04 ultratovush masofa datchigi va PWM motor boshqaruvi.',
    accentColor: '#EC4899',
    experiments: [
      {
        id: 'exp-rob-1',
        labId: 'robotics',
        titleUz: '1-Tajriba: Ultratovush Datchigi va To\'siqdan Qochish',
        tagline: 'HC-SR04 datchigi signallari asosida to\'siqni aniqlash',
        difficulty: 'beginner',
        objective: 'Trigger piniga 10 mikrosekundli HIGH impuls bering va Echo orqali masofani (sm) hisoblang.',
        theorySummary: 'Tovush tezligi havoda 340 m/s. Masofa = (Vaqt * 0.034) / 2 formulasi orqali santimetrda o\'lchanadi.',
        starterConfig: {
          trigPin: 9,
          echoPin: 10,
          measuredDistanceCm: 15,
          obstacleThresholdCm: 20,
          motorState: 'STOP'
        },
        steps: [
          { id: 'rob-s1', instruction: 'Trig pinini OUTPUT, Echo pinini INPUT qilib sozlang.', expectedCondition: 'pinsConfigured', isCompleted: false },
          { id: 'rob-s2', instruction: 'Masofa 20 sm dan kam bo\'lganda motorlarni to\'xtating.', expectedCondition: 'safetyStopActive', isCompleted: false }
        ],
        xpReward: 105
      }
    ]
  },

  // 7. ARTIFICIAL INTELLIGENCE LAB
  ai: {
    id: 'ai',
    name: 'Artificial Intelligence Lab',
    nameUz: 'Sun\'iy Intellekt Laboratoriyasi',
    category: 'Neural Networks & Machine Learning',
    description: 'Perseptron, vaznlar (Weights), siljish (Bias), faollashtirish funksiyalari (ReLU, Sigmoid) va inference.',
    accentColor: '#8B5CF6',
    experiments: [
      {
        id: 'exp-ai-1',
        labId: 'ai',
        titleUz: '1-Tajriba: Bitta Neyronli Mantiqiy Element (AND Gate)',
        tagline: 'Neyron vaznlarini sozlash orqali mantiqiy AND jadvalini o\'rganish',
        difficulty: 'intermediate',
        objective: 'w1=1.0, w2=1.0 va bias=-1.5 qilib neyron faollashish chegarasini o\'rnating.',
        theorySummary: 'Sun\'iy neyron kiruvchi signallarni vaznlarga ko\'paytiradi va bias qo\'shib, faollashtirish funksiyasi (Step yoki Sigmoid) orqali natija beradi.',
        starterConfig: {
          w1: 1.0,
          w2: 1.0,
          bias: -1.5,
          inputs: [[0, 0], [0, 1], [1, 0], [1, 1]]
        },
        steps: [
          { id: 'ai-s1', instruction: 'Vaznlarni w1=1.0 va w2=1.0 qilib o\'rnating.', expectedCondition: 'weightsValid', isCompleted: false },
          { id: 'ai-s2', instruction: 'Bias qiymatini -1.5 ga sozlang.', expectedCondition: 'biasValid', isCompleted: false }
        ],
        xpReward: 120
      }
    ]
  },

  // 8. GAME DEVELOPMENT LAB
  gamedev: {
    id: 'gamedev',
    name: 'Game Development Lab',
    nameUz: 'O\'yin Dasturlash Laboratoriyasi',
    category: 'Physics & Game Loop',
    description: 'Game Loop (Update/Render), 2D tortishish kuchi (Gravity), AABB to\'qnashuv deteksiyasi.',
    accentColor: '#14B8A6',
    experiments: [
      {
        id: 'exp-game-1',
        labId: 'gamedev',
        titleUz: '1-Tajriba: 2D To\'qnashuv Deteksiyasi (AABB Collision)',
        tagline: 'Ikkita to\'rtburchak o\'zaro to\'qnashganligini matematik tekshirish',
        difficulty: 'intermediate',
        objective: 'X va Y koordinatalari orqali to\'qnashuv formulasini to\'g\'ri amalga oshiring.',
        theorySummary: 'Axis-Aligned Bounding Box (AABB) ikkita to\'rtburchakning X va Y o\'qlaridagi chegaralarini solishtirish orqali to\'qnashuvni aniqlaydi.',
        starterConfig: {
          boxA: { x: 50, y: 50, w: 40, h: 40 },
          boxB: { x: 70, y: 60, w: 40, h: 40 },
          isColliding: true
        },
        steps: [
          { id: 'gm-s1', instruction: 'Gorizontal kesishishni tekshiring: rect1.x < rect2.x + rect2.w', expectedCondition: 'checkX', isCompleted: false },
          { id: 'gm-s2', instruction: 'Vertikal kesishishni tekshiring: rect1.y < rect2.y + rect2.h', expectedCondition: 'checkY', isCompleted: false }
        ],
        xpReward: 100
      }
    ]
  }
};
