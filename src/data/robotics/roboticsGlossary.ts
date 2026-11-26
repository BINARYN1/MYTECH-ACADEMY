export interface GlossaryTerm {
  id: string;
  term: string;
  category: 'electronics' | 'microcontrollers' | 'sensors' | 'actuators' | 'communication' | 'algorithms';
  definitionUz: string;
  explanation: string;
  example: string;
  pinoutOrSpec?: string;
}

export const ROBOTICS_GLOSSARY: GlossaryTerm[] = [
  // Electronics
  {
    id: 'g-vcc',
    term: 'VCC / 5V / 3.3V',
    category: 'electronics',
    definitionUz: 'Elektr ta\'minotining musbat qutbi (Positive Power Supply).',
    explanation: 'Mikrokontrollerlar va sensorlarni quvvat bilan ta\'minlash uchun ishlatiladi. Arduino odatda 5V, ESP32 esa 3.3V mantiqiy kuchlanishda ishlaydi.',
    example: 'Sensorni ulashda VCC pini Arduino 5V piniga ulanadi.',
    pinoutOrSpec: 'Voltaj: 3.3V yoki 5.0V DC'
  },
  {
    id: 'g-gnd',
    term: 'GND (Ground)',
    category: 'electronics',
    definitionUz: 'Elektr zanjirining umumiy noli yoki manfiy qutbi (0V Reference).',
    explanation: 'Barcha sensorlar, motor drayverlar va platadagi elektr toki manbaga qaytishi uchun yagona umumiy yer (Common Ground) bo\'lishi shart.',
    example: 'Batareya manfiy qutbi va Arduino GND o\'zaro bog\'lanishi zarur.',
    pinoutOrSpec: '0V (Potentsiallar farqi noli)'
  },
  {
    id: 'g-resistor',
    term: 'Rezistor (Resistor)',
    category: 'electronics',
    definitionUz: 'Elektr tokining oqishiga qarshilik ko\'rsatuvchi passiv element.',
    explanation: 'Tok kuchini cheklash va nozik mikrosxemalarni (masalan, LED diodlarni) ortiqcha tokdan kuyib ketishidan himoya qilish uchun qo\'llaniladi.',
    example: 'Qizil LED uchun 220 Ohm (Ω) qarshilik optimal hisoblanadi.',
    pinoutOrSpec: 'Ohm (Ω), kΩ, MΩ'
  },
  {
    id: 'g-breadboard',
    term: 'Maket Platasi (Breadboard)',
    category: 'electronics',
    definitionUz: 'Kavsharlashsiz (solderless) elektron zanjirlarni tezkor yig\'ish uchun plata.',
    explanation: 'Ichki metall qisqichlar orqali simlar va oyoqchalarni bir-biriga ulaydi. Gorizontal qatorlar quvvat (rail), vertikal qatorlar esa signal chiziqlaridir.',
    example: 'Sensor va rezistorlarni sinov tariqasida yig\'ishda ishlatiladi.',
    pinoutOrSpec: '400 yoki 830 teshikli standart'
  },

  // Microcontrollers
  {
    id: 'g-atmega328p',
    term: 'ATmega328P (Arduino Uno)',
    category: 'microcontrollers',
    definitionUz: '8-bitli AVR mikrochipli mashhur ta\'limiy mikrokontroller.',
    explanation: '16 MHz chastota, 32 KB flesh xotira, 14 ta raqamli (shundan 6 tasi PWM) va 6 ta analog kirish pinlariga ega.',
    example: 'Boshlang\'ich robototexnika loyihalari va robot harakatini boshqarish.',
    pinoutOrSpec: 'Clock: 16MHz | RAM: 2KB | Flash: 32KB'
  },
  {
    id: 'g-esp32',
    term: 'ESP32 (Espressif)',
    category: 'microcontrollers',
    definitionUz: 'Wi-Fi va Bluetooth (BLE) o\'rnatilgan yuqori tezlikdagi 32-bitli SoC chip.',
    explanation: 'Ikkita yadroli 240 MHz protsessor, IoT (Internet of Things), bulutli boshqaruv va telemetriya uchun standart vosita.',
    example: 'Robotni Wi-Fi orqali smartfondan masofadan boshqarish.',
    pinoutOrSpec: 'Dual-core 240MHz | Wi-Fi 802.11 b/g/n | Bluetooth 4.2'
  },
  {
    id: 'g-pwm',
    term: 'PWM (Pulse Width Modulation)',
    category: 'microcontrollers',
    definitionUz: 'Impuls kengligi modulyatsiyasi — raqamli signal yordamida analog kuchlanishni imitatsiya qilish.',
    explanation: 'Signalning yoqiq (HIGH) va o\'chiq (LOW) bo\'lish vaqti nisbatini (Duty Cycle) o\'zgartirish orqali motor tezligini yoki LED yorqinligini boshqaradi.',
    example: 'analogWrite(motorPin, 180); // 0-255 oralig\'ida tezlik berish',
    pinoutOrSpec: 'Arduino pinlar: ~3, ~5, ~6, ~9, ~10, ~11'
  },

  // Sensors
  {
    id: 'g-ultrasonic',
    term: 'HC-SR04 Ultratovush Sensori',
    category: 'sensors',
    definitionUz: 'Tovush to\'lqinlari orqali masofani kontaktsiz o\'lchovchi datchik.',
    explanation: 'Trig pini 40 kHz chastotada tovush yuboradi, to\'siqqa urilib qaytgan aks-sado Echo piniga kelguncha o\'tgan vaqt hisoblanadi: Masofa = (Vaqt * 0.0343) / 2.',
    example: 'To\'siqlardan qochuvchi robotlar (Obstacle Avoidance Car).',
    pinoutOrSpec: 'VCC, GND, Trig, Echo | Masofa: 2cm - 400cm'
  },
  {
    id: 'g-ir-sensor',
    term: 'IK Chiziq Datchigi (TCRT5000 / IR)',
    category: 'sensors',
    definitionUz: 'Infraqizil nur tarqatuvchi va qaytgan nurni tutuvchi fototranzistor.',
    explanation: 'Oq sirt infraqizil nurni qaytaradi (LOW), qora sirt esa nurni yutadi (HIGH). Chiziq bo\'ylab harakatlanuvchi robotlarning asosiy ko\'zi.',
    example: 'Line Follower robotida oq maydondagi qora yo\'lni aniqlash.',
    pinoutOrSpec: 'VCC, GND, DO (Digital Out), AO (Analog Out)'
  },
  {
    id: 'g-imu',
    term: 'MPU6050 (Akselerometr & Giroskop)',
    category: 'sensors',
    definitionUz: '6 o\'qli fazoviy harakat va egilish burchagini o\'lchovchi sensor.',
    explanation: 'X, Y, Z o\'qlari bo\'yicha tezlanish va burchak tezligini I2C protokoli orqali uzatadi. O\'z-o\'zini muvozanatlovchi (Self-balancing) robotlarda qo\'llaniladi.',
    example: 'Ikki g\'ildirakli balanslovchi robot va dronlar.',
    pinoutOrSpec: 'Protokol: I2C (SDA, SCL) | VCC, GND'
  },

  // Actuators
  {
    id: 'g-servo',
    term: 'Servo Motor (SG90 / MG995)',
    category: 'actuators',
    definitionUz: 'Aniq burchakka (0° dan 180° gacha) burilish xususiyatiga ega reduktorli dvigatel.',
    explanation: 'Ichida DC motor, reduktor, potentsiometr va boshqaruv platasi mavjud. PWM signali orqali aniq burchakka buriladi.',
    example: 'Manipulyator robot qo\'llarining bo\'g\'inlari va panjasi (gripper).',
    pinoutOrSpec: 'Qo\'ng\'ir (GND), Qizil (5V), To\'q sariq (Signal/PWM)'
  },
  {
    id: 'g-l298n',
    term: 'L298N Motor Drayveri (H-Bridge)',
    category: 'actuators',
    definitionUz: 'Ikki dona doimiy tok (DC) motorining aylanish yo\'nalishi va tezligini boshqaruvchi drayver.',
    explanation: 'Mikrokontroller pinlari motorlar uchun yetarli tok (amper) bera olmaydi. L298N tashqi batareyadan (7-12V) tok olib, motorlarni xavfsiz boshqaradi.',
    example: '4 g\'ildirakli robot aravachani oldinga, orqaga va burilishga boshqarish.',
    pinoutOrSpec: 'OUT1, OUT2, OUT3, OUT4, IN1-IN4, ENA, ENB, 12V, GND, 5V'
  },

  // Communication & Protocols
  {
    id: 'g-i2c',
    term: 'I2C (Inter-Integrated Circuit)',
    category: 'communication',
    definitionUz: 'Faqat 2 ta sim orqali 127 tagacha qurilmani bog\'lovchi ketma-ket aloqa shinas.',
    explanation: 'SDA (Serial Data) va SCL (Serial Clock) simlari orqali OLED displey, MPU6050 va boshqa sensorlar bitta pinlar to\'plamiga parallel ulanadi.',
    example: 'Arduino A4 (SDA) va A5 (SCL) pinlariga OLED ekran ulash.',
    pinoutOrSpec: 'SDA, SCL (Pull-up rezistorlar bilan)'
  },
  {
    id: 'g-uart',
    term: 'UART / Serial (TX / RX)',
    category: 'communication',
    definitionUz: 'Asinxron ketma-ket aloqa protokoli (Transmitter / Receiver).',
    explanation: 'Bir qurilmaning uzatuvchi pini (TX) ikkinchi qurilmaning qabul qiluvchi piniga (RX) ulanadi. Kompyuter bilan Serial Monitor orqali muloqot qilishda ishlatiladi.',
    example: 'Serial.println("Masofa: " + String(dist));',
    pinoutOrSpec: 'Baud Rate: 9600, 115200'
  },

  // Algorithms
  {
    id: 'g-pid',
    term: 'PID Regulyator (Proportional-Integral-Derivative)',
    category: 'algorithms',
    definitionUz: 'Tizim xatoligini hisoblab, boshqaruv signalini avtomatik to\'g\'rilovchi qayta aloqa algoritmi.',
    explanation: 'Robot chiziqdan qanchalik og\'ishganini o\'lchaydi (P), yig\'ilgan xatoni tuzatadi (I) va kelajakdagi og\'ish tezligini so\'ndiradi (D).',
    example: 'Yuqori tezlikdagi professional chiziq bo\'ylab yuguruvchi robotlar.',
    pinoutOrSpec: 'Output = Kp*e + Ki*∫e dt + Kd*(de/dt)'
  },
  {
    id: 'g-fsm',
    term: 'FSM (Finite State Machine / Chekli Avtomat)',
    category: 'algorithms',
    definitionUz: 'Robotning xatti-harakatlarini aniq holatlarga (States) ajratuvchi dasturiy arxitektura.',
    explanation: 'Robot bir vaqtning o\'zida faqat bitta holatda bo\'ladi: FORWARD, OBSTACLE_DETECTED, TURNING_LEFT, STOPPED. Holat o\'zgarishi sensor ko\'rsatkichiga bog\'liq.',
    example: 'To\'siqdan qochuvchi robotning to\'qnashuvdan keyin burilish algoritmi.',
    pinoutOrSpec: 'enum RobotState { IDLE, RUN, AVOID };'
  }
];
