// ============================================================================
// MYTECH ACADEMY — UNIFIED VOICE MANAGER (FACADE & ORCHESTRATOR)
// Pluggable Voice Providers, 5 AI Personalities & Language Matcher
// ============================================================================

import {
  IVoiceProvider,
  VoiceDefinition,
  VoiceSettings,
  SpeakOptions,
  VoiceProviderStatus,
  VoiceProviderType
} from '../../types/voice';
import { AITierLevel } from '../../types/aiTier';
import { WebSpeechProvider } from './webSpeechProvider';
import { COMPANION_VOICE_PERSONALITIES } from './companionVoiceProfiles';

const STORAGE_SETTINGS_KEY = 'mytech_voice_settings_v2';

const defaultSettings: VoiceSettings = {
  rate: 1.0,
  pitch: 1.0,
  volume: 1.0,
  autoSpeak: true,
  preferredVoiceIdByLang: {},
  activeProvider: 'browser_speech'
};

export class VoiceManager {
  private static instance: VoiceManager;
  private provider: IVoiceProvider;
  private settings: VoiceSettings;
  private listeners: Set<() => void> = new Set();
  private isSpeakingState = false;
  private isPausedState = false;
  private currentPlayingText = '';

  private constructor() {
    this.settings = this.loadSettings();
    this.provider = new WebSpeechProvider();
    this.provider.init().catch(err => console.warn('Voice provider init error:', err));
  }

  public static getInstance(): VoiceManager {
    if (!VoiceManager.instance) {
      VoiceManager.instance = new VoiceManager();
    }
    return VoiceManager.instance;
  }

  private loadSettings(): VoiceSettings {
    try {
      const saved = localStorage.getItem(STORAGE_SETTINGS_KEY);
      if (saved) {
        return { ...defaultSettings, ...JSON.parse(saved) };
      }
    } catch (_) {}
    return { ...defaultSettings };
  }

