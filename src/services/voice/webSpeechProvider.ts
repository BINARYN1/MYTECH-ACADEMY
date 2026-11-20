// ============================================================================
// MYTECH ACADEMY — BROWSER WEB SPEECH VOICE PROVIDER
// Native SpeechSynthesis with Edge Online Natural Voices & Sentence Streaming
// 100% Free, Zero Client RAM overhead, Multi-Language & Chromium Bug Fixed
// ============================================================================

import {
  IVoiceProvider,
  VoiceDefinition,
  SpeakOptions,
  VoiceProviderStatus,
  VoiceQuality,
  VoiceGender
} from '../../types/voice';
import { TextNormalizer } from './textNormalizer';

export class WebSpeechProvider implements IVoiceProvider {
  public id = 'browser_speech' as const;
  public name = 'Browser Web Speech & Edge Natural Engine';

  private synth: SpeechSynthesis | null = null;
  private voicesCache: VoiceDefinition[] = [];
  private isInitialized = false;
  private currentSpeaking = false;
  private currentPaused = false;
  private currentQueue: string[] = [];
  private currentQueueIndex = 0;
  private currentOptions: SpeakOptions | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  /**
   * Tizim ovozlarini yuklash va event listener larni sozlash
   */
  public async init(): Promise<void> {
    if (this.isInitialized) return;
    if (!this.synth) {
      console.warn('SpeechSynthesis API brauzeringizda qo\'llab-quvvatlanmaydi.');
      return;
    }

    // Brauzer ovozlarini olish (asinxron voiceschanged hodisasini kutish bilan)
    await new Promise<void>((resolve) => {
      const load = () => {
        this.refreshVoices();
        if (this.voicesCache.length > 0) {
          this.isInitialized = true;
          resolve();
        }
      };

      load();
      if (this.synth) {
        this.synth.onvoiceschanged = () => {
          load();
          resolve();
        };
      }

      // 1 soniya kutish timeout (ba'zi brauzerlar onvoiceschanged chaqirmaydi)
      setTimeout(() => {
        load();
        this.isInitialized = true;
        resolve();
      }, 800);
    });
  }

  /**
   * Mavjud barcha ovozlar ro'yxatini olish
   */
  public async getVoices(): Promise<VoiceDefinition[]> {
    if (!this.isInitialized || this.voicesCache.length === 0) {
      await this.init();
    }
    this.refreshVoices();
    return this.voicesCache;
  }

  /**
   * Til kodi (masalan, 'uz', 'en', 'ru') bo'yicha mos ovozlarni topish
   */
  public async getVoicesByLanguage(langCode: string): Promise<VoiceDefinition[]> {
    const all = await this.getVoices();
    const cleanLang = langCode.toLowerCase().split(/[-_]/)[0];

    // 1. To'g'ri mos kelganlar
    const directMatches = all.filter(v => v.langCode.toLowerCase() === cleanLang);
    if (directMatches.length > 0) {
      // Natural / Neural ovozlarni oldinga chiqarish
      return directMatches.sort((a, b) => (b.isNatural ? 1 : 0) - (a.isNatural ? 1 : 0));
    }

    return [];
  }

  /**
   * Matnni gaplar ketma-ketligida (streaming) tabiiy ovoz bilan ijro etish
   */
  public async speak(text: string, options: SpeakOptions = {}): Promise<void> {
    if (!this.synth) {
      options.onError?.('SpeechSynthesis API topilmadi');
      return;
    }

    // Avvalgi davom etayotgan barcha ovozni to'xtatish
    this.stop();

    const langCode = options.langCode || 'uz';
    const normalized = TextNormalizer.prepare(text, langCode);

    if (normalized.chunks.length === 0) {
      options.onEnd?.();
      return;
    }

    this.currentQueue = normalized.chunks;
    this.currentQueueIndex = 0;
    this.currentOptions = options;
    this.currentSpeaking = true;
    this.currentPaused = false;

    options.onStart?.();
    this.playNextChunk();
  }

  /**
   * Navbatdagi gap bo'lagini ijro etish (Chromium 15s freeze bugini bartaraf etadi)
   */
  private playNextChunk(): void {
    if (!this.synth || !this.currentSpeaking || this.currentPaused) return;

    if (this.currentQueueIndex >= this.currentQueue.length) {
      this.currentSpeaking = false;
      this.currentOptions?.onEnd?.();
      return;
    }

    const chunkText = this.currentQueue[this.currentQueueIndex];
    const utterance = new SpeechSynthesisUtterance(chunkText);
    this.activeUtterance = utterance;

    // Tezlik, balandlik va ovoz balandligini sozlash
    utterance.rate = Math.max(0.7, Math.min(1.5, this.currentOptions?.rate || 1.0));
    utterance.pitch = Math.max(0.7, Math.min(1.3, this.currentOptions?.pitch || 1.0));
    utterance.volume = Math.max(0.0, Math.min(1.0, this.currentOptions?.volume || 1.0));

    // Ovozni tanlash
    const chosenVoice = this.resolveVoice(this.currentOptions?.voiceId, this.currentOptions?.langCode);
    if (chosenVoice?.nativeVoiceObj) {
      utterance.voice = chosenVoice.nativeVoiceObj;
      utterance.lang = chosenVoice.lang;
    } else if (this.currentOptions?.langCode) {
      utterance.lang = this.mapLangToLocale(this.currentOptions.langCode);
    }

    // Voqea tinglovchilari
    utterance.onend = () => {
      this.currentQueueIndex++;
      this.playNextChunk();
    };

    utterance.onerror = (e) => {
      // 'interrupted' yoki 'canceled' to'xtatish tufayli bo'lsa xato deb hisoblanmaydi
      if (e.error !== 'interrupted' && e.error !== 'canceled') {
        console.warn('Speech synthesis chunk error:', e.error);
        this.currentOptions?.onError?.(e.error);
      }
      this.currentQueueIndex++;
      this.playNextChunk();
    };

    this.synth.speak(utterance);
  }

