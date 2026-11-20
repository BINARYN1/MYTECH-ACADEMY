// ============================================================================
// MYTECH ACADEMY — COMPANION AI & VOICE ENGINE
// Gemini API Integration + Web Speech STT & TTS + Usage Analytics Logger
// ============================================================================

import { CompanionId, EmotionState } from '../types/companion';
import { COMPANIONS_ROSTER } from '../data/companionsData';
import { ActivityLoggerService } from './activityLoggerService';
import { voiceManager } from './voice/voiceManager';

export interface AIResponse {
  text: string;
  emotion: EmotionState;
}

export class CompanionAIService {
  private static userCustomKeyStorage = 'mytech_gemini_api_key';

  public static setApiKey(key: string): void {
    localStorage.setItem(this.userCustomKeyStorage, key.trim());
  }

  public static getApiKey(): string {
    const userKey = localStorage.getItem(this.userCustomKeyStorage)?.trim();
    if (userKey) return userKey;
    const envKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim();
    if (envKey && !envKey.includes('your-key')) return envKey;
    return '';
  }

  // 1. Ask Companion AI (Gemini 1.5 Flash / Pro endpoint)
  public static async askCompanion(
    companionId: CompanionId,
    userQuery: string,
    context?: { lessonTitle?: string; currentCode?: string; errorText?: string }
  ): Promise<AIResponse> {
    const profile = COMPANIONS_ROSTER[companionId] || COMPANIONS_ROSTER.shadow_ninja;
    const apiKey = this.getApiKey();

    const systemPrompt = `
Sening isming: ${profile.name} (${profile.japaneseTitle}).
Sening roling: ${profile.roleUz}.
Sening xaraktering: ${profile.loreUz} - ${profile.taglineUz}.
Sen MYTECH ACADEMY o'quvchisiga dasturlashni o'rganishda yordam beruvchi do'stona, ilhomlantiruvchi va aqlli 3D anime hamrohsan.

Qoidalar:
1. O'quvchi bilan FAQAT o'zbek tilida, do'stona, qisqa va aniq gaplash (maksimum 2-3 ta gap).
2. O'quvchining savoliga o'z qahramoning uslubida javob ber. Masalan, Ninja kabi chaqqon va donishmand, Xaker kabi zamonaviy, Samuray kabi sharafli.
3. O'quvchiga motivatsiya ber, xato bo'lsa xotirjamlik bilan yechimni topishga unda.
4. Javobing oxirida bitta emotsiyani quyidagi shaklda bildir: [EMOTION: happy/thinking/celebrating/comforting/idle].
`.trim();

    let userMessageWithContext = userQuery;
    if (context?.lessonTitle) {
      userMessageWithContext += `\n[Joriy dars: ${context.lessonTitle}]`;
    }
    if (context?.errorText) {
      userMessageWithContext += `\n[O'quvchi duch kelgan xato: ${context.errorText}]`;
    }
    if (context?.currentCode) {
      userMessageWithContext += `\n[O'quvchi yozgan kod:\n${context.currentCode}\n]`;
    }

    // Agar API kaliti umuman yo'q bo'lsa fallback berish
    if (!apiKey) {
      const fallback = this.getFallbackResponse(companionId, userQuery);
      await ActivityLoggerService.logAIUsage({
        aiModelCode: 'ai_basic',
        modelName: 'Offline Fallback',
        status: 'success',
        promptTokens: 0,
        completionTokens: 0,
        latencyMs: 10,
        actionType: 'voice_companion'
      });
      return fallback;
    }

    const startTime = performance.now();

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
      
      const payload = {
        contents: [
          {
            role: 'user',
            parts: [
              { text: `${systemPrompt}\n\nFoydalanuvchi murojaati: "${userMessageWithContext}"` }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 250
        }
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const latency = Math.round(performance.now() - startTime);

      if (!res.ok) {
        throw new Error(`Gemini API HTTP ${res.status}`);
      }

      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const promptTokens = data?.usageMetadata?.promptTokenCount || 40;
      const completionTokens = data?.usageMetadata?.candidatesTokenCount || 60;

      // Parse emotion tag if present
      let emotion: EmotionState = 'talking';
      let cleanText = rawText;

      const emotionMatch = rawText.match(/\[EMOTION:\s*(happy|thinking|celebrating|comforting|idle)\]/i);
      if (emotionMatch) {
        emotion = emotionMatch[1].toLowerCase() as EmotionState;
        cleanText = rawText.replace(/\[EMOTION:.*?\]/gi, '').trim();
      }

      if (!cleanText) {
        cleanText = this.getFallbackResponse(companionId, userQuery).text;
      }

      // Log AI Usage to Supabase
      await ActivityLoggerService.logAIUsage({
        aiModelCode: 'ai_standard',
        modelName: 'Gemini 1.5 Flash (Companion)',
        status: 'success',
        promptTokens,
        completionTokens,
        latencyMs: latency,
        actionType: 'voice_companion'
      });

      await ActivityLoggerService.logActivity({
        activityType: 'ai_chat',
        title: `${profile.name} bilan 3D muloqot o'tkazildi`,
        details: { companionId, emotion },
        xpEarned: 5
      });

      return { text: cleanText, emotion };
    } catch (err: any) {
      const latency = Math.round(performance.now() - startTime);
      console.warn('Companion AI fallback active:', err);

      await ActivityLoggerService.logAIUsage({
        aiModelCode: 'ai_standard',
        modelName: 'Gemini 1.5 Flash (Companion)',
        status: 'error',
        latencyMs: latency,
        errorMessage: err.message || 'API Connection Failed',
        actionType: 'voice_companion'
      });

      return this.getFallbackResponse(companionId, userQuery);
    }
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
