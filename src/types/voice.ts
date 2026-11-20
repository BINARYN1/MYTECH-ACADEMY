// ============================================================================
// MYTECH ACADEMY — VOICE SYSTEM TYPES & ARCHITECTURE
// Unified Voice Provider Abstraction, Companion Profiles & Settings
// ============================================================================

import { AITierLevel } from './aiTier';

export type VoiceProviderType = 'browser_speech' | 'edge_neural' | 'piper_wasm' | 'external_api';

export type VoiceQuality = 'neural_natural' | 'standard_system' | 'basic_synthetic';

export type VoiceGender = 'female' | 'male' | 'neutral';

export interface VoiceDefinition {
  id: string; // voiceURI or unique identifier
  name: string; // e.g. "Microsoft Jenny Online (Natural) - English (United States)"
  displayName: string; // e.g. "Jenny (Natural Neural)"
  lang: string; // e.g. "en-US", "uz-UZ", "ru-RU"
  langCode: string; // e.g. "en", "uz", "ru"
  gender: VoiceGender;
  quality: VoiceQuality;
  isNatural: boolean;
  provider: VoiceProviderType;
  nativeVoiceObj?: any; // Native SpeechSynthesisVoice if browser provider
}

export interface VoiceSettings {
  rate: number; // 0.7 - 1.5 (default: 1.0)
  pitch: number; // 0.7 - 1.3 (default: 1.0)
  volume: number; // 0.0 - 1.0 (default: 1.0)
  autoSpeak: boolean; // Speak automatically on AI reply (default: true)
  preferredVoiceIdByLang: Record<string, string>; // langCode -> voiceId
  activeProvider: VoiceProviderType;
  apiKey?: string; // Optional user-provided API key for external TTS
}

export interface AIVoicePersonality {
  tier: AITierLevel;
  characterName: string;
  codename: string;
  archetype: string;
  toneUz: string;
  basePitch: number;
  baseRate: number;
  preferredGender: VoiceGender;
  samplePhrases: Record<string, string>; // langCode -> sample text
}

export interface SpeakOptions {
  tier?: AITierLevel;
  langCode?: string;
  voiceId?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: string) => void;
  onBoundary?: (charIndex: number, word: string) => void;
}

export interface VoiceProviderStatus {
  providerType: VoiceProviderType;
  isAvailable: boolean;
  totalVoices: number;
  supportedLanguages: string[];
  naturalVoicesCount: number;
  details: string;
  freeTierInfo: string;
  ramUsageEstimate: string;
}

export interface IVoiceProvider {
  id: VoiceProviderType;
  name: string;
  init(): Promise<void>;
  getVoices(): Promise<VoiceDefinition[]>;
  getVoicesByLanguage(langCode: string): Promise<VoiceDefinition[]>;
  speak(text: string, options: SpeakOptions): Promise<void>;
  stop(): void;
  pause(): void;
  resume(): void;
  isSpeaking(): boolean;
  isPaused(): boolean;
  getStatus(): VoiceProviderStatus;
}
