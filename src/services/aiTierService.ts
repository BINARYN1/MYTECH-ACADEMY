// ============================================================================
// MYTECH ACADEMY — AI TIER PERMISSION & EXECUTION SERVICE
// Validates access, enforces RLS rules, and executes AI with unique voices & personas
// ============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { AITierLevel, AITierDefinition, AICharacterState } from '../types/aiTier';
import { AI_TIERS_ROSTER, AI_TIER_ORDER } from '../data/aiTierData';
import { ActivityLoggerService } from './activityLoggerService';
import { voiceManager } from './voice/voiceManager';

export interface AITierChatResponse {
  text: string;
  state: AICharacterState;
  modelCode: string;
  tier: AITierLevel;
  latencyMs: number;
}

export class AITierService {
  /**
   * Foydalanuvchi darajasini xavfsiz normalizatsiya qilish
   */
  public static normalizeTier(rawTier?: string | null): AITierLevel {
    if (!rawTier) return 'Basic';
    const cleaned = rawTier.replace(/^AI\s+/i, '').trim();
    if (['Basic', 'Standard', 'Advanced', 'Expert', 'Premium'].includes(cleaned)) {
      return cleaned as AITierLevel;
    }
    // Mapping from common codes
    if (cleaned.toLowerCase().includes('premium')) return 'Premium';
    if (cleaned.toLowerCase().includes('expert')) return 'Expert';
    if (cleaned.toLowerCase().includes('advanced')) return 'Advanced';
    if (cleaned.toLowerCase().includes('standard')) return 'Standard';
    return 'Basic';
  }

  /**
   * Foydalanuvchi ma'lum bir AI darajasidan foydalana oladimi?
   * Server va bazadagi profil asosida qat'iy tekshiradi.
   */
  public static async verifyUserAccess(
    userId: string,
    requestedTier: AITierLevel,
    isAdmin: boolean
  ): Promise<{ allowed: boolean; userTier: AITierLevel; reason?: string }> {
    // Admin har doim barcha 5 ta AI modelidan foydalana oladi
    if (isAdmin) {
      return { allowed: true, userTier: requestedTier };
    }

    if (!isSupabaseConfigured || !supabase || !userId) {
      // Local fallback for guest
      return {
        allowed: requestedTier === 'Basic',
        userTier: 'Basic',
        reason: requestedTier === 'Basic' ? undefined : 'Siz faqat Basic AI darajasiga ruxsatga egasiz.'
      };
    }

    try {
      // 1. Direct secure database profile check
      const { data, error } = await supabase
        .from('profiles')
        .select('selected_ai_model, role')
        .eq('id', userId)
        .single();

      if (error || !data) {
        return {
          allowed: requestedTier === 'Basic',
          userTier: 'Basic',
          reason: 'Foydalanuvchi profili tasdiqlanmadi.'
        };
      }

      if (data.role === 'admin' || data.role === 'super_admin') {
        return { allowed: true, userTier: requestedTier };
      }

      const assignedTier = this.normalizeTier(data.selected_ai_model);

      // Oddiy foydalanuvchi FAQAT o'ziga biriktirilgan darajani ko'radi va ishlatadi
      const isAllowed = assignedTier === requestedTier;

      return {
        allowed: isAllowed,
        userTier: assignedTier,
        reason: isAllowed
          ? undefined
          : `Xavfsizlik: Sizning profilingizga "${assignedTier}" biriktirilgan. "${requestedTier}" dan foydalanish taqiqlangan!`
      };
    } catch (err: any) {
      return {
        allowed: false,
        userTier: 'Basic',
        reason: 'Xavfsizlik tekshiruvida xatolik: ' + (err.message || 'Noma\'lum xato')
      };
    }
  }

