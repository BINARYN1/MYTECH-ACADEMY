import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { AITierLevel } from '../types/aiTier';

export interface AICallParams {
  prompt: string;
  systemPrompt?: string;
  modelTier?: AITierLevel;
  maxTokens?: number;
  temperature?: number;
}

export interface AICallResult {
  text: string;
  modelUsed: string;
  source: 'edge_proxy' | 'user_key' | 'offline_fallback';
  latencyMs: number;
}

const USER_KEY_STORAGE = 'mytech_gemini_api_key';

export class AIClient {
  /**
   * Foydalanuvchining shaxsiy Gemini API kalitini o'qish (faqat localStorage dan)
   */
  public static getUserCustomKey(): string {
    return (
      localStorage.getItem(USER_KEY_STORAGE)?.trim() ||
      localStorage.getItem('mytech_gemini_key')?.trim() ||
      ''
    );
  }

  /**
   * Foydalanuvchining shaxsiy Gemini API kalitini saqlash
   */
  public static setUserCustomKey(key: string): void {
    localStorage.setItem(USER_KEY_STORAGE, key.trim());
    localStorage.setItem('mytech_gemini_key', key.trim());
  }

  /**
   * Foydalanuvchi shaxsiy kalit kiritganmi?
   */
  public static hasCustomKey(): boolean {
    return Boolean(this.getUserCustomKey());
  }

  /**
   * AI xizmatiga xavfsiz so'rov yuborish.
   * 1. Supabase Edge Function (gemini-proxy) orqali xavfsiz chaqiradi.
   * 2. Agar Edge Function bo'lmasa, foydalanuvchining shaxsiy kaliti orqali chaqiradi.
   * 3. Ikkalasi ham bo'lmasa, offline fallback beradi.
   * HECH QACHON frontend kodiga yoki build ichiga yashirin tizim kaliti qo'yilmaydi!
   */
  public static async requestAI(params: AICallParams): Promise<AICallResult> {
    const start = performance.now();
    const modelTier = params.modelTier || 'Basic';

    // 1. Supabase Edge Function (server-side proxy) orqali chaqirish
    if (isSupabaseConfigured && supabase) {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session?.access_token) {
          const { data, error } = await supabase.functions.invoke('gemini-proxy', {
            body: {
              prompt: params.prompt,
              systemPrompt: params.systemPrompt,
              modelTier,
              maxTokens: params.maxTokens || 1000,
              temperature: params.temperature ?? 0.7
            }
          });

          if (!error && data?.text) {
            return {
              text: data.text,
              modelUsed: data.modelUsed || `Edge-${modelTier}`,
              source: 'edge_proxy',
              latencyMs: Math.round(performance.now() - start)
            };
          }
        }
      } catch (_) {
        // Edge function javob bermasa yoki ulanmagan bo'lsa, keyingi bosqichga o'tish
      }
    }

    // 2. Foydalanuvchi brauzeriga kiritgan shaxsiy kalit (Bring-Your-Own-Key)
    const customKey = this.getUserCustomKey();
    if (customKey) {
      try {
        const targetModel =
          modelTier === 'Premium'
            ? 'gemini-1.5-pro'
            : modelTier === 'Expert'
            ? 'gemini-1.5-pro'
            : modelTier === 'Advanced'
            ? 'gemini-1.5-pro'
            : modelTier === 'Standard'
            ? 'gemini-1.5-flash'
            : 'gemini-1.5-flash-8b';

        const url = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${encodeURIComponent(customKey)}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text: `${params.systemPrompt ? params.systemPrompt + '\n\n' : ''}${params.prompt}` }]
              }
            ],
            generationConfig: {
              temperature: params.temperature ?? 0.7,
              maxOutputTokens: params.maxTokens || 1000
            }
          })
        });

        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (text) {
            return {
              text,
              modelUsed: targetModel,
              source: 'user_key',
              latencyMs: Math.round(performance.now() - start)
            };
          }
        }
      } catch (_) {
        // Agar foydalanuvchi kaliti xato bo'lsa yoki internet uzilsa
      }
    }

    // 3. Offline fallback
    return {
      text: '',
      modelUsed: 'offline_fallback',
      source: 'offline_fallback',
      latencyMs: Math.round(performance.now() - start)
    };
  }
}
