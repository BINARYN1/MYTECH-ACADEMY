// ============================================================================
// MYTECH ACADEMY — ADMIN & DATABASE TYPES
// Super Admin Dashboard, Analytics, User Management & System Health
// ============================================================================

export type UserAccountStatus = 'active' | 'suspended' | 'banned';
export type UserPlatformRole = 'student' | 'researcher' | 'engineer' | 'admin' | 'super_admin';

export interface DbUserProfile {
  id: string;
  username: string;
  email: string;
  avatar_url?: string;
  user_level: number;
  total_xp: number;
  current_learning_path: string;
  companion_level: number;
  selected_ai_model: string;
  account_status: UserAccountStatus;
  role: UserPlatformRole;
  created_at: string;
  updated_at?: string;
  last_active_at: string;
  
  // Aggregate stats (calculated)
  completed_lessons_count?: number;
  completed_quests_count?: number;
  created_projects_count?: number;
  ai_requests_count?: number;
}

export interface AIModelRecord {
  id: string;
  code: string;
  name: string;
  tier_level: 'Basic' | 'Standard' | 'Advanced' | 'Expert' | 'Premium';
  provider: string;
  model_identifier: string;
  description: string;
  max_tokens_per_req: number;
  daily_request_limit: number;
  is_active: boolean;
  created_at: string;
}

export interface AIModelUsageAnalytics {
  code: string;
  name: string;
  tier_level: string;
  model_identifier: string;
  active_users_count: number;
  users_list: Array<{ id: string; username: string; email: string }>;
  total_requests: number;
  today_requests: number;
  last_used_at: string | null;
  total_tokens: number;
  error_count: number;
  average_latency_ms: number;
}

export interface UserActivityRecord {
  id: string;
  user_id: string;
  user_name?: string;
  user_email?: string;
  activity_type: 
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
  xp_earned: number;
  created_at: string;
}

export interface AdminAuditLog {
  id: string;
  admin_id: string;
  admin_email: string;
  action: string;
  target_type: 'user' | 'ai_model' | 'lesson' | 'settings' | 'security';
  target_id?: string;
  details?: Record<string, any>;
  created_at: string;
}

export interface AdminDashboardStats {
  totalUsers: number;
  registeredToday: number;
  activeNow: number; // Active in last 30 minutes
  active7Days: number;
  active30Days: number;
  totalCompletedLessons: number;
  totalCompletedQuests: number;
  totalCreatedProjects: number;
  averageUserLevel: number;
  totalAIRequests: number;
  todayAIRequests: number;
  aiSuccessRate: number;
  dailyActiveTrend: Array<{ date: string; users: number; aiQueries: number }>;
}

export interface SystemHealthStatus {
  supabaseConnected: boolean;
  supabaseUrl: string;
  authHealthy: boolean;
  databaseSchemaReady: boolean;
  aiServiceHealthy: boolean;
  activeConnectionsCount: number;
  lastPingMs: number;
  status: 'healthy' | 'degraded' | 'error';
}
