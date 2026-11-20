// ============================================================================
// MYTECH ACADEMY — TEXT NORMALIZER FOR NATURAL SPEECH SYNTHESIS
// Removes raw code blocks, formats technical symbols, handles numbers & chunks
// ============================================================================

export interface NormalizedSpeech {
  cleanText: string;
  chunks: string[];
  codeBlocksFound: number;
}

export class TextNormalizer {
  /**
   * AI matnini ovozli ijro uchun tayyorlash
   * - Kod bloklarini oddiy matn kabi o'qib yubormaslik uchun maxsus izoh bilan almashtiradi
   * - Havola va texnik belgilarni tozalaydi
   * - Gaplarni mantiqiy qismlarga (chunks) ajratadi
   */
  public static prepare(rawText: string, langCode: string = 'uz'): NormalizedSpeech {
    if (!rawText || !rawText.trim()) {
      return { cleanText: '', chunks: [], codeBlocksFound: 0 };
    }

    let text = rawText;

    // 1. Hisob-kitob va kod bloklarini (```...```) tahlil qilish
    let codeBlocksFound = 0;
    const codeBlockNotice = this.getCodeBlockNotice(langCode);

    text = text.replace(/```(?:[a-zA-Z0-9_\-]+)?\s*([\s\S]*?)```/g, () => {
      codeBlocksFound++;
      return ` ${codeBlockNotice} `;
    });

    // 2. Bir qatorli inline kodlarni (`kod`) tozalash
    text = text.replace(/`([^`]+)`/g, '$1');

    // 3. Markdowndagi havolalarni faqat matn qismini qoldirish: [matn](url) -> matn
    text = text.replace(/\[([^\]]+)\]\((?:https?:\/\/[^\s)]+)\)/g, '$1');

    // 4. To'g'ridan-to'g'ri URL larni "havola" bilan almashtirish
    const urlNotice = langCode === 'uz' ? 'havola' : langCode === 'ru' ? 'ссылка' : 'link';
    text = text.replace(/https?:\/\/[^\s]+/g, urlNotice);

    // 5. Markdown belgilarini tozalash: sarlavhalar (#), qalin (**), kursiv (*), chiziqlar
    text = text.replace(/^#+\s+/gm, ''); // # sarlavhalar
    text = text.replace(/\*\*([^*]+)\*\*/g, '$1'); // **qalin**
    text = text.replace(/__([^_]+)__/g, '$1'); // __qalin__
    text = text.replace(/\*([^*]+)\*/g, '$1'); // *kursiv*
    text = text.replace(/_([^_]+)_/g, '$1'); // _kursiv_
    text = text.replace(/^>\s+/gm, ''); // iqtibos >
    text = text.replace(/^[-*+]\s+/gm, ''); // ro'yxat nuqtalari
    text = text.replace(/~~([^~]+)~~/g, '$1'); // chizilgan matn

    // 6. Emojilarni tozalash (TTS ba'zida emojilar nomini inglizcha uzoq qilib o'qib yuboradi)
    text = text.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');

    // 7. Texnik belgilarni nutqqa moslashtirish
    text = text.replace(/==|===/g, ' teng ');
    text = text.replace(/!=|!==/g, ' teng emas ');
    text = text.replace(/<=/g, ' kichik yoki teng ');
    text = text.replace(/>=/g, ' katta yoki teng ');
    text = text.replace(/&&/g, ' va ');
    text = text.replace(/\|\|/g, ' yoki ');

    // 8. Ortiqcha bo'sh joylar va bir necha qatorlarni birlashtirish
    text = text.replace(/\r\n/g, '\n').replace(/\n+/g, ' ');
    text = text.replace(/\s+/g, ' ').trim();

    // 9. Gaplarni mantiqiy qismlarga (chunks) ajratish (Streaming va to'xtovsiz ravon ijro uchun)
    const chunks = this.splitIntoSentences(text);

    return {
      cleanText: text,
      chunks: chunks.length > 0 ? chunks : [text],
      codeBlocksFound
    };
  }

  /**
   * Har bir til uchun kod bloki mavjudligi xabarnomasi
   */
  private static getCodeBlockNotice(langCode: string): string {
    switch (langCode) {
      case 'uz':
        return 'Dasturlash kodi bloki ekranda keltirildi.';
      case 'ru':
        return 'Блок программного кода представлен на экране.';
      case 'de':
        return 'Ein Codeblock ist auf dem Bildschirm dargestellt.';
      case 'fr':
        return 'Un bloc de code est affiché à l\'écran.';
      case 'es':
        return 'Se presenta un bloque de código en pantalla.';
      case 'ja':
        return 'コードブロックが画面に表示されています。';
      case 'ko':
        return '코드 블록이 화면에 표시되었습니다.';
      case 'zh':
        return '代码块已显示在屏幕上。';
      case 'en':
      default:
        return 'Code snippet is displayed on screen.';
    }
  }

  /**
   * Matnni tabiiy pauzalar bilan o'qish uchun gaplarga bo'lish
   */
  private static splitIntoSentences(text: string): string[] {
    if (!text) return [];

    // Tinish belgilari bo'yicha bo'lish (. ! ? ;)
    const regex = /([^.!?;\n]+[.!?;\n]+)/g;
    const matches = text.match(regex);

    if (!matches || matches.length === 0) {
      return [text.trim()];
    }

    const result: string[] = [];
    matches.forEach(segment => {
      const trimmed = segment.trim();
      if (trimmed.length > 0) {
        // Agar bitta gap juda uzun bo'lsa (180 belgidan oshiq), vergullar bo'yicha ham bo'lamiz
        if (trimmed.length > 180 && trimmed.includes(',')) {
          const subParts = trimmed.split(/,\s+/);
          subParts.forEach((part, idx) => {
            const ending = idx < subParts.length - 1 ? ',' : '';
            if (part.trim()) result.push(part.trim() + ending);
          });
        } else {
          result.push(trimmed);
        }
      }
    });

    return result.length > 0 ? result : [text];
  }
}
