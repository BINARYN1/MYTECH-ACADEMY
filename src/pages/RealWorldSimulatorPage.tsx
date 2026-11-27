import React, { useState } from 'react';
import { 
  Cpu, 
  Layers, 
  Terminal, 
  Database, 
  Globe, 
  ShieldCheck, 
  Sparkles, 
  Gamepad2, 
  Play, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Zap, 
  ChevronRight,
  Send,
  Code2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SIMULATOR_LABS } from '../data/simulatorData';
import { SimulatorLabId, SimulatorExperiment } from '../types/simulator';
import { XPTransactionService } from '../services/xpTransactionService';
import { GamificationService } from '../services/gamificationService';
import { useProgress } from '../context/ProgressContext';
import { PageHeader, Card, Badge, Button } from '../components/ui';

export const RealWorldSimulatorPage: React.FC = () => {
  const { markLessonComplete } = useProgress();

  const labsList = Object.values(SIMULATOR_LABS);
  const [activeLabId, setActiveLabId] = useState<SimulatorLabId>('frontend');
  const activeLab = SIMULATOR_LABS[activeLabId] || SIMULATOR_LABS.frontend;
  const activeExperiment = activeLab.experiments[0];

  // Frontend Lab State
  const [feJustify, setFeJustify] = useState<string>('flex-start');
  const [feAlign, setFeAlign] = useState<string>('stretch');
  const [feGap, setFeGap] = useState<number>(12);

  // Backend Lab State
  const [beMethod, setBeMethod] = useState<string>('POST');
  const [beEndpoint, setBeEndpoint] = useState<string>('/api/users');
  const [beResponseStatus, setBeResponseStatus] = useState<number | null>(null);

  // Database Lab State
  const [dbQuery, setDbQuery] = useState<string>(activeExperiment.starterConfig.query || 'SELECT * FROM users;');
  const [dbResults, setDbResults] = useState<any[] | null>(null);

  // Networking Lab State (TCP Handshake)
  const [netHandshakeStep, setNetHandshakeStep] = useState<number>(0); // 0=none, 1=SYN, 2=SYN-ACK, 3=ACK (ESTABLISHED)

  // Cybersecurity Lab State
  const [secInput, setSecInput] = useState<string>('<script>alert("Hacked!")</script>');
  const [secSanitized, setSecSanitized] = useState<string>('');

  // Robotics Lab State
  const [robDistance, setRobDistance] = useState<number>(15);

  // AI Lab State
  const [aiW1, setAiW1] = useState<number>(1.0);
  const [aiW2, setAiW2] = useState<number>(1.0);
  const [aiBias, setAiBias] = useState<number>(-1.5);

  // GameDev Lab State
  const [gameBoxX, setGameBoxX] = useState<number>(60);

  // Experiment completion state
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [isExperimentSolved, setIsExperimentSolved] = useState<boolean>(false);

  // Switch lab
  const handleSelectLab = (id: SimulatorLabId) => {
    setActiveLabId(id);
    setCompletedSteps([]);
    setIsExperimentSolved(false);
  };

  // Run Backend simulation
  const handleRunBackendRequest = () => {
    if (beMethod === 'POST' && beEndpoint === '/api/users') {
      setBeResponseStatus(201);
      markStepCompleted('be-s1');
      markStepCompleted('be-s2');
      markStepCompleted('be-s3');
    } else {
      setBeResponseStatus(400);
    }
  };

  // Run SQL Database simulation
  const handleRunDbQuery = () => {
    const qLower = dbQuery.toLowerCase();
    if (qLower.includes('join') && qLower.includes('count') && qLower.includes('group by')) {
      setDbResults([
        { user: 'Ali Valiyev', project_count: 4 },
        { user: 'Dilnoza Karimova', project_count: 7 },
        { user: 'Javohir Toshmatov', project_count: 2 }
      ]);
      markStepCompleted('db-s1');
      markStepCompleted('db-s2');
      markStepCompleted('db-s3');
    } else {
      setDbResults([{ error: 'Sintaksis xatosi: JOIN, COUNT yoki GROUP BY shartini tekshiring.' }]);
    }
  };

  // Advance TCP Handshake
  const handleAdvanceTCP = () => {
    if (netHandshakeStep === 0) {
      setNetHandshakeStep(1);
      markStepCompleted('net-s1');
    } else if (netHandshakeStep === 1) {
      setNetHandshakeStep(2);
      markStepCompleted('net-s2');
    } else if (netHandshakeStep === 2) {
      setNetHandshakeStep(3);
      markStepCompleted('net-s3');
    }
  };

  // Sanitize XSS
  const handleSanitizeXss = () => {
    const clean = secInput
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/onerror|onload/gi, '');
    setSecSanitized(clean);
    markStepCompleted('sec-s1');
    markStepCompleted('sec-s2');
  };

  const markStepCompleted = async (stepId: string) => {
    setCompletedSteps((prev) => {
      if (prev.includes(stepId)) return prev;
      const updated = [...prev, stepId];

      if (updated.length >= activeExperiment.steps.length && !isExperimentSolved) {
        setIsExperimentSolved(true);
        triggerVictory(activeExperiment);
      }
      return updated;
    });
  };

  const triggerVictory = async (exp: SimulatorExperiment) => {
    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    } catch (_) {}

    const txId = `simulator_exp_${exp.id}`;
    await XPTransactionService.claimIdempotentXP(
      txId,
      'lab_complete',
      exp.id,
      exp.xpReward
    );

    GamificationService.recordAction('simulator', 1);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header */}
      <PageHeader
        badge="MYTECH ECOSYSTEM — REAL-WORLD SIMULATOR"
        badgeVariant="cyan"
        title="Virtual IT Laboratoriyalari"
        description="Nazariyani amaliyotga aylantiring. Xavfsiz qumdoonda 8 ta yo'nalish bo'yicha real tizimlar, protokollar va arxitekturalarni sinovdan o'tkazing."
      />

      {/* 8 Lab Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {labsList.map((lab) => {
          const isSelected = activeLabId === lab.id;
          return (
            <button
              key={lab.id}
              onClick={() => handleSelectLab(lab.id)}
              className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all whitespace-nowrap ${
                isSelected
                  ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC] shadow-sm'
                  : 'bg-[#111A29] border-[#253148] text-[#9AA8BD] hover:text-[#F3F6FC]'
              }`}
            >
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: lab.accentColor }}
              />
              <div className="text-xs font-mono">
                <div className="font-bold">{lab.nameUz}</div>
                <div className="text-[10px] text-[#9AA8BD]">{lab.category}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Lab Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Interactive Simulation Workbench (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-4 shadow-2xl">
            {/* Lab Workbench Header */}
            <div className="flex items-center justify-between border-b border-[#253148] pb-3">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#8AB4FF]" />
                <span className="text-xs font-mono font-bold text-[#F3F6FC]">
                  {activeLab.name.toUpperCase()} WORKBENCH
                </span>
              </div>
              <Badge variant="cyan" size="sm">LIVE SANDBOX</Badge>
            </div>

            {/* 1. FRONTEND LAB WORKBENCH */}
            {activeLabId === 'frontend' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                  <div>
                    <label className="text-[#9AA8BD] block mb-1">justify-content:</label>
                    <select
                      value={feJustify}
                      onChange={(e) => {
                        setFeJustify(e.target.value);
                        if (e.target.value === 'space-between') markStepCompleted('fe-s1');
                      }}
                      className="w-full bg-[#080B12] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                    >
                      <option value="flex-start">flex-start</option>
                      <option value="center">center</option>
                      <option value="space-between">space-between</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[#9AA8BD] block mb-1">align-items:</label>
                    <select
                      value={feAlign}
                      onChange={(e) => {
                        setFeAlign(e.target.value);
                        if (e.target.value === 'center') markStepCompleted('fe-s2');
                      }}
                      className="w-full bg-[#080B12] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                    >
                      <option value="stretch">stretch</option>
                      <option value="center">center</option>
                      <option value="flex-start">flex-start</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[#9AA8BD] block mb-1">gap: {feGap}px</label>
                    <input
                      type="range"
                      min={8}
                      max={32}
                      value={feGap}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setFeGap(val);
                        if (val >= 16) markStepCompleted('fe-s3');
                      }}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Live Preview Box */}
                <div
                  className="w-full h-48 bg-[#080B12] rounded-xl border border-[#253148] p-4 flex"
                  style={{
                    justifyContent: feJustify,
                    alignItems: feAlign,
                    gap: `${feGap}px`
                  }}
                >
                  <div className="w-16 h-16 bg-[#38BDF8] rounded-lg flex items-center justify-center font-mono font-bold text-xs text-[#080B12]">Box 1</div>
                  <div className="w-16 h-16 bg-[#8AB4FF] rounded-lg flex items-center justify-center font-mono font-bold text-xs text-[#080B12]">Box 2</div>
                  <div className="w-16 h-16 bg-[#10B981] rounded-lg flex items-center justify-center font-mono font-bold text-xs text-[#080B12]">Box 3</div>
                </div>
              </div>
            )}

            {/* 2. BACKEND LAB WORKBENCH */}
            {activeLabId === 'backend' && (
              <div className="space-y-4">
                <div className="flex gap-2 text-xs font-mono">
                  <select
                    value={beMethod}
                    onChange={(e) => setBeMethod(e.target.value)}
                    className="bg-[#080B12] border border-[#253148] rounded-lg px-3 py-2 text-[#10B981] font-bold"
                  >
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                    <option value="DELETE">DELETE</option>
                  </select>
                  <input
                    type="text"
                    value={beEndpoint}
                    onChange={(e) => setBeEndpoint(e.target.value)}
                    className="flex-1 bg-[#080B12] border border-[#253148] rounded-lg px-3 py-2 text-[#F3F6FC]"
                  />
                  <Button variant="primary" size="sm" onClick={handleRunBackendRequest}>
                    Yuborish
                  </Button>
                </div>

                <div className="p-4 bg-[#080B12] rounded-xl border border-[#253148] font-mono text-xs space-y-2">
                  <div className="flex justify-between items-center text-[#9AA8BD]">
                    <span>Server Javobi (Response)</span>
                    {beResponseStatus && (
                      <Badge variant={beResponseStatus === 201 ? 'success' : 'destructive'} size="sm">
                        HTTP {beResponseStatus} {beResponseStatus === 201 ? 'CREATED' : 'BAD REQUEST'}
                      </Badge>
                    )}
                  </div>
                  <pre className="text-[#38BDF8]">
                    {beResponseStatus === 201
                      ? JSON.stringify({ success: true, message: 'Foydalanuvchi yaratildi', id: 'usr_882' }, null, 2)
                      : '// So\'rov yuborish uchun yuqoridagi tugmani bosing'}
                  </pre>
                </div>
              </div>
            )}

            {/* 3. DATABASE LAB WORKBENCH */}
            {activeLabId === 'database' && (
              <div className="space-y-4">
                <textarea
                  value={dbQuery}
                  onChange={(e) => setDbQuery(e.target.value)}
                  rows={3}
                  className="w-full bg-[#080B12] border border-[#253148] rounded-lg p-3 font-mono text-xs text-[#F3F6FC]"
                />
                <Button variant="primary" size="sm" onClick={handleRunDbQuery}>
                  SQL So'rovini Bajarish
                </Button>

                {dbResults && (
                  <div className="p-3 bg-[#080B12] rounded-xl border border-[#253148] overflow-x-auto text-xs font-mono">
                    <pre className="text-[#F59E0B]">{JSON.stringify(dbResults, null, 2)}</pre>
                  </div>
                )}
              </div>
            )}

            {/* 4. NETWORKING LAB WORKBENCH */}
            {activeLabId === 'networking' && (
              <div className="space-y-4 text-xs font-mono">
                <div className="p-4 bg-[#080B12] rounded-xl border border-[#253148] space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Mijoz (Browser)</span>
                    <span className="text-[#38BDF8]">
                      {netHandshakeStep === 0 && 'CLOSED'}
                      {netHandshakeStep === 1 && 'SYN_SENT →'}
                      {netHandshakeStep === 2 && '← SYN_ACK_RECEIVED'}
                      {netHandshakeStep === 3 && '✓ ESTABLISHED'}
                    </span>
                    <span>Server (Nginx)</span>
                  </div>

                  <div className="h-2 w-full bg-[#151E2C] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#6366F1] transition-all"
                      style={{ width: `${(netHandshakeStep / 3) * 100}%` }}
                    />
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleAdvanceTCP}
                  disabled={netHandshakeStep >= 3}
                >
                  {netHandshakeStep === 0 && '1. SYN Yuborish'}
                  {netHandshakeStep === 1 && '2. SYN-ACK Qabul Qilish'}
                  {netHandshakeStep === 2 && '3. ACK Yuborish (Ulanish)'}
                  {netHandshakeStep >= 3 && 'Ulanish Barqaror (Tugallandi)'}
                </Button>
              </div>
            )}

            {/* 5. CYBERSECURITY LAB WORKBENCH */}
            {activeLabId === 'cybersecurity' && (
              <div className="space-y-4 text-xs font-mono">
                <div>
                  <label className="text-[#9AA8BD] block mb-1">Kiritilgan xavfli payload:</label>
                  <input
                    type="text"
                    value={secInput}
                    onChange={(e) => setSecInput(e.target.value)}
                    className="w-full bg-[#080B12] border border-[#253148] rounded-lg p-2 text-[#EF4444]"
                  />
                </div>

                <Button variant="primary" size="sm" onClick={handleSanitizeXss}>
                  Sanitizatsiya va Zararsizlantirish
                </Button>

                {secSanitized && (
                  <div className="p-3 bg-[#080B12] rounded-lg border border-[#10B981] space-y-1">
                    <span className="text-[#10B981] block font-bold">Xavfsiz Chiqish:</span>
                    <pre className="text-[#38BDF8]">{secSanitized}</pre>
                  </div>
                )}
              </div>
            )}

            {/* 6. ROBOTICS LAB WORKBENCH */}
            {activeLabId === 'robotics' && (
              <div className="space-y-4 text-xs font-mono">
                <div>
                  <label className="text-[#9AA8BD] block mb-1">HC-SR04 Masofa: {robDistance} sm</label>
                  <input
                    type="range"
                    min={5}
                    max={50}
                    value={robDistance}
                    onChange={(e) => {
                      const d = Number(e.target.value);
                      setRobDistance(d);
                      markStepCompleted('rob-s1');
                      if (d < 20) markStepCompleted('rob-s2');
                    }}
                    className="w-full"
                  />
                </div>

                <div className="p-4 bg-[#080B12] rounded-xl border border-[#253148] flex items-center justify-between">
                  <span>To'siq holati:</span>
                  <Badge variant={robDistance < 20 ? 'destructive' : 'success'} size="sm">
                    {robDistance < 20 ? 'TO\'SIQ YAQIN (MOTOR TO\'XTATILDI)' : 'YO\'L OCHIQ (HARAKAT)'}
                  </Badge>
                </div>
              </div>
            )}

            {/* 7. AI LAB WORKBENCH */}
            {activeLabId === 'ai' && (
              <div className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[#9AA8BD] block">w1: {aiW1.toFixed(1)}</label>
                    <input
                      type="range"
                      min={0}
                      max={2}
                      step={0.1}
                      value={aiW1}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setAiW1(val);
                        if (val === 1.0 && aiW2 === 1.0) markStepCompleted('ai-s1');
                      }}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-[#9AA8BD] block">w2: {aiW2.toFixed(1)}</label>
                    <input
                      type="range"
                      min={0}
                      max={2}
                      step={0.1}
                      value={aiW2}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setAiW2(val);
                        if (val === 1.0 && aiW1 === 1.0) markStepCompleted('ai-s1');
                      }}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-[#9AA8BD] block">bias: {aiBias.toFixed(1)}</label>
                    <input
                      type="range"
                      min={-3}
                      max={0}
                      step={0.5}
                      value={aiBias}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setAiBias(val);
                        if (val === -1.5) markStepCompleted('ai-s2');
                      }}
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="p-3 bg-[#080B12] rounded-xl border border-[#253148] space-y-1">
                  <span className="text-[#8B5CF6] font-bold">AND Mantiqiy Sinovi:</span>
                  <div>(1 * {aiW1} + 1 * {aiW2}) + ({aiBias}) = {(1 * aiW1 + 1 * aiW2 + aiBias).toFixed(1)} &gt; 0 ? 1 : 0</div>
                </div>
              </div>
            )}

            {/* 8. GAMEDEV LAB WORKBENCH */}
            {activeLabId === 'gamedev' && (
              <div className="space-y-4 text-xs font-mono">
                <div>
                  <label className="text-[#9AA8BD] block mb-1">Box B pozitsiyasi X: {gameBoxX}px</label>
                  <input
                    type="range"
                    min={20}
                    max={120}
                    value={gameBoxX}
                    onChange={(e) => {
                      const x = Number(e.target.value);
                      setGameBoxX(x);
                      markStepCompleted('gm-s1');
                      markStepCompleted('gm-s2');
                    }}
                    className="w-full"
                  />
                </div>

                <div className="w-full h-36 bg-[#080B12] rounded-xl border border-[#253148] relative overflow-hidden">
                  <div className="absolute top-10 left-10 w-12 h-12 bg-[#14B8A6] rounded border border-white flex items-center justify-center font-bold text-[10px]">A</div>
                  <div
                    className="absolute top-12 w-12 h-12 bg-[#EC4899] rounded border border-white flex items-center justify-center font-bold text-[10px] transition-all"
                    style={{ left: `${gameBoxX}px` }}
                  >
                    B
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Right Column: Experiment Steps & Progress (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-mono text-[#8AB4FF] uppercase tracking-wider">
                {activeLab.nameUz}
              </span>
              <h3 className="text-sm font-bold font-mono text-[#F3F6FC]">
                {activeExperiment.titleUz}
              </h3>
              <p className="text-xs text-[#9AA8BD]">{activeExperiment.objective}</p>
            </div>

            {/* Theory Box */}
            <div className="p-3 bg-[#080B12] rounded-xl border border-[#253148] text-xs space-y-1.5">
              <span className="font-mono text-[#8AB4FF] font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Nazariy Konseptsiya</span>
              </span>
              <p className="text-[#9AA8BD] leading-relaxed">{activeExperiment.theorySummary}</p>
            </div>

            {/* Experiment Steps Checklist */}
            <div className="space-y-2 pt-2 border-t border-[#253148]">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#F3F6FC] font-bold">Tajriba Bosqichlari ({activeExperiment.steps.length})</span>
                <span className="text-[#F59E0B]">+{activeExperiment.xpReward} XP</span>
              </div>

              <div className="space-y-2">
                {activeExperiment.steps.map((step, idx) => {
                  const isDone = completedSteps.includes(step.id);
                  return (
                    <div
                      key={step.id}
                      className={`p-3 rounded-lg border text-xs font-mono flex items-center justify-between transition-all ${
                        isDone
                          ? 'bg-[#080B12] border-[#10B981]/50 text-[#F3F6FC]'
                          : 'bg-[#080B12] border-[#253148] text-[#9AA8BD]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-[#64748B] shrink-0" />
                        )}
                        <span>{idx + 1}. {step.instruction}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {isExperimentSolved && (
              <div className="p-3 bg-[#10B981]/10 rounded-xl border border-[#10B981]/30 flex items-center gap-2 text-xs font-mono text-[#10B981]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Tajriba muvaffaqiyatli yakunlandi! +{activeExperiment.xpReward} XP</span>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
