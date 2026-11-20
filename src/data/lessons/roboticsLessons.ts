import { Lesson } from '../../types';

export const roboticsLessons: Lesson[] = [
  {
    id: 'rob-beg-01',
    title: 'Robototexnika va Mikrokontrollerlar Asoslari (Arduino & C++)',
    slug: 'robotics-arduino-cpp-basics',
    durationMinutes: 30,
    level: 'Beginner',
    summary: 'Mikrokontroller qanday ishlaydi, Arduino IDE, C++ sintaksisi, raqamli kirish/chiqish (Digital I/O) va elektr xavfsizlik qoidalari.',
    theoryMarkdown: `
### 1. Mikrokontroller nima va u kompyuterdan nimasi bilan farq qiladi?

Oddiy kompyuter (PC, noutbuk) ko'p vazifali operatsion tizim (Windows, Linux) bilan ishlaydi.
**Mikrokontroller (masalan, ATmega328P / ESP32)** esa bitta chipga joylangan kichik kompyuter bo'lib, faqat bitta aniq dasturni xotirasiga oladi va to'xtovsiz siklda takrorlaydi. U sensorlar, motorlar va relalarni boshqarish uchun ideal.

### 2. XAVFSIZLIK QOIDALARI (MUHIM!):
Robototexnika va elektronika bilan ishlashda qat'iy xavfsizlik me'yorlariga rioya qilish shart:
1. **Qisqa tutashuvdan (Short Circuit) ehtiyot bo'ling:** Elektr manbai (5V/VCC) va erni (GND) to'g'ridan-to'g'ri hech qanday iste'molchisiz ulamang.
2. **Qarshilik (Rezistor):** Yorug'lik diodlarini (LED) har doim kamida 220 Ohm qarshilik orqali ulang, aks holda diod yoki mikrokontroller pinlari kuyib ketadi.
3. **Statik elektr (ESD):** Sezgir mikrosxemalarga (ESP32, Raspberry Pi) qo'l tekkizishdan oldin antistatik braslet taqing yoki yerdan quvvatlangan metall yuzaga teging.
4. **Quvvatni o'chirish:** Sxemaga har qanday yangi sim yoki modul ulayotganda USB/Batareyani uzib qo'ying!

### 3. Arduino dasturining asosiy arxitekturasi:
Arduino dasturi (Sketch) C++ tilida yoziladi va 2 ta majburiy funksiyadan iborat:
\`\`\`cpp
// 1. setup() - Plataga tok berilganda faqat 1 marta ishga tushadi
void setup() {
  pinMode(13, OUTPUT); // 13-pinni chiquvchi (signal beruvchi) rejimga sozlash
  Serial.begin(9600);  // Kompyuter bilan ma'lumot almashish tezligi (Baud rate)
}

// 2. loop() - setup() dan so'ng cheksiz siklda to'xtovsiz aylanadi
void loop() {
  digitalWrite(13, HIGH); // 5V berish (LED yonadi)
  delay(1000);            // 1000 millisoniya (1 soniya) kutish
  digitalWrite(13, LOW);  // 0V berish (LED o'chadi)
  delay(1000);            // 1 soniya kutish
}
\`\`\`
`,
    codeSnippet: {
      language: 'cpp',
      code: `const int LED_PIN = 13;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(500);
  digitalWrite(LED_PIN, LOW);
  delay(500);
}`,
      explanation: 'Dunyodagi eng birinchi robototexnika dasturi: Blink (chiroqni miltillatish).'
    },
    exercise: {
      id: 'ex-rob-01',
      title: 'LED Miltillash Vaqtini Sozlash',
      type: 'python',
      instruction: 'delay(500) funksiyasida soniya hisobida qancha vaqt kutish sodir bo\'ladi? (delay millisoniyalarda beriladi)',
      initialCode: `# Millisoniyani soniyaga aylantiring (500 ms)
seconds = 0.0
print(f"Kutish vaqti: {seconds} soniya")`,
      solutionCode: `seconds = 0.5
print(f"Kutish vaqti: {seconds} soniya")`,
      hint: '1000 millisoniya = 1 soniya. Demak 500 ms = 0.5 soniya.'
    },
    quiz: [
      {
        id: 'q-rob-01-1',
        question: 'Arduino dagi loop() funksiyasi qachon ishga tushadi va necha marta takrorlanadi?',
        options: ['Faqat bir marta ishlaydi', 'setup() dan keyin cheksiz davriy siklda aylanadi', 'Faqat xatolik berganda ishlaydi', 'Hech qachon'],
        correctIndex: 1,
        explanation: 'loop() funksiyasi plata o\'chirilmaguncha to\'xtovsiz ravishda takroran ishlaydi.'
      },
      {
        id: 'q-rob-01-2',
        question: 'LED (yorug\'lik diodi) ga nega 220 Ohm qarshilik (rezistor) qo\'yilishi shart?',
        options: ['Yorug\'lik rangini o\'zgartirish uchun', 'Tok kuchini cheklab diod va pinni kuyishdan asrash uchun', 'Tokni ko\'paytirish uchun', 'Hech qanday keragi yo\'q'],
        correctIndex: 1,
        explanation: 'Rezistor tok kuchini cheklab, ortiqcha oqim sababli diod va kontrollerning 5V chiqishini kuydirib yubormaslik uchun ulanadi.'
      }
    ],
    criteriaToProceed: [
      'Arduino setup() va loop() siklini to\'liq tushunish',
      'Elektronika xavfsizlik qoidalariga rioya qilish majburiyatini bilish'
    ],
    resources: [
      {
        title: 'Arduino Rasmiy Hujjatlari va Reference',
        url: 'https://docs.arduino.cc/',
        type: 'doc',
        description: 'Barcha rasmiy Arduino platallari, pinout sxemalari va kod kutubxonalari'
      },
      {
        title: 'Wokwi: Online Arduino & ESP32 Simulator',
        url: 'https://wokwi.com/',
        type: 'tutorial',
        description: 'Brauzerda haqiqiy mikrokontroller va sensorlarni tekinga simulyatsiya qilish'
      }
    ]
  },
  {
    id: 'rob-int-01',
    title: 'Sensorlar, Servomotorlar va Ultratovush orqali Masofani O‘lchash',
    slug: 'robotics-sensors-ultrasonic-servos',
    durationMinutes: 40,
    level: 'Intermediate',
    summary: 'HC-SR04 ultratovush sensori, PWM signallari orqali servo motorni kerakli burchakka burish va to\'siqlardan qochuvchi robot algoritmi.',
    theoryMarkdown: `
### 1. Ultratovush sensori (HC-SR04) qanday ishlaydi?

Bu sensor ko'rshapalaklarning exolokatsiya prinsipiga asoslangan:
1. **Trig pin** orqali 40 kHz chastotali 8 ta ultratovush impulsi chiqariladi.
2. To'lqin obyektga urilib qaytib kelguncha ketgan vaqt **Echo pin** tomonidan qabul qilinadi.
3. Tovush havoda ~340 m/s (0.034 cm/µs) tezlikda tarqaladi. To'lqin borib kelgani uchun masofa 2 ga bo'linadi:

$$\\text{Masofa} = \\frac{\\text{Ketgan vaqt} \\times 0.034}{2}$$

### 2. Servomotor boshqaruvi:
Oddiy DC motor doimiy aylanadi, Servomotor esa berilgan aniq burchakka (masalan 0° dan 180° gacha) burilib turadi.
U PWM (Pulse Width Modulation) signallari yordamida boshqariladi.

\`\`\`cpp
#include <Servo.h>

Servo myServo;
const int TRIG_PIN = 9;
const int ECHO_PIN = 10;

void setup() {
  myServo.attach(6); // 6-pin servoga
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  Serial.begin(9600);
}

long getDistance() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  
  long duration = pulseIn(ECHO_PIN, HIGH);
  return duration * 0.034 / 2;
}

void loop() {
  long distance = getDistance();
  Serial.print("Masofa: ");
  Serial.print(distance);
  Serial.println(" sm");
  
  if (distance < 15) {
    // To'siq yaqin! Robot boshini buradi
    myServo.write(90);
  } else {
    myServo.write(0);
  }
  delay(100);
}
\`\`\`
`,
    codeSnippet: {
      language: 'cpp',
      code: `long duration = pulseIn(echoPin, HIGH);
long distanceCm = duration * 0.034 / 2;`,
      explanation: 'Ultratovush to\'lqini vaqtidan masofani santimetrda hisoblash formulasi.'
    },
    quiz: [
      {
        id: 'q-rob-02-1',
        question: 'Ultratovush sensori hisoblagan vaqt nima uchun 2 ga bo\'linadi?',
        options: ['Sensor 2 ta bo\'lgani uchun', 'Tovush signali obyektgacha borib, qaytib kelgani uchun (ikki yo\'l)', 'Matematik xatolikni tuzatish uchun', 'Chastotalar farqi uchun'],
        correctIndex: 1,
        explanation: 'Chiqarilgan signal obyektgacha boradi va yana orqaga sensorga qaytadi. Shuning uchun to\'liq masofani 2 ga bo\'lamiz.'
      }
    ],
    criteriaToProceed: [
      'Ultratovush sensoridan signal o\'qish fizikasini bilish',
      'PWM va servomotor burilish burchagini boshqara olish'
    ],
    resources: [
      {
        title: 'Instructables: Robotics & Arduino Projects',
        url: 'https://www.instructables.com/circuits/arduino/projects/',
        type: 'tutorial',
        description: 'Dunyodagi eng katta ochiq robototexnika loyihalari bazasi'
      }
    ]
  }
];
