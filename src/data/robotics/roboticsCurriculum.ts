export interface RoboticsLesson {
  id: string;
  slug: string;
  tier: 'beginner' | 'intermediate' | 'advanced';
  titleUz: string;
  titleEn: string;
  order: number;
  durationMinutes: number;
  xpReward: number;
  objective: string;
  simpleExplanation: string;
  visualIllustration: {
    title: string;
    description: string;
    asciiDiagram: string;
    componentsList: string[];
    connections: { from: string; to: string; note: string }[];
  };
  practicalActivity: {
    task: string;
    steps: string[];
    expectedOutcome: string;
    challengeTask: string;
  };
  codeSnippet: {
    language: 'cpp' | 'python';
    code: string;
    lineExplanations: { lines: string; explanation: string }[];
  };
  knowledgeCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  simulatorLink?: {
    platform: 'wokwi' | 'spyral';
    url: string;
    title: string;
    embedSupported: boolean;
  };
}

export const ROBOTICS_CURRICULUM: RoboticsLesson[] = [
  // 1. Electronics Fundamentals (Beginner)
  {
    id: 'rob-01',
    slug: 'electronics-fundamentals',
    tier: 'beginner',
    order: 1,
    titleUz: '1. Elektronika Asoslari va Xavfsizlik Qoidalari',
    titleEn: 'Electronics Fundamentals & Safety',
    durationMinutes: 25,
    xpReward: 50,
    objective: 'Elektr zanjiri qonuniyatlari (Om qonuni: V = I * R), VCC, GND, qisqa tutashuv xavfi va rezistor bilan LED ulash qoidalarini amalda o\'rganish.',
    simpleExplanation: 'Robototexnika elektr toqisiz mavjud emas. Tok manbadan (5V) iste\'molchiga (LED yoki motor) borib, umumiy yerga (GND) qaytishi kerak. Agar iste\'molchisiz 5V va GND ulanib qolsa — qisqa tutashuv sodir bo\'ladi va plata kuyadi. Shuning uchun tokni cheklashda rezistordan foydalanamiz.',
    visualIllustration: {
      title: 'LED va Rezistorni Arduino 5V/GND ga Ulash Sxemasi',
      description: 'Tok Arduino 5V pinidan chiqadi, rezistor orqali o\'tib tok kuchi xavfsiz darajaga pasayadi, LED anodi (+) ga kirib katod (-) dan GND ga qaytadi.',
      asciiDiagram: `
  [ ARDUINO UNO ]
  +-------------------+
  |               5V  |-----[ 220Ω Rezistor ]----( Anod + ) [ LED ]
  |                   |                                        |
  |              GND  |---------------------------------( Katod - )
  +-------------------+
      `,
      componentsList: [
        'Arduino Uno yoki Nano platasi',
        '1 dona Qizil LED (Yorug\'lik diodi)',
        '1 dona 220 Ohm qarshilik (Rezistor)',
        'Maket platasi (Breadboard) va 2 dona sim'
      ],
      connections: [
        { from: 'Arduino 5V', to: 'Breadboard + relsi', note: 'Elektr quvvat manbai' },
        { from: 'Breadboard +', to: 'Rezistor (220Ω)', note: 'Tok kuchini cheklash' },
        { from: 'Rezistor chiqishi', to: 'LED Anod (uzun oyoq)', note: 'Musbat signal' },
        { from: 'LED Katod (qisqa oyoq)', to: 'Arduino GND', note: 'Zanjirni yopish (0V)' }
      ]
    },
    practicalActivity: {
      task: 'Maket platasida 220 Ohm rezistor orqali bitta LED chiroqni xavfsiz yoqish va Om qonunini hisoblash.',
      steps: [
        'Breadboard ustiga LED diodini joylashtiring (uzun oyoq — anod, qisqa oyoq — katod).',
        'LED anodiga 220 Ohm rezistorni ketma-ket ulang.',
        'Rezistorning ikkinchi uchini Arduino 5V piniga ulang.',
        'LED katodini Arduino GND piniga ulang.',
        'Arduino USB simini kompyuterga ulang va LED barqaror yonayotganiga ishonch hosil qiling.'
      ],
      expectedOutcome: 'LED yonib turadi, platada qizish yoki tok uzilishi kuzatilmaydi.',
      challengeTask: 'Agar 5V manba o\'rniga 3.3V piniga ulasangiz nima o\'zgaradi? Yorqinlik farqini kuzating.'
    },
    codeSnippet: {
      language: 'cpp',
      code: `// Ushbu darsda mikrokontroller faqat 5V doimiy quvvat manbai vazifasini bajaradi.
// Dasturiy boshqaruv keyingi darsda qo'shiladi.
void setup() {
  // 13-pinni ko'rsatkich sifatida sozlash
  pinMode(13, OUTPUT);
  digitalWrite(13, HIGH);
}

void loop() {
  // Doimiy 5V rejim
}
`,
      lineExplanations: [
        { lines: 'void setup()', explanation: 'Plata yoqilganda faqat bitta marta ishga tushadigan boshlang\'ich konfiguratsiya blokidir.' },
        { lines: 'pinMode(13, OUTPUT)', explanation: '13-raqamli pinni signal beruvchi (chiquvchi) rejimga sozlaydi.' },
        { lines: 'digitalWrite(13, HIGH)', explanation: 'Ushbu pinga 5V yuqori kuchlanish (HIGH) beradi va diod yonadi.' }
      ]
    },
    knowledgeCheck: [
      {
        question: 'LED diodini rezistorsiz to\'g\'ridan-to\'g\'ri 5V ga ulasak nima sodir bo\'ladi?',
        options: [
          'LED yorqinroq yonadi va uzoq xizmat qiladi',
          'Haddan tashqari ko\'p tok oqishi oqibatida LED kuyib ketadi yoki mikrokontroller pini shikastlanadi',
          'Hech narsa bo\'lmaydi, tok o\'z-o\'zidan cheklanadi',
          'Plata avtomatik ravishda quvvatni 1V ga tushiradi'
        ],
        correctIndex: 1,
        explanation: 'LED o\'ziga xos juda past ichki qarshilikka ega. Rezistorsiz cheksiz tok oqishiga intiladi va soniyalar ichida kuyadi.'
      },
      {
        question: 'Om qonuni formulasini toping:',
        options: [
          'V = I * R (Kuchlanish = Tok kuchi * Qarshilik)',
          'V = I / R',
          'R = V * I',
          'I = V * R'
        ],
        correctIndex: 0,
        explanation: 'Om qonuni elektr zanjirining asosiy qonuni: Kuchlanish (V) tok kuchi (I) va qarshilik (R) ko\'paytmasiga teng.'
      }
    ],
    simulatorLink: {
      platform: 'wokwi',
      url: 'https://wokwi.com/projects/new/arduino-uno',
      title: 'Wokwi Electronics Sandbox',
      embedSupported: false
    }
  },

  // 2. Arduino Basics (Beginner)
  {
    id: 'rob-02',
    slug: 'arduino-basics',
    tier: 'beginner',
    order: 2,
    titleUz: '2. Arduino Dasturlash Asoslari & Blink',
    titleEn: 'Arduino Basics & Digital Output',
    durationMinutes: 30,
    xpReward: 60,
    objective: 'C++ tili sintaksisi, setup() va loop() sikli, pinMode, digitalWrite va delay() yordamida miltillovchi chiroq dasturini tuzish.',
    simpleExplanation: 'Arduino dasturi (Sketch) kompyuter dasturlaridan farq qiladi: u hech qachon to\'xtamaydi. setup() da pinlar tayyorlanadi, loop() esa sekundiga millionlab marta aylanib, buyruqlarni cheksiz takrorlaydi.',
    visualIllustration: {
      title: 'Arduino Bajarilish Sikli (Lifecycle)',
      description: 'Tok yoqilishi -> setup() 1 marta -> loop() cheksiz takrorlanish sikli.',
      asciiDiagram: `
     [ QUVVAT YOQILDI ]
             |
             v
       [ void setup() ] ----> Faqat 1 marta pinlar va Serial sozlanadi
             |
             v
    +--> [ void loop() ] <----+
    |        |                |
    |        v                |
    |   digitalWrite(HIGH)    | Cheksiz takrorlanish
    |        v                |
    |   delay(1000)           |
    |        v                |
    |   digitalWrite(LOW)     |
    +--------+----------------+
      `,
      componentsList: [
        'Arduino Uno platasi',
        'Plataga o\'rnatilgan 13-pinli LED (Builtin LED)'
      ],
      connections: [
        { from: 'Pin 13', to: 'Platadagi L LED', note: 'Qo\'shimcha simsiz ichki LED dan foydalanish mumkin' }
      ]
    },
    practicalActivity: {
      task: 'SOS Morze alifbosi signali beruvchi kod yozish (3 marta qisqa, 3 marta uzun, 3 marta qisqa).',
      steps: [
        'Arduino IDE yoki Wokwi simulyatorida yangi loyiha oching.',
        'pinMode(13, OUTPUT) ni setup() ichiga yozing.',
        'Qisqa signal uchun delay(200), uzun signal uchun delay(600) qo\'llang.',
        'Kodni plataga yuklang va LED miltillash ritmini tekshiring.'
      ],
      expectedOutcome: 'LED SOS ritmida (3 qisqa, 3 uzun, 3 qisqa) miltillaydi.',
      challengeTask: 'Yana bitta yashil LED ulab, svetofor (qizil, sariq, yashil) almashinuvini yarating.'
    },
    codeSnippet: {
      language: 'cpp',
      code: `const int LED_PIN = 13;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH); // 5V berish (LED yonadi)
  delay(1000);                 // 1 soniya kutish
  digitalWrite(LED_PIN, LOW);  // 0V berish (LED o'chadi)
  delay(1000);                 // 1 soniya kutish
}
`,
      lineExplanations: [
        { lines: 'const int LED_PIN = 13;', explanation: '13-raqamli pinni xotirada o\'zgarmas nom bilan saqlaymiz.' },
        { lines: 'digitalWrite(LED_PIN, HIGH);', explanation: 'Ushbu pinga 5V beradi, zanjir to\'liq ishga tushadi.' },
        { lines: 'delay(1000);', explanation: 'Mikrokontroller 1000 millisekund (1 soniya) davomida o\'z holatini saqlab kutib turadi.' }
      ]
    },
    knowledgeCheck: [
      {
        question: 'setup() funksiyasi necha marta bajariladi?',
        options: [
          'Har bir soniyada 1 marta',
          'Cheksiz ravishda to\'xtovsiz',
          'Faqat mikrokontrollerga quvvat berilganda yoki Reset tugmasi bosilganda 1 marta',
          'Faqat xato sodir bo\'lganda'
        ],
        correctIndex: 2,
        explanation: 'setup() plataning ishga tushishida faqat bir marta portlar va aloqani sozlash uchun bajariladi.'
      }
    ],
    simulatorLink: {
      platform: 'wokwi',
      url: 'https://wokwi.com/projects/305569424754770498',
      title: 'Wokwi Arduino Uno Blink Simulyatsiyasi',
      embedSupported: false
    }
  },

  // 3. Sensors (Beginner)
  {
    id: 'rob-03',
    slug: 'sensors-hc-sr04-ultrasonic',
    tier: 'beginner',
    order: 3,
    titleUz: '3. Sensorlar: HC-SR04 Ultratovush Masofa Datchigi',
    titleEn: 'Sensors: Ultrasonic Distance Sensing',
    durationMinutes: 35,
    xpReward: 70,
    objective: 'Ultratovush signali yordamida masofani santimetrlarda hisoblash, pulseIn() funksiyasi va Serial Monitor orqali datchik ko\'rsatkichlarini kuzatish.',
    simpleExplanation: 'Ko\'rshapalaklar qorong\'ida qanday uchishini bilasizmi? Ular quloq ilg\'amas tovush chiqaradi va aks-sadoga qarab masofani biladi. HC-SR04 sensori xuddi shunday ishlaydi: Trig pini 40,000 Gts tovush yuboradi, to\'siqdan qaytgan tovush Echo piniga kelguncha ketgan vaqt hisoblanadi.',
    visualIllustration: {
      title: 'HC-SR04 Ultratovush Sensori Ulanish Sxemasi',
      description: 'VCC -> 5V, GND -> GND, Trig -> Pin 9, Echo -> Pin 10.',
      asciiDiagram: `
     +--------------------------+
     |   HC-SR04 ULTRASONIC     |
     |   [ T ]            [ R ] |
     |  (Trig)           (Echo) |
     +--+-----+-----+-----+-----+
        |     |     |     |
       VCC  Trig  Echo   GND
        |     |     |     |
        |     |     |     +---> Arduino GND
        |     |     +---------> Arduino Pin 10 (Echo Kirish)
        |     +---------------> Arduino Pin 9  (Trig Chiqish)
        +---------------------> Arduino 5V
      `,
      componentsList: [
        'Arduino Uno',
        'HC-SR04 Ultratovushli masofa sensori',
        '4 dona ulovchi sim (Jumper Wires)'
      ],
      connections: [
        { from: 'HC-SR04 VCC', to: 'Arduino 5V', note: '5V ta\'minot' },
        { from: 'HC-SR04 Trig', to: 'Arduino Pin 9', note: 'Signal yuborish pini (OUTPUT)' },
        { from: 'HC-SR04 Echo', to: 'Arduino Pin 10', note: 'Qaytgan aks-sadoni kutish (INPUT)' },
        { from: 'HC-SR04 GND', to: 'Arduino GND', note: 'Umumiy yer' }
      ]
    },
    practicalActivity: {
      task: 'To\'siqqacha bo\'lgan masofani santimetrda o\'lchab, Serial Monitorda chop etuvchi dastur tuzish.',
      steps: [
        'HC-SR04 sensorini sxemaga muvofiq Arduino pinlariga ulang.',
        'Serial.begin(9600) orqali kompyuter bilan aloqa o\'rnating.',
        'Trig piniga 10 mikrosekundlik impuls bering.',
        'pulseIn(echoPin, HIGH) orqali vaqtni mikrosekundda o\'lchang.',
        'Masofani formula orqali hisoblang: distance = (duration * 0.0343) / 2.'
      ],
      expectedOutcome: 'Serial Monitorda to\'siq yaqinlashganda masofa 5 sm, uzoqlashganda 50 sm deb to\'g\'ri ko\'rinadi.',
      challengeTask: 'Agar masofa 10 sm dan kam bo\'lsa, 13-pindagi LED qizil yonib signal bersin (Radar Parkovka tizimi).'
    },
    codeSnippet: {
      language: 'cpp',
      code: `const int TRIG_PIN = 9;
const int ECHO_PIN = 10;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

void loop() {
  // Trig piniga toza 10 mikrosaniyali impuls berish
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  // Aks-sado kelish vaqtini o'lchash (mikrosekundda)
  long duration = pulseIn(ECHO_PIN, HIGH);

  // Masofa formulasi: Vaqt * Tovush tezligi (0.0343 sm/mks) / 2
  float distanceCm = (duration * 0.0343) / 2.0;

  Serial.print("Masofa: ");
  Serial.print(distanceCm);
  Serial.println(" sm");

  delay(200);
}
`,
      lineExplanations: [
        { lines: 'pinMode(TRIG_PIN, OUTPUT); pinMode(ECHO_PIN, INPUT);', explanation: 'Trig tovush chiqaradi (OUTPUT), Echo esa qabul qiladi (INPUT).' },
        { lines: 'long duration = pulseIn(ECHO_PIN, HIGH);', explanation: 'Echo pini qancha vaqt HIGH holatda turganini aniq mikrosekundgacha o\'lchaydi.' },
        { lines: 'float distanceCm = (duration * 0.0343) / 2.0;', explanation: 'Tovush havodagi tezligi 343 m/s = 0.0343 sm/mks. Borib qaytgani uchun 2 ga bo\'linadi.' }
      ]
    },
    knowledgeCheck: [
      {
        question: 'Nima uchun masofani hisoblashda formulada 2 ga bo\'linadi?',
        options: [
          'Chunki ikkita sensor bor',
          'Chunki tovush to\'lqini to\'siqqacha boradi va qaytib keladi (yo\'l 2 barobar ko\'p)',
          'Chunki mikrokontroller 2 yadroli',
          'Chunki voltaj 5V emas 2.5V'
        ],
        correctIndex: 1,
        explanation: 'Ultratovush signali ob\'ektgacha borish va qaytish masofasini bosib o\'tadi, shuning uchun faqat bir tomonlama masofani olish uchun 2 ga bo\'lamiz.'
      }
    ],
    simulatorLink: {
      platform: 'wokwi',
      url: 'https://wokwi.com/projects/305569424754770498',
      title: 'Wokwi Ultrasonic Distance Sensor',
      embedSupported: false
    }
  },

  // 4. Motors & Motor Drivers (Beginner -> Intermediate)
  {
    id: 'rob-04',
    slug: 'motors-l298n-driver',
    tier: 'beginner',
    order: 4,
    titleUz: '4. Motorlar va L298N Motor Drayveri (H-Bridge)',
    titleEn: 'Motors & L298N H-Bridge Driver',
    durationMinutes: 35,
    xpReward: 75,
    objective: 'DC motorlar qanday ishlashi, nima uchun mikrokontroller piniga to\'g\'ridan-to\'g\'ri motor ulab bo\'lmasligi va L298N drayveri orqali yo\'nalish/tezlikni (PWM) boshqarish.',
    simpleExplanation: 'Arduino pini faqat 20-40 mA tok bera oladi. DC motor esa kamida 300-1000 mA tok talab qiladi. Agar motorni to\'g\'ridan-to\'g\'ri Arduino ga ulasangiz, plata shu zahoti kuyadi. L298N motor drayveri — bu oraliq kuchaytirgich (H-Bridge) bo\'lib, tashqi batareyadan kuch oladi va Arduino signallari orqali motorlarni boshqaradi.',
    visualIllustration: {
      title: 'Arduino + L298N Motor Drayveri Ulanish Sxemasi',
      description: 'Tashqi batareya (9V-12V) L298N ga ulanadi, GND lari esa Arduino bilan birlashtiriladi (Common Ground).',
      asciiDiagram: `
     +--------------------------+
     |       L298N DRIVER       |
     | [OUT1/2]        [OUT3/4] |
     |  MOTOR A         MOTOR B |
     |                          |
     | 12V  GND  5V   ENA IN1 IN2|
     +--+----+---+-----+---+---+
        |    |         |   |   |
      +12V   |         |   |   |
   (Batareya)|         |   |   +--> Arduino Pin 4 (IN2)
             |         |   +------> Arduino Pin 3 (IN1)
             +---------+----------> Arduino GND (Umumiy Yer!)
      `,
      componentsList: [
        'L298N H-Bridge Motor Drayveri',
        '2 dona DC reduktorli g\'ildirakli motor (TT Motor)',
        'Arduino Uno',
        'Tashqi quvvat manbai (2 dona 18650 Li-ion batareya yoki 9V)'
      ],
      connections: [
        { from: 'Batareya +', to: 'L298N 12V terminali', note: 'Motorlar quvvati' },
        { from: 'Batareya -', to: 'L298N GND', note: 'Batareya noli' },
        { from: 'L298N GND', to: 'Arduino GND', note: 'MUHIM: Common Ground (umumiy yer)' },
        { from: 'Arduino Pin 3', to: 'L298N IN1', note: 'Motor A oldinga' },
        { from: 'Arduino Pin 4', to: 'L298N IN2', note: 'Motor A orqaga' }
      ]
    },
    practicalActivity: {
      task: 'Bitta DC motorni 2 soniya oldinga, 1 soniya to\'xtatib, 2 soniya orqaga aylantiruvchi dastur yozish.',
      steps: [
        'L298N drayveri OUT1 va OUT2 terminallariga motorni ulang.',
        'IN1 ni Pin 3 ga, IN2 ni Pin 4 ga ulang.',
        'GND larni birlashtiring.',
        'Oldinga harakat: IN1 = HIGH, IN2 = LOW.',
        'Orqaga harakat: IN1 = LOW, IN2 = HIGH.',
        'To\'xtash: IN1 = LOW, IN2 = LOW.'
      ],
      expectedOutcome: 'Motor oldinga aylanadi, to\'xtaydi va teskari yo\'nalishda aylanadi.',
      challengeTask: 'ENA jumperini yechib, Arduino Pin 5 (PWM) ga ulang va motor tezligini 0 dan 255 gacha asta-sekin oshiring.'
    },
    codeSnippet: {
      language: 'cpp',
      code: `const int IN1 = 3;
const int IN2 = 4;
const int ENA = 5; // PWM tezlik pini

void setup() {
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(ENA, OUTPUT);
}

void loop() {
  // 1. Oldinga to'liq tezlikda harakat (Speed: 255)
  analogWrite(ENA, 255);
  digitalWrite(IN1, HIGH);
  digitalWrite(IN2, LOW);
  delay(2000);

  // 2. To'xtash
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, LOW);
  delay(1000);

  // 3. Orqaga yarim tezlikda harakat (Speed: 150)
  analogWrite(ENA, 150);
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, HIGH);
  delay(2000);

  // 4. To'xtash
  digitalWrite(IN1, LOW);
  digitalWrite(IN2, LOW);
  delay(1000);
}
`,
      lineExplanations: [
        { lines: 'const int ENA = 5;', explanation: 'ENA (Enable A) pini motor tezligini PWM orqali sozlashga xizmat qiladi.' },
        { lines: 'digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);', explanation: 'H-ko\'prikda tok oqimini bir yo\'nalishda o\'tkazadi, motor oldinga aylanadi.' },
        { lines: 'analogWrite(ENA, 150);', explanation: 'PWM signali yordamida motorga 58% tezlik beradi (150 / 255).' }
      ]
    },
    knowledgeCheck: [
      {
        question: 'Nima uchun tashqi batareya va Arduino GND simlari o\'zaro ulanishi shart (Common Ground)?',
        options: [
          'Chunki aks holda boshqaruv signallarida 0V potentsial mos yozuvi yo\'qoladi va drayver buyruqlarni tushunmaydi',
          'Chunki batareya zaryadlanishi uchun',
          'Bu shart emas, ixtiyoriy',
          'Arduino ning soatini to\'g\'rilash uchun'
        ],
        correctIndex: 0,
        explanation: 'Signal kuchlanishi (HIGH=5V, LOW=0V) faqat umumiy GND ga nisbatan o\'lchanadi. Common Ground bo\'lmasa, signal chegarasi buziladi.'
      }
    ],
    simulatorLink: {
      platform: 'wokwi',
      url: 'https://wokwi.com/projects/new/arduino-uno',
      title: 'Wokwi DC Motor & Driver Lab',
      embedSupported: false
    }
  },

  // 5. Robot Movement (Intermediate)
  {
    id: 'rob-05',
    slug: 'robot-movement-differential-drive',
    tier: 'intermediate',
    order: 5,
    titleUz: '5. Mobil Robot Harakati: Differentsial Boshqaruv',
    titleEn: 'Robot Movement & Differential Drive',
    durationMinutes: 40,
    xpReward: 80,
    objective: '2 g\'ildirakli differentsial shassi (Differential Drive) kinematikasi: oldinga, orqaga, joyida o\'ngga/chapga burilish va ravon burilish funksiyalarini yaratish.',
    simpleExplanation: 'Avtomobillarda oldingi g\'ildiraklar buriladi. Lekin robotlarning ko\'pchiligida g\'ildiraklar burilmaydi! Ular differentsial usulda buriladi: agar chap g\'ildirak to\'xtab, o\'ng g\'ildirak aylansa — robot chapga buriladi. Agar ikkala g\'ildirak qarama-qarshi aylansa — robot o\'z o\'qi atrofida joyida aylanadi.',
    visualIllustration: {
      title: 'Differentsial Harakat Sxemasi (Tank-like Steering)',
      description: 'Chap va o\'ng motorlar tezliklari kombinatsiyasi orqali burilish turlari.',
      asciiDiagram: `
     [ OLDINGA ]         [ JOYIDA O'NGGA ]       [ RAVON CHAPGA ]
      ^       ^             ^         v            |         ^
      |       |             |         |            v         |
    [CHAP]  [O'NG]        [CHAP]    [O'NG]       [CHAP]    [O'NG]
    (OLD)   (OLD)         (OLD)     (ORQA)       (SEKIN)   (TEZ)
      `,
      componentsList: [
        '2WD Robot Shassi to\'plami',
        '2 dona DC motor + g\'ildiraklar',
        'L298N drayveri',
        'Arduino Uno'
      ],
      connections: [
        { from: 'Motor A (Chap)', to: 'L298N OUT1/2', note: 'Chap g\'ildirak' },
        { from: 'Motor B (O\'ng)', to: 'L298N OUT3/4', note: 'O\'ng g\'ildirak' },
        { from: 'L298N IN1..IN4', to: 'Arduino Pin 2, 3, 4, 5', note: 'Yo\'nalish signallari' }
      ]
    },
    practicalActivity: {
      task: 'Robotni modul funksiyalar (moveForward, moveBackward, turnLeft, turnRight, stopRobot) asosida kvadrat bo\'ylab harakatlantirish.',
      steps: [
        'Oldinga, burilish va to\'xtash uchun alohida C++ funksiyalarini yozing.',
        'Kvadrat chizish uchun: Oldinga 2 sek -> O\'ngga 90° burilish (0.5 sek) -> 4 marta takrorlang.',
        'Burilish vaqtini (delay) kalibrovka qilib aniq 90 gradusga moslang.'
      ],
      expectedOutcome: 'Robot pol ustida aniq kvadrat trayektoriya bo\'yicha aylanib chiqadi.',
      challengeTask: 'Robot 8 raqami (Infinity ∞) shaklida harakatlanishi uchun funksiyalarni muvofiqlashtiring.'
    },
    codeSnippet: {
      language: 'cpp',
      code: `const int IN1 = 2; // Chap Motor Oldinga
const int IN2 = 3; // Chap Motor Orqaga
const int IN3 = 4; // O'ng Motor Oldinga
const int IN4 = 5; // O'ng Motor Orqaga

void setup() {
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
}

void moveForward() {
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
}

void turnRight() {
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);  digitalWrite(IN4, HIGH); // Joyida burilish
}

void stopRobot() {
  digitalWrite(IN1, LOW); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW); digitalWrite(IN4, LOW);
}

void loop() {
  moveForward();
  delay(1500);

  turnRight();
  delay(450); // 90 gradusga kalibrovka qilingan vaqt

  stopRobot();
  delay(500);
}
`,
      lineExplanations: [
        { lines: 'void moveForward()', explanation: 'Ikkala motor ham bir vaqtda oldinga aylanadi, robot to\'g\'ri harakat qiladi.' },
        { lines: 'void turnRight()', explanation: 'Chap motor oldinga, o\'ng motor orqaga aylanadi, natijada robot o\'z joyida soat strelkasi bo\'yicha buriladi.' }
      ]
    },
    knowledgeCheck: [
      {
        question: 'Differentsial robot joyida chapga burilishi uchun g\'ildiraklar qanday aylanishi kerak?',
        options: [
          'Chap motor orqaga, o\'ng motor oldinga',
          'Ikkala motor ham oldinga',
          'Chap motor oldinga, o\'ng motor orqaga',
          'Ikkala motor ham to\'xtashi kerak'
        ],
        correctIndex: 0,
        explanation: 'Joyida chapga burilish uchun chap tomon orqaga tortishi, o\'ng tomon esa oldinga surishi zarur.'
      }
    ]
  },

  // 6. Line-Following Robots (Intermediate)
  {
    id: 'rob-06',
    slug: 'line-following-robots',
    tier: 'intermediate',
    order: 6,
    titleUz: '6. Chiziq Bo\'ylab Harakatlanuvchi Robot (Line Follower)',
    titleEn: 'Line-Following Robot (2-IR Array)',
    durationMinutes: 45,
    xpReward: 90,
    objective: 'Infraqizil (IK/IR) sensorlar ishlash prinsipi, qora va oq yuzani ajratish, 2 ta sensorli qaror qabul qilish mantiqiy algoritmi (Line-tracking).',
    simpleExplanation: 'Oq qog\'oz infraqizil nurni qaytaradi, qora lenta esa nurni yutadi. Robotning pastiga ikkita IR datchik o\'rnatamiz (chap va o\'ng). Agar ikkalasi ham oqni ko\'rsa — to\'g\'ri yur. Agar chap sensor qoraga tushsa — demak robot o\'ngga og\'ib ketgan, tezda chapga burilish kerak!',
    visualIllustration: {
      title: '2-Sensorli Line Follower Algoritm Xaritasi',
      description: 'Sensorlar holati: 0 = Oq yuza (Reflected), 1 = Qora chiziq (Absorbed).',
      asciiDiagram: `
     [ SENSORLAR ]          [ HOLAT ]              [ HARAKAT ]
     CHAP    O'NG
      0       0   --->  Ikkalasi ham oqda   --->  Oldinga to'g'ri yur
      1       0   --->  Chap datchik qorada --->  Chapga buril
      0       1   --->  O'ng datchik qorada --->  O'ngga buril
      1       1   --->  Chiziq tugadi / chorraha -> To'xta
      `,
      componentsList: [
        '2WD Robot Shassi',
        '2 dona TCRT5000 IR chiziq sensori',
        'L298N drayveri',
        'Arduino Uno'
      ],
      connections: [
        { from: 'Chap IR Sensor DO', to: 'Arduino Pin A0', note: 'Chap sensor signali' },
        { from: 'O\'ng IR Sensor DO', to: 'Arduino Pin A1', note: 'O\'ng sensor signali' },
        { from: 'Sensorlar VCC & GND', to: 'Arduino 5V va GND', note: 'Quvvat ta\'minoti' }
      ]
    },
    practicalActivity: {
      task: 'Qora izolyatsiya lentasi yordamida polga yopiq trassa chizib, robotni to\'xtovsiz trassa bo\'ylab haydash.',
      steps: [
        'Datchik potentsiometrlarini burab, oq va qora yuzada qizil LED o\'chib-yonishini kalibrovka qiling.',
        'Mantiqiy ifodalar (if-else) yordamida boshqaruv kodini yozing.',
        'Trassadagi keskin burilishlarda robot chiziqdan chiqib ketmasligi uchun tezlikni moslang.'
      ],
      expectedOutcome: 'Robot qora chiziqni yo\'qotmasdan mustaqil ravishda butun trassani aylanib chiqadi.',
      challengeTask: 'PID algoritmi asoslarini o\'rganib, burilishlarni siltanishlarsiz, silliq harakatga keltiring.'
    },
    codeSnippet: {
      language: 'cpp',
      code: `const int SENSOR_LEFT = A0;
const int SENSOR_RIGHT = A1;

const int IN1 = 2; // Chap motor
const int IN2 = 3;
const int IN3 = 4; // O'ng motor
const int IN4 = 5;

void setup() {
  pinMode(SENSOR_LEFT, INPUT);
  pinMode(SENSOR_RIGHT, INPUT);
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
}

void loop() {
  int leftVal = digitalRead(SENSOR_LEFT);
  int rightVal = digitalRead(SENSOR_RIGHT);

  if (leftVal == LOW && rightVal == LOW) {
    // Ikkala sensor ham oqda -> Oldinga
    digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
    digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  } 
  else if (leftVal == HIGH && rightVal == LOW) {
    // Chap sensor qoraga tushdi -> Chapga to'g'rilash
    digitalWrite(IN1, LOW);  digitalWrite(IN2, LOW);
    digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  }
  else if (leftVal == LOW && rightVal == HIGH) {
    // O'ng sensor qoraga tushdi -> O'ngga to'g'rilash
    digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
    digitalWrite(IN3, LOW);  digitalWrite(IN4, LOW);
  }
  else {
    // Ikkisi ham qorada -> To'xtash
    digitalWrite(IN1, LOW); digitalWrite(IN2, LOW);
    digitalWrite(IN3, LOW); digitalWrite(IN4, LOW);
  }
}
`,
      lineExplanations: [
        { lines: 'int leftVal = digitalRead(SENSOR_LEFT);', explanation: 'Datchikdan raqamli qiymat o\'qiydi (LOW - oq yuza, HIGH - qora chiziq).' },
        { lines: 'else if (leftVal == HIGH && rightVal == LOW)', explanation: 'Robot o\'ng tomonga og\'ib ketganda, chap motorni to\'xtatib faqat o\'ng motorni yurgizadi.' }
      ]
    },
    knowledgeCheck: [
      {
        question: 'Infraqizil sensor qora rangni ko\'rganda nima uchun signal o\'zgaradi?',
        options: [
          'Chunki qora rang nurni o\'ziga yutadi va fototranzistorga nur qaytmaydi',
          'Chunki qora rang juda sovuq',
          'Chunki qora rangda elektr toki ko\'p bo\'ladi',
          'Chunki sensor qora rangdan qo\'rqadi'
        ],
        correctIndex: 0,
        explanation: 'Fizika qonuniyatiga ko\'ra oq sirt yorug\'lik nurlarini qaytaradi, qora rang esa deyarli to\'liq yutadi.'
      }
    ]
  },

  // 7. Obstacle Avoidance (Intermediate)
  {
    id: 'rob-07',
    slug: 'obstacle-avoidance-robot',
    tier: 'intermediate',
    order: 7,
    titleUz: '7. To\'siqlardan Mustaqil Qochuvchi Robot',
    titleEn: 'Autonomous Obstacle-Avoidance Rover',
    durationMinutes: 45,
    xpReward: 95,
    objective: 'HC-SR04 ultratovush sensori va servo motorni birlashtirish, atrof-muhitni 180° skanerlash va to\'qnashuvsiz marshrut tanlash algoritmi.',
    simpleExplanation: 'Bu haqiqiy aqlli robot! Robot to\'g\'ri ketayotganda oldindagi masofani o\'lchab boradi. Agar 20 sm masofada devor chiqsa, u to\'xtaydi, servo motor orqali boshini chapga burib qaraydi, keyin o\'ngga burib qaraydi. Qaysi tomonda masofa kattaroq (ochiqroq) bo\'lsa — o\'sha tomonga burilib ketadi.',
    visualIllustration: {
      title: 'Skanerlovchi Servo va Ultratovush Datchigi',
      description: 'Servo motor HC-SR04 datchigini 90° (oldinga), 180° (chapga) va 0° (o\'ngga) buradi.',
      asciiDiagram: `
             [ HC-SR04 SENSOR ]
                    |
              [ SERVO SG90 ]
                    |
           [ ARDUINO ROVER SHASSI ]
                    |
     To'siq < 20sm chiqsa:
     1. To'xta -> 2. Chapni o'lcha (180°) -> 3. O'ngni o'lcha (0°) -> 4. Ochiq tomonga buril
      `,
      componentsList: [
        '2WD / 4WD Robot Shassi',
        'SG90 Mikro Servo motor',
        'HC-SR04 Ultratovush sensori',
        'L298N Motor drayveri va Arduino'
      ],
      connections: [
        { from: 'Servo Signal (Sariq)', to: 'Arduino Pin 9', note: 'PWM boshqaruv' },
        { from: 'HC-SR04 Trig & Echo', to: 'Arduino Pin 10, 11', note: 'Masofa o\'lchash' }
      ]
    },
    practicalActivity: {
      task: 'Xonada stul va qutilardan labirint yasab, robotni mustaqil ravishda to\'qnashuvsiz harakatlantirish.',
      steps: [
        'Servo kutubxonasini qo\'shing (#include <Servo.h>).',
        'Masofa 20 sm dan kam bo\'lganda orqaga 0.5 soniya chekinish buyrug\'ini yozing.',
        'Chap va o\'ng tomon masofasini taqqoslovchi if shartini tuzing.'
      ],
      expectedOutcome: 'Robot devorga 20 sm qolganda to\'xtaydi, atrofga qaraydi va bo\'sh yo\'lak tomon buriladi.',
      challengeTask: 'Robot to\'xtaganda va burilganda buzzer orqali ovozli signal (bip-bip) bersin.'
    },
    codeSnippet: {
      language: 'cpp',
      code: `#include <Servo.h>

Servo headServo;
const int TRIG_PIN = 10;
const int ECHO_PIN = 11;

long getDistance() {
  digitalWrite(TRIG_PIN, LOW); delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long dur = pulseIn(ECHO_PIN, HIGH);
  return (dur * 0.0343) / 2;
}

void setup() {
  headServo.attach(9);
  headServo.write(90); // To'g'riga qarash
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

void loop() {
  long distance = getDistance();

  if (distance > 20) {
    // Yo'l ochiq -> Oldinga yur
  } else {
    // To'siq! To'xtab atrofni tekshirish
    headServo.write(160); delay(400);
    long leftDist = getDistance();

    headServo.write(20); delay(400);
    long rightDist = getDistance();

    headServo.write(90); // Markazga qaytish

    if (leftDist > rightDist) {
      // Chap tomonda joy ko'proq -> Chapga burilish
    } else {
      // O'ng tomonga burilish
    }
  }
}
`,
      lineExplanations: [
        { lines: 'headServo.attach(9); headServo.write(90);', explanation: 'Servo motorni 9-pinga ulaydi va boshni 90 gradus (to\'g\'ri) holatga keltiradi.' },
        { lines: 'if (leftDist > rightDist)', explanation: 'Chap va o\'ngdagi bo\'sh masofani solishtirib, qulayroq yo\'lni avtomatik tanlaydi.' }
      ]
    },
    knowledgeCheck: [
      {
        question: 'Obstacle avoidance robotida nima uchun to\'siq aniqlanganda darhol burilmasdan avval to\'xtash kerak?',
        options: [
          'Inersiya kuchi tufayli to\'siqqa urilib ketmaslik va datchik xatosiz o\'lchashi uchun',
          'Chunki batareya quvvati tugaydi',
          'Chunki servo motor to\'xtamasdan aylanmaydi',
          'Hech qanday sabab yo\'q'
        ],
        correctIndex: 0,
        explanation: 'Harakatlanib turgan robot inersiya bilan to\'siqqa urilishi mumkin. To\'xtash o\'lchovning aniqligini ta\'minlaydi.'
      }
    ]
  },

  // 8. Robotic Arms (Advanced)
  {
    id: 'rob-08',
    slug: 'robotic-arms-kinematics',
    tier: 'advanced',
    order: 8,
    titleUz: '8. Manipulyator Robot Qo\'llar va Kinematika (4-DOF)',
    titleEn: 'Robotic Arms & Forward Kinematics (4-DOF)',
    durationMinutes: 50,
    xpReward: 100,
    objective: '4 erkinlik darajasiga (4-DOF) ega robot qo\'l arxitekturasi: Asos (Base), Yelka (Shoulder), Tirsak (Elbow) va Panja (Gripper). Potentsiometrlar bilan qo\'lda boshqarish va to\'g\'ri kinematika.',
    simpleExplanation: 'Sanoat zavodlarida avtomobillarni yig\'uvchi ulkan robot qo\'llarni ko\'rgansiz. Ular bir nechta bo\'g\'inlardan iborat. 4-DOF degani 4 ta erkinlik darajasi (4 ta servo motor) mavjudligini bildiradi. Har bir motor inson qo\'lining bo\'g\'inlari kabi burchak ostida harakatlanadi.',
    visualIllustration: {
      title: '4-DOF Robot Qo\'l Bo\'g\'inlari Tuzilishi',
      description: 'Har bir bo\'g\'in alohida servo motor orqali 0° dan 180° gacha burchak ostida boshqariladi.',
      asciiDiagram: `
              [ GRIPPER / PANJA ] (Servo 4: 0-70°)
                     \\
                      [ TIRSAK / ELBOW ] (Servo 3: 0-180°)
                     /
           [ YELKA / SHOULDER ] (Servo 2: 15-165°)
                  |
            [ ASOS / BASE ] (Servo 1: 0-180° Gorizontal)
                  |
           +--------------+
           | ROBOT ASOSI  |
           +--------------+
      `,
      componentsList: [
        '4-DOF Akril yoki 3D print qilingan robot qo\'l korpusi',
        '4 dona SG90 yoki MG996R servo motorlar',
        '4 dona 10kOhm Potentsiometr (Joystik boshqaruvi uchun)',
        'Tashqi 5V 3A quvvat bloki (Servolar ko\'p tok yeydi)'
      ],
      connections: [
        { from: 'Servo 1 (Base)', to: 'Arduino Pin 3', note: 'Asos burilishi' },
        { from: 'Servo 2 (Shoulder)', to: 'Arduino Pin 5', note: 'Yelka ko\'tarilishi' },
        { from: 'Servo 3 (Elbow)', to: 'Arduino Pin 6', note: 'Tirsak egilishi' },
        { from: 'Servo 4 (Gripper)', to: 'Arduino Pin 9', note: 'Qisqich panja' }
      ]
    },
    practicalActivity: {
      task: 'Potentsiometrni burash orqali robot qo\'l panjasini ochish va yopish, stakanni olib boshqa joyga ko\'chirish.',
      steps: [
        'Analog pin A0 ga 10k potentsiometrning o\'rta oyog\'ini ulang.',
        'analogRead(A0) qiymati (0-1023) ni map() funksiyasi orqali servo burchagiga (0-180) o\'giring.',
        'Servoga buyruq yuboring va silliq harakatni ta\'minlash uchun harakatlar orasiga 15ms delay qo\'ying.'
      ],
      expectedOutcome: 'Potentsiometr burilganda robot panjasi xuddi inson barmog\'idek proporsional ochilib-yopiladi.',
      challengeTask: 'Robot bajargan harakatlar ketma-ketligini xotiraga yozib oluvchi ("Teach and Repeat") rejimini quring.'
    },
    codeSnippet: {
      language: 'cpp',
      code: `#include <Servo.h>

Servo baseServo;
Servo gripperServo;

const int POT_PIN = A0;

void setup() {
  baseServo.attach(3);
  gripperServo.attach(9);
}

void loop() {
  // Potentsiometrdan 0..1023 analog signalni o'qish
  int potVal = analogRead(POT_PIN);

  // 0..1023 oralig'ini servo burchagi 0..180 ga aylantirish
  int angle = map(potVal, 0, 1023, 0, 180);

  baseServo.write(angle);
  delay(15); // Servoning mexanik harakati uchun kichik vaqt
}
`,
      lineExplanations: [
        { lines: 'int angle = map(potVal, 0, 1023, 0, 180);', explanation: 'map() funksiyasi analog kirishni servoning burchak darajasiga proporsional moslashtiradi.' },
        { lines: 'delay(15);', explanation: 'Servo motor mexanik ravishda siljishga ulgurishi uchun zarur bo\'lgan vaqt.' }
      ]
    },
    knowledgeCheck: [
      {
        question: 'Nima uchun 4 ta servo motorni to\'g\'ridan-to\'g\'ri Arduino 5V pinidan quvvatlab bo\'lmaydi?',
        options: [
          'Chunki 4 ta servo harakatlanganda 1.5-2 Amper tok so\'raydi, Arduino stabilizatori esa faqat 0.5A bera oladi va plata o\'chib qoladi',
          'Chunki Arduino servoni tanimaydi',
          'Chunki kuchlanish 220V bo\'lishi kerak',
          'Chunki simlar rangi mos kelmaydi'
        ],
        correctIndex: 0,
        explanation: 'Servolar yuk ostida juda ko\'p tok sarflaydi. Tashqi 5V quvvat bloki berilmasa, Arduino "Brown-out reset" bo\'lib to\'xtovsiz o\'chib-yonadi.'
      }
    ]
  },

  // 9. Introduction to ESP32 (Advanced)
  {
    id: 'rob-09',
    slug: 'esp32-iot-robotics',
    tier: 'advanced',
    order: 9,
    titleUz: '9. ESP32: Wi-Fi va IoT Boshqaruvli Robotlar',
    titleEn: 'ESP32 & Wireless IoT Robotics',
    durationMinutes: 45,
    xpReward: 105,
    objective: 'ESP32 mikrokontrollerining imkoniyatlari (240 MHz, Dual Core, Wi-Fi, BLE), Web Server yaratish va telefon brauzeri orqali robotni masofadan boshqarish.',
    simpleExplanation: 'Arduino ajoyib, lekin uning Wi-Fi si yo\'q. ESP32 esa haqiqiy yirtqich! Uning ichida Wi-Fi va Bluetooth bor. ESP32 o\'zidan Wi-Fi tarmog\'i (Access Point) tarqatadi, telefoningiz bilan unga ulanasiz va brauzerda ochilgan chiroyli tugmachalar orqali robotni 50 metr masofadan boshqara olasiz.',
    visualIllustration: {
      title: 'ESP32 Web Server Robot Boshqaruv Arxitekturasi',
      description: 'Smartfon brauzeri HTTP GET so\'rovlari (/forward, /stop) yuboradi, ESP32 motorlarni boshqaradi.',
      asciiDiagram: `
     [ SMARTFON / BRAUZER ]
     IP: 192.168.4.1
     [OLDINGA] [CHAP] [O'NG] [TO'XTA]
             |
             | (Wi-Fi HTTP So'rov)
             v
     [ ESP32 WEBSERVER ] -----> L298N Motor Drayveri -----> G'ildiraklar
      `,
      componentsList: [
        'ESP32 NodeMCU DevKit v1 platasi',
        'L298N Motor drayveri',
        '2WD Robot Shassi',
        'Smartfon yoki Noutbuk'
      ],
      connections: [
        { from: 'ESP32 GPIO 16, 17', to: 'L298N IN1, IN2', note: 'Chap motor' },
        { from: 'ESP32 GPIO 18, 19', to: 'L298N IN3, IN4', note: 'O\'ng motor' },
        { from: 'L298N 5V out', to: 'ESP32 VIN pini', note: 'ESP32 quvvatlanishi' }
      ]
    },
    practicalActivity: {
      task: 'ESP32 da Wi-Fi tarmog\'i ochish va smartfon orqali robot chirog\'ini yoki harakatini boshqaruvchi veb-sahifa ochish.',
      steps: [
        'WiFi.h kutubxonasini qo\'shing.',
        'WiFi.softAP("MYTECH_ROBOT", "12345678") orqali ochiq tarmoq yarating.',
        'Brauzerda 192.168.4.1 manzilini ochib boshqaruv tugmalarini bosing.'
      ],
      expectedOutcome: 'Telefonda tugma bosilganda robot darhol o\'sha yo\'nalishga qarab yura boshlaydi.',
      challengeTask: 'Veb sahifaga ultratovush sensori masofasini jonli ravishda (Live Telemetry) chiqarib turing.'
    },
    codeSnippet: {
      language: 'cpp',
      code: `#include <WiFi.h>
#include <WebServer.h>

WebServer server(80);

void handleForward() {
  // Motorlarni oldinga yurgizish
  server.send(200, "text/plain", "Robot Oldinga!");
}

void handleStop() {
  // Motorlarni to'xtatish
  server.send(200, "text/plain", "Robot To'xtadi!");
}

void setup() {
  Serial.begin(115200);
  WiFi.softAP("MYTECH_ROBOT", "12345678");

  server.on("/forward", handleForward);
  server.on("/stop", handleStop);
  server.begin();
}

void loop() {
  server.handleClient(); // Kelgan veb-so'rovlarni qabul qilish
}
`,
      lineExplanations: [
        { lines: 'WiFi.softAP("MYTECH_ROBOT", "12345678");', explanation: 'ESP32 o\'zi mustaqil Wi-Fi routerga aylanadi va belgilangan nom bilan tarmoq tarqatadi.' },
        { lines: 'server.handleClient();', explanation: 'Telefon yoki kompyuter brauzeridan yuborilgan har bir HTTP buyruqni qayta ishlaydi.' }
      ]
    },
    knowledgeCheck: [
      {
        question: 'ESP32 mantiqiy signali (Logic Level) necha voltda ishlaydi?',
        options: [
          '3.3 Volt (Arduino kabi 5V emas)',
          '5.0 Volt',
          '12.0 Volt',
          '1.5 Volt'
        ],
        correctIndex: 0,
        explanation: 'ESP32 3.3V mantiqda ishlaydi! Uning pinlariga 5V berilsa chip shikastlanishi mumkin.'
      }
    ]
  },

  // 10. Python Robotics (Advanced)
  {
    id: 'rob-10',
    slug: 'python-robotics-micropython',
    tier: 'advanced',
    order: 10,
    titleUz: '10. Python va MicroPython bilan Robototexnika',
    titleEn: 'Python Robotics & MicroPython on Microcontrollers',
    durationMinutes: 50,
    xpReward: 120,
    objective: 'MicroPython orqali mikrokontrollerlarni C++ siz, to\'g\'ridan-to\'g\'ri Python tilida dasturlash, REPL konsoli va obyektga yo\'naltirilgan robot dasturi.',
    simpleExplanation: 'Siz C++ ni qiyin deb hisoblaysizmi? Yangilik: endi robotlarni dunyodagi eng ommabop til — Python da dasturlash mumkin! MicroPython — bu ESP32 yoki Raspberry Pi Pico mikrokontrollerlari ichida to\'g\'ridan-to\'g\'ri ishlaydigan yengil Python talqini. Kodni kompilyatsiya qilmasdan darhol yuklab sinash mumkin.',
    visualIllustration: {
      title: 'MicroPython REPL va Pin Boshqaruvi',
      description: 'from machine import Pin, PWM buyrug\'i orqali toza va o\'qilishi oson Python kodi.',
      asciiDiagram: `
     [ DASTURCHI ] ----( Python Script / main.py )----> [ ESP32 / PICO ]
                                                             |
                                                             v
                                                    [ MicroPython VM ]
                                                             |
                                      +----------------------+----------------------+
                                      |                                             |
                                [ Pin(2, OUT) ]                               [ PWM(Pin(4)) ]
                                  (LED / Relay)                                (Motor / Servo)
      `,
      componentsList: [
        'ESP32 yoki Raspberry Pi Pico',
        'MicroPython proshivkasi yuklangan plata',
        'Thonny Python IDE dasturi',
        'LED va motor drayver'
      ],
      connections: [
        { from: 'Pin 2', to: 'LED Anod', note: 'MicroPython orqali boshqaruv' }
      ]
    },
    practicalActivity: {
      task: 'Python da Robot klasi yaratib, robotni obyektga yo\'naltirilgan tarzda boshqarish.',
      steps: [
        'Thonny IDE orqali ESP32 ga MicroPython yuklang.',
        'class Robot: yaratib, ichiga forward(), backward(), stop() metodlarini yozing.',
        'bot = Robot() qilib, bot.forward(speed=80) buyrug\'i bilan boshqaring.'
      ],
      expectedOutcome: 'Robot C++ siz, to\'liq toza Python kodi bilan harakatlanadi.',
      challengeTask: 'Python time.ticks_ms() yordamida delay siz asinxron miltillash va datchik o\'qishni amalga oshiring.'
    },
    codeSnippet: {
      language: 'python',
      code: `from machine import Pin, PWM
import time

class SmartRobot:
    def __init__(self, in1_pin, in2_pin):
        self.in1 = Pin(in1_pin, Pin.OUT)
        self.in2 = Pin(in2_pin, Pin.OUT)

    def forward(self):
        self.in1.value(1)
        self.in2.value(0)
        print("Robot oldinga harakatlanmoqda...")

    def stop(self):
        self.in1.value(0)
        self.in2.value(0)
        print("Robot to'xtadi.")

# Robot obyektini yaratish
robot = SmartRobot(in1_pin=16, in2_pin=17)

# Harakat sinovi
robot.forward()
time.sleep(2)
robot.stop()
`,
      lineExplanations: [
        { lines: 'from machine import Pin, PWM', explanation: 'MicroPython ning apparat pinlarini boshqaruvchi standart kutubxonasi.' },
        { lines: 'class SmartRobot:', explanation: 'Obyektga yo\'naltirilgan (OOP) yondashuv orqali robot apparaturasini qulay abstraksiyaga aylantiradi.' }
      ]
    },
    knowledgeCheck: [
      {
        question: 'MicroPython ning an\'anaviy C++ ga nisbatan eng katta ustunligi nimada?',
        options: [
          'Kodni kompilyatsiya qilmasdan REPL orqali bir zumda tekshirish va o\'rganishga juda oson sintaksis',
          'U C++ dan 100 baravar tezroq ishlaydi',
          'Unga elektr toki kerak emas',
          'U faqat qimmatbaho kompyuterlarda ishlaydi'
        ],
        correctIndex: 0,
        explanation: 'Python o\'zining soddaligi va interaktiv REPL muhiti tufayli prototiplarni yaratishni keskin tezlashtiradi.'
      }
    ]
  }
];
