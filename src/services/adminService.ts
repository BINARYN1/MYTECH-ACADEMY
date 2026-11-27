// ============================================================================
// MYTECH ACADEMY — SUPER ADMIN SERVICE
// Real-time Database Queries, AI Analytics & Audit Logging
// ============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  DbUserProfile,
  AdminDashboardStats,
  AIModelUsageAnalytics,
  AIModelRecord,
  UserActivityRecord,
  AdminAuditLog,
  SystemHealthStatus
} from '../types/admin';

export class AdminService {
  /**
   * Foydalanuvchining admin huquqiga egaligini tekshirish
   */
  public static async checkIsAdmin(userId: string): Promise<boolean> {
    if (!isSupabaseConfigured || !supabase || !userId) {
      return false;
    }

    try {
      // 1. Call database security definer function is_admin(userId) if available
      try {
        const { data: rpcAdmin, error: rpcErr } = await supabase.rpc('is_admin', { check_user_id: userId });
        if (!rpcErr && rpcAdmin === true) {
          return true;
        }
      } catch (_) {}

      // 2. Check user_roles table
      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .in('role', ['admin', 'super_admin'])
        .limit(1);

      if (!roleError && roleData && roleData.length > 0) {
        return true;
      }

      // 3. Check profiles role column
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', userId)
        .single();

      if (!profileError && (profileData?.role === 'admin' || profileData?.role === 'super_admin')) {
        return true;
      }

      return false;
    } catch (err) {
      console.warn('Admin check failed:', err);
      return false;
    }
  }

  /**
   * Tizim umumiy statistikalarini hisoblash (Overview Dashboard)
   */
  public static async getDashboardStats(): Promise<{
    stats: AdminDashboardStats;
    schemaReady: boolean;
    error?: string;
  }> {
    const emptyStats: AdminDashboardStats = {
      totalUsers: 0,
      registeredToday: 0,
      activeNow: 0,
      active7Days: 0,
      active30Days: 0,
      totalCompletedLessons: 0,
      totalCompletedQuests: 0,
      totalCreatedProjects: 0,
      averageUserLevel: 0,
      totalAIRequests: 0,
      todayAIRequests: 0,
      aiSuccessRate: 100,
      dailyActiveTrend: []
    };

    if (!isSupabaseConfigured || !supabase) {
      return { stats: emptyStats, schemaReady: false, error: 'Supabase ulanmagan' };
    }

    try {
      // 1. Fetch profiles
      const { data: profiles, error: pError } = await supabase
        .from('profiles')
        .select('*');

      if (pError) {
        // Table probably not yet created
        return { stats: emptyStats, schemaReady: false, error: pError.message };
      }

      const allUsers = profiles || [];
      const now = new Date();
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      const thirtyMinsAgo = new Date(now.getTime() - 30 * 60 * 1000);

      const registeredToday = allUsers.filter(u => new Date(u.created_at) >= todayStart).length;
      const activeNow = allUsers.filter(u => new Date(u.last_active_at) >= thirtyMinsAgo).length;
      const active7Days = allUsers.filter(u => new Date(u.last_active_at) >= sevenDaysAgo).length;
      const active30Days = allUsers.filter(u => new Date(u.last_active_at) >= thirtyDaysAgo).length;

      const totalLevel = allUsers.reduce((acc, u) => acc + (u.user_level || 1), 0);
      const averageUserLevel = allUsers.length > 0 ? parseFloat((totalLevel / allUsers.length).toFixed(1)) : 0;

      // 2. Fetch completed lessons count
      let totalCompletedLessons = 0;
      const { count: lessonsCount } = await supabase
        .from('user_progress')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'completed');
      if (lessonsCount !== null && lessonsCount !== undefined) {
        totalCompletedLessons = lessonsCount;
      }

      // 3. Fetch completed quests from user_activity
      let totalCompletedQuests = 0;
      const { count: questsCount } = await supabase
        .from('user_activity')
        .select('*', { count: 'exact', head: true })
        .eq('activity_type', 'quest_completed');
      if (questsCount !== null && questsCount !== undefined) {
        totalCompletedQuests = questsCount;
      }

      // 4. Fetch total projects
      let totalCreatedProjects = 0;
      const { count: projCount } = await supabase
        .from('projects')
        .select('*', { count: 'exact', head: true });
      if (projCount !== null && projCount !== undefined) {
        totalCreatedProjects = projCount;
      }

      // 5. Fetch AI Usage Stats
      let totalAIRequests = 0;
      let todayAIRequests = 0;
      let aiSuccessRate = 100;

      const { data: aiLogs } = await supabase
        .from('ai_usage_logs')
        .select('created_at, status');

      if (aiLogs && aiLogs.length > 0) {
        totalAIRequests = aiLogs.length;
        todayAIRequests = aiLogs.filter(l => new Date(l.created_at) >= todayStart).length;
        const successCount = aiLogs.filter(l => l.status === 'success').length;
        aiSuccessRate = Math.round((successCount / totalAIRequests) * 100);
      }

      // 6. Generate 7-day trend from real data
      const dailyActiveTrend: Array<{ date: string; users: number; aiQueries: number }> = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
        const dayStr = d.toLocaleDateString('uz-UZ', { month: 'short', day: 'numeric' });
        const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
        const dayEnd = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);