  public saveSettings(updates: Partial<VoiceSettings>): void {
    this.settings = { ...this.settings, ...updates };
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(this.settings));
    } catch (_) {}
    this.notifyListeners();
  }

  public getSettings(): VoiceSettings {
    return { ...this.settings };
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(fn => {
      try {
        fn();
      } catch (_) {}
    });
  }

  /**
   * 5 ta AI Companion ovozida gapirtirish
   */
  public async speakCompanion(
    text: string,
    tier: AITierLevel = 'Basic',
    langCode: string = 'uz',
    options: SpeakOptions = {}
  ): Promise<void> {
    const personality = COMPANION_VOICE_PERSONALITIES[tier] || COMPANION_VOICE_PERSONALITIES.Basic;

    // Til uchun eng mos ovozni topish
    const matchingVoice = await this.resolveCompanionVoice(tier, langCode);

    // Ovoz bo'lmasa xabar berish (noto'g'ri til bilan o'qitmaslik uchun)
    if (!matchingVoice) {
      console.warn(`[VoiceManager] "${langCode}" tili uchun tizimda ovoz topilmadi.`);
      options.onError?.(`Ushbu brauzerda "${langCode}" tili uchun ovoz o'rnatilmagan.`);
      return;
    }

    // Shaxsiyatga mos tezlik va balandlik modulyatsiyasi
    const effectiveRate = Math.max(0.7, Math.min(1.5, this.settings.rate * personality.baseRate));
    const effectivePitch = Math.max(0.7, Math.min(1.3, this.settings.pitch * personality.basePitch));
    const effectiveVolume = Math.max(0.0, Math.min(1.0, this.settings.volume));

    this.isSpeakingState = true;
    this.isPausedState = false;
    this.currentPlayingText = text;
    this.notifyListeners();

    await this.provider.speak(text, {
      ...options,
      tier,
      langCode,
      voiceId: matchingVoice.id,
      rate: effectiveRate,
      pitch: effectivePitch,
      volume: effectiveVolume,
      onStart: () => {
        this.isSpeakingState = true;
        this.isPausedState = false;
        options.onStart?.();
        this.notifyListeners();
      },
      onEnd: () => {
        this.isSpeakingState = false;
        this.isPausedState = false;
        this.currentPlayingText = '';
        options.onEnd?.();
        this.notifyListeners();
      },
      onError: (err) => {
        this.isSpeakingState = false;
        this.isPausedState = false;
        this.currentPlayingText = '';
        options.onError?.(err);
        this.notifyListeners();
      }
    });
  }

  /**
   * AI Companion va tanlangan tilga mos eng yaxshi ovozni aniqlash
   */
  public async resolveCompanionVoice(
    tier: AITierLevel,
    langCode: string = 'uz'
  ): Promise<VoiceDefinition | null> {
    const voices = await this.provider.getVoicesByLanguage(langCode);
    if (voices.length === 0) {
      return null;
    }

    // 1. Foydalanuvchi ushbu til uchun qo'lda ovoz tanlagan bo'lsa
    const preferredId = this.settings.preferredVoiceIdByLang[langCode];
    if (preferredId) {
      const preferred = voices.find(v => v.id === preferredId);
      if (preferred) return preferred;
    }

    // 2. Bir nechta ovoz bo'lsa, xarakter jinsiga (gender) mosini tanlash
    const personality = COMPANION_VOICE_PERSONALITIES[tier] || COMPANION_VOICE_PERSONALITIES.Basic;
    const genderMatch = voices.find(v => v.gender === personality.preferredGender);
    if (genderMatch) {
      return genderMatch;
    }

    // 3. Tabiiy (Natural / Neural) ovozni tanlash
    const natural = voices.find(v => v.isNatural);
    if (natural) return natural;

    return voices[0];
  }

  /**
   * Barcha mavjud ovozlarni olish
   */
  public async getVoices(langCode?: string): Promise<VoiceDefinition[]> {
    if (langCode) {
      return this.provider.getVoicesByLanguage(langCode);
    }
    return this.provider.getVoices();
  }

  /**
   * Ijroni to'xtatish
   */
  public stop(): void {
    this.provider.stop();
    this.isSpeakingState = false;
    this.isPausedState = false;
    this.currentPlayingText = '';
    this.notifyListeners();
  }

  /**
   * Ijroni vaqtincha to'xtatish (Pause)
   */
  public pause(): void {
    this.provider.pause();
    this.isPausedState = true;
    this.notifyListeners();
  }

  /**
   * Ijroni davom ettirish (Resume)
   */
  public resume(): void {
    this.provider.resume();
    this.isPausedState = false;
    this.notifyListeners();
  }

  public isSpeaking(): boolean {
    return this.isSpeakingState;
  }

  public isPaused(): boolean {
    return this.isPausedState;
  }

  public getCurrentPlayingText(): string {
    return this.currentPlayingText;
  }

  public getProviderStatus(): VoiceProviderStatus {
    return this.provider.getStatus();
  }

  /**
   * Ovoz namunasini sinab ko'rish (Audition / Test)
   */
  public async testVoice(
    voiceId: string,
    sampleText: string,
    langCode: string = 'uz',
    tier: AITierLevel = 'Basic'
  ): Promise<void> {
    const personality = COMPANION_VOICE_PERSONALITIES[tier];
    const effectiveRate = this.settings.rate * (personality?.baseRate || 1.0);
    const effectivePitch = this.settings.pitch * (personality?.basePitch || 1.0);

    this.isSpeakingState = true;
    this.currentPlayingText = sampleText;
    this.notifyListeners();

    await this.provider.speak(sampleText, {
      voiceId,
      langCode,
      rate: effectiveRate,
      pitch: effectivePitch,
      volume: this.settings.volume,
      onEnd: () => {
        this.isSpeakingState = false;
        this.currentPlayingText = '';
        this.notifyListeners();
      },
      onError: () => {
        this.isSpeakingState = false;
        this.currentPlayingText = '';
        this.notifyListeners();
      }
    });
  }
}

export const voiceManager = VoiceManager.getInstance();
