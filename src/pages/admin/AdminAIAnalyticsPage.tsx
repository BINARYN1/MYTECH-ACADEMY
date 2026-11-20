// ============================================================================
// MYTECH ACADEMY — AI USAGE ANALYTICS & MONITORING
// Direct Answers to Key Admin Questions, Tier Insights & Error Distribution
// ============================================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Brain,
  Zap,
  TrendingUp,
  AlertTriangle,
  Users,
  CheckCircle2,
  Clock,
  Sparkles,
  RefreshCw,
  Cpu,
  Layers,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { AdminService } from '../../services/adminService';
import { AIModelUsageAnalytics } from '../../types/admin';

export const AdminAIAnalyticsPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<AIModelUsageAnalytics[]>([]);
  const [totalActiveNow, setTotalActiveNow] = useState<number>(0);
  const [mostPopularModel, setMostPopularModel] = useState<string>('Mavjud emas');
  const [totalErrors, setTotalErrors] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAIAnalytics = async () => {
    setIsLoading(true);
    try {
      const res = await AdminService.getAIAnalytics();
      setAnalytics(res.analytics);
      setTotalActiveNow(res.totalActiveNowCount);
      setMostPopularModel(res.mostPopularModel);
      setTotalErrors(res.totalErrors);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAIAnalytics();
  }, []);

  // Answer calculations
  const basicCount = analytics.find(a => a.tier_level === 'Basic')?.active_users_count || 0;
  const advancedCount = analytics.find(a => a.tier_level === 'Advanced')?.active_users_count || 0;
  
  // Model with highest errors
  const highestErrorModel = [...analytics].sort((a, b) => b.error_count - a.error_count)[0];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2.5">
            <Brain className="w-7 h-7 text-rose-500" />
            <span>AI Foydalanish Analitikasi</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Platformadagi barcha AI darajalari, so'rovlar oqimi, xatoliklar va real-time monitoring
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Link
            to="/admin/ai-showcase"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs shadow-sm hover:opacity-90 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Gallery Showcase</span>
          </Link>
          <button
            onClick={fetchAIAnalytics}
            disabled={isLoading}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Yangilash</span>
          </button>
        </div>
      </div>

      {/* 7 TA ASOSIY ADMIN SAVOLLARIGA JAVOB KARTALARI */}
      <div className="bg-gradient-to-r from-card to-muted/40 border border-border rounded-3xl p-6 shadow-sm">
        <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-primary" />
          <span>Super Admin — Tezkor Savol-Javoblar Paneli</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
          {/* Q1 */}
          <div className="p-3.5 rounded-2xl bg-card border border-border">
            <span className="text-muted-foreground block text-[11px] mb-1">
              1. Hozir nechta odam AI ishlatyapti?
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-emerald-500">{totalActiveNow}</span>
              <span className="text-[10px] text-muted-foreground font-mono">faol talaba (so'nggi 30 daqiqa)</span>
            </div>
          </div>

          {/* Q2 */}
          <div className="p-3.5 rounded-2xl bg-card border border-border">
            <span className="text-muted-foreground block text-[11px] mb-1">
              2. Nechta odam Basic AI ishlatyapti?
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-cyan-500">{basicCount}</span>
              <span className="text-[10px] text-muted-foreground font-mono">talaba tanlagan</span>
            </div>
          </div>

          {/* Q3 */}
          <div className="p-3.5 rounded-2xl bg-card border border-border">
            <span className="text-muted-foreground block text-[11px] mb-1">
              3. Nechta odam Advanced AI ishlatyapti?
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-violet-500">{advancedCount}</span>
              <span className="text-[10px] text-muted-foreground font-mono">talaba tanlagan</span>
            </div>
          </div>

          {/* Q4 */}
          <div className="p-3.5 rounded-2xl bg-card border border-border">
            <span className="text-muted-foreground block text-[11px] mb-1">
              4. Eng ko'p ishlatilayotgan AI qaysi?
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black text-primary truncate">{mostPopularModel}</span>
            </div>
          </div>

          {/* Q5 */}
          <div className="p-3.5 rounded-2xl bg-card border border-border">
            <span className="text-muted-foreground block text-[11px] mb-1">
              5. Jami xatoliklar (Errors) soni qancha?
            </span>
            <div className="flex items-center gap-2">
              <span className={`text-xl font-black ${totalErrors > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                {totalErrors}
              </span>
              <span className="text-[10px] text-muted-foreground font-mono">ta so'rov muvaffaqiyatsiz</span>
            </div>
          </div>

          {/* Q6 */}
          <div className="p-3.5 rounded-2xl bg-card border border-border">
            <span className="text-muted-foreground block text-[11px] mb-1">
              6. Eng ko'p xatolik kuzatilgan model qaysi?
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black text-foreground truncate">
                {highestErrorModel && highestErrorModel.error_count > 0 
                  ? `${highestErrorModel.name} (${highestErrorModel.error_count} ta)`
                  : 'Xatoliklar yo\'q (0 ta)'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* AI TIERS DETAILED CARDS & METRICS */}
      <div>
        <h3 className="text-base font-bold text-foreground mb-4">
          Barcha AI Darajalari va Modellari (Tiers Breakdown)
        </h3>

        {analytics.length === 0 ? (
          <div className="bg-card border border-border rounded-3xl p-12 text-center text-muted-foreground">
            <Brain className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <h4 className="font-bold text-foreground">AI Modellari Ma'lumotlari Bo'sh</h4>
            <p className="text-xs mt-1">
              Supabase bazasidagi <code className="font-mono">ai_models</code> jadvalida hali yozuvlar yo'q.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analytics.map((tier) => {
              const lastUsedStr = tier.last_used_at
                ? new Date(tier.last_used_at).toLocaleDateString('uz-UZ', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })
                : 'Ishlatilmagan (0)';

              return (
                <div
                  key={tier.code}
                  className="bg-card border border-border rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    {/* Tier Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-foreground text-sm">
                            {tier.name}
                          </h4>
                          <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20 text-[10px] font-mono font-bold">
                            {tier.tier_level}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground block mt-0.5">
                          {tier.model_identifier}
                        </span>
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-primary">
                        <Cpu className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Stats List */}
                    <div className="space-y-2 py-3 border-y border-border text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Foydalanuvchilar:</span>
                        <span className="font-bold text-foreground font-mono">
                          {tier.active_users_count} ta talaba
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Jami So'rovlar:</span>
                        <span className="font-bold text-foreground font-mono">
                          {tier.total_requests} ta
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bugungi So'rovlar:</span>
                        <span className="font-bold text-emerald-500 font-mono">
                          {tier.today_requests} ta
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Jami Token Sarfi:</span>
                        <span className="font-mono text-muted-foreground">
                          {tier.total_tokens.toLocaleString()} tokens
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Xatoliklar Soni:</span>
                        <span className={`font-mono font-bold ${tier.error_count > 0 ? 'text-rose-500' : 'text-muted-foreground'}`}>
                          {tier.error_count} ta
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">O'rtacha Tezlik (Latency):</span>
                        <span className="font-mono text-muted-foreground">
                          {tier.average_latency_ms} ms
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Oxirgi Foydalanilgan:</span>
                        <span className="font-mono text-muted-foreground text-[11px]">
                          {lastUsedStr}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Users attached to this model */}
                  <div className="mt-4 pt-3 border-t border-border">
                    <span className="text-[11px] font-semibold text-muted-foreground block mb-2">
                      Foydalanuvchilar ({tier.users_list.length}):
                    </span>
                    {tier.users_list.length === 0 ? (
                      <span className="text-[11px] text-muted-foreground italic">
                        Ushbu modelni hali hech kim tanlamagan (0)
                      </span>
                    ) : (
                      <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                        {tier.users_list.map((u) => (
                          <span
                            key={u.id}
                            className="px-2 py-0.5 rounded-lg bg-muted text-foreground text-[10px] font-mono border border-border"
                            title={u.email}
                          >
                            {u.username}
                          </span>
                        ))}
                      </div>
                    )}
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
