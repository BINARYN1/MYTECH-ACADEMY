// ==========================================
// MYTECH ACADEMY — UNIFIED AI TEACHER ENGINE (MYTECH BRAIN)
// Socratic Progressive Hints, Code Diagnostics & Concept Simplifier
// ==========================================

import { AIMentorService } from './aiMentorService';

export interface SocraticHint {
  level: 1 | 2 | 3;
  title: string;
  hintUz: string;
  codeSnippet?: string;
}

export interface CodeDiagnosticIssue {
  type: 'error' | 'warning' | 'hint';
  titleUz: string;
  messageUz: string;
  line?: number;
  fixSuggestionUz: string;
}

export interface TeacherDiagnosisResult {
  hasErrors: boolean;
  issues: CodeDiagnosticIssue[];
  socraticAdviceUz: string;
  encouragementUz: string;
}

export class AITeacherEngine {
  /**
   * Socratic Progressive Hint Generator
   * Generates 3 levels of hints: Direction -> Concept/Tag -> Scaffold
   */
  public static getSocraticHint(
    topic: string,
    currentCode: string,
    errorType: string,
    requestedLevel: 1 | 2 | 3 = 1
  ): SocraticHint {
    const codeLower = currentCode.toLowerCase();

    // HTML Headings & Paragraphs topic
    if (topic.includes('html') || topic.includes('terminal')) {
      if (!codeLower.includes('<h1')) {
        if (requestedLevel === 1) {
          return {
            level: 1,
            title: '1-Bosqich: Yo\'nalish Maslahati',
            hintUz: 'Sahifada eng birinchi va eng muhim element yetishmayapti. Har bir kitob yoki gazeta singari, unga bosh sarlavha kerak.'
          };
        } else if (requestedLevel === 2) {
          return {
            level: 2,
            title: '2-Bosqich: Teg Tushuntirishi',
            hintUz: 'HTML da bosh sarlavha <h1> va </h1> teglari orasiga yoziladi. Masalan: <h1>Shahar Boshqaruv Markazi</h1>'
          };
        } else {
          return {
            level: 3,
            title: '3-Bosqich: Kod Shabloni',
            hintUz: 'Quyidagi kod tuzilmasini nusxalab, ichidagi matnni o\'zgartiring:',
            codeSnippet: '<h1>Code City Terminali</h1>'
          };
        }
      }

      if (!codeLower.includes('<p')) {
        if (requestedLevel === 1) {
          return {
            level: 1,
            title: '1-Bosqich: Yo\'nalish Maslahati',
            hintUz: 'Sarlavha bor, ammo foydalanuvchiga tizim nima qilishi haqida tushuntirish beruvchi oddiy matn bloki mavjud emas.'
          };
        } else if (requestedLevel === 2) {
          return {
            level: 2,
            title: '2-Bosqich: Teg Tushuntirishi',
            hintUz: 'Xatboshi (paragraph) yaratish uchun <p> va </p> teglaridan foydalaning. Masalan: <p>Terminal faol ishlamoqda.</p>'
          };
        } else {
          return {
            level: 3,
            title: '3-Bosqich: Kod Shabloni',
            hintUz: 'Xatboshini sarlavhadan keyin joylashtiring:',
            codeSnippet: '<p>Code City tizimlarida barcha xizmatlar to\'liq quvvatda ishga tushirildi.</p>'
          };
        }
      }
    }

    // CSS Styling topic
    if (topic.includes('css') || topic.includes('neon')) {
      if (!codeLower.includes('border')) {
        if (requestedLevel === 1) {
          return {
            level: 1,
            title: '1-Bosqich: Yo\'nalish Maslahati',
            hintUz: 'Terminal oynasi atrofida aniq chegara (ramka) ko\'rinmayapti. Uni kiberpank uslubida ajratib ko\'rsatish kerak.'
          };
        } else if (requestedLevel === 2) {
          return {
            level: 2,
            title: '2-Bosqich: CSS Xususiyati',
            hintUz: 'border xususiyati 3 ta qiymat oladi: qalinlik (2px), uslub (solid) va rang (#8AB4FF). Masalan: border: 2px solid #8AB4FF;'
          };
        } else {
          return {
            level: 3,
            title: '3-Bosqich: Kod Shabloni',
            hintUz: 'Klass ichiga quyidagi qatorni qo\'shing:',
            codeSnippet: 'border: 2px solid #8AB4FF;'
          };
        }
      }
    }

    // Default generic guidance
    return {
      level: requestedLevel,
      title: `${requestedLevel}-Bosqich Maslahat`,
      hintUz: 'Kodingizni yuqoridan pastga qarab qayta ko\'zdan kechiring. Har bir ochilgan teg yopilganligini tekshiring.'
    };
  }

