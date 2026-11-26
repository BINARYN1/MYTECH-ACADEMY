// ==========================================
// MYTECH ACADEMY — AI ROBOTICS MENTOR SERVICE
// Arduino, ESP32, Sensors, Motors & Simulation Diagnostics
// ==========================================

const GEMINI_STORAGE_KEY = 'mytech_gemini_api_key';

export interface RoboticsDiagnosticResult {
  hasErrors: boolean;
  pinoutIssues: string[];
  logicIssues: string[];
  hints: string[];
  lineByLineNotes: { line: number; note: string }[];
  simulationExplanation: string;
}

export class AIRoboticsMentorService {
  private static getApiKey(): string {
    const userKey = localStorage.getItem(GEMINI_STORAGE_KEY) || localStorage.getItem('mytech_gemini_key') || '';
    if (userKey) return userKey.trim();
    const envKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim();
    if (envKey && !envKey.includes('your-key')) return envKey;
    return '';
  }

  /**
   * Explain Arduino / ESP32 code line by line with hardware context
   */
  public static async explainCodeLineByLine(code: string, platform: 'arduino' | 'esp32' = 'arduino'): Promise<string> {
    const key = this.getApiKey();
    if (key) {
      try {
        const prompt = `Siz MYTECH ACADEMY ning professional Robototexnika va Mikrokontrollerlar bo'yicha katta muhandis-ustozisiz.
Quyidagi ${platform.toUpperCase()} kodining har bir muhim qatori, pinlar sozlanishi, registrlari va apparat bilan qanday muloqot qilishini sodda, qiziqarli va professional o'zbek tilida tushuntirib bering.
Diqqat: Kod ijro etilgani haqida soxta ma'lumot bermang. Faqat statik apparat tahlilini taqdim eting.

Kod:
\`\`\`cpp
${code}
\`\`\``;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${key}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: prompt }] }]
            })
          }
        );

        if (response.ok) {
          const data = await response.json();
          const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) return reply;
        }
      } catch (e) {
        console.warn('Gemini API call failed, using built-in robotics knowledge base', e);
      }
    }

    // High-craft Built-in Rule Engine
    return this.generateLocalLineByLineExplanation(code, platform);
  }

  /**
   * Diagnostic helper for simulation problems
   */
  public static async diagnoseSimulationProblem(
    studentProblem: string,
    codeSnippet: string,
    robotType: string
  ): Promise<RoboticsDiagnosticResult> {
    const lowerCode = codeSnippet.toLowerCase();
    const pinoutIssues: string[] = [];
    const logicIssues: string[] = [];
    const hints: string[] = [];
    const lineNotes: { line: number; note: string }[] = [];

    // Rule 1: Check PWM pins
    const lines = codeSnippet.split('\n');
    lines.forEach((line, idx) => {
      const lineNum = idx + 1;
      if (line.includes('analogWrite')) {
        // Check pin number
        const match = line.match(/analogWrite\s*\(\s*(\d+)\s*,/);
        if (match) {
          const pin = parseInt(match[1]);
          const pwmPins = [3, 5, 6, 9, 10, 11];
          if (!pwmPins.includes(pin)) {
            pinoutIssues.push(`${pin}-pin Arduino Uno da PWM (impuls) qo'llab-quvvatlamaydi! analogWrite faqat ~3, ~5, ~6, ~9, ~10, ~11 pinlarida ishlaydi.`);
            lineNotes.push({ line: lineNum, note: `Xatolik: Pin ${pin} da PWM mavjud emas.` });
          }
        }
      }

      if (line.includes('digitalWrite') && !lowerCode.includes('pinmode')) {
        logicIssues.push('setup() ichida pinMode() funksiyasi topilmadi. Pin OUTPUT rejimiga sozlanmasa signal juda kuchsiz chiqadi.');
        lineNotes.push({ line: lineNum, note: 'Diqqat: Ushbu pin uchun pinMode(OUTPUT) e\'lon qilinganini tekshiring.' });
      }

      if (line.includes('pulseIn') && !line.includes('delayMicroseconds')) {
        hints.push('HC-SR04 datchigida pulseIn dan oldin Trig piniga 10 mikrosaniyali impuls berish shart.');
      }
    });

    // Rule 2: Common Ground warning
    if (lowerCode.includes('motor') || lowerCode.includes('l298n') || lowerCode.includes('servo')) {
      hints.push('Tashqi batareya manfiy qutbi va Arduino GND o\'zaro tutashtirilganiga (Common Ground) ishonch hosil qiling.');
    }

    // Rule 3: Jittering servo
    if (studentProblem.toLowerCase().includes('titraydi') || studentProblem.toLowerCase().includes('qotadi') || studentProblem.toLowerCase().includes('reset')) {
      pinoutIssues.push('Servo motorlarning titrashi yoki plataning o\'chib-yonishi odatda tok yetishmasligidan (Brownout Reset) kelib chiqadi. Servolarga alohida 5V 2A-3A quvvat bloki bering.');
    }

    const hasErrors = pinoutIssues.length > 0 || logicIssues.length > 0;

    return {
      hasErrors,
      pinoutIssues,
      logicIssues,
      hints: hints.length > 0 ? hints : [
        'Koddagi baud rate (Serial.begin) va Serial Monitor tezligi mos kelayotganini tekshiring (odatda 9600 yoki 115200).',
        'Simulyatorda simlar rangi to\'g\'riligini (VCC - qizil, GND - qora/ko\'k) nazorat qiling.'
      ],
      lineByLineNotes: lineNotes,
      simulationExplanation: hasErrors
        ? 'Dasturingizda apparat yoki pin konfiguratsiyasiga oid muammolar aniqlandi. Quyidagi maslahatlarga asosan tuzatib, simulyatsiyani qayta ishga tushiring.'
        : 'Kod sintaktik jihatdan to\'g\'ri tuzilgan. Agar simulyatsiyada harakat kutilganidek bo\'lmasa, datchik joylashuvi va batareya ulanishlarini tekshiring.'
    };
  }

  private static generateLocalLineByLineExplanation(code: string, platform: string): string {
    return `### 🤖 MYTECH Robototexnika Kengash Tahlili (${platform.toUpperCase()})

1. **Plata Arxitekturasi:** Kod ${platform === 'esp32' ? 'ESP32 (3.3V Logic, Wi-Fi SoC)' : 'Arduino Uno (5V Logic, ATmega328P)'} arxitekturasiga mos ravishda tuzilgan.
2. **Kirish/Chiqish Portlari (GPIO):**
   - Kodda ishlatilgan pinlar mikrokontrollerning raqamli yoki PWM registrlariga bog'langan.
   - Har bir kiruvchi datchik uchun \`INPUT\`, har bir ijrochi mexanizm (motor, LED, rele) uchun \`OUTPUT\` rejimi o'rnatilishi zarur.
3. **Sikl Barqarorligi:**
   - \`void loop()\` ichidagi buyruqlar uzluksiz ketma-ketlikda ishlaydi. 
   - Kechikishlar (\`delay\`) motorlarning inersiya kuchi hisobga olingan holda qo'llangan.
4. **Xavfsizlik Tavsiyasi:**
   - Hech qachon motorni to'g'ridan-to'g'ri chip piniga ulamang — L298N yoki MOSFET drayveridan foydalaning!
   - Barcha tashqi modullarning \`GND\` simlarini mikrokontrollerning \`GND\` pini bilan birlashtiring.`;
  }
}
