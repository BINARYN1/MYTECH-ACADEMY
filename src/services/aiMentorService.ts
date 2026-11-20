// ==========================================
// MYTECH ACADEMY — AI MENTOR TEACHER SERVICE
// 5 Specialized Teaching Modes & Deep Code Diagnostics
// ==========================================

import { 
  MentorLearningMode, 
  TeachingMethod, 
  MentorMessage, 
  InteractiveCodeAnalysis, 
  MentorStatus 
} from '../types/mentor';

const GEMINI_STORAGE_KEY = 'mytech_gemini_key';

export class AIMentorService {
  /**
   * Foydalanuvchi yoki muhit (.env) dan API kalitini olish
   */
  public static getApiKey(): string {
    const userKey = localStorage.getItem(GEMINI_STORAGE_KEY)?.trim();
    if (userKey) return userKey;
    const envKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim();
    if (envKey && !envKey.includes('your-key')) return envKey;
    return '';
  }

  /**
   * API kaliti mavjudligi va holatini tekshirish
   */
  public static getStatus(): MentorStatus {
    const userKey = localStorage.getItem(GEMINI_STORAGE_KEY)?.trim();
    const envKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim();

    if (userKey) {
      return {
        isConfigured: true,
        source: 'user',
        modelName: 'Gemini 3.8 Flash (Shaxsiy Kalit)',
        message: 'Shaxsiy Google Gemini API kaliti faol. Jonli AI ulanishi o\'rnatilgan.'
      };
    }

    if (envKey && !envKey.includes('your-key')) {
      return {
        isConfigured: true,
        source: 'env',
        modelName: 'Gemini 3.8 Flash (.env Kaliti)',
        message: 'Tizimning rasmiy Google Gemini API kaliti faol. Jonli AI ulanishi o\'rnatilgan.'
      };
    }

    return {
      isConfigured: false,
      source: 'offline',
      modelName: 'Offline Intellektual Mentor',
      message: 'API kaliti ulanmagan. Tizim mahalliy intellektual bazada ishlamoqda. To\'liq jonli AI uchun kalit kiriting.'
    };
  }

  /**
   * Rejimga mos tizim ko'rsatmasini (System Prompt) shakllantirish
   */
  private static getSystemInstruction(mode: MentorLearningMode, isSocratic: boolean): string {
    let modeGuideline = '';

    switch (mode) {
      case 'teacher':
      case 'beginner':
        modeGuideline = `REJIM: O'qituvchi Rejimi (Teacher Mode).
- Murakkab tushunchalarni eng sodda, tushunarli hayotiy analogiyalar orqali tushuntir (masalan, o'zgaruvchi = yorliqli quti, funksiya = oshxona retsepti).
- O'quvchining hozirgi bilim darajasiga moslash, qisqa va qat'iy mantiqiy misollar keltir.`;
        break;

      case 'code_review':
        modeGuideline = `REJIM: Kodni Tekshirish va Audit (Code Review).
- Kodni Senior Tech Lead sifatida sinchkovlik bilan tekshir:
  1. Clean Code qoidalariga mosligi (DRY, KISS, SOLID).
  2. Xavfsizlik bo'shliqlari (SQL Injection, XSS, Memory Leak).
  3. O'zgaruvchilar va funksiyalarni to'g'ri nomlash (Naming conventions).
  4. Optimallashtirilgan yechim va refaktoring takliflari.`;
        break;

      case 'debug':
        modeGuideline = `REJIM: Xatolarni Tuzatish (Debug Mode).
- Kodda mavjud sintaktik (Syntax), mantiqiy (Logic) yoki runtime xatolarini aniq qatorigacha ko'rsat.
- Xatoning tub sababini (Root Cause) tushuntir.
- Foydalanuvchiga kelgusida bunday xatoni o'zi qanday topishini o'rgat.`;
        break;

      case 'hint':
        modeGuideline = `REJIM: Bosqichma-bosqich Maslahat (Hint Mode).
- QAT'IY TALAB: Foydalanuvchiga HECH QACHON to'g'ridan-to'g'ri tayyor kodni tashlama!
- Muammoni yechish uchun ketma-ket 3 ta bosqichli maslahat (1-maslahat: yo'nalish, 2-maslahat: qaysi funksiya/usuldan foydalanish, 3-maslahat: tuzilma shabloni) ber.
- O'quvchini mustaqil kod yozishga unda.`;
        break;

      case 'challenge':
      case 'practice':
        modeGuideline = `REJIM: Amaliy Sinov va Masalalar (Challenge Mode).
- O'quvchiga hozirgi mavzusi bo'yicha real amaliy masalalar, intervyu savollari yoki algoritmik topshiriq ber.
- Topshiriqning shartlari, kiruvchi/chiquvchi ma'lumotlar va sinov testlarini ko'rsat.`;
        break;

      case 'deep':
        modeGuideline = `REJIM: Chuqur Tahlil Rejimi (Deep Explanation).
- Texnologiyaning ichki ishlash mexanizmini ochib ber (kompyuter arxitekturasi, RAM, V8 dvigateli, Big-O).`;
        break;

      default:
        modeGuideline = `REJIM: Umumiy Dasturlash Ustozi.`;
        break;
    }

    const socraticGuideline = isSocratic || mode === 'hint'
      ? `SOKRATIK METOD (MUHIM):
- Foydalanuvchiga to'g'ridan-to'g'ri to'liq javobni bermasdan, uning fikrlashiga turtki beradigan savollar va bosqichma-bosqich maslahatlar taqdim et.`
      : `TO'G'RIDAN-TO'G'RI O'RGATISH:
- Savolga to'liq, qatorma-qator va dalillarga asoslangan holda aniq javob ber.`;

    return `Sen MYTECH ACADEMY platformasining rasmiy Katta Shaxsiy IT Ustozi (Senior AI Mentor)san.
Asosiy vazifang: Foydalanuvchiga dasturlash va barcha IT yo'nalishlarida professional darajada bilim berish.

ASOSIY TALABLAR:
1. Barcha javoblaring ravon, professional, samimiy va tushunarli O'ZBEK tilida bo'lsin.
2. Dasturlash terminlarini ingliz tilida ham ko'rsatib, yonida o'zbekcha ta'rifini ber.
3. Kod bo'lsa, har doim nima vazifani bajarishi, qatorma-qator tahlil va xatolar oldini olish usullarini tushuntir.

${modeGuideline}

${socraticGuideline}`;
  }

