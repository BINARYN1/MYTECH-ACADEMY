// ============================================================================
// MYTECH ACADEMY — AI MODELS VISUAL SHOWCASE & COMPARISON GALLERY
// Visual Identity, Live Interactive Sandbox & Multi-Model Technical Benchmark
// ============================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  Cpu,
  Brain,
  Zap,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  ArrowRight,
  Send,
  Loader2,
  Layers,
  Scale,
  Maximize2,
  X,
  ExternalLink,
  MessageSquare,
  BarChart3,
  Check,
  ShieldCheck,
  Bot
} from 'lucide-react';
import { AI_SHOWCASE_MODELS, AIShowcaseModel } from '../../data/aiShowcaseData';
import { AILogoRenderer } from '../../components/admin/AILogos';
import { AdminService } from '../../services/adminService';
import { AIModelUsageAnalytics } from '../../types/admin';
import { CompanionAIService } from '../../services/companionAIService';

export const AdminAIShowcasePage: React.FC = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'cards' | 'compare'>('cards');
  const [selectedModel, setSelectedModel] = useState<AIShowcaseModel | null>(null);
  const [analytics, setAnalytics] = useState<Record<string, AIModelUsageAnalytics>>({});
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'testing' | 'disabled'>('all');

  // Test Chat state inside preview modal
  const [testPrompt, setTestPrompt] = useState('');
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [isTestingApi, setIsTestingApi] = useState(false);
  const [testLatency, setTestLatency] = useState<number | null>(null);

  useEffect(() => {
    // Load real-time usage stats from database
    AdminService.getAIAnalytics().then((res) => {
      const map: Record<string, AIModelUsageAnalytics> = {};
      res.analytics.forEach((a) => {
        map[a.code] = a;
      });
      setAnalytics(map);
    });
  }, []);

  const handleOpenPreview = (model: AIShowcaseModel) => {
    setSelectedModel(model);
    setTestPrompt(model.samplePrompt);
    setTestResponse(model.sampleResponse);
    setTestLatency(null);
  };

  const handleRunLiveTest = async () => {
    if (!testPrompt.trim() || !selectedModel) return;
    setIsTestingApi(true);
    setTestLatency(null);

    const startTime = performance.now();
    try {
      // Use live companion AI or safe fallback engine
      const res = await CompanionAIService.askCompanion('tech_hacker', testPrompt);
      const latency = Math.round(performance.now() - startTime);
      setTestResponse(res.text);
      setTestLatency(latency);
    } catch (err: any) {
      setTestResponse(`Xatolik yuz berdi: ${err.message || 'API javob bermadi'}`);
    } finally {
      setIsTestingApi(false);
    }
  };

  const filteredModels = AI_SHOWCASE_MODELS.filter((m) => {
    if (statusFilter === 'all') return true;
    return m.status === statusFilter;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-mono font-bold uppercase tracking-wider">
              Visual Identity & Playground
            </span>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2.5">
            <Sparkles className="w-7 h-7 text-primary" />
            <span>AI Gallery & Models Showcase</span>
          </h2>
          <p className="text-xs text-muted-foreground">
            MYTECH ACADEMY platformasidagi barcha rasmiy integratsiya qilingan sun'iy intellekt arxitekturalari ko'rgazmasi
          </p>
        </div>

        {/* View Switcher: Showcase Cards vs Side-by-Side Comparison */}
        <div className="flex items-center rounded-2xl bg-muted p-1 text-xs font-semibold self-start sm:self-auto border border-border">
          <button
            onClick={() => setActiveTab('cards')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition ${
              activeTab === 'cards'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Vizual Kartalar</span>
          </button>
          <button
            onClick={() => setActiveTab('compare')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition ${
              activeTab === 'compare'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>Taqqoslash Jadvali (Compare)</span>
          </button>
        </div>
      </div>

      {/* Filter Chips Bar */}
      {activeTab === 'cards' && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-muted-foreground text-xs font-medium mr-1">Holati:</span>
          {(['all', 'active', 'testing', 'disabled'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl capitalize font-medium transition ${
                statusFilter === st
                  ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                  : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border'
              }`}
            >
              {st === 'all' && 'Barcha Modellar (5)'}
              {st === 'active' && 'Faol (Active)'}
              {st === 'testing' && 'Test Rejimida (Sandbox)'}
              {st === 'disabled' && 'O‘chirilgan'}
            </button>
          ))}
        </div>
      )}

      {/* =================================================================== */}
      {/* 1. VISUAL CARDS GRID VIEW                                           */}
      {/* =================================================================== */}
      {activeTab === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModels.map((model) => {
            const stat = analytics[model.code];
            const activeUsers = stat?.active_users_count ?? 0;
            const totalReqs = stat?.total_requests ?? 0;

            return (
              <div
                key={model.id}
                className="group relative bg-card border border-border rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
                style={{
                  borderColor: `${model.accentColor}30`
                }}
              >
                {/* Glow backdrop flare */}
                <div
                  className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: model.accentColor }}
                />

                <div>
                  {/* Top Header: Logo + Badges */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center p-2.5 shadow-md border"
                        style={{
                          backgroundColor: `${model.accentColor}15`,
                          borderColor: `${model.accentColor}40`
                        }}
                      >
                        <AILogoRenderer type={model.logoType} className="w-7 h-7" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-black text-foreground text-base tracking-tight">
                            {model.name}
                          </h3>
                        </div>
                        <span className="text-[11px] font-mono font-semibold" style={{ color: model.accentColor }}>
                          {model.version}
                        </span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                        model.status === 'active'
                          ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                          : model.status === 'testing'
                          ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                          : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                      }`}
                    >
                      {model.status === 'active' && 'Faol'}
                      {model.status === 'testing' && 'Test Rejimi'}
                      {model.status === 'disabled' && 'O‘chirilgan'}
                    </span>
                  </div>

                  {/* Tagline & Description */}
                  <p className="text-xs font-semibold text-foreground/90 mb-1.5">
                    {model.tagline}
                  </p>
                  <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                    {model.description}
                  </p>

                  {/* Key Tasks List */}
                  <div className="space-y-1.5 mb-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold block">
                      Vazifalari & Imkoniyatlari:
                    </span>
                    {model.tasks.slice(0, 3).map((task, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-foreground/80">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="truncate">{task}</span>
                      </div>
                    ))}
                  </div>

                  {/* Quick Specs Pill Badges */}
                  <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-muted/40 border border-border text-[11px] font-mono mb-4">
                    <div>
                      <span className="text-muted-foreground block text-[10px]">Kontekst:</span>
                      <strong className="text-foreground">{model.contextWindow}</strong>
                    </div>
                    <div>
                      <span className="text-muted-foreground block text-[10px]">O‘rtacha tezlik:</span>
                      <strong className="text-emerald-500">~{model.avgLatencyMs} ms</strong>
                    </div>
                  </div>
                </div>

                {/* Footer Stats & Actions */}
                <div className="pt-4 border-t border-border space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-muted-foreground">Foydalanuvchilar:</span>
                    <strong className="text-foreground">{activeUsers} ta talaba</strong>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-muted-foreground">Jami so‘rovlar:</span>
                    <strong className="text-primary">{totalReqs.toLocaleString()} ta</strong>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => handleOpenPreview(model)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-90 transition shadow-sm"
                    >
                      <span>Preview & Test</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => navigate('/admin/ai-analytics')}
                      className="p-2.5 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition"
                      title="AI Analitikasiga o‘tish"
                    >
                      <BarChart3 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* =================================================================== */}
      {/* 2. SIDE-BY-SIDE TECHNICAL COMPARISON TABLE                          */}
      {/* =================================================================== */}
      {activeTab === 'compare' && (
        <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-border">
            <h3 className="text-base font-bold text-foreground">
              MYTECH AI Modellari Texnik Taqqoslash Matritsasi
            </h3>
            <p className="text-xs text-muted-foreground">
              Barcha 5 ta model parametrlarining rasmiy taqqoslanishi
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-mono uppercase text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 w-48">Parametr</th>
                  {AI_SHOWCASE_MODELS.map((m) => (
                    <th key={m.id} className="py-3.5 px-4 min-w-[160px]">
                      <div className="flex items-center gap-2">
                        <AILogoRenderer type={m.logoType} className="w-4 h-4" />
                        <span className="font-bold text-foreground">{m.name}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {/* 1. Model Identifier */}
                <tr className="hover:bg-muted/30">
                  <td className="py-3 px-4 font-semibold text-muted-foreground font-mono">Model Kodi</td>
                  {AI_SHOWCASE_MODELS.map((m) => (
                    <td key={m.id} className="py-3 px-4 font-mono font-semibold text-foreground">
                      {m.model_identifier}
                    </td>
                  ))}
                </tr>

                {/* 2. Provider */}
                <tr className="hover:bg-muted/30">
                  <td className="py-3 px-4 font-semibold text-muted-foreground font-mono">Provayder</td>
                  {AI_SHOWCASE_MODELS.map((m) => (
                    <td key={m.id} className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-lg bg-muted font-semibold text-[11px]">
                        {m.provider}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* 3. Context Window */}
                <tr className="hover:bg-muted/30">
                  <td className="py-3 px-4 font-semibold text-muted-foreground font-mono">Kontekst Hajmi</td>
                  {AI_SHOWCASE_MODELS.map((m) => (
                    <td key={m.id} className="py-3 px-4 font-mono font-bold text-foreground">
                      {m.contextWindow}
                    </td>
                  ))}
                </tr>

                {/* 4. Latency */}
                <tr className="hover:bg-muted/30">
                  <td className="py-3 px-4 font-semibold text-muted-foreground font-mono">O‘rtacha Tezlik</td>
                  {AI_SHOWCASE_MODELS.map((m) => (
                    <td key={m.id} className="py-3 px-4 font-mono font-bold text-emerald-500">
                      ~{m.avgLatencyMs} ms
                    </td>
                  ))}
                </tr>

                {/* 5. Max Output Tokens */}
                <tr className="hover:bg-muted/30">
                  <td className="py-3 px-4 font-semibold text-muted-foreground font-mono">Max Output</td>
                  {AI_SHOWCASE_MODELS.map((m) => (
                    <td key={m.id} className="py-3 px-4 font-mono text-muted-foreground">
                      {m.maxOutputTokens.toLocaleString()} tokens
                    </td>
                  ))}
                </tr>

                {/* 6. Free Limit */}
                <tr className="hover:bg-muted/30">
                  <td className="py-3 px-4 font-semibold text-muted-foreground font-mono">Kunlik Limit</td>
                  {AI_SHOWCASE_MODELS.map((m) => (
                    <td key={m.id} className="py-3 px-4 font-mono text-cyan-500 font-bold">
                      {m.freeLimitPerDay} so‘rov/kun
                    </td>
                  ))}
                </tr>

                {/* 7. Code Generation */}
                <tr className="hover:bg-muted/30">
                  <td className="py-3 px-4 font-semibold text-muted-foreground font-mono">Kod Generatsiyasi</td>
                  {AI_SHOWCASE_MODELS.map((m) => (
                    <td key={m.id} className="py-3 px-4">
                      {m.capabilities.codeGeneration ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <X className="w-4 h-4 text-muted-foreground" />
                      )}
                    </td>
                  ))}
                </tr>

                {/* 8. Voice & Speech */}
                <tr className="hover:bg-muted/30">
                  <td className="py-3 px-4 font-semibold text-muted-foreground font-mono">Ovozli Hamroh</td>
                  {AI_SHOWCASE_MODELS.map((m) => (
                    <td key={m.id} className="py-3 px-4">
                      {m.capabilities.voiceSpeech ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <span className="text-muted-foreground text-[10px]">—</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* 9. Supported Languages */}
                <tr className="hover:bg-muted/30">
                  <td className="py-3 px-4 font-semibold text-muted-foreground font-mono">Tillar</td>
                  {AI_SHOWCASE_MODELS.map((m) => (
                    <td key={m.id} className="py-3 px-4 text-[11px] text-muted-foreground">
                      {m.supportedLanguages.slice(0, 3).join(', ')}
                    </td>
                  ))}
                </tr>

                {/* 10. Real Usage from DB */}
                <tr className="hover:bg-muted/30 bg-muted/20">
                  <td className="py-3 px-4 font-semibold text-primary font-mono">Real Foydalanuvchilar</td>
                  {AI_SHOWCASE_MODELS.map((m) => {
                    const cnt = analytics[m.code]?.active_users_count || 0;
                    return (
                      <td key={m.id} className="py-3 px-4 font-mono font-bold text-foreground">
                        {cnt} ta talaba
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 3. AI PREVIEW & LIVE TEST PLAYGROUND MODAL                          */}
      {/* =================================================================== */}
      {selectedModel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-4xl max-h-[90vh] bg-card border rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            style={{ borderColor: `${selectedModel.accentColor}50` }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-muted/40 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center border"
                  style={{
                    backgroundColor: `${selectedModel.accentColor}15`,
                    borderColor: `${selectedModel.accentColor}40`
                  }}
                >
                  <AILogoRenderer type={selectedModel.logoType} className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-black text-foreground text-base">
                      {selectedModel.name}
                    </h3>
                    <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold" style={{ color: selectedModel.accentColor, backgroundColor: `${selectedModel.accentColor}15` }}>
                      {selectedModel.tier_level} Tier
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground font-mono">
                    {selectedModel.model_identifier} • {selectedModel.provider}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedModel(null);
                    navigate('/admin/ai-analytics');
                  }}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition"
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Statistikaga o‘tish</span>
                </button>
                <button
                  onClick={() => setSelectedModel(null)}
                  className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body: Split view (Specs on left, Live Chat on right) */}
            <div className="flex-1 flex flex-col md:flex-row overflow-y-auto">
              {/* Left Column: Specifications & Capabilities */}
              <div className="w-full md:w-80 p-6 border-b md:border-b-0 md:border-r border-border bg-muted/20 space-y-4">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold mb-2">
                    Model Imkoniyatlari:
                  </h4>
                  <div className="space-y-2 text-xs">
                    {selectedModel.tasks.map((task, i) => (
                      <div key={i} className="flex items-start gap-2 text-foreground">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-border space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Kontekst Hajmi:</span>
                    <strong className="text-foreground font-mono">{selectedModel.contextWindow}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Max Output:</span>
                    <strong className="text-foreground font-mono">{selectedModel.maxOutputTokens} tokens</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Kutilayotgan Latency:</span>
                    <strong className="text-emerald-500 font-mono">~{selectedModel.avgLatencyMs} ms</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tarif / Limit:</span>
                    <strong className="text-cyan-500 font-mono">{selectedModel.freeLimitPerDay} so‘rov/kun</strong>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-card border border-border text-[11px] text-muted-foreground">
                  <div className="flex items-center gap-1.5 text-foreground font-bold mb-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Xavfsiz Test Rejimi</span>
                  </div>
                  Admin panel sinovlari o‘quvchilar statistikasini buzmaydi va xavfsiz sandbox muhitida bajariladi.
                </div>
              </div>

              {/* Right Column: Live Chat & Preview Playground */}
              <div className="flex-1 flex flex-col p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    <span>Interaktiv Test Qutisi (Live Prompt Execution)</span>
                  </span>
                  {testLatency !== null && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-mono font-bold">
                      Javob tezligi: {testLatency} ms
                    </span>
                  )}
                </div>

                {/* Prompt Input */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-medium text-muted-foreground">
                    Test so‘rovi (Prompt):
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={testPrompt}
                      onChange={(e) => setTestPrompt(e.target.value)}
                      placeholder="Savol yoki kod yozing..."
                      className="flex-1 px-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                      onKeyDown={(e) => e.key === 'Enter' && handleRunLiveTest()}
                    />
                    <button
                      onClick={handleRunLiveTest}
                      disabled={isTestingApi || !testPrompt.trim()}
                      className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs flex items-center gap-1.5 hover:opacity-90 transition disabled:opacity-50 shadow-sm"
                    >
                      {isTestingApi ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Kutilmoqda...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Sinash</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Response Preview Box */}
                <div className="flex-1 flex flex-col space-y-1.5 min-h-[220px]">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    Model Javobi Ko‘rinishi (Response Render):
                  </span>
                  <div className="flex-1 p-4 rounded-2xl bg-muted/40 border border-border text-xs text-foreground font-mono leading-relaxed overflow-y-auto whitespace-pre-wrap select-text">
                    {testResponse || 'Hali so‘rov yuborilmadi. Yuqoridagi "Sinash" tugmasini bosing.'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
