// ============================================================================
// MYTECH ACADEMY — REAL-TIME ACTIVITY & AI USAGE LOGGER
// Tracks user progression, completed quests, and AI interactions safely
// ============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase';

export class ActivityLoggerService {
  /**
   * Foydalanuvchi harakatini bazaga yozish
   */
  public static async logActivity(params: {
    userId?: string;
    activityType: 
      | 'lesson_start' 
      | 'lesson_finish' 
      | 'quest_completed' 
      | 'skill_unlocked' 
      | 'project_saved' 
      | 'ai_chat' 
      | 'login' 
      | 'signup';
    title: string;
    details?: Record<string, any>;
    xpEarned?: number;
  }): Promise<void> {
    if (!isSupabaseConfigured || !supabase) return;

    try {
      let uid = params.userId;
      if (!uid) {
        const { data } = await supabase.auth.getSession();
        uid = data.session?.user?.id;
      }

      if (!uid) return;

      // 1. Insert into user_activity
      await supabase.from('user_activity').insert([
        {
          user_id: uid,
          activity_type: params.activityType,
          title: params.title,
          details: params.details || {},
          xp_earned: params.xpEarned || 0
        }
      ]);

      // 2. Update user last_active_at and xp in profiles
      if (params.xpEarned && params.xpEarned > 0) {
        // Increment xp
        const { data: p } = await supabase.from('profiles').select('total_xp, user_level').eq('id', uid).single();
        if (p) {
          const newXp = (p.total_xp || 0) + params.xpEarned;
          const newLevel = Math.max(1, Math.floor(newXp / 500) + 1);
          await supabase.from('profiles').update({
            total_xp: newXp,
            user_level: newLevel,
            last_active_at: new Date().toISOString()
          }).eq('id', uid);
        }
      } else {
        await supabase.from('profiles').update({
          last_active_at: new Date().toISOString()
        }).eq('id', uid);
      }
    } catch (err) {
      // Non-blocking background log
      console.warn('Activity logging error:', err);
    }
  }

  /**
   * AI so'rovini bazaga yozish (Maxfiylik: suhbat matni saqlanmaydi!)
   */
  public static async logAIUsage(params: {
    userId?: string;
    aiModelCode: string;
    modelName: string;
    status: 'success' | 'error' | 'timeout';
    promptTokens?: number;
    completionTokens?: number;
    latencyMs?: number;
    errorMessage?: string;
    actionType?: 'chat' | 'code_review' | 'voice_companion' | 'diagnostics';
  }): Promise<void> {
    if (!isSupabaseConfigured || !supabase) return;

    try {
      let uid = params.userId;
      if (!uid) {
        const { data } = await supabase.auth.getSession();
        uid = data.session?.user?.id;
      }

      const totalTokens = (params.promptTokens || 0) + (params.completionTokens || 0);

      await supabase.from('ai_usage_logs').insert([
        {
          user_id: uid || null,
          ai_model_code: params.aiModelCode,
          model_name: params.modelName,
          status: params.status,
          prompt_tokens: params.promptTokens || 0,
          completion_tokens: params.completionTokens || 0,
          total_tokens: totalTokens,
          latency_ms: params.latencyMs || 0,
          error_message: params.errorMessage || null,
          action_type: params.actionType || 'chat'
        }
      ]);
    } catch (err) {
      console.warn('AI usage logging error:', err);
    }
  }
}
