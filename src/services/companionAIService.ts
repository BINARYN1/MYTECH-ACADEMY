// ============================================================================
// MYTECH ACADEMY — COMPANION AI & VOICE ENGINE
// Gemini API Integration + Web Speech STT & TTS + Usage Analytics Logger
// ============================================================================

import { CompanionId, EmotionState } from '../types/companion';
import { COMPANIONS_ROSTER } from '../data/companionsData';
import { ActivityLoggerService } from './activityLoggerService';
import { voiceManager } from './voice/voiceManager';
import { AIClient } from './aiClient';
import { CentralAIBrain } from './ai/centralAIBrain';

export interface AIResponse {
  text: string;
  emotion: EmotionState;
}

export class CompanionAIService {
  private static userCustomKeyStorage = 'mytech_gemini_api_key';

  public static setApiKey(key: string): void {
    localStorage.setItem(this.userCustomKeyStorage, key.trim());
    localStorage.setItem('mytech_gemini_key', key.trim());
  }

  public static getApiKey(): string {
    return localStorage.getItem(this.userCustomKeyStorage)?.trim() || localStorage.getItem('mytech_gemini_key')?.trim() || '';
  }

  // 1. Ask Companion AI (routed through Central AI Brain)
  public static async askCompanion(
    companionId: CompanionId,
    userQuery: string,
    context?: { lessonTitle?: string; currentCode?: string; errorText?: string }
  ): Promise<AIResponse> {
    try {
      const brainResponse = await CentralAIBrain.queryBrain({
        query: userQuery,
        domain: 'companion',
        context: {
          companionId,
          lessonTitle: context?.lessonTitle,
          code: context?.currentCode,
          error: context?.errorText
        }
      });

      if (brainResponse.text) {
        return {
          text: brainResponse.text,
          emotion: brainResponse.companionEmotion || 'happy'
        };
      }
    } catch (e) {
      console.warn('Central AI Brain companion fallback triggered:', e);
    }

    // Offline Fallback
    const fallback = this.getFallbackResponse(companionId, userQuery);
    return fallback;
  }

  // Fallback intelligent responses when offline or network fails
  public static getFallbackResponse(companionId: CompanionId, query: string): AIResponse {
    const profile = COMPANIONS_ROSTER[companionId] || COMPANIONS_ROSTER.shadow_ninja;
    const lower = query.toLowerCase();

    if (lower.includes('salom') || lower.includes('qalaysan') || lower.includes('kim')) {
      const g = profile.favoritePhrases.greeting;
      return {
        text: g[Math.floor(Math.random() * g.length)],
        emotion: 'happy'
      };
    }

    if (lower.includes('xato') || lower.includes('ishlamadi') || lower.includes('yordam')) {
      const e = profile.favoritePhrases.errorHelp;
      return {
        text: e[Math.floor(Math.random() * e.length)],
        emotion: 'comforting'
      };
    }

    if (lower.includes('zo\'r') || lower.includes('yutdim') || lower.includes('tayyor') || lower.includes('tugatdim')) {
      const s = profile.favoritePhrases.success;
      return {
        text: s[Math.floor(Math.random() * s.length)],
        emotion: 'celebrating'
      };
    }

    return {
      text: `${profile.name}: Savolingiz ustida o'ylayapman! Keling, birgalikda darsdagi amaliy mashqni ko'rib chiqamiz.`,
      emotion: 'thinking'
    };
  }

  // 2. Speech Synthesis (TTS) — Tabiiy ko‘p tilli VoiceManager orqali
  public static speak(
    text: string,
    _companionId: CompanionId,
    onStart?: () => void,
    onEnd?: () => void
  ): void {
    voiceManager.speakCompanion(text, 'Basic', 'uz', {
      onStart,
      onEnd,
      onError: () => onEnd?.()
    }).catch(() => onEnd?.());
  }

  // 3. Speech Recognition (STT)
  public static startListening(
    onResult: (text: string) => void,
    onError: (err: string) => void,
    onEnd: () => void
  ): { stop: () => void } {
    const SpeechRecognition = 
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      onError('Brauzeringiz ovoz tanishni qo\'llab-quvvatlamaydi (Chrome tavsiya etiladi).');
      onEnd();
      return { stop: () => {} };
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'uz-UZ';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      onResult(transcript);
    };

    recognition.onerror = (e: any) => {
      onError(e.error || 'Ovoz eshitilmadi');
      onEnd();
    };

    recognition.onend = () => {
      onEnd();
    };

    try {
      recognition.start();
    } catch (e) {
      onError('Mikrofonni ishga tushirishda xatolik yuz berdi.');
      onEnd();
    }

    return {
      stop: () => {
        try {
          recognition.stop();
        } catch (_) {}
      }
    };
  }
}
