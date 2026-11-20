// ============================================================================
// MYTECH ACADEMY — ADMIN USER DETAILS INSPECTION
// Full User Progress, Recent Activities & AI Engagement Statistics
// ============================================================================

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  User,
  Mail,
  Calendar,
  Clock,
  Award,
  Zap,
  BookOpen,
  Brain,
  Shield,
  Bot,
  Compass,
  CheckCircle2,
  Ban,
  Activity,
  AlertCircle
} from 'lucide-react';
import { AdminService } from '../../services/adminService';
import { DbUserProfile, UserActivityRecord } from '../../types/admin';
import { useAuth } from '../../context/AuthContext';
import { AITierService } from '../../services/aiTierService';
import { AI_TIER_ORDER } from '../../data/aiTierData';
import { AITierLevel } from '../../types/aiTier';

export const AdminUserDetailsPage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const { user: currentAdmin } = useAuth();

  const [user, setUser] = useState<DbUserProfile | null>(null);
  const [activities, setActivities] = useState<UserActivityRecord[]>([]);
  const [completedLessons, setCompletedLessons] = useState(0);
  const [aiQueriesCount, setAiQueriesCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isUpdatingTier, setIsUpdatingTier] = useState(false);

  const handleUpdateUserAITier = async (newTier: AITierLevel) => {
    if (!user || isUpdatingTier) return;
    setIsUpdatingTier(true);
    try {
      const res = await AITierService.assignUserTier(
        currentAdmin.id,
        currentAdmin.email,
        user.id,
        newTier
      );
      if (res.success) {
        setUser((prev) => (prev ? { ...prev, selected_ai_model: `AI ${newTier}` } : null));
      }
    } finally {
      setIsUpdatingTier(false);
    }
  };

  useEffect(() => {
    if (!userId) return;
    setIsLoading(true);

    AdminService.getUserDetails(userId).then((res) => {
      setUser(res.user);
      setActivities(res.recentActivities);
      setCompletedLessons(res.completedLessons);
      setAiQueriesCount(res.aiQueriesCount);
      setIsLoading(false);
    });
  }, [userId]);

  const handleToggleStatus = async () => {
    if (!user) return;
    const newStatus = user.account_status === 'active' ? 'suspended' : 'active';
    setIsUpdatingStatus(true);
    try {
      const res = await AdminService.updateUserStatus(
        currentAdmin.id,
        currentAdmin.email,
        user.id,
        newStatus
      );
      if (res.success) {
        setUser(prev => (prev ? { ...prev, account_status: newStatus } : null));
      }
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-muted-foreground">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-3" />
        <span className="text-xs font-semibold">Talaba ma'lumotlari tahlil qilinmoqda...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto py-20 text-center">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-foreground">Talaba topilmadi</h3>
        <p className="text-xs text-muted-foreground mb-4">
          Bunday ID ga ega foydalanuvchi ma'lumotlar bazasida mavjud emas.
        </p>
        <Link
          to="/admin/users"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Foydalanuvchilar ro'yxatiga qaytish</span>
        </Link>
      </div>
    );
  }

  const regDate = new Date(user.created_at).toLocaleDateString('uz-UZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const lastActiveDate = new Date(user.last_active_at).toLocaleDateString('uz-UZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top back link */}
      <div>
        <Link
          to="/admin/users"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Foydalanuvchilar ro'yxatiga qaytish</span>
        </Link>
      </div>

      {/* Main Profile Header Card */}
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-black text-2xl shadow-inner">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-foreground">{user.username}</h2>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  user.account_status === 'active'
                    ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                }`}
              >
                {user.account_status.toUpperCase()}
              </span>
              {user.role === 'admin' && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] font-bold font-mono">
                  SUPER ADMIN
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">{user.email}</p>
            <p className="text-[11px] text-muted-foreground font-mono mt-1">ID: {user.id}</p>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleToggleStatus}
          disabled={isUpdatingStatus}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shadow-sm ${
            user.account_status === 'active'
              ? 'bg-rose-500 text-white hover:bg-rose-600'
              : 'bg-emerald-500 text-white hover:bg-emerald-600'
          }`}
        >
          {user.account_status === 'active' ? (
            <>
              <Ban className="w-4 h-4" />
              <span>Hisobni To'xtatish (Suspend)</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Hisobni Faollashtirish</span>
            </>
          )}
        </button>
      </div>

      {/* Metrics 4-Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-semibold text-muted-foreground block mb-1">Daraja (Level)</span>
          <span className="text-2xl font-black text-foreground">Lvl {user.user_level}</span>
          <span className="text-[11px] text-muted-foreground font-mono block mt-1">
            {user.total_xp.toLocaleString()} umumiy XP
          </span>
        </div>

        <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-semibold text-muted-foreground block mb-1">Tugatgan Darslari</span>
          <span className="text-2xl font-black text-cyan-500">{completedLessons}</span>
          <span className="text-[11px] text-muted-foreground block mt-1">Ta'lim modullari</span>
        </div>

        <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-semibold text-muted-foreground block mb-1">3D Hamroh Bosqichi</span>
          <span className="text-2xl font-black text-emerald-500">Tier {user.companion_level}</span>
          <span className="text-[11px] text-muted-foreground block mt-1">Evolution holati</span>
        </div>

        <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-semibold text-muted-foreground block mb-1">AI Muloqotlari</span>
          <span className="text-2xl font-black text-rose-500">{aiQueriesCount}</span>
          <span className="text-[11px] text-muted-foreground block mt-1">{user.selected_ai_model || 'AI Basic'}</span>
        </div>
      </div>

      {/* Profile Details & Metadata */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* System Attributes */}
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            <span>Tizim va Ta'lim Sozlamalari</span>
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-border">
              <span className="text-muted-foreground">O'rganayotgan Yo'nalishi:</span>
              <span className="font-bold text-foreground capitalize">{user.current_learning_path}</span>
            </div>
            <div className="py-2 border-b border-border space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Biriktirilgan AI Darajasi:</span>
                <span className="font-mono font-bold text-primary">{user.selected_ai_model || 'AI Basic'}</span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {AI_TIER_ORDER.map((tier) => {
                  const isCurrent = (user.selected_ai_model || 'AI Basic').includes(tier);
                  return (
                    <button
                      key={tier}
                      onClick={() => handleUpdateUserAITier(tier)}
                      disabled={isUpdatingTier || isCurrent}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition ${
                        isCurrent
                          ? 'bg-primary text-primary-foreground border-primary font-bold shadow-xs'
                          : 'bg-muted/60 text-muted-foreground hover:text-foreground border-border hover:bg-muted'
                      }`}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex justify-between py-1.5 border-b border-border">
              <span className="text-muted-foreground">Platformadagi Rol:</span>
              <span className="font-mono font-bold text-foreground capitalize">{user.role}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-border">
              <span className="text-muted-foreground">Ro'yxatdan O'tgan Sana:</span>
              <span className="font-mono text-muted-foreground">{regDate}</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-muted-foreground">Oxirgi Faoliyat Vaqti:</span>
              <span className="font-mono text-emerald-500">{lastActiveDate}</span>
            </div>
          </div>
        </div>

        {/* Security & Privacy Card */}
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm space-y-3">
          <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span>Xavfsizlik va Maxfiylik Kafolati</span>
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            MYTECH ACADEMY arxitekturasiga ko'ra:
          </p>
          <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-5">
            <li>Talabaning parollari shifrlangan (bcrypt/Argon2) va hech qachon ko'rsatilmaydi.</li>
            <li>Shaxsiy AI suhbatlari matnlari admin panelga olib chiqilmaydi.</li>
            <li>Faqat faoliyat metama'lumotlari va tizim ko'rsatkichlari saqlanadi.</li>
          </ul>
        </div>
      </div>

      {/* Recent Activity Timeline */}
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        <h3 className="font-bold text-sm text-foreground flex items-center gap-2 mb-4">
          <Activity className="w-4 h-4 text-primary" />
          <span>Talabaning Oxirgi Faoliyatlari (Activity Stream)</span>
        </h3>
        {activities.length === 0 ? (
          <p className="text-xs text-muted-foreground py-4 text-center">
            Hozircha faoliyat qaydnomalari mavjud emas.
          </p>
        ) : (
          <div className="space-y-3">
            {activities.map((act) => {
              const timeStr = new Date(act.created_at).toLocaleDateString('uz-UZ', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              });
              return (
                <div
                  key={act.id}
                  className="flex items-center justify-between p-3 rounded-2xl bg-muted/40 border border-border text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <div>
                      <p className="font-bold text-foreground">{act.title}</p>
                      <span className="text-[10px] text-muted-foreground font-mono capitalize">
                        {act.activity_type.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    {act.xp_earned > 0 && (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-mono font-bold text-[10px] mr-2">
                        +{act.xp_earned} XP
                      </span>
                    )}
                    <span className="text-muted-foreground font-mono text-[11px]">{timeStr}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
