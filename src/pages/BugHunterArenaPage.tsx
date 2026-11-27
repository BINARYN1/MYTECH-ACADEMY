import React, { useState, useEffect } from 'react';
import { 
  Bug, 
  Play, 
  RotateCcw, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Zap, 
  Filter, 
  Plus, 
  ShieldCheck, 
  ChevronRight, 
  Sparkles,
  ArrowRight,
  Code2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  BugChallenge, 
  BugCategory, 
  BugDifficulty, 
  BUG_HUNTER_CHALLENGES, 
  BugHunterService 
} from '../data/bugHunterData';
import { MonacoCodeEditor } from '../components/editor/MonacoCodeEditor';
import { XPTransactionService } from '../services/xpTransactionService';
import { GamificationService } from '../services/gamificationService';
import { useProgress } from '../context/ProgressContext';
import { useAuth } from '../context/AuthContext';
import { PageHeader, Card, Badge, Button, ProgressBar } from '../components/ui';

export const BugHunterArenaPage: React.FC = () => {
  const { markLessonComplete } = useProgress();
  const { isAdmin } = useAuth();

  const [challenges, setChallenges] = useState<BugChallenge[]>(() => BugHunterService.getAllChallenges());
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const filteredChallenges = challenges.filter((c) => {
    const matchesCat = selectedCategory === 'all' || c.category === selectedCategory;
    const matchesDiff = selectedDifficulty === 'all' || c.difficulty === selectedDifficulty;
    return matchesCat && matchesDiff;
  });

  const [activeChallenge, setActiveChallenge] = useState<BugChallenge>(filteredChallenges[0] || challenges[0]);
  const [userCode, setUserCode] = useState<string>(activeChallenge?.brokenCode || '');
  const [revealedHints, setRevealedHints] = useState<number>(0);

  // Timer mode
  const [isTimedMode, setIsTimedMode] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(activeChallenge?.timeLimitSeconds || 180);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  // Test run state
  const [isRunningTests, setIsRunningTests] = useState<boolean>(false);
  const [testResults, setTestResults] = useState<{ id: string; label: string; passed: boolean; failureReason: string }[]>([]);
  const [hasSolved, setHasSolved] = useState<boolean>(false);
  const [isClaimed, setIsClaimed] = useState<boolean>(false);

  // Admin Custom Modal
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customCategory, setCustomCategory] = useState<BugCategory>('javascript');
  const [customDifficulty, setCustomDifficulty] = useState<BugDifficulty>('intermediate');
  const [customDesc, setCustomDesc] = useState('');
  const [customExpected, setCustomExpected] = useState('');
  const [customCode, setCustomCode] = useState('');

  // Switch challenge
  useEffect(() => {
    if (activeChallenge) {
      setUserCode(activeChallenge.brokenCode);
      setRevealedHints(0);
      setTimeLeft(activeChallenge.timeLimitSeconds);
      setIsTimerRunning(isTimedMode);
      setTestResults([]);
      setHasSolved(false);
      setIsClaimed(false);
    }
  }, [activeChallenge?.id, isTimedMode]);

  // Countdown timer effect
  useEffect(() => {
    let timer: any;
    if (isTimerRunning && timeLeft > 0 && !hasSolved) {
      timer = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            setIsTimerRunning(false);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, timeLeft, hasSolved]);

  const handleRunValidation = async () => {
    if (!activeChallenge) return;
    setIsRunningTests(true);

    try {
      const results = activeChallenge.testCases.map((tc) => {
        let passed = false;
        try {
          passed = tc.validate(userCode);
        } catch {
          passed = false;
        }
        return {
          id: tc.id,
          label: tc.label,
          passed,
          failureReason: tc.failureReason
        };
      });

      const allPassed = results.length > 0 && results.every((r) => r.passed);
      setTestResults(results);

      if (allPassed && !hasSolved) {
        setHasSolved(true);
        setIsTimerRunning(false);

        // Confetti celebration
        try {
          confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
        } catch (_) {}

        // Claim Idempotent XP
        const txId = `bughunter_solve_${activeChallenge.id}`;
        const claim = await XPTransactionService.claimIdempotentXP(
          txId,
          'challenge_complete' as any,
          activeChallenge.id,
          activeChallenge.xpReward
        );

        if (claim.success && !claim.alreadyAwarded) {
          setIsClaimed(true);
          // Record gamification action
          GamificationService.recordAction('debugging', 1);
        }
      }
    } finally {
      setIsRunningTests(false);
    }
  };

  const handleResetCode = () => {
    setUserCode(activeChallenge.brokenCode);
    setTestResults([]);
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle || !customCode) return;

    const newChallenge = BugHunterService.addCustomChallenge({
      titleUz: customTitle,
      category: customCategory,
      difficulty: customDifficulty,
      timeLimitSeconds: 240,
      bugDescription: customDesc,
      expectedBehavior: customExpected,
      brokenCode: customCode,
      hints: ['Kodni diqqat bilan tekshiring.'],
      testCases: [
        {
          id: `tc-${Date.now()}`,
          label: 'Koddagi asosiy xatolik tuzatilgani',
          validate: (c) => c.length > 10 && !c.includes('XATOLIK'),
          failureReason: 'Xatolik bartaraf etilishi shart.'
        }
      ],
      xpReward: 100
    });

    setChallenges(BugHunterService.getAllChallenges());
    setActiveChallenge(newChallenge);
    setAdminModalOpen(false);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Page Header */}
      <PageHeader
        badge="MYTECH ECOSYSTEM — BUG HUNTER ARENA"
        badgeVariant="cyan"
        title="Interaktiv Xatolar Ovchisi Arenasi"
        description="Buzilgan kodni tekshiring, xatolik sababini toping, to'g'rilang va real avtomatlashtirilgan testlardan o'tkazing."
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsTimedMode((t) => !t)}
              icon={<Clock className="w-3.5 h-3.5 text-[#F59E0B]" />}
              className="text-xs font-mono"
            >
              Vaqt Rejimi: {isTimedMode ? 'YOQILGAN' : 'CHEKSIZ'}
            </Button>

            {isAdmin && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setAdminModalOpen(true)}
                icon={<Plus className="w-3.5 h-3.5" />}
                className="text-xs font-mono"
              >
                + Xatolik Qo'shish
              </Button>
            )}
          </div>
        }
      />

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3 bg-[#111A29] rounded-xl border border-[#253148]">
        {/* Category Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {[
            { id: 'all', label: 'Barchasi' },
            { id: 'html', label: 'HTML' },
            { id: 'css', label: 'CSS' },
            { id: 'javascript', label: 'JavaScript' },
            { id: 'react', label: 'React' },
            { id: 'typescript', label: 'TypeScript' },
            { id: 'python', label: 'Python' },
            { id: 'api', label: 'Fetch & API' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#151E2C] text-[#8AB4FF] border border-[#8AB4FF]'
                  : 'bg-[#080B12] text-[#9AA8BD] border border-[#253148] hover:text-[#F3F6FC]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Difficulty Filter */}
        <div className="flex items-center gap-1.5">
          {['all', 'beginner', 'intermediate', 'advanced', 'expert'].map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono uppercase transition-colors ${
                selectedDifficulty === diff
                  ? 'bg-[#8AB4FF]/20 text-[#8AB4FF] border border-[#8AB4FF]/50'
                  : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Main Arena Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Challenge Overview, Instructions & Test Results (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Active Challenge Card */}
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-4">
            <div className="flex items-center justify-between border-b border-[#253148] pb-3">
              <div className="flex items-center gap-2">
                <Bug className="w-4 h-4 text-[#EF4444]" />
                <span className="text-xs font-mono font-bold uppercase text-[#8AB4FF]">
                  {activeChallenge?.category}
                </span>
                <Badge
                  variant={
                    activeChallenge?.difficulty === 'expert'
                      ? 'destructive'
                      : activeChallenge?.difficulty === 'advanced'
                      ? 'warning'
                      : 'cyan'
                  }
                  size="sm"
                >
                  {activeChallenge?.difficulty.toUpperCase()}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                {isTimedMode && (
                  <div className="flex items-center gap-1 font-mono text-xs text-[#F59E0B]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{formatTime(timeLeft)}</span>
                  </div>
                )}
                <span className="text-xs font-mono font-bold text-[#F59E0B]">
                  +{activeChallenge?.xpReward} XP
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-sm font-mono font-bold text-[#F3F6FC]">
                {activeChallenge?.titleUz}
              </h3>
              <p className="text-xs text-[#EF4444] font-mono leading-relaxed">
                ● Muammo: {activeChallenge?.bugDescription}
              </p>
              <p className="text-xs text-[#10B981] font-mono leading-relaxed">
                ✓ Kutilgan natija: {activeChallenge?.expectedBehavior}
              </p>
            </div>

            {/* Test Cases Results */}
            <div className="space-y-2 pt-2 border-t border-[#253148]">
              <div className="text-xs font-mono font-bold text-[#F3F6FC] flex items-center justify-between">
                <span>Avtomatlashtirilgan Sinovlar ({activeChallenge?.testCases.length})</span>
                {hasSolved && <Badge variant="success" size="sm">HAMMASI TO'G'RI</Badge>}
              </div>

              <div className="space-y-1.5">
                {activeChallenge?.testCases.map((tc, idx) => {
                  const res = testResults.find((r) => r.id === tc.id);
                  return (
                    <div
                      key={tc.id}
                      className={`p-2.5 rounded-lg border text-xs font-mono space-y-1 transition-all ${
                        res
                          ? res.passed
                            ? 'bg-[#080B12] border-[#10B981]/50 text-[#F3F6FC]'
                            : 'bg-[#151E2C] border-[#EF4444]/50 text-[#EF4444]'
                          : 'bg-[#080B12] border-[#253148] text-[#9AA8BD]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {res ? (
                          res.passed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-[#EF4444] shrink-0" />
                          )
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-[#64748B] shrink-0" />
                        )}
                        <span className="font-bold">{idx + 1}. {tc.label}</span>
                      </div>
                      {res && !res.passed && (
                        <div className="text-[11px] text-[#EF4444] pl-5">{res.failureReason}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Progressive Hints */}
            {activeChallenge?.hints && activeChallenge.hints.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[#253148]">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#F59E0B] flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Maslahatlar ({revealedHints}/{activeChallenge.hints.length})</span>
                  </span>
                  {revealedHints < activeChallenge.hints.length && (
                    <button
                      onClick={() => setRevealedHints((h) => h + 1)}
                      className="text-[#8AB4FF] hover:underline"
                    >
                      Maslahatni ochish (+1)
                    </button>
                  )}
                </div>

                <div className="space-y-1.5">
                  {activeChallenge.hints.slice(0, revealedHints).map((hint, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-[#080B12] border border-[#253148] text-xs font-sans text-[#F3F6FC]"
                    >
                      <span className="font-mono text-[#F59E0B] font-bold mr-1">{idx + 1}.</span> {hint}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>

          {/* Challenges List Drawer */}
          <Card className="p-4 bg-[#111A29] border-[#253148] space-y-2">
            <h4 className="text-xs font-mono font-bold text-[#9AA8BD] uppercase">
              Barcha Masalalar ({filteredChallenges.length})
            </h4>
            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {filteredChallenges.map((ch) => {
                const isSelected = activeChallenge?.id === ch.id;
                return (
                  <button
                    key={ch.id}
                    onClick={() => setActiveChallenge(ch)}
                    className={`w-full p-2.5 rounded-lg border text-left text-xs font-mono flex items-center justify-between transition-colors ${
                      isSelected
                        ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC]'
                        : 'bg-[#080B12] border-[#253148] text-[#9AA8BD] hover:text-[#F3F6FC]'
                    }`}
                  >
                    <div className="truncate mr-2">
                      <span className="font-bold">{ch.titleUz}</span>
                    </div>
                    <Badge variant={ch.difficulty === 'expert' ? 'destructive' : 'secondary'} size="sm">
                      {ch.difficulty}
                    </Badge>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right Column: Code Editor & Execution Actions (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="p-3 bg-[#111A29] border-[#253148] space-y-3 shadow-2xl">
            {/* Editor Toolbar */}
            <div className="flex items-center justify-between border-b border-[#253148] pb-2.5 px-2">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#8AB4FF]" />
                <span className="text-xs font-mono font-bold text-[#F3F6FC]">
                  Tahrirlash: {activeChallenge?.category.toUpperCase()}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetCode}
                  icon={<RotateCcw className="w-3 h-3" />}
                  className="text-xs font-mono"
                >
                  Kodni Tiklash
                </Button>
              </div>
            </div>

            {/* Monaco Editor Container */}
            <div className="h-[460px] rounded-xl overflow-hidden border border-[#253148]">
              <MonacoCodeEditor
                value={userCode}
                onChange={(val) => setUserCode(val)}
                language={activeChallenge?.category === 'react' ? 'typescript' : activeChallenge?.category || 'javascript'}
                height="100%"
              />
            </div>

            {/* Action Buttons Bar */}
            <div className="flex items-center justify-between pt-2 px-2">
              <div>
                {hasSolved && (
                  <span className="text-xs font-mono text-[#10B981] font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Xato muvaffaqiyatli bartaraf etildi! +{activeChallenge?.xpReward} XP</span>
                  </span>
                )}
              </div>

              <Button
                variant="primary"
                size="md"
                onClick={handleRunValidation}
                loading={isRunningTests}
                icon={<Play className="w-4 h-4 fill-current" />}
                className="font-mono text-xs"
              >
                Sinovdan O'tkazish & Testlash
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Admin Custom Challenge Modal */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-[#080B12] rounded-2xl border border-[#253148] p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold font-mono text-[#F3F6FC]">
              Yangi Xatolik Topshirig'ini Yaratish (Admin)
            </h3>
            <form onSubmit={handleCreateCustom} className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-[#9AA8BD] block mb-1">Topshiriq nomi:</label>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#9AA8BD] block mb-1">Kategoriya:</label>
                  <select
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value as any)}
                    className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                  >
                    <option value="html">HTML</option>
                    <option value="css">CSS</option>
                    <option value="javascript">JavaScript</option>
                    <option value="react">React</option>
                    <option value="typescript">TypeScript</option>
                    <option value="python">Python</option>
                    <option value="api">API</option>
                  </select>
                </div>
                <div>
                  <label className="text-[#9AA8BD] block mb-1">Qiyinlik darajasi:</label>
                  <select
                    value={customDifficulty}
                    onChange={(e) => setCustomDifficulty(e.target.value as any)}
                    className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="expert">Expert</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[#9AA8BD] block mb-1">Xatolik tavsifi:</label>
                <textarea
                  value={customDesc}
                  onChange={(e) => setCustomDesc(e.target.value)}
                  rows={2}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                  required
                />
              </div>

              <div>
                <label className="text-[#9AA8BD] block mb-1">Buzilgan kod namunasi:</label>
                <textarea
                  value={customCode}
                  onChange={(e) => setCustomCode(e.target.value)}
                  rows={5}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 font-mono text-[#F3F6FC]"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#253148]">
                <Button variant="outline" size="sm" onClick={() => setAdminModalOpen(false)}>
                  Bekor qilish
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  Saqlash va E'lon qilish
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