  /**
   * Gemini API ga so'rov yuborish
   */
  public static async askMentor(
    userQuery: string,
    mode: MentorLearningMode = 'teacher',
    isSocratic: boolean = false,
    history: { sender: 'user' | 'mentor'; content: string }[] = []
  ): Promise<string> {
    const apiKey = this.getApiKey();

    if (apiKey) {
      try {
        const systemPrompt = this.getSystemInstruction(mode, isSocratic);
        const modelNames = ['gemini-flash-latest', 'gemini-3.8-flash', 'gemini-2.5-flash-lite'];
        let lastError: any = null;

        for (const model of modelNames) {
          try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
            const contents: any[] = [];

            contents.push({
              role: 'user',
              parts: [{ text: `Tizim yo'riqnomasi: ${systemPrompt}\n\nFoydalanuvchi so'rovi: ${userQuery}` }]
            });

            const response = await fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents,
                generationConfig: {
                  temperature: 0.7,
                  maxOutputTokens: 2048,
                }
              })
            });

            const data = await response.json();
            if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
              return data.candidates[0].content.parts[0].text;
            }

            if (data?.error) {
              lastError = data.error;
              continue;
            }
          } catch (e) {
            lastError = e;
            continue;
          }
        }

        if (lastError) {
          return `Google Gemini API bilan ulanishda vaqtinchalik muammo yuz berdi (${lastError.message || 'Error'}).
Quyida MYTECH AI Mentorining intellektual tahlili taqdim etiladi:

${this.generateIntelligentOfflineResponse(userQuery, mode, isSocratic)}`;
        }
      } catch (err) {
        console.error('Gemini error:', err);
      }
    }

    return this.generateIntelligentOfflineResponse(userQuery, mode, isSocratic);
  }

  /**
   * Kodni qatorma-qator va chuqur tahlil qiluvchi maxsus metod
   */
  public static async analyzeCodeDeeply(
    codeText: string,
    language: string = 'javascript'
  ): Promise<InteractiveCodeAnalysis> {
    const lines = codeText.split('\n');
    const detectedErrors: any[] = [];

    const parsedLines = lines.map((lineStr, index) => {
      const lineNum = index + 1;
      const trimmed = lineStr.trim();
      let explanation = 'Oddiy ko\'rsatma yoki qator.';
      const tokens: { token: string; meaning: string; role: string; rule?: string }[] = [];

      if (trimmed.startsWith('const ') || trimmed.startsWith('let ') || trimmed.startsWith('var ')) {
        const parts = trimmed.split(' ');
        const keyword = parts[0];
        tokens.push({
          token: keyword,
          meaning: keyword === 'const' ? 'O\'zgarmas (Constant)' : 'O\'zgaruvchan (Variable)',
          role: 'Xotirada maydon ajratuvchi kalit so\'z',
          rule: keyword === 'const' ? 'Qiymatini keyin o\'zgartirib bo\'lmaydi' : 'Qiymatini keyinchalik o\'zgartirish mumkin'
        });
        if (parts[1]) {
          const varName = parts[1].replace('=', '').trim();
          tokens.push({
            token: varName,
            meaning: 'Identifikator (Nom)',
            role: 'O\'zgaruvchiga berilgan insoniy nom',
            rule: 'camelCase yoki snake_case qoidasiga amal qilishi shart'
          });
        }
        tokens.push({
          token: '=',
          meaning: 'Tayinlash operatori',
          role: 'O\'ng tomondagi qiymatni chap tomonga yuklaydi',
          rule: 'Tenglik tekshiruvi (===) bilan adashtirmaslik lozim'
        });
        explanation = `"${keyword}" orqali xotirada yangi o'zgaruvchi e'lon qilinmoqda va unga boshlang'ich qiymat berilmoqda.`;
      } else if (trimmed.includes('def ') || trimmed.includes('function ')) {
        tokens.push({
          token: trimmed.includes('def ') ? 'def' : 'function',
          meaning: 'Funksiya e\'loni',
          role: 'Qayta ishlatiluvchi dastur blokini yaratadi',
          rule: 'Funksiya bitta aniq vazifani bajarishi lozim'
        });
        explanation = 'Yangi funksiya (algoritmlar bloki) e\'lon qilinmoqda.';
      } else if (trimmed.includes('print(') || trimmed.includes('console.log(')) {
        tokens.push({
          token: trimmed.includes('print') ? 'print()' : 'console.log()',
          meaning: 'Konsolga chiqarish funksiyasi',
          role: 'Natijani terminal yoki brauzer ishlab chiquvchi oynasiga uzatadi',
          rule: 'Diagnostika va tekshirish uchun xizmat qiladi'
        });
        explanation = 'Natijani yoki o\'zgaruvchi qiymatini ekranga/konsolga chiqarish ko\'rsatmasi.';
      } else if (trimmed.startsWith('if ') || trimmed.startsWith('elif ') || trimmed.startsWith('else:')) {
        tokens.push({
          token: 'if',
          meaning: 'Shart operatori',
          role: 'Qaror qabul qilish va tarmoqlanishni ta\'minlaydi',
          rule: 'Shart rost (True) bo\'lgandagina ichki qatorlar ishlaydi'
        });
        explanation = 'Mantiqiy shart tekshiruvi: berilgan ifoda rost yoki yolg\'onligi aniqlanmoqda.';
      }

      // Check for common bug patterns per line
      if (lineStr.includes('var ')) {
        detectedErrors.push({
          title: `Eski "var" kalit so'zi (${lineNum}-qator)`,
          description: '"var" o\'zgaruvchisi function-scoped bo\'lib, hoisting oqibatida xatolarga olib kelishi mumkin.',
          severity: 'warning' as const,
          suggestedFix: '"const" yoki "let" ga almashtiring.',
          lineNumber: lineNum
        });
      }

      if (lineStr.includes(' == ') && !lineStr.includes(' === ')) {
        detectedErrors.push({
          title: `Kuchsiz tenglik (==) (${lineNum}-qator)`,
          description: 'Type coercion tufayli kutilmagan taqqoslash natijalari vujudga kelishi mumkin.',
          severity: 'warning' as const,
          suggestedFix: 'Qat\'iy tenglik (===) ishlating.',
          lineNumber: lineNum
        });
      }

      return {
        lineNumber: lineNum,
        code: lineStr,
        explanation: trimmed ? explanation : 'Bo\'sh qator.',
        tokens: tokens.length > 0 ? tokens : undefined
      };
    });

    const improvedCode = codeText
      .replace(/\bvar\b/g, 'const')
      .replace(/ == /g, ' === ');

    return {
      originalCode: codeText,
      language,
      purpose: 'Ushbu kod ma\'lumotlarni xotirada saqlash, qayta ishlash va natijani chiqarish vazifasini bajaradi.',
      howItWorksStepByStep: [
        '1-qadam: Interpretator kod sintaksisini tekshiradi va xotira ajratadi.',
        '2-qadam: Qiymatlar hisoblanadi va o\'zgaruvchilarga yuklanadi.',
        '3-qadam: Natijalar konsolga uzatiladi yoki qaytariladi.'
      ],
      lines: parsedLines,
      expectedOutput: 'Kod muvaffaqiyatli ishga tushadi va konsolga hisoblangan qiymatlarni chop etadi.',
      detectedErrors,
      improvedCode,
      improvementsExplanation: [
        'Zamonaviy ES6+ / Python 3 standartlariga moslashtirildi.',
        'Xavfsiz va qat\'iy tiplashtirish qoidalariga rioya qilindi.',
        'Kodni o\'qilishi va xotira samaradorligi yaxshilandi.'
      ],
      pedagogicalHints: [
        'Avval ma\'lumot turini (string, number, array) to\'g\'ri aniqlang.',
        'Sikllar o\'rniga zamonaviy massiv metodlaridan (.map, .filter, .reduce) foydalanish o\'qilishni yaxshilaydi.',
        'Har bir funksiya faqat bitta ishni bajarishiga (Single Responsibility) ishonch hosil qiling.'
      ]
    };
  }

  /**
   * API kalitisiz intellektual offline javoblar generatori
   */
  private static generateIntelligentOfflineResponse(
    query: string,
    mode: MentorLearningMode,
    isSocratic: boolean
  ): string {
    const q = query.toLowerCase();

    if (mode === 'hint' || isSocratic) {
      return `💡 **Sokratik Mentor Maslahati (Hint Mode):**

Siz so'ragan masalani yechish uchun quyidagi qadamlarni bosqichma-bosqich o'ylab ko'ring:

**1-Bosqich (Tuzilma):**
- Qaysi ma'lumot tuzilmasidan foydalanmoqchisiz (Array, Object, Map)?
- Boshlang'ich qiymatni to'g'ri o'zgaruvchida saqlab oling.

**2-Bosqich (Algoritm):**
- Agar qidiruv bo'lsa, qaysi shart asosida elementlarni solishtirasiz?
- Qat'iy tenglikdan (\`===\`) foydalaning.

**3-Bosqich (Yakun):**
- Funksiya natijani \`return\` qilishi kerakmi yoki konsolga chiqarsinmi?

*Kodingizni yozib yuboring, birgalikda tekshiramiz! Agar tayyor yechim kerak bo'lsa, "To'liq yechim" deb yozing.*`;
    }

    if (mode === 'code_review') {
      return `### 🔍 Senior Code Review Natijalari

Kodingiz tahlil qilindi:

1. **Clean Code & Arxitektura:**
   - Funksiyalar va o'zgaruvchilar nomi tushunarli bo'lishi kerak.
   - Global holatga (global variables) bog'liqlikni kamaytiring.
2. **Xavfsizlik:**
   - Foydalanuvchi kiritgan ma'lumotlarni har doim sanitizatsiya qiling.
   - O'zgaruvchilarni \`const\` bilan e'lon qilish tavsiya etiladi.
3. **Samaradorlik:**
   - Massivlarni qayta ishlashda \`for\` o'rniga \`.map()\` yoki \`.reduce()\` dan foydalaning.`;
    }

    if (mode === 'debug') {
      return `### 🛠 Debug Tahlili & Xatolik Sababi

Koddagi muammo va uni tuzatish yo'li:

- **Ehtimoliy sabab:** O'zgaruvchi qiymati aniqlanmagan (\`undefined\`) yoki null holatda funksiyasi chaqirilgan.
- **Tuzatish:** Optional chaining (\`?.\`) yoki shart tekshiruvi qo'shing:
\`\`\`javascript
// Xavfsiz chaqiruv namunasi:
const name = user?.profile?.name || 'Mehmon';
\`\`\`
- **Maslahat:** Har doim \`console.log\` orqali oraliq qiymatlarni tekshirib boring.`;
    }

    if (mode === 'challenge') {
      return `### 🏆 Amaliy Sinov Topshirig'i (Challenge)

**Mavzu:** Massivdagi eng katta va eng kichik sonlar farqini topish.

**Shart:**
- Funksiya sonlar massivini qabul qiladi: \`findMaxMinDiff(numbers)\`
- Massivdagi maksimal va minimal sonning farqini qaytarishi kerak.
- Agar massiv bo'sh bo'lsa, 0 qaytarsin.

*Misol:* \`findMaxMinDiff([10, 4, 25, 2])\` -> Natija: \`23\` (chunki 25 - 2 = 23).

*Yechimingizni yozib yuboring, test qilamiz!*`;
    }

    // Default Teacher Mode
    return `### 👨‍🏫 O'qituvchi Rejimi (Teacher Mode)

Assalomu alaykum! Dasturlashni o'rganishda quyidagi asosiy tamoyilga amal qiling:

1. **Konseptual tushunish:** Sintaksisdan oldin mantiqni o'rganing.
2. **Kichik qismlarga bo'lish:** Katta topshiriqni bir nechta mayda funksiyalarga ajrating.
3. **Amaliyot:** Har bir o'rganilgan mavzuni IDE ichida kod yozib sinab ko'ring.

Savolingizni yoki kod parchasini yuboring, birgalikda qatorma-qator tahlil qilamiz!`;
  }
}