        const usersCount = allUsers.filter(u => {
          const act = new Date(u.last_active_at);
          return act >= dayStart && act < dayEnd;
        }).length;

        const aiQueries = (aiLogs || []).filter(l => {
          const act = new Date(l.created_at);
          return act >= dayStart && act < dayEnd;
        }).length;

        dailyActiveTrend.push({
          date: dayStr,
          users: usersCount,
          aiQueries: aiQueries
        });
      }

      return {
        stats: {
          totalUsers: allUsers.length,
          registeredToday,
          activeNow,
          active7Days,
          active30Days,
          totalCompletedLessons,
          totalCompletedQuests,
          totalCreatedProjects,
          averageUserLevel,
          totalAIRequests,
          todayAIRequests,
          aiSuccessRate,
          dailyActiveTrend
        },
        schemaReady: true
      };
    } catch (err: any) {
      return { stats: emptyStats, schemaReady: false, error: err.message };
    }
  }

  /**
   * Barcha foydalanuvchilar ro'yxatini olish (Search, Filter, Sort)
   */
  public static async getUsersList(): Promise<{
    users: DbUserProfile[];
    error?: string;
  }> {
    if (!isSupabaseConfigured || !supabase) {
      return { users: [] };
    }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        return { users: [], error: error.message };
      }

      return { users: (data || []) as DbUserProfile[] };
    } catch (err: any) {
      return { users: [], error: err.message };
    }
  }

  /**
   * Bitta foydalanuvchining to'liq profili va qo'shimcha statistikalarini olish
   */
  public static async getUserDetails(userId: string): Promise<{
    user: DbUserProfile | null;
    recentActivities: UserActivityRecord[];
    completedLessons: number;
    aiQueriesCount: number;
    error?: string;
  }> {
    if (!isSupabaseConfigured || !supabase || !userId) {
      return { user: null, recentActivities: [], completedLessons: 0, aiQueriesCount: 0 };
    }

    try {
      const { data: profile, error: pError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (pError || !profile) {
        return { user: null, recentActivities: [], completedLessons: 0, aiQueriesCount: 0, error: pError?.message };
      }

      // Recent activities
      const { data: activities } = await supabase
        .from('user_activity')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(20);

      // Completed lessons count
      const { count: completedLessons } = await supabase
        .from('user_progress')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('status', 'completed');

      // AI queries count
      const { count: aiQueriesCount } = await supabase
        .from('ai_usage_logs')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId);

      return {
        user: profile as DbUserProfile,
        recentActivities: (activities || []) as UserActivityRecord[],
        completedLessons: completedLessons || 0,
        aiQueriesCount: aiQueriesCount || 0
      };
    } catch (err: any) {
      return { user: null, recentActivities: [], completedLessons: 0, aiQueriesCount: 0, error: err.message };
    }
  }

  /**
   * Foydalanuvchi statusini o'zgartirish (Active / Suspended / Banned)
   */
  public static async updateUserStatus(
    adminUserId: string,
    adminEmail: string,
    targetUserId: string,
    newStatus: 'active' | 'suspended' | 'banned'
  ): Promise<{ success: boolean; error?: string }> {
    if (!isSupabaseConfigured || !supabase) {
      return { success: false, error: 'Supabase ulanmagan' };
    }

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ account_status: newStatus })
        .eq('id', targetUserId);

      if (error) throw error;

      // Log audit
      await this.logAdminAction({
        admin_id: adminUserId,
        admin_email: adminEmail,
        action: `update_user_status_to_${newStatus}`,
        target_type: 'user',
        target_id: targetUserId,
        details: { newStatus }
      });

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  /**
   * AI Usage Analytics: Barcha AI modellari bo'yicha to'liq monitoring
   */
  public static async getAIAnalytics(): Promise<{
    analytics: AIModelUsageAnalytics[];
    totalActiveNowCount: number;
    mostPopularModel: string;
    totalErrors: number;
    error?: string;
  }> {
    if (!isSupabaseConfigured || !supabase) {
      return {
        analytics: [],
        totalActiveNowCount: 0,
        mostPopularModel: 'Mavjud emas',
        totalErrors: 0
      };
    }

    try {
      // 1. Get all AI models
      const { data: models } = await supabase
        .from('ai_models')
        .select('*')
        .order('tier_level', { ascending: true });

      // 2. Get all AI usage logs
      const { data: logs } = await supabase
        .from('ai_usage_logs')
        .select('*')
        .order('created_at', { ascending: false });

      // 3. Get profiles to map selected AI models and active users
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, username, email, selected_ai_model, last_active_at');

      const allModels = models || [];
      const allLogs = logs || [];
      const allProfiles = profiles || [];

      const todayStart = new Date();
      todayStart.setHours(0, 0, 0, 0);

      const thirtyMinsAgo = new Date(Date.now() - 30 * 60 * 1000);

      // Foydalanuvchilar hozir AI ishlatyaptimi (oxirgi 30 daqiqada AI log yozganlar)
      const activeUserIds = new Set<string>();
      allLogs.forEach(l => {
        if (l.user_id && new Date(l.created_at) >= thirtyMinsAgo) {
          activeUserIds.add(l.user_id);
        }
      });

      let totalErrors = 0;
      let maxReqs = -1;
      let mostPopularModel = 'Hech qaysi model ishlatilmagan';

      const analytics: AIModelUsageAnalytics[] = allModels.map(m => {
        const modelLogs = allLogs.filter(
          l => l.ai_model_code === m.code || l.model_name === m.name
        );
        const todayLogs = modelLogs.filter(l => new Date(l.created_at) >= todayStart);
        const errorLogs = modelLogs.filter(l => l.status === 'error');
        totalErrors += errorLogs.length;

        // Ushbu modelni tanlagan yoki undan foydalangan foydalanuvchilar
        const usersForModel = allProfiles.filter(
          p => p.selected_ai_model === m.name || p.selected_ai_model === m.code
        );

        const totalTokens = modelLogs.reduce((acc, l) => acc + (l.total_tokens || 0), 0);
        const totalLatency = modelLogs.reduce((acc, l) => acc + (l.latency_ms || 0), 0);
        const avgLatency = modelLogs.length > 0 ? Math.round(totalLatency / modelLogs.length) : 0;

        if (modelLogs.length > maxReqs && modelLogs.length > 0) {
          maxReqs = modelLogs.length;
          mostPopularModel = m.name;
        }

        return {
          code: m.code,
          name: m.name,
          tier_level: m.tier_level,
          model_identifier: m.model_identifier,
          active_users_count: usersForModel.length,
          users_list: usersForModel.map(u => ({ id: u.id, username: u.username, email: u.email })),
          total_requests: modelLogs.length,
          today_requests: todayLogs.length,
          last_used_at: modelLogs[0]?.created_at || null,
          total_tokens: totalTokens,
          error_count: errorLogs.length,
          average_latency_ms: avgLatency
        };
      });

      return {
        analytics,
        totalActiveNowCount: activeUserIds.size,
        mostPopularModel,
        totalErrors
      };
    } catch (err: any) {
      return {
        analytics: [],
        totalActiveNowCount: 0,
        mostPopularModel: 'Mavjud emas',
        totalErrors: 0,
        error: err.message
      };
    }
  }

  /**
   * User Activity Stream: Barcha foydalanuvchilar harakatlari oqimi
   */
  public static async getUserActivities(limit = 50): Promise<{
    activities: UserActivityRecord[];
    error?: string;
  }> {
    if (!isSupabaseConfigured || !supabase) {
      return { activities: [] };
    }

    try {
      const { data, error } = await supabase
        .from('user_activity')
        .select(`
          id,
          user_id,
          activity_type,
          title,
          details,
          xp_earned,
          created_at,
          profiles:user_id ( username, email )
        `)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;

      const mapped: UserActivityRecord[] = (data || []).map((row: any) => ({
        id: row.id,
        user_id: row.user_id,
        user_name: row.profiles?.username || 'Talaba',
        user_email: row.profiles?.email || '',
        activity_type: row.activity_type,
        title: row.title,
        details: row.details,
        xp_earned: row.xp_earned || 0,
        created_at: row.created_at
      }));

      return { activities: mapped };
    } catch (err: any) {
      return { activities: [], error: err.message };
    }
  }

  /**
   * AI Models katalogini olish
   */
  public static async getAIModelsCatalog(): Promise<{
    models: AIModelRecord[];
    error?: string;
  }> {
    if (!isSupabaseConfigured || !supabase) {
      return { models: [] };
    }

    try {
      const { data, error } = await supabase
        .from('ai_models')
        .select('*')
        .order('daily_request_limit', { ascending: true });

      if (error) throw error;

      return { models: (data || []) as AIModelRecord[] };
    } catch (err: any) {
      return { models: [], error: err.message };
    }
  }

  /**
   * Admin Audit Logs
   */
  public static async getAuditLogs(limit = 50): Promise<{
    logs: AdminAuditLog[];
    error?: string;
  }> {
    if (!isSupabaseConfigured || !supabase) {
      return { logs: [] };
    }

    try {
      const { data, error } = await supabase
        .from('admin_audit_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;

      return { logs: (data || []) as AdminAuditLog[] };
    } catch (err: any) {
      return { logs: [], error: err.message };
    }
  }

  /**
   * Yangi admin audit log yozish
   */
  public static async logAdminAction(log: Omit<AdminAuditLog, 'id' | 'created_at'>): Promise<void> {
    if (!isSupabaseConfigured || !supabase) return;

    try {
      await supabase.from('admin_audit_logs').insert([log]);
    } catch (err) {
      console.warn('Failed to insert admin audit log:', err);
    }
  }

  /**
   * Tizim salomatligi (System Health Status)
   */
  public static async checkSystemHealth(): Promise<SystemHealthStatus> {
    const start = performance.now();
    const result: SystemHealthStatus = {
      supabaseConnected: false,
      supabaseUrl: import.meta.env.VITE_SUPABASE_URL || 'Aniqlanmagan',
      authHealthy: false,
      databaseSchemaReady: false,
      aiServiceHealthy: Boolean(localStorage.getItem('mytech_gemini_api_key') || localStorage.getItem('mytech_gemini_key') || isSupabaseConfigured),
      activeConnectionsCount: 1,
      lastPingMs: 0,
      status: 'error'
    };

    if (!isSupabaseConfigured || !supabase) {
      return result;
    }

    try {
      // 1. Ping DB
      const { data, error } = await supabase.from('profiles').select('id').limit(1);
      const ping = Math.round(performance.now() - start);
      result.lastPingMs = ping;

      if (!error) {
        result.supabaseConnected = true;
        result.databaseSchemaReady = true;
      } else {
        result.supabaseConnected = true; // network reachable
        result.databaseSchemaReady = false; // schema missing
      }

      // 2. Check Auth session
      const { data: sessionData } = await supabase.auth.getSession();
      result.authHealthy = Boolean(sessionData);

      if (result.supabaseConnected && result.databaseSchemaReady) {
        result.status = 'healthy';
      } else if (result.supabaseConnected) {
        result.status = 'degraded';
      } else {
        result.status = 'error';
      }

      return result;
    } catch (err) {
      result.lastPingMs = Math.round(performance.now() - start);
      result.status = 'error';
      return result;
    }
  }
}
