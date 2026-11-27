// ============================================================================
// MYTECH ACADEMY — SUPER ADMIN AI MANAGEMENT COMMAND CENTER
// 3D Preview, Side-by-side Comparator, User AI Level Assignment, Telemetry
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Bot,
  Scale,
  Users,
  Activity,
  Volume2,
  Check,
  X,
  Search,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Layers,
  Cpu,
  Shield,
  Zap,
  Clock,
  ArrowUpDown,
  Filter,
  BarChart3,
  Sliders,
  Send,
  Loader2,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AITierLevel, AICharacterState, AITierDefinition } from '../../types/aiTier';
import { AI_TIERS_ROSTER, AI_TIER_ORDER } from '../../data/aiTierData';
import { AITierCanvas } from '../../components/3d/ai-levels/AITierCanvas';
import { AITierService } from '../../services/aiTierService';
import { AdminService } from '../../services/adminService';
import { DbUserProfile, AIModelUsageAnalytics } from '../../types/admin';

export const AdminAIManagementPage: React.FC = () => {
  const { user: currentAdmin, isAdmin } = useAuth();

  const [activeTab, setActiveTab] = useState<'preview' | 'compare' | 'assign' | 'health'>('preview');
  const [selectedTier, setSelectedTier] = useState<AITierLevel>('Basic');
  const [characterState, setCharacterState] = useState<AICharacterState>('idle');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isFullscreen3D, setIsFullscreen3D] = useState<boolean>(false);

  // Users for Assignment Tab
  const [users, setUsers] = useState<DbUserProfile[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [searchUserQuery, setSearchUserQuery] = useState('');
  const [filterTier, setFilterTier] = useState<string>('all');
  const [assigningUserId, setAssigningUserId] = useState<string | null>(null);
  const [assignSuccessMsg, setAssignSuccessMsg] = useState<string | null>(null);

  // Analytics
  const [analytics, setAnalytics] = useState<Record<string, AIModelUsageAnalytics>>({});
  const [analyticsLoading, setAnalyticsLoading] = useState(false);

  // Sandbox Test Chat
  const [sandboxPrompt, setSandboxPrompt] = useState('React va Three.js integratsiyasini tushuntir.');
  const [sandboxResponse, setSandboxResponse] = useState<string | null>(null);
  const [isSandboxRunning, setIsSandboxRunning] = useState(false);
  const [sandboxLatency, setSandboxLatency] = useState<number | null>(null);

  const activeDef: AITierDefinition = AI_TIERS_ROSTER[selectedTier] || AI_TIERS_ROSTER.Basic;

  // Load users list
  const loadUsers = async () => {
    setUsersLoading(true);
    try {
      const res = await AdminService.getUsersList();
      setUsers(res.users);
    } finally {
      setUsersLoading(false);
    }
  };

  // Load analytics
  const loadAnalytics = async () => {
    setAnalyticsLoading(true);
    try {
      const res = await AdminService.getAIAnalytics();
      const map: Record<string, AIModelUsageAnalytics> = {};
      res.analytics.forEach((a) => {
        map[a.code] = a;
      });
      setAnalytics(map);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'assign') {
      loadUsers();
    } else if (activeTab === 'health') {
      loadAnalytics();
    }
  }, [activeTab]);

  // Handle assigning AI Tier to user
  const handleAssignTier = async (userId: string, newTier: AITierLevel) => {
    setAssigningUserId(userId);
    setAssignSuccessMsg(null);
    try {
      const res = await AITierService.assignUserTier(
        currentAdmin.id,
        currentAdmin.email,
        userId,
        newTier
      );

      if (res.success) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === userId ? { ...u, selected_ai_model: `AI ${newTier}` } : u
          )
        );
        setAssignSuccessMsg(`Foydalanuvchiga muvaffaqiyatli "${newTier}" darajasi biriktirildi!`);
        setTimeout(() => setAssignSuccessMsg(null), 3500);
      } else {
        alert(res.error || 'Xatolik yuz berdi');
      }
    } finally {
      setAssigningUserId(null);
    }
  };

  // Test Voice Speech
  const handleTestVoice = () => {
    AITierService.speak(
      activeDef.voice.welcomePhrase,
      selectedTier,
      () => setCharacterState('speaking'),
      () => setCharacterState('idle')
    );
  };

  // Run Sandbox Live Query
  const handleRunSandbox = async () => {
    if (!sandboxPrompt.trim()) return;
    setIsSandboxRunning(true);
    setSandboxResponse(null);
    setSandboxLatency(null);

    const startTime = performance.now();
    try {
      const res = await AITierService.askAITier(
        selectedTier,
        sandboxPrompt,
        currentAdmin.id,
        true // Super Admin bypasses restrictions
      );
      setSandboxResponse(res.text);
      setSandboxLatency(res.latencyMs || Math.round(performance.now() - startTime));
      setCharacterState('speaking');
    } catch (err: any) {
      setSandboxResponse(`Xato: ${err.message || 'API chaqiruvida xatolik'}`);
    } finally {
      setIsSandboxRunning(false);
    }
  };

  // Filtered users for assignment
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.username.toLowerCase().includes(searchUserQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchUserQuery.toLowerCase());
    const userTier = AITierService.normalizeTier(u.selected_ai_model);
    const matchesTier = filterTier === 'all' || userTier === filterTier;
    return matchesSearch && matchesTier;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto antialiased">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-mono font-bold uppercase tracking-wider">
              Super Admin Panel
            </span>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2.5">
            <Cpu className="w-7 h-7 text-primary" />
            <span>AI Management & 5 Daraja Boshqaruvi</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Barcha 5 ta AI modelining 3D personajlari, taqqoslash, ruxsatlar va real-vaqt telemetriyasi
          </p>
        </div>

        {/* Global Tab Navigation */}
        <div className="flex items-center gap-1.5 p-1 bg-muted/60 border border-border rounded-2xl overflow-x-auto">
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'preview'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>3D Personajlar</span>
          </button>
          <button
            onClick={() => setActiveTab('compare')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'compare'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Taqqoslash</span>
          </button>
          <button
            onClick={() => setActiveTab('assign')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'assign'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>AI Biriktirish</span>
          </button>
          <button
            onClick={() => setActiveTab('health')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'health'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Holat & Telemetriya</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* TAB 1: 3D PERSONAJLAR & PREVIEW STUDIO */}
      {/* ==================================================================== */}
      {activeTab === 'preview' && (
        <div className="space-y-6">
          {/* 5 AI Tier Selector Cards Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {AI_TIER_ORDER.map((tier) => {
              const def = AI_TIERS_ROSTER[tier];
              const isSelected = selectedTier === tier;
              return (
                <button
                  key={tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`p-3.5 rounded-2xl border text-left transition-all relative overflow-hidden ${
                    isSelected
                      ? 'border-primary ring-2 ring-primary/30 bg-card shadow-lg'
                      : 'border-border bg-card/60 hover:bg-card hover:border-border/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: def.visual.primaryColor }}
                    />
                    <span className="text-[10px] font-mono font-bold uppercase text-muted-foreground">
                      {def.codename}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs text-foreground truncate">
                    {def.characterName}
                  </h4>
                  <p className="text-[11px] font-semibold text-primary mt-0.5">
                    {tier} AI
                  </p>
                  <p className="text-[10px] text-muted-foreground truncate mt-1">
                    {def.titleUz}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Main 3D Studio & Live Character Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 3D Canvas Stage (7 Cols) */}
            <div className="lg:col-span-7 rounded-xl bg-card border border-border p-5 shadow-sm flex flex-col space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-3 h-3 rounded-full animate-ping"
                    style={{ backgroundColor: activeDef.visual.accentColor }}
                  />
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      {activeDef.characterName} (3D Model)
                    </h3>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      {activeDef.tier} Tier • Procedural Three.js Mesh
                    </span>
                  </div>
                </div>

                {/* Animation State Tester */}
                <div className="flex items-center gap-1 p-1 bg-muted rounded-xl text-[10px] font-mono">
                  {(['idle', 'listening', 'thinking', 'speaking', 'celebrating'] as AICharacterState[]).map(
                    (st) => (
                      <button
                        key={st}
                        onClick={() => setCharacterState(st)}
                        className={`px-2 py-1 rounded-lg capitalize transition ${
                          characterState === st
                            ? 'bg-card text-foreground font-bold shadow-xs'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Canvas Frame */}
              <div className="relative rounded-2xl bg-slate-950 overflow-hidden border border-border/40">
                <AITierCanvas
                  tier={selectedTier}
                  state={characterState}
                  autoRotate={autoRotate}
                  heightClassName="h-[400px]"
                />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold text-white shadow-md border"
                    style={{
                      backgroundColor: `${activeDef.visual.primaryColor}90`,
                      borderColor: activeDef.visual.accentColor
                    }}
                  >
                    State: {characterState.toUpperCase()}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button
                    onClick={() => setAutoRotate(!autoRotate)}
                    className="px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md text-[10px] text-slate-300 border border-slate-700 font-mono hover:text-white"
                  >
                    {autoRotate ? 'Auto-Rotate ON' : 'Manual Orbit'}
                  </button>
                  <button
                    onClick={() => setIsFullscreen3D(true)}
                    className="p-1.5 rounded-lg bg-slate-900/80 backdrop-blur-md text-slate-300 border border-slate-700 hover:text-white transition"
                    title="To'liq ekranda ko'rish (Fullscreen)"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Sound & Voice Test Bar */}
              <div className="p-3 rounded-2xl bg-muted/40 border border-border flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-xs">
                  <Volume2 className="w-4 h-4 text-primary" />
                  <div>
                    <span className="font-semibold text-foreground block">
                      Ovoz: {activeDef.voice.voiceName}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      Tembr: {activeDef.voice.toneUz} (Pitch: {activeDef.voice.pitch}, Rate: {activeDef.voice.rate})
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleTestVoice}
                  className="px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs shadow-xs hover:opacity-90 transition flex items-center gap-1.5"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Ovozni tinglash</span>
                </button>
              </div>
            </div>

            {/* Technical Specs & Live Sandbox (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              {/* Specs Card */}
              <div className="p-5 rounded-xl bg-card border border-border shadow-sm space-y-3">
                <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-muted-foreground">
                  Model Parametrlari & Imkoniyatlari
                </h3>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-border/60">
                    <span className="text-muted-foreground">Provayder:</span>
                    <span className="font-bold text-foreground">{activeDef.provider}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-border/60">
                    <span className="text-muted-foreground">Model Identifier:</span>
                    <span className="font-mono text-primary font-semibold">{activeDef.modelIdentifier}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-border/60">
                    <span className="text-muted-foreground">Kontekst Oynasi:</span>
                    <span className="font-bold text-foreground">{activeDef.capabilities.contextWindow}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-border/60">
                    <span className="text-muted-foreground">Kunlik So'rov Limiti:</span>
                    <span className="font-bold text-foreground">{activeDef.capabilities.dailyRequestLimit} ta</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-border/60">
                    <span className="text-muted-foreground">Benchmark Ko'rsatkichi:</span>
                    <span className="font-bold text-emerald-500">{activeDef.capabilities.benchmarkScore}% SWE-bench</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">O'rtacha Javob Vaqti:</span>
                    <span className="font-mono text-foreground">{activeDef.capabilities.avgLatencyMs} ms</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong>Xarakter:</strong> {activeDef.loreUz}
                  </p>
                </div>
              </div>

              {/* Admin Test Sandbox */}
              <div className="p-5 rounded-xl bg-card border border-border shadow-sm flex-1 flex flex-col space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    <span>Admin Live Test Sandbox</span>
                  </h4>
                  {sandboxLatency && (
                    <span className="text-[10px] font-mono text-emerald-500 font-bold">
                      {sandboxLatency} ms
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={sandboxPrompt}
                    onChange={(e) => setSandboxPrompt(e.target.value)}
                    placeholder="Sinov savolini yozing..."
                    disabled={isSandboxRunning}
                    className="flex-1 bg-muted/50 border border-border rounded-xl px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary transition"
                  />
                  <button
                    onClick={handleRunSandbox}
                    disabled={isSandboxRunning || !sandboxPrompt.trim()}
                    className="px-3.5 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs transition disabled:opacity-40 flex items-center gap-1.5"
                  >
                    {isSandboxRunning ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    <span>Test</span>
                  </button>
                </div>

                {sandboxResponse && (
                  <div className="p-3 rounded-xl bg-muted/30 border border-border text-xs text-foreground overflow-y-auto max-h-[140px] whitespace-pre-wrap leading-relaxed">
                    {sandboxResponse}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: MODEL COMPARISON MATRIX */}
      {/* ==================================================================== */}
      {activeTab === 'compare' && (
        <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-foreground">
              Barcha 5 ta AI Modelini Qiyosiy Tahlili
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Texnik xususiyatlar, arxitektura, token limitlari va funksionallik taqqoslamasi
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border text-[11px] font-mono uppercase text-muted-foreground">
                  <th className="py-3 px-4">Parametr / Metrika</th>
                  {AI_TIER_ORDER.map((tier) => {
                    const def = AI_TIERS_ROSTER[tier];
                    return (
                      <th key={tier} className="py-3 px-4">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: def.visual.primaryColor }}
                          />
                          <span className="font-bold text-foreground">{def.name}</span>
                        </div>
                        <span className="text-[10px] text-muted-foreground font-normal block">
                          {def.characterName}
                        </span>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs">
                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Provayder & Engine</td>
                  {AI_TIER_ORDER.map((tier) => (
                    <td key={tier} className="py-3 px-4">
                      <span className="font-mono text-primary font-bold">
                        {AI_TIERS_ROSTER[tier].provider}
                      </span>
                      <span className="text-[10px] text-muted-foreground block">
                        {AI_TIERS_ROSTER[tier].modelIdentifier}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Kontekst Oynasi</td>
                  {AI_TIER_ORDER.map((tier) => (
                    <td key={tier} className="py-3 px-4 font-bold text-foreground">
                      {AI_TIERS_ROSTER[tier].capabilities.contextWindow}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Maks. Chiqish Tokenlari</td>
                  {AI_TIER_ORDER.map((tier) => (
                    <td key={tier} className="py-3 px-4 font-mono">
                      {AI_TIERS_ROSTER[tier].capabilities.maxOutputTokens} tokens
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Kunlik Bepul Limit</td>
                  {AI_TIER_ORDER.map((tier) => (
                    <td key={tier} className="py-3 px-4 font-bold text-foreground">
                      {AI_TIERS_ROSTER[tier].capabilities.dailyRequestLimit} ta / kun
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">O'rtacha Latency</td>
                  {AI_TIER_ORDER.map((tier) => (
                    <td key={tier} className="py-3 px-4 font-mono text-muted-foreground">
                      ~{AI_TIERS_ROSTER[tier].capabilities.avgLatencyMs} ms
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Benchmark (SWE / Eval)</td>
                  {AI_TIER_ORDER.map((tier) => (
                    <td key={tier} className="py-3 px-4 font-bold text-emerald-500">
                      {AI_TIERS_ROSTER[tier].capabilities.benchmarkScore}%
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Kod Generatsiyasi</td>
                  {AI_TIER_ORDER.map((tier) => (
                    <td key={tier} className="py-3 px-4">
                      <Check className="w-4 h-4 text-emerald-500" />
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Chuqur Fikrlash (Reasoning)</td>
                  {AI_TIER_ORDER.map((tier) => (
                    <td key={tier} className="py-3 px-4">
                      {AI_TIERS_ROSTER[tier].capabilities.deepReasoning ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <X className="w-4 h-4 text-muted-foreground/40" />
                      )}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Kiber-Xavfsizlik Auditi</td>
                  {AI_TIER_ORDER.map((tier) => (
                    <td key={tier} className="py-3 px-4">
                      {AI_TIERS_ROSTER[tier].capabilities.securityAudit ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <X className="w-4 h-4 text-muted-foreground/40" />
                      )}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Avtonom Rejalashtirish</td>
                  {AI_TIER_ORDER.map((tier) => (
                    <td key={tier} className="py-3 px-4">
                      {AI_TIERS_ROSTER[tier].capabilities.autonomousPlanning ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <X className="w-4 h-4 text-muted-foreground/40" />
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: USER AI LEVEL ASSIGNMENT TOOL */}
      {/* ==================================================================== */}
      {activeTab === 'assign' && (
        <div className="space-y-4">
          {/* Success Banner */}
          {assignSuccessMsg && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{assignSuccessMsg}</span>
            </div>
          )}

          {/* Controls Bar */}
          <div className="p-4 rounded-xl bg-card border border-border flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-72">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={searchUserQuery}
                  onChange={(e) => setSearchUserQuery(e.target.value)}
                  placeholder="Foydalanuvchini qidiring (ism, email)..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-muted/50 border border-border text-xs focus:outline-none focus:border-primary"
                />
              </div>

              <select
                value={filterTier}
                onChange={(e) => setFilterTier(e.target.value)}
                className="px-3 py-2 rounded-xl bg-muted/50 border border-border text-xs text-foreground focus:outline-none"
              >
                <option value="all">Barcha AI Darajalari</option>
                {AI_TIER_ORDER.map((t) => (
                  <option key={t} value={t}>
                    {t} AI
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={loadUsers}
              disabled={usersLoading}
              className="px-3.5 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition flex items-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${usersLoading ? 'animate-spin' : ''}`} />
              <span>Yangilash</span>
            </button>
          </div>

          {/* Users Table */}
          <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground font-mono uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Foydalanuvchi</th>
                    <th className="py-3 px-4">Rol & Status</th>
                    <th className="py-3 px-4">Hozirgi AI Darajasi</th>
                    <th className="py-3 px-4">Yangi Daraja Biriktirish</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {usersLoading ? (
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-muted-foreground">
                        <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-primary" />
                        <span>Foydalanuvchilar yuklanmoqda...</span>
                      </td>
                    </tr>
                  ) : filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-muted-foreground">
                        <Users className="w-8 h-8 mx-auto mb-2 opacity-40" />
                        <p className="font-semibold text-foreground">Foydalanuvchi topilmadi</p>
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((u) => {
                      const userTier = AITierService.normalizeTier(u.selected_ai_model);
                      const isUpdating = assigningUserId === u.id;

                      return (
                        <tr key={u.id} className="hover:bg-muted/30 transition">
                          <td className="py-3.5 px-4">
                            <div>
                              <span className="font-bold text-foreground block">
                                {u.username}
                              </span>
                              <span className="text-[11px] text-muted-foreground font-mono">
                                {u.email}
                              </span>
                            </div>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded-full bg-muted border border-border text-[10px] font-mono capitalize">
                              {u.role}
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <span
                              className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border inline-flex items-center gap-1.5"
                              style={{
                                backgroundColor: `${AI_TIERS_ROSTER[userTier].visual.primaryColor}15`,
                                borderColor: `${AI_TIERS_ROSTER[userTier].visual.primaryColor}40`,
                                color: AI_TIERS_ROSTER[userTier].visual.accentColor
                              }}
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full"
                                style={{
                                  backgroundColor: AI_TIERS_ROSTER[userTier].visual.primaryColor
                                }}
                              />
                              <span>{userTier} AI</span>
                            </span>
                          </td>

                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {AI_TIER_ORDER.map((tier) => {
                                const isCurrent = userTier === tier;
                                return (
                                  <button
                                    key={tier}
                                    onClick={() => handleAssignTier(u.id, tier)}
                                    disabled={isUpdating || isCurrent}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                                      isCurrent
                                        ? 'bg-primary text-primary-foreground border-primary font-bold opacity-90'
                                        : 'bg-muted/60 text-muted-foreground hover:text-foreground border-border hover:bg-muted'
                                    }`}
                                  >
                                    {tier}
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 4: OPERATIONAL HEALTH & REAL-TIME TELEMETRY */}
      {/* ==================================================================== */}
      {activeTab === 'health' && (
        <div className="space-y-6">
          {/* Central AI Brain Orchestration Status Banner */}
          <div className="p-5 rounded-2xl bg-card border border-primary/40 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                    <span>MYTECH CENTRAL AI BRAIN ORCHESTRATOR</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-mono font-bold border border-emerald-500/30">
                      ONLINE • 100% OPERATIONAL
                    </span>
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Yagona intellektual boshqaruv qatlami barcha ta'lim tizimlarini muvofiqlashtirmoqda
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 bg-muted/40 rounded-xl border border-border">
                <span className="text-[10px] text-muted-foreground block">Muvofiqlashtirilgan Modullar:</span>
                <span className="font-bold text-foreground">10 ta Dunyo & 7 ta Xizmat</span>
              </div>
              <div className="p-3 bg-muted/40 rounded-xl border border-border">
                <span className="text-[10px] text-muted-foreground block">Domenlar Yo'naltirgichi:</span>
                <span className="font-bold text-cyan-500">6 ta Ixtisoslashgan Domen</span>
              </div>
              <div className="p-3 bg-muted/40 rounded-xl border border-border">
                <span className="text-[10px] text-muted-foreground block">Ta'lim Xotirasi:</span>
                <span className="font-bold text-emerald-500">Aktiv & Himoyalangan</span>
              </div>
              <div className="p-3 bg-muted/40 rounded-xl border border-border">
                <span className="text-[10px] text-muted-foreground block">Xavfsizlik & Proksi:</span>
                <span className="font-bold text-primary">Zero-Leak Server Proxy</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AI_TIER_ORDER.map((tier) => {
              const def = AI_TIERS_ROSTER[tier];
              const stat = analytics[def.code] || {
                total_requests: 0,
                today_requests: 0,
                average_latency_ms: def.capabilities.avgLatencyMs,
                active_users_count: 0
              };

              return (
                <div
                  key={tier}
                  className="p-4 rounded-xl bg-card border border-border shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold"
                      style={{
                        backgroundColor: `${def.visual.primaryColor}20`,
                        color: def.visual.accentColor
                      }}
                    >
                      {tier}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-emerald-500 font-bold font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span>OPTIMAL</span>
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-xs text-foreground">
                      {def.characterName}
                    </h4>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      {def.modelIdentifier}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-border/60 grid grid-cols-2 gap-2 text-[11px]">
                    <div>
                      <span className="text-[10px] text-muted-foreground block">Jami so'rov:</span>
                      <span className="font-mono font-bold text-foreground">
                        {stat.total_requests} ta
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block">Latency:</span>
                      <span className="font-mono font-bold text-primary">
                        {stat.average_latency_ms || def.capabilities.avgLatencyMs} ms
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 3D FULLSCREEN INSPECTION MODAL                                        */}
      {/* ==================================================================== */}
      {isFullscreen3D && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-2xl flex flex-col p-4 sm:p-6 select-none animate-in fade-in duration-200">
          {/* Fullscreen Header & Controls Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800 shrink-0">
            {/* Left: Model Name & Tier */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0"
                style={{
                  backgroundColor: activeDef.visual.primaryColor,
                  boxShadow: `0 0 20px ${activeDef.visual.glowColor}`
                }}
              >
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    {activeDef.characterName}
                  </h3>
                  <span
                    className="text-[10px] px-2.5 py-0.5 rounded-full font-mono font-bold uppercase border"
                    style={{
                      backgroundColor: `${activeDef.visual.primaryColor}20`,
                      borderColor: `${activeDef.visual.primaryColor}60`,
                      color: activeDef.visual.accentColor
                    }}
                  >
                    {activeDef.tier} AI
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  {activeDef.titleUz} • {activeDef.codename} • PBR Three.js Engine
                </p>
              </div>
            </div>

            {/* Middle: 5 AI Tier Switcher Pills */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
              {AI_TIER_ORDER.map((tier) => {
                const def = AI_TIERS_ROSTER[tier];
                const isSelected = selectedTier === tier;
                return (
                  <button
                    key={tier}
                    onClick={() => setSelectedTier(tier)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                      isSelected
                        ? 'bg-slate-800 text-white shadow-md border'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    style={
                      isSelected
                        ? {
                            borderColor: `${def.visual.primaryColor}80`,
                            color: def.visual.accentColor
                          }
                        : {}
                    }
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: def.visual.primaryColor }}
                    />
                    <span>{tier}</span>
                  </button>
                );
              })}
            </div>

            {/* Right: State Switcher & Close */}
            <div className="flex items-center gap-3">
              {/* Animation States */}
              <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono">
                {(['idle', 'listening', 'thinking', 'speaking', 'celebrating'] as AICharacterState[]).map(
                  (st) => (
                    <button
                      key={st}
                      onClick={() => setCharacterState(st)}
                      className={`px-2.5 py-1 rounded-lg capitalize transition ${
                        characterState === st
                          ? 'bg-slate-800 text-white font-bold shadow-xs'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>

              {/* Auto-Rotate Toggle */}
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono hover:text-white"
              >
                {autoRotate ? 'Auto-Rotate ON' : 'Manual'}
              </button>

              {/* Close Fullscreen */}
              <button
                onClick={() => setIsFullscreen3D(false)}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition"
                title="Chiqish [ESC]"
              >
                <Minimize2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Fullscreen 3D Viewport */}
          <div className="flex-1 w-full relative mt-4 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
            <AITierCanvas
              tier={selectedTier}
              state={characterState}
              autoRotate={autoRotate}
              heightClassName="w-full h-full"
              scale={1.2}
            />

            {/* Bottom Overlay Instructions */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-800 text-[11px] font-mono text-slate-300 pointer-events-none flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Sichqoncha bilan 360° aylantirish, yaqinlashtirish va o'rganish mumkin</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
