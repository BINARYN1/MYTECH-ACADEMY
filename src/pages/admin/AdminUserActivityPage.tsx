// ============================================================================
// MYTECH ACADEMY — REAL-TIME USER ACTIVITY MONITOR
// Tracks Lesson Progress, Courses, Quests, Skill Tree, Projects & AI Engagement
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  Activity,
  RefreshCw,
  BookOpen,
  Award,
  GitBranch,
  FolderGit2,
  Brain,
  LogIn,
  UserCheck,
  Clock,
  Sparkles,
  ShieldAlert,
  Search,
  Filter
} from 'lucide-react';
import { AdminService } from '../../services/adminService';
import { UserActivityRecord } from '../../types/admin';

export const AdminUserActivityPage: React.FC = () => {
  const [activities, setActivities] = useState<UserActivityRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchActivities = async () => {
    setIsLoading(true);
    try {
      const res = await AdminService.getUserActivities(100);
      setActivities(res.activities);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'lesson_start':
      case 'lesson_finish':
        return <BookOpen className="w-4 h-4 text-cyan-500" />;
      case 'quest_completed':
        return <Award className="w-4 h-4 text-amber-500" />;
      case 'skill_unlocked':
        return <GitBranch className="w-4 h-4 text-emerald-500" />;
      case 'project_saved':
        return <FolderGit2 className="w-4 h-4 text-fuchsia-500" />;
      case 'ai_chat':
        return <Brain className="w-4 h-4 text-rose-500" />;
      case 'login':
      case 'signup':
        return <LogIn className="w-4 h-4 text-blue-500" />;
      default:
        return <Activity className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const filtered = activities.filter((act) => {
    const matchType = typeFilter === 'all' || act.activity_type === typeFilter;
    const matchSearch =
      (act.user_name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (act.user_email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2.5">
            <Activity className="w-7 h-7 text-emerald-500" />
            <span>Foydalanuvchilar Faoliyati Monitori</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Real-vaqt rejimida talabalarning dars, kurs, quest, skill tree va loyihalar bo'yicha harakatlari
          </p>
        </div>
        <button
          onClick={fetchActivities}
          disabled={isLoading}
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Faoliyatni yangilash</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-card border border-border rounded-2xl p-4 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Talaba ismi, emaili yoki dars sarlavhasi bo'yicha qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
          />
        </div>

        <div className="w-full md:w-56">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
          >
            <option value="all">Barcha faoliyat turlari</option>
            <option value="lesson_finish">Tugatilgan darslar</option>
            <option value="lesson_start">Boshlangan darslar</option>
            <option value="quest_completed">Bajarilgan questlar</option>
            <option value="skill_unlocked">Ochilgan skill tree</option>
            <option value="project_saved">Saqlangan loyihalar</option>
            <option value="ai_chat">AI Muloqotlari</option>
            <option value="login">Tizimga kirishlar</option>
          </select>
        </div>
      </div>

      {/* Activities Timeline Stream */}
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        {isLoading ? (
          <div className="py-16 text-center text-muted-foreground">
            <RefreshCw className="w-7 h-7 animate-spin mx-auto mb-2 text-primary" />
            <span className="text-xs">Faoliyat oqimi yuklanmoqda...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-muted-foreground">
            <Clock className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="font-semibold text-foreground">Faoliyatlar topilmadi</p>
            <p className="text-xs mt-1">Foydalanuvchilar dars va topshiriqlarni bajarganda bu yerda real-time paydo bo'ladi.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((act) => {
              const dateStr = new Date(act.created_at).toLocaleDateString('uz-UZ', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              });

              return (
                <div
                  key={act.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-2xl bg-muted/30 hover:bg-muted/60 border border-border transition gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-card border border-border flex items-center justify-center shadow-xs">
                      {getActivityIcon(act.activity_type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground text-xs">
                          {act.user_name || 'Talaba'}
                        </span>
                        {act.user_email && (
                          <span className="text-[10px] text-muted-foreground font-mono hidden md:inline">
                            ({act.user_email})
                          </span>
                        )}
                        <span className="px-1.5 py-0.2 rounded bg-muted text-[10px] font-mono text-muted-foreground capitalize">
                          {act.activity_type.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-foreground/90 mt-0.5 font-medium">
                        {act.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 self-end sm:self-center">
                    {act.xp_earned > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-mono font-bold">
                        +{act.xp_earned} XP
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-muted-foreground">
                      {dateStr}
                    </span>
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