  /**
   * Tanlangan yoki eng mos ovozni topish
   */
  private resolveVoice(voiceId?: string, langCode?: string): VoiceDefinition | null {
    if (this.voicesCache.length === 0) return null;

    // 1. Foydalanuvchi tanlagan aniq ID bo'yicha
    if (voiceId) {
      const exact = this.voicesCache.find(v => v.id === voiceId);
      if (exact) return exact;
    }

    // 2. Til bo'yicha eng yuqori sifatli ovoz (Natural / Neural)
    if (langCode) {
      const cleanLang = langCode.toLowerCase().split(/[-_]/)[0];
      const matches = this.voicesCache.filter(v => v.langCode === cleanLang);
      if (matches.length > 0) {
        const natural = matches.find(v => v.isNatural);
        return natural || matches[0];
      }
    }

    // 3. Fallback: tizimning birinchi ovozi
    return this.voicesCache[0] || null;
  }

  /**
   * Til kodini BCP 47 standartiga aylantirish
   */
  private mapLangToLocale(langCode: string): string {
    const map: Record<string, string> = {
      uz: 'uz-UZ',
      en: 'en-US',
      ru: 'ru-RU',
      de: 'de-DE',
      fr: 'fr-FR',
      es: 'es-ES',
      ja: 'ja-JP',
      ko: 'ko-KR',
      zh: 'zh-CN'
    };
    return map[langCode] || `${langCode}-${langCode.toUpperCase()}`;
  }

  public stop(): void {
    this.currentSpeaking = false;
    this.currentPaused = false;
    this.currentQueue = [];
    this.currentQueueIndex = 0;
    this.activeUtterance = null;
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch (_) {}
    }
  }

  public pause(): void {
    if (this.synth && this.currentSpeaking && !this.currentPaused) {
      this.currentPaused = true;
      try {
        this.synth.pause();
      } catch (_) {}
    }
  }

  public resume(): void {
    if (this.synth && this.currentSpeaking && this.currentPaused) {
      this.currentPaused = false;
      try {
        this.synth.resume();
      } catch (_) {}
    }
  }

  public isSpeaking(): boolean {
    return this.currentSpeaking;
  }

  public isPaused(): boolean {
    return this.currentPaused;
  }

  /**
   * Tizim ovozlarini yangilash va toifaga ajratish
   */
  private refreshVoices(): void {
    if (!this.synth) return;
    const rawVoices = this.synth.getVoices();
    if (!rawVoices || rawVoices.length === 0) return;

    this.voicesCache = rawVoices.map(v => {
      const isNatural = 
        v.name.includes('Online (Natural)') || 
        v.name.includes('Natural') || 
        v.name.includes('Neural') ||
        v.name.includes('Google');

      const quality: VoiceQuality = isNatural ? 'neural_natural' : 'standard_system';

      // Gender aniqlash
      let gender: VoiceGender = 'neutral';
      const lower = v.name.toLowerCase();
      if (
        lower.includes('zira') || lower.includes('jenny') || lower.includes('madina') || 
        lower.includes('svetlana') || lower.includes('irina') || lower.includes('female') ||
        lower.includes('hedda') || lower.includes('helena') || lower.includes('aria') ||
        lower.includes('xiaoxiao')
      ) {
        gender = 'female';
      } else if (
        lower.includes('david') || lower.includes('guy') || lower.includes('sardor') ||
        lower.includes('dmitry') || lower.includes('male') || lower.includes('mark') ||
        lower.includes('stefan') || lower.includes('paul') || lower.includes('christopher')
      ) {
        gender = 'male';
      }

      const langCode = v.lang.split(/[-_]/)[0].toLowerCase();

      return {
        id: v.voiceURI || v.name,
        name: v.name,
        displayName: this.cleanDisplayName(v.name),
        lang: v.lang,
        langCode,
        gender,
        quality,
        isNatural,
        provider: 'browser_speech',
        nativeVoiceObj: v
      };
    });
  }

  private cleanDisplayName(name: string): string {
    return name
      .replace(/Microsoft\s+/i, '')
      .replace(/Online\s+\(Natural\)\s*-\s*/i, 'Natural ')
      .replace(/\s*\(United States\)/i, '')
      .replace(/\s*\(Russia\)/i, '')
      .replace(/\s*\(Uzbekistan\)/i, '')
      .trim();
  }

  public getStatus(): VoiceProviderStatus {
    const naturalCount = this.voicesCache.filter(v => v.isNatural).length;
    const langs = Array.from(new Set(this.voicesCache.map(v => v.langCode)));

    return {
      providerType: 'browser_speech',
      isAvailable: Boolean(this.synth),
      totalVoices: this.voicesCache.length,
      supportedLanguages: langs,
      naturalVoicesCount: naturalCount,
      details: this.synth
        ? `${this.voicesCache.length} ta tizim ovozlari aniqlandi (${naturalCount} ta tabiiy/neural ovoz).`
        : 'Brauzeringizda SpeechSynthesis API mavjud emas.',
      freeTierInfo: '100% mutlaqo bepul. Brauzer va operatsion tizimning ichki resurslaridan foydalanadi.',
      ramUsageEstimate: '~0 MB (Operatsion tizim ichki jarayonida ishlaydi, qo\'shimcha RAM sarflamaydi)'
    };
  }
}
