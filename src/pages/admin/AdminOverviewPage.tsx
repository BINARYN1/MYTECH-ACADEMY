// ============================================================================
// MYTECH ACADEMY — ADMIN OVERVIEW DASHBOARD
// Key Performance Indicators, Real Trends & Activity Dynamics
// ============================================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserPlus,
  Zap,
  TrendingUp,
  BookOpen,
  Award,
  FolderGit2,
  Brain,
  CheckCircle2,
  RefreshCw,
  ArrowUpRight,
  Shield,
  Clock,
  Cpu,
  Globe,
  Terminal,
  ShieldCheck
} from 'lucide-react';
import { AdminService } from '../../services/adminService';
import { AdminDashboardStats } from '../../types/admin';

export const AdminOverviewPage: React.FC = () => {
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const fetchStats = async () => {
    setIsLoading(true);
    setErrorNotice(null);
    try {
      const res = await AdminService.getDashboardStats();
      setStats(res.stats);
      if (res.error) {
        setErrorNotice(res.error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const kpis = [
    {
      title: 'Jami Foydalanuvchilar',
      value: stats?.totalUsers ?? 0,
      sub: `${stats?.registeredToday ?? 0} ta bugun qo'shildi`,
      icon: Users,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20'
    },
    {
      title: 'Hozir Faol Talabalar',
      value: stats?.activeNow ?? 0,
      sub: 'Oxirgi 30 daqiqada onlayn',
      icon: Zap,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20'
    },
    {
      title: '7 Kunlik Faollar',
      value: stats?.active7Days ?? 0,
      sub: `30 kunlik: ${stats?.active30Days ?? 0} talaba`,
      icon: TrendingUp,
      color: 'text-violet-500',
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/20'
    },
    {
      title: 'Tugatilgan Darslar',
      value: stats?.totalCompletedLessons ?? 0,
      sub: `O'rtacha daraja: Lvl ${stats?.averageUserLevel ?? 1}`,
      icon: BookOpen,
      color: 'text-cyan-500',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20'
    },
    {
      title: 'Bajarilgan Questlar',
      value: stats?.totalCompletedQuests ?? 0,
      sub: 'RPG missiyalari yechildi',
      icon: Award,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20'
    },
    {
      title: 'Yaratilgan Loyihalar',
      value: stats?.totalCreatedProjects ?? 0,
      sub: 'Amaliy kod laboratoriyasi',
      icon: FolderGit2,
      color: 'text-fuchsia-500',
      bg: 'bg-fuchsia-500/10',
      border: 'border-fuchsia-500/20'
    },
    {
      title: 'Jami AI So\'rovlari',
      value: stats?.totalAIRequests ?? 0,
      sub: `${stats?.todayAIRequests ?? 0} ta bugun bajarildi`,
      icon: Brain,
      color: 'text-rose-500',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20'
    },
    {
      title: 'AI Muvaffaqiyat Foizi',
      value: `${stats?.aiSuccessRate ?? 100}%`,
      sub: 'Xatosiz javoblar ulushi',
      icon: CheckCircle2,
      color: 'text-teal-500',
      bg: 'bg-teal-500/10',
      border: 'border-teal-500/20'
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner & Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-foreground">
            Boshqaruv Paneli — Umumiy Statistika
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            MYTECH ACADEMY real-time ma'lumotlar bazasi va sun'iy intellekt monitoringi
          </p>
        </div>
        <button
          onClick={fetchStats}
          disabled={isLoading}
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Yangilash</span>
        </button>
      </div>

      {errorNotice && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs flex items-center justify-between">
          <span>{errorNotice}</span>
          <span className="font-mono text-[10px]">Supabase Schema Check</span>
        </div>
      )}

      {/* Quick Action: 5-Tier AI Management */}
      <div className="p-5 rounded-xl bg-card border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-md shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-foreground">5 Ta AI Darajasi & 3D Personajlar Boshqaruvi</h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              Basic, Standard, Advanced, Expert va Premium modellarini boshqaring, 3D personajlarni ko'ring va foydalanuvchilarga biriktiring.
            </p>
          </div>
        </div>
        <Link
          to="/admin/ai-management"
          className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs shadow-sm hover:opacity-90 transition shrink-0"
        >
          AI Managementga o'tish &rarr;
        </Link>
      </div>

      {/* KPI 8-Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-muted-foreground">
                  {kpi.title}
                </span>
                <div className={`w-8 h-8 rounded-xl ${kpi.bg} ${kpi.color} border ${kpi.border} flex items-center justify-center`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-foreground tracking-tight">
                {isLoading ? (
                  <div className="h-7 w-16 bg-muted animate-pulse rounded" />
                ) : (
                  kpi.value
                )}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">
                {kpi.sub}
              </p>
            </div>
          );
        })}
      </div>

      {/* 7-Day Activity & AI Query Dynamic Chart */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-base font-bold text-foreground">
              Oxirgi 7 Kunlik Faollik Dinamikasi
            </h3>
            <p className="text-xs text-muted-foreground">
              Kunlik faol foydalanuvchilar soni va AI so'rovlari oqimi
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-primary inline-block" />
              <span className="text-muted-foreground">Faol Foydalanuvchilar</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
              <span className="text-muted-foreground">AI Muloqotlari</span>
            </div>
          </div>
        </div>

        {/* Dynamic SVG / HTML Bar Chart */}
        {stats?.dailyActiveTrend && stats.dailyActiveTrend.length > 0 ? (
          <div className="h-64 flex items-end gap-3 sm:gap-6 pt-6 border-b border-border pb-2">
            {stats.dailyActiveTrend.map((item, i) => {
              const maxUsers = Math.max(...stats.dailyActiveTrend.map(t => t.users), 1);
              const maxQueries = Math.max(...stats.dailyActiveTrend.map(t => t.aiQueries), 1);
              const userHeightPercent = Math.max(10, Math.round((item.users / maxUsers) * 80));
              const queryHeightPercent = Math.max(10, Math.round((item.aiQueries / maxQueries) * 80));

              return (
                <div key={i} className="flex-1 flex flex-col items-center h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-1 sm:gap-2 h-full">
                    {/* User bar */}
                    <div
                      style={{ height: `${userHeightPercent}%` }}
                      className="w-1/2 max-w-[28px] bg-primary rounded-t-lg transition-all group-hover:brightness-110 relative"
                      title={`${item.date}: ${item.users} ta foydalanuvchi`}
                    >
                      <span className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono bg-card border px-1 rounded shadow">
                        {item.users}
                      </span>
                    </div>
                    {/* AI bar */}
                    <div
                      style={{ height: `${queryHeightPercent}%` }}
                      className="w-1/2 max-w-[28px] bg-rose-500/80 rounded-t-lg transition-all group-hover:brightness-110 relative"
                      title={`${item.date}: ${item.aiQueries} ta AI so'rovi`}
                    >
                      <span className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono bg-card border px-1 rounded shadow">
                        {item.aiQueries}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground mt-2 truncate w-full text-center">
                    {item.date}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="h-48 flex flex-col items-center justify-center text-center p-4 border border-dashed border-border rounded-2xl">
            <Clock className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-xs text-muted-foreground font-semibold">
              Hozircha trend ma'lumotlari shakllanmagan. Foydalanuvchilar faollashishi bilan grafik real vaqtda to'ladi.
            </p>
          </div>
        )}
      </div>

      {/* Ecosystem Architecture & Deep Intelligence Telemetry */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
          <div>
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span>MYTECH Ekosistema & Koinot Telemetriyasi</span>
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              3D Ta'lim Koinoti, Virtual Laboratoriyalar, Central AI Brain va Git Workspace holati
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-mono font-bold self-start sm:self-auto">
            BARCHA TIZIMLAR FAOL (100% ONLINE)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <Globe className="w-4 h-4 text-cyan-500" />
              <span>3D Ta'lim Koinoti</span>
            </div>
            <div className="text-xl font-bold font-mono text-cyan-500">10 Dunyo / 60+ Sektor</div>
            <p className="text-[11px] text-muted-foreground">
              HTML, CSS, JS, React, Python, Backend, AI, Robotics, Cyber, GameDev
            </p>
          </div>

          <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <Brain className="w-4 h-4 text-violet-500" />
              <span>Central AI Brain</span>
            </div>
            <div className="text-xl font-bold font-mono text-violet-500">6 Domen / 5 Model</div>
            <p className="text-[11px] text-muted-foreground">
              Coding, Pedagogy, Project, Robotics, Career, Companion yo'naltirgichi
            </p>
          </div>

          <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <Cpu className="w-4 h-4 text-emerald-500" />
              <span>Virtual Laboratoriya</span>
            </div>
            <div className="text-xl font-bold font-mono text-emerald-500">8 Virtual Lab</div>
            <p className="text-[11px] text-muted-foreground">
              Frontend, Backend, DB, Network, Cyber, Robotics, AI, GameDev
            </p>
          </div>

          <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <Terminal className="w-4 h-4 text-amber-500" />
              <span>VS Code Studio & Git</span>
            </div>
            <div className="text-xl font-bold font-mono text-amber-500">Linux / Git CLI</div>
            <p className="text-[11px] text-muted-foreground">
              Branching, commit simulyatsiyasi va 5-kriteriyali AI kod sifati auditi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