  /**
   * Deep Code Diagnostics Engine
   * Detects unclosed tags, syntax mistakes, empty elements
   */
  public static diagnoseCode(code: string, language: 'html' | 'css' = 'html'): TeacherDiagnosisResult {
    const issues: CodeDiagnosticIssue[] = [];

    if (!code || !code.trim()) {
      return {
        hasErrors: true,
        issues: [
          {
            type: 'error',
            titleUz: 'Bo\'sh Kod Maydoni',
            messageUz: 'Hozircha hech qanday kod kiritilmadi.',
            fixSuggestionUz: 'Topshiriq talablariga qarab teglar yozishni boshlang.'
          }
        ],
        socraticAdviceUz: 'Hech narsa yozishdan qo\'rqmang. Birinchi qadamni <h1> tegi bilan boshlang!',
        encouragementUz: 'Xatolar — bu o\'rganishning eng tez yo\'li.'
      };
    }

    if (language === 'html') {
      // 1. Check for unclosed tags
      const tags = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'ul', 'ol', 'li', 'span', 'strong', 'em'];
      for (const tag of tags) {
        const openRegex = new RegExp(`<${tag}(\\s[^>]*)?>`, 'gi');
        const closeRegex = new RegExp(`</${tag}>`, 'gi');
        const openMatches = code.match(openRegex) || [];
        const closeMatches = code.match(closeRegex) || [];

        if (openMatches.length > closeMatches.length) {
          issues.push({
            type: 'error',
            titleUz: `Yopilmagan <${tag}> Tegi`,
            messageUz: `<${tag}> tegi ochilgan, ammo unga mos </${tag}> yopiluvchi tegi topilmadi.`,
            fixSuggestionUz: `Matn tugagan joyga </${tag}> deb yozing.`
          });
        }
      }

      // 2. Check for empty tags
      const emptyTagRegex = /<([a-z0-9]+)[^>]*>\s*<\/\1>/gi;
      let match;
      while ((match = emptyTagRegex.exec(code)) !== null) {
        issues.push({
          type: 'warning',
          titleUz: `Bo'sh <${match[1]}> Tegi`,
          messageUz: `<${match[1]}> tegi ichida hech qanday matn yoki kontent yo'q.`,
          fixSuggestionUz: `Teg ochilishi va yopilishi orasiga mazmunli matn yozing.`
        });
      }
    }

    if (language === 'css') {
      // Check for missing semicolons
      const lines = code.split('\n');
      lines.forEach((line, idx) => {
        const trimmed = line.trim();
        if (trimmed.includes(':') && !trimmed.endsWith(';') && !trimmed.endsWith('{') && !trimmed.endsWith('}')) {
          issues.push({
            type: 'warning',
            titleUz: 'Tushirib Qoldirilgan Nuqta-Vergul (;)',
            messageUz: `${idx + 1}-qatorda CSS qiymati oxiriga ";" qo'yilmagan: "${trimmed}"`,
            line: idx + 1,
            fixSuggestionUz: `Qator oxiriga nuqta-vergul (;) qo'shing.`
          });
        }
      });
    }

    const hasErrors = issues.some(i => i.type === 'error');

    return {
      hasErrors,
      issues,
      socraticAdviceUz: hasErrors
        ? 'Avval qizil xatoliklarni bartaraf eting. Teglaringiz to\'liq yopilganiga ishonch hosil qiling.'
        : 'Kod sintaksisi toza! Endi vizual natijaga e\'tibor qarating.',
      encouragementUz: hasErrors
        ? 'Dasturchilikda xatolarni tuzatish (debugging) — eng asosiy super-qobiliyatdir!'
        : 'Kodingiz juda chiroyli va tartibli tuzilgan!'
    };
  }

  /**
   * Concept Simplifier
   * Explains tricky technical concepts with friendly Uzbek analogies
   */
  public static explainConceptSimply(conceptKey: string): { titleUz: string; analogyUz: string; simpleDefinitionUz: string; exampleCode: string } {
    switch (conceptKey.toLowerCase()) {
      case 'h1':
      case 'heading':
        return {
          titleUz: 'Bosh Sarlavha (<h1>)',
          analogyUz: 'Kitobning muqovasidagi katta nomi yoki gazeta sahifasidagi asosiy yangilik sarlavhasi.',
          simpleDefinitionUz: 'Sahifaning eng asosiy va eng katta sarlavhasi. Brauzer va qidiruv tizimlari sahifa aynan nima haqida ekanligini h1 orqali biladi.',
          exampleCode: '<h1>MYTECH Ta\'lim Dunyosi</h1>'
        };

      case 'p':
      case 'paragraph':
        return {
          titleUz: 'Xatboshi (<p>)',
          analogyUz: 'Kitob yoki daftardagi har bir yangi abzats matni.',
          simpleDefinitionUz: 'Oddiy matnlarni guruhlash uchun ishlatiladi. Brauzer xatboshilar oldi va orqasidan avtomatik bo\'sh joy qoldiradi.',
          exampleCode: '<p>Dasturlashni o\'rganish — o\'z kelajagingizni yaratish demakdir.</p>'
        };

      case 'css':
      case 'styling':
        return {
          titleUz: 'CSS (Cascading Style Sheets)',
          analogyUz: 'Uyning skeletiga devor qog\'ozi yopishtirish, chiroyli bo\'yoqlar berish va mebellarni joylashtirish.',
          simpleDefinitionUz: 'HTML da yozilgan matn va bloklarga rang, chegara, o\'lcham va animatsiyalar beruvchi dizayn tili.',
          exampleCode: '.terminal { background: #0E1420; color: #8AB4FF; }'
        };

      default:
        return {
          titleUz: 'HTML & Veb Asoslari',
          analogyUz: 'Bino poydevori va g\'ishtlari kabi veb-saytning asosiy tayanchi.',
          simpleDefinitionUz: 'Internetdagi barcha veb-saytlarning ko\'rinadigan qismini brauzerga ko\'rsatib beruvchi til.',
          exampleCode: '<h1>Salom Dunyo</h1>'
        };
    }
  }
}
