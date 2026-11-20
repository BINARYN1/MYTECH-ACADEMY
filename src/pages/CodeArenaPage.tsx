// ==========================================
// MYTECH ACADEMY — CODE ARENA COMPETITION PAGE
// Solo Challenge, 1v1 Battle, Daily, Group & Weekly Tournaments
// Real-time Timer, Live Opponent, Test Suite & Idempotent XP
// ==========================================

import React, { useState, useEffect, useRef } from 'react';
import { 
  Swords, 
  Trophy, 
  Clock, 
  Zap, 
  Play, 
  RotateCcw, 
  Users, 
  Award, 
  Flame, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Sparkles, 
  Shield, 
  Cpu,
  ChevronRight,
  Code2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ARENA_CHALLENGES } from '../data/arenaChallengesData';
import { ArenaChallenge, CompetitionMode, ArenaParticipant } from '../types/ecosystem';
import { MonacoCodeEditor } from '../components/editor/MonacoCodeEditor';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ModalContext';
import { XPTransactionService } from '../services/xpTransactionService';

export const CodeArenaPage: React.FC = () => {
  const { progress, markLessonComplete } = useProgress();
  const showToast = useToast();

  const userLevel = Math.max(1, Math.floor((progress?.xp || 0) / 250) + 1);

  // Active Mode & Challenge
  const [activeMode, setActiveMode] = useState<CompetitionMode>('solo');
  const filteredChallenges = ARENA_CHALLENGES.filter((c) => c.mode === activeMode);
  const [selectedChallengeId, setSelectedChallengeId] = useState<string>(filteredChallenges[0]?.id || ARENA_CHALLENGES[0].id);
  const currentChallenge = ARENA_CHALLENGES.find((c) => c.id === selectedChallengeId) || ARENA_CHALLENGES[0];

  // Code buffer
  const [userCode, setUserCode] = useState<string>(currentChallenge.starterCode);

  // Timer & Match State
  const [matchState, setMatchState] = useState<'idle' | 'running' | 'completed' | 'timeout'>('idle');
  const [timeLeft, setTimeLeft] = useState<number>(currentChallenge.timeLimitSeconds);
  const [isRunningTests, setIsRunningTests] = useState<boolean>(false);
  const [testResults, setTestResults] = useState<{ id: string; passed: boolean; error?: string }[]>([]);

  // 1v1 Opponent Bot Simulation
  const [opponentProgress, setOpponentProgress] = useState<number>(0);
  const [opponentName] = useState<string>('CyberTitan_99');

  // Sync when challenge changes
  useEffect(() => {
    setUserCode(currentChallenge.starterCode);
    setTimeLeft(currentChallenge.timeLimitSeconds);
    setMatchState('idle');
    setTestResults([]);
    setOpponentProgress(0);
  }, [currentChallenge.id]);

  // Match Countdown Timer
  useEffect(() => {
    if (matchState !== 'running') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setMatchState('timeout');
          showToast('Vaqt tugadi! Sinov yakunlandi.', 'error');
          return 0;
        }
        return prev - 1;
      });

      // Opponent progress simulation in 1v1 mode
      if (activeMode === '1v1') {
        setOpponentProgress((prev) => {
          if (prev >= 100) return 100;
          // Random bot advance
          return Math.min(100, prev + Math.floor(Math.random() * 4) + 1);
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [matchState, activeMode]);

  // Start Competition
  const handleStartMatch = () => {
    setMatchState('running');
    setTimeLeft(currentChallenge.timeLimitSeconds);
    setOpponentProgress(0);
    setTestResults([]);
    showToast('Musobaqa boshlandi! Omad!', 'info');
  };

  // Run Test Cases
  const handleRunCombatTests = async () => {
    if (isRunningTests || matchState === 'completed') return;

    setIsRunningTests(true);
    let passedCount = 0;
    const results: { id: string; passed: boolean; error?: string }[] = [];

    for (const tc of currentChallenge.testCases) {
      try {
        const testRunner = new Function(`return (${tc.testFn})`)();
        const isPassed = await Promise.resolve(testRunner(userCode));

        if (isPassed) {
          passedCount++;
          results.push({ id: tc.id, passed: true });
        } else {
          results.push({ id: tc.id, passed: false, error: 'Kutilgan natija chiqmadi' });
        }
      } catch (err: any) {
        results.push({ id: tc.id, passed: false, error: err?.message || 'Sintaksis xatosi' });
      }
    }

    setTestResults(results);
    setIsRunningTests(false);

    const isAllPassed = passedCount === currentChallenge.testCases.length;

    if (isAllPassed) {
      setMatchState('completed');

      // Claim Idempotent XP
      const txId = `arena_win_${currentChallenge.id}_${new Date().toISOString().split('T')[0]}`;
      const claimResult = await XPTransactionService.claimIdempotentXP(
        txId,
        'arena_win',
        currentChallenge.id,
        currentChallenge.xpReward
      );

      if (!claimResult.alreadyAwarded) {
        markLessonComplete(`arena_${currentChallenge.id}`, currentChallenge.xpReward);
        showToast(`G'alaba! +${currentChallenge.xpReward} XP hisobingizga o'tkazildi! 🏆`, 'success');
      } else {
        showToast('Topshiriq to\'liq yechildi! (Bugungi XP avval olingan)', 'info');
      }

      try {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      } catch {}
    } else {
      showToast(`${passedCount}/${currentChallenge.testCases.length} ta test o'tdi. Yana harakat qilib ko'ring!`, 'error');
    }
  };

  // Reset Code
  const handleResetCode = () => {
    setUserCode(currentChallenge.starterCode);
    setTestResults([]);
  };

  // Format Time (MM:SS)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Banner Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center text-white shadow-md shrink-0">
            <Swords className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-base sm:text-lg text-foreground tracking-wide flex items-center gap-2">
              Dasturlash Arenasi (Code Arena)
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-mono font-bold">
                Online Battle
              </span>
            </h1>
            <p className="text-xs text-muted-foreground">
              Vaqtga qarshi solo kurash, 1v1 duel, jamoaviy sprint va haftalik chempionatlar
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs px-3.5 py-1.5 rounded-full bg-muted/60 border border-border">
          <span className="text-muted-foreground">Sizning ligangiz:</span>
          <span className="font-mono font-bold text-amber-500">Master Level {userLevel}</span>
        </div>
      </div>

      {/* 5-Mode Switcher */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 select-none">
        {[
          { id: 'solo', label: '1. Solo Challenge', icon: Cpu, badge: '5 min' },
          { id: '1v1', label: '2. 1v1 Battle', icon: Swords, badge: 'Duel' },
          { id: 'group', label: '3. Group Challenge', icon: Users, badge: 'Team' },
          { id: 'daily', label: '4. Daily Challenge', icon: Flame, badge: '+Streak' },
          { id: 'tournament', label: '5. Tournament', icon: Trophy, badge: 'Weekly' }
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => {
              setActiveMode(m.id as CompetitionMode);
              const found = ARENA_CHALLENGES.find((c) => c.mode === m.id);
              if (found) setSelectedChallengeId(found.id);
            }}
            className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
              activeMode === m.id
                ? 'bg-primary/10 border-primary shadow-xs'
                : 'bg-card border-border hover:border-primary/40'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <m.icon className={`w-4 h-4 ${activeMode === m.id ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground font-mono">
                {m.badge}
              </span>
            </div>
            <span className={`text-xs font-bold ${activeMode === m.id ? 'text-primary' : 'text-foreground'}`}>
              {m.label}
            </span>
          </button>
        ))}
      </div>

      {/* Active Battle Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column (5 Cols): Match Info & Test Suites */}
        <div className="lg:col-span-5 space-y-4">
          {/* Challenge Description Card */}
          <div className="p-5 rounded-2xl bg-card border border-border space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                {currentChallenge.titleUz}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-bold font-mono">
                {currentChallenge.difficulty}
              </span>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {currentChallenge.descriptionUz}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {currentChallenge.tags.map((t, idx) => (
                <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-muted text-muted-foreground font-mono">
                  #{t}
                </span>
              ))}
            </div>

            {/* Reward & Status */}
            <div className="pt-3 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Mukofot:</span>
              </div>
              <span className="text-xs font-mono font-bold text-amber-500">
                +{currentChallenge.xpReward} XP
              </span>
            </div>
          </div>

          {/* 1v1 Opponent Live Progress (Only in 1v1 mode) */}
          {activeMode === '1v1' && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-red-500/10 via-card to-card border border-red-500/20 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-2 text-rose-400">
                  <Swords className="w-4 h-4" />
                  Raqib: {opponentName}
                </span>
                <span className="font-mono text-muted-foreground">{opponentProgress}% Yechildi</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-rose-500 transition-all duration-300"
                  style={{ width: `${opponentProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Automated Test Suite Box */}
          <div className="p-4 rounded-2xl bg-card border border-border space-y-3">
            <h3 className="text-xs font-bold text-foreground flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              Sinov Testlari ({currentChallenge.testCases.length} ta)
            </h3>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {currentChallenge.testCases.map((tc, idx) => {
                const res = testResults.find((r) => r.id === tc.id);
                return (
                  <div
                    key={tc.id}
                    className="p-3 rounded-xl bg-muted/40 border border-border flex items-start justify-between gap-2"
                  >
                    <div>
                      <div className="text-[11px] font-mono text-foreground font-semibold">
                        {idx + 1}. {tc.inputDescription}
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">
                        Kutilmoqda: <code className="text-primary font-mono">{tc.expectedOutput}</code>
                      </div>
                      {res?.error && (
                        <div className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
                          <XCircle className="w-3 h-3" /> {res.error}
                        </div>
                      )}
                    </div>

                    {res ? (
                      res.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      )
                    ) : (
                      <span className="text-[10px] text-muted-foreground font-mono">Kutilmoqda</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): Code Editor & Execution Controls */}
        <div className="lg:col-span-7 flex flex-col rounded-2xl bg-card border border-border overflow-hidden shadow-sm h-[560px]">
          {/* Editor Header Bar with Countdown Timer */}
          <div className="h-14 px-4 bg-muted/60 border-b border-border flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-foreground">Yechim Muharriri (JavaScript)</span>
            </div>

            <div className="flex items-center gap-3">
              {/* Countdown Clock Badge */}
              <div
                className={`px-3 py-1 rounded-xl border flex items-center gap-2 font-mono font-bold text-xs ${
                  timeLeft <= 60 && matchState === 'running'
                    ? 'bg-rose-500/20 text-rose-400 border-rose-500/30 animate-pulse'
                    : 'bg-card text-foreground border-border'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTime(timeLeft)}</span>
              </div>

              <button
                onClick={handleResetCode}
                className="p-1.5 rounded-lg bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border transition"
                title="Kodni tozalash"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Monaco Code Editor */}
          <div className="flex-1 relative">
            <MonacoCodeEditor
              value={userCode}
              language="javascript"
              height="100%"
              onChange={(val) => setUserCode(val)}
            />
          </div>

          {/* Bottom Action Footer */}
          <div className="h-16 px-4 bg-muted/50 border-t border-border flex items-center justify-between">
            <div className="text-xs text-muted-foreground font-mono">
              {matchState === 'running'
                ? '⚡ Sinov faol. Kodni yozing va testdan o\'tkazing!'
                : matchState === 'completed'
                ? '🎉 Musobaqa muvaffaqiyatli yakunlandi!'
                : matchState === 'timeout'
                ? '⌛ Vaqt yakunlandi!'
                : 'Boshlash uchun tugmani bosing'}
            </div>

            <div className="flex items-center gap-2">
              {matchState === 'idle' ? (
                <button
                  onClick={handleStartMatch}
                  className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold flex items-center gap-2 shadow-md active:scale-95 transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Musobaqani Boshlash</span>
                </button>
              ) : (
                <button
                  onClick={handleRunCombatTests}
                  disabled={isRunningTests || matchState === 'completed'}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 shadow-md active:scale-95 transition"
                >
                  {isRunningTests ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Testlar tekshirilmoqda...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 fill-current" />
                      <span>Kodni Yuborish & Sinash</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