  /**
   * Super Admin tomonidan foydalanuvchiga yangi AI darajasini biriktirish
   */
  public static async assignUserTier(
    adminId: string,
    adminEmail: string,
    targetUserId: string,
    newTier: AITierLevel
  ): Promise<{ success: boolean; error?: string }> {
    if (!isSupabaseConfigured || !supabase) {
      return { success: false, error: 'Supabase bazasi ulanmagan' };
    }

    try {
      // 1. Baza darajasida RPC orqali yoki xavfsiz profiles update
      const { data, error } = await supabase
        .from('profiles')
        .update({
          selected_ai_model: `AI ${newTier}`,
          updated_at: new Date().toISOString()
        })
        .eq('id', targetUserId)
        .select()
        .single();

      if (error) {
        return { success: false, error: error.message };
      }

      // 2. Audit log yozish
      await supabase.from('admin_audit_logs').insert([
        {
          admin_id: adminId,
          admin_email: adminEmail,
          action: 'ASSIGN_AI_TIER',
          target_type: 'user',
          target_id: targetUserId,
          details: {
            newTier: newTier,
            modelCode: `ai_${newTier.toLowerCase()}`,
            timestamp: new Date().toISOString()
          }
        }
      ]);

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'AI darajasini biriktirishda xatolik' };
    }
  }

  /**
   * AI bilan muloqot qilish (Xavfsizlik bilan himoyalangan so'rov)
   */
  public static async askAITier(
    tier: AITierLevel,
    userQuery: string,
    userId: string,
    isAdmin: boolean,
    context?: { lessonTitle?: string; currentCode?: string; errorText?: string }
  ): Promise<AITierChatResponse> {
    // 1. XAVFSIZLIK TEKSHIRUVI: Foydalanuvchining bu modelga huquqi bormi?
    const authCheck = await this.verifyUserAccess(userId, tier, isAdmin);
    if (!authCheck.allowed) {
      throw new Error(
        authCheck.reason || `Kirish taqiqlangan: Sizning darajangiz ${authCheck.userTier}.`
      );
    }

    const definition = AI_TIERS_ROSTER[tier] || AI_TIERS_ROSTER.Basic;
    const startTime = performance.now();

    // Context shakllantirish
    let fullPrompt = userQuery;
    if (context?.lessonTitle) {
      fullPrompt += `\n[Joriy dars: ${context.lessonTitle}]`;
    }
    if (context?.errorText) {
      fullPrompt += `\n[O'quvchi duch kelgan xato: ${context.errorText}]`;
    }
    if (context?.currentCode) {
      fullPrompt += `\n[O'quvchi yozgan kod:\n${context.currentCode}\n]`;
    }

    const apiKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim();

    // Agar API kalit bo'lmasa yoki oflayn bo'lsa aqlli javob qaytarish
    if (!apiKey || apiKey.includes('your-key')) {
      const fallbackResponse = this.getFallbackResponse(tier, userQuery);
      const latency = Math.round(performance.now() - startTime);

      await ActivityLoggerService.logAIUsage({
        aiModelCode: definition.code,
        modelName: definition.name,
        status: 'success',
        promptTokens: 0,
        completionTokens: 0,
        latencyMs: latency,
        actionType: 'voice_companion'
      });

      return {
        text: fallbackResponse,
        state: 'speaking',
        modelCode: definition.code,
        tier: tier,
        latencyMs: latency
      };
    }

    // Jonli API chaqiruvi (Gemini model mapping)
    try {
      const modelEndpoint = tier === 'Advanced' || tier === 'Expert'
        ? 'gemini-1.5-pro'
        : tier === 'Premium'
        ? 'gemini-1.5-pro'
        : 'gemini-1.5-flash';

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelEndpoint}:generateContent?key=${apiKey}`;

      const payload = {
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `${definition.systemPrompt}\n\nFoydalanuvchi so'rovi: "${fullPrompt}"`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: tier === 'Expert' ? 0.4 : 0.7,
          maxOutputTokens: definition.capabilities.maxOutputTokens
        }
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const latency = Math.round(performance.now() - startTime);

      if (!res.ok) {
        throw new Error(`AI API xatolik: ${res.status}`);
      }

      const json = await res.json();
      const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const cleanedText = rawText.trim() || 'Kechirasiz, javob shakllanmadi.';

      // Log usage to database
      await ActivityLoggerService.logAIUsage({
        aiModelCode: definition.code,
        modelName: definition.name,
        status: 'success',
        promptTokens: json.usageMetadata?.promptTokenCount || 0,
        completionTokens: json.usageMetadata?.candidatesTokenCount || 0,
        latencyMs: latency,
        actionType: 'voice_companion'
      });

      return {
        text: cleanedText,
        state: 'speaking',
        modelCode: definition.code,
        tier: tier,
        latencyMs: latency
      };
    } catch (err: any) {
      const latency = Math.round(performance.now() - startTime);
      // Fallback on error
      const fallback = this.getFallbackResponse(tier, userQuery);

      await ActivityLoggerService.logAIUsage({
        aiModelCode: definition.code,
        modelName: definition.name,
        status: 'error',
        promptTokens: 0,
        completionTokens: 0,
        latencyMs: latency,
        actionType: 'voice_companion'
      });

      return {
        text: fallback,
        state: 'speaking',
        modelCode: definition.code,
        tier: tier,
        latencyMs: latency
      };
    }
  }

  /**
   * AI Ovozini ijro etish (Tabiiy ko‘p tilli VoiceManager orqali)
   */
  public static speak(
    text: string,
    tier: AITierLevel,
    onStart?: () => void,
    onEnd?: () => void,
    langCode: string = 'uz'
  ): void {
    voiceManager.speakCompanion(text, tier, langCode, {
      onStart,
      onEnd,
      onError: () => onEnd?.()
    }).catch(() => onEnd?.());
  }

  /**
   * Ovozni to'xtatish
   */
  public static stopSpeaking(): void {
    voiceManager.stop();
  }

  /**
   * Nutqni aniqlash (Speech-to-Text)
   */
  public static startListening(
    onResult: (transcript: string) => void,
    onError: (err: string) => void,
    onEnd: () => void
  ): { stop: () => void } | null {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      onError('Brauzeringizda ovozni aniqlash (STT) funksiyasi mavjud emas.');
      return null;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'uz-UZ';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event: any) => {
        const transcript = event.results[0]?.[0]?.transcript || '';
        onResult(transcript);
      };

      recognition.onerror = (e: any) => {
        onError(e.error || 'Ovozni aniqlashda xatolik yuz berdi');
      };

      recognition.onend = () => {
        onEnd();
      };

      recognition.start();

      return {
        stop: () => {
          try {
            recognition.stop();
          } catch (_) {}
        }
      };
    } catch (err: any) {
      onError(err.message || 'Ovoz tizimini ishga tushirishda xatolik');
      return null;
    }
  }

  /**
   * Oflayn / API nosoz bo'lgandagi aqlli javoblar
   */
  private static getFallbackResponse(tier: AITierLevel, query: string): string {
    const def = AI_TIERS_ROSTER[tier] || AI_TIERS_ROSTER.Basic;
    const lower = query.toLowerCase();

    if (lower.includes('html') || lower.includes('css')) {
      return `${def.characterName}: HTML sahifaning suyagi (skeleti), CSS esa uning chiroyli kiyimi hisoblanadi. Har bir elementni to'g'ri teglar orqali belgilab chiqish muhimdir!`;
    }
    if (lower.includes('js') || lower.includes('javascript') || lower.includes('funksiya')) {
      return `${def.characterName}: JavaScript orqali sahifaga jon kiritamiz. Funksiya esa qayta ishlatiladigan buyruqlar to'plamidir. Har bir qator mantiqiy tartibda bajariladi.`;
    }
    if (lower.includes('xato') || lower.includes('error') || lower.includes('ishlamayapti')) {
      return `${def.characterName}: Xatolik yuz berganda avvalo brauzer Konsolini (F12 -> Console) ochib xato qatorini aniqlaymiz. Buni birgalikda osonlikcha hal qilamiz!`;
    }

    return `${def.characterName}: Savolingizni tushundim. Men ${def.titleUz} sifatida sizga buni bosqichma-bosqich o'rganishda to'liq yordam beraman!`;
  }
}
