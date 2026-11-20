// ==========================================
// MYTECH ACADEMY — 3D BOSS CHALLENGES ARENA PAGE
// 8-Tier Boss Arena with Automated Test Runner & Idempotent XP
// ==========================================

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Swords, 
  Shield, 
  Zap, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Play, 
  Award, 
  Flame, 
  Lightbulb, 
  ArrowLeft,
  ChevronRight,
  Sparkles,
  Lock,
  Unlock,
  AlertTriangle,
  Code2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BOSS_CHALLENGES } from '../data/bossData';
import { BossChallenge, BossBattleState } from '../types/boss';
import { Boss3DArena } from '../components/boss/Boss3DArena';
import { MonacoCodeEditor } from '../components/editor/MonacoCodeEditor';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ModalContext';
import { XPTransactionService } from '../services/xpTransactionService';

const STORAGE_DEFEATED_BOSSES_KEY = 'mytech_defeated_bosses';

export const BossBattlePage: React.FC = () => {
  const { bossId } = useParams<{ bossId?: string }>();
  const navigate = useNavigate();
  const { progress, markLessonComplete } = useProgress();
  const showToast = useToast();

  const userLevel = Math.max(1, Math.floor((progress?.xp || 0) / 250) + 1);

  // Defeated Bosses state
  const [defeatedBosses, setDefeatedBosses] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_DEFEATED_BOSSES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Current selected boss
  const selectedBoss = BOSS_CHALLENGES.find((b) => b.id === (bossId || 'boss-html')) || BOSS_CHALLENGES[0];

  // User code in editor
  const [userCode, setUserCode] = useState<string>(selectedBoss.starterCode);
  const [activeTab, setActiveTab] = useState<'arena' | 'editor'>('arena');
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [isRunningTests, setIsRunningTests] = useState<boolean>(false);

  // Battle State
  const [battleState, setBattleState] = useState<BossBattleState>({
    bossHp: selectedBoss.maxHp,
    playerHp: 100,
    maxPlayerHp: 100,
    isAttacking: false,
    bossState: 'idle',
    passedCount: 0,
    totalTests: selectedBoss.testCases.length,
    testResults: [],
    isComplete: false,
    isDefeated: defeatedBosses.includes(selectedBoss.id)
  });

  // Sync when selected boss changes
  useEffect(() => {
    setUserCode(selectedBoss.starterCode);
    setRevealedHints({});
    setBattleState({
      bossHp: selectedBoss.maxHp,
      playerHp: 100,
      maxPlayerHp: 100,
      isAttacking: false,
      bossState: 'idle',
      passedCount: 0,
      totalTests: selectedBoss.testCases.length,
      testResults: [],
      isComplete: false,
      isDefeated: defeatedBosses.includes(selectedBoss.id)
    });
  }, [selectedBoss.id]);

  // Execute Code Test Runner
  const handleRunCombatCode = async () => {
    if (isRunningTests || battleState.isComplete) return;

    setIsRunningTests(true);
    setBattleState((prev) => ({
      ...prev,
      bossState: 'idle',
      testResults: []
    }));

    let currentBossHp = selectedBoss.maxHp;
    let currentPlayerHp = battleState.playerHp;
    let passedCount = 0;
    const results: { testId: string; passed: boolean; error?: string }[] = [];

    for (const testCase of selectedBoss.testCases) {
      try {
        // Execute test inside sanitized evaluator
        const testRunner = new Function(`return (${testCase.testFn})`)();
        const passed = await Promise.resolve(testRunner(userCode));

        if (passed) {
          passedCount++;
          currentBossHp = Math.max(0, currentBossHp - testCase.damage);
          results.push({ testId: testCase.id, passed: true });
        } else {
          currentPlayerHp = Math.max(10, currentPlayerHp - 15);
          results.push({ testId: testCase.id, passed: false, error: 'Kutilgan natija olinmadi' });
        }
      } catch (err: any) {
        currentPlayerHp = Math.max(10, currentPlayerHp - 20);
        results.push({ testId: testCase.id, passed: false, error: err?.message || 'Kod sintaksis xatosi' });
      }
    }

    const isAllPassed = passedCount === selectedBoss.testCases.length;

    if (isAllPassed) {
      // Trigger Boss Damage -> Defeat animation
      setBattleState({
        bossHp: 0,
        playerHp: currentPlayerHp,
        maxPlayerHp: 100,
        isAttacking: false,
        bossState: 'damage',
        passedCount,
        totalTests: selectedBoss.testCases.length,
        testResults: results,
        isComplete: true,
        isDefeated: true
      });

      setTimeout(async () => {
        setBattleState((prev) => ({ ...prev, bossState: 'defeated' }));

        // Save Defeated Boss
        if (!defeatedBosses.includes(selectedBoss.id)) {
          const nextDefeated = [...defeatedBosses, selectedBoss.id];
          setDefeatedBosses(nextDefeated);
          try {
            localStorage.setItem(STORAGE_DEFEATED_BOSSES_KEY, JSON.stringify(nextDefeated));
          } catch {}
        }

        // Unlock RPG Character Equipment Item
        if (selectedBoss.unlockItem) {
          try {
            const charKey = 'mytech_rpg_character_state';
            const charStateStr = localStorage.getItem(charKey);
            if (charStateStr) {
              const charState = JSON.parse(charStateStr);
              if (!charState.inventoryItemIds?.includes(selectedBoss.unlockItem.id)) {
                charState.inventoryItemIds = [...(charState.inventoryItemIds || []), selectedBoss.unlockItem.id];
                localStorage.setItem(charKey, JSON.stringify(charState));
                showToast(`✨ Qahramon uchun yangi buyum ochildi: ${selectedBoss.unlockItem.nameUz}!`, 'success');
              }
            }
          } catch (e) {
            console.error(e);
          }
        }

        // Idempotent XP Claim
        const txId = `boss_defeat_${selectedBoss.id}`;
        const claimResult = await XPTransactionService.claimIdempotentXP(
          txId,
          'boss_defeat',
          selectedBoss.id,
          selectedBoss.xpReward
        );

        if (!claimResult.alreadyAwarded) {
          markLessonComplete(`boss_${selectedBoss.id}`, selectedBoss.xpReward);
          showToast(`G'alaba! +${selectedBoss.xpReward} XP hisobingizga qo'shildi!`, 'success');
        } else {
          showToast(`Boss qayta mag'lub etildi! (XP avval olingan)`, 'info');
        }

        try {
          confetti({
            particleCount: 120,
            spread: 90,
            origin: { y: 0.5 }
          });
        } catch {}
      }, 700);

    } else {
      // Retaliation by Boss
      setBattleState({
        bossHp: currentBossHp,
        playerHp: currentPlayerHp,
        maxPlayerHp: 100,
        isAttacking: true,
        bossState: 'attack',
        passedCount,
        totalTests: selectedBoss.testCases.length,
        testResults: results,
        isComplete: false,
        isDefeated: false
      });

      setTimeout(() => {
        setBattleState((prev) => ({ ...prev, bossState: 'idle', isAttacking: false }));
      }, 1200);

      showToast(`Hujum to'liq o'tmadi! ${passedCount}/${selectedBoss.testCases.length} ta test o'tdi`, 'error');
    }

    setIsRunningTests(false);
  };

  const handleResetCode = () => {
    setUserCode(selectedBoss.starterCode);
    setBattleState((prev) => ({
      ...prev,
      bossHp: selectedBoss.maxHp,
      bossState: 'idle',
      testResults: []
    }));
  };

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Header Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/courses')}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition flex items-center gap-2 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Ortga</span>
          </button>

          <div className="h-5 w-[1px] bg-border hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 to-amber-600 flex items-center justify-center text-white shadow-md shrink-0">
              <Swords className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm sm:text-base text-foreground tracking-wide flex items-center gap-2">
                3D Boss Arenasi — Algoritmik Janglar
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 font-mono font-bold">
                  8 Boss Tiers
                </span>
              </h1>
              <p className="text-[11px] text-muted-foreground">
                Kodingiz bilan 3D Bosslarga zarba bering va mahoratingizni sinang
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-muted/60 border border-border">
          <span className="text-muted-foreground">Sizning darajangiz:</span>
          <span className="font-mono font-bold text-amber-500">Level {userLevel}</span>
        </div>
      </div>

      {/* 8-Tier Boss Selector Ribbon */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
        {BOSS_CHALLENGES.map((boss) => {
          const isDefeated = defeatedBosses.includes(boss.id);
          const isSelected = boss.id === selectedBoss.id;
          const isLocked = userLevel < boss.requiredLevel;

          return (
            <button
              key={boss.id}
              disabled={isLocked}
              onClick={() => navigate(`/boss-battle/${boss.id}`)}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all shrink-0 ${
                isSelected
                  ? 'bg-primary text-primary-foreground border-primary shadow-md scale-[1.02]'
                  : isLocked
                  ? 'bg-muted/40 text-muted-foreground/60 border-border cursor-not-allowed opacity-60'
                  : 'bg-card text-card-foreground border-border hover:border-primary/50'
              }`}
            >
              <span className="text-base">{boss.badgeReward.icon}</span>
              <div className="text-left">
                <div className="font-bold leading-tight">{boss.name}</div>
                <div className="text-[10px] opacity-75 font-mono">
                  {isLocked ? `Lvl ${boss.requiredLevel}` : isDefeated ? '✓ Yengilgan' : `${boss.maxHp} HP`}
                </div>
              </div>
              {isLocked ? (
                <Lock className="w-3.5 h-3.5 ml-1 opacity-50" />
              ) : isDefeated ? (
                <CheckCircle2 className="w-3.5 h-3.5 ml-1 text-emerald-400" />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Mobile Tab Switcher */}
      <div className="flex lg:hidden rounded-xl bg-muted p-1 border border-border">
        <button
          onClick={() => setActiveTab('arena')}
          className={`flex-1 py-2 text-xs font-semibold rounded-lg transition ${
            activeTab === 'arena' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
          }`}
        >
          3D Arena & Boss
        </button>
        <button
          onClick={() => setActiveTab('editor')}
          className={`flex-1 py-2 text-xs font-semibold rounded-lg transition ${
            activeTab === 'editor' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
          }`}
        >
          Kod & Hujum Testlari
        </button>
      </div>

      {/* Main Split Layout: 3D Arena & Combat Code Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (5 Cols on LG): 3D Arena & Boss Lore */}
        <div className={`space-y-4 lg:col-span-5 ${activeTab === 'editor' ? 'hidden lg:block' : 'block'}`}>
          {/* 3D Canvas Arena */}
          <Boss3DArena boss={selectedBoss} battleState={battleState} />

          {/* Boss Lore Card */}
          <div className="p-4 rounded-2xl bg-card border border-border space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-foreground flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500" />
                {selectedBoss.titleUz}
              </span>
              <div className="flex items-center gap-2">
                {selectedBoss.challengeType && (
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 font-mono font-semibold">
                    {selectedBoss.challengeType === 'bug_fixing' ? 'Bug Fixing' :
                     selectedBoss.challengeType === 'code_writing' ? 'Code Writing' :
                     selectedBoss.challengeType === 'build_component' ? 'Build a Component' :
                     selectedBoss.challengeType === 'build_website' ? 'Build a Website' :
                     selectedBoss.challengeType === 'logic_challenge' ? 'Logic Challenge' :
                     'Real Project Challenge'}
                  </span>
                )}
                <span className="text-[11px] font-mono text-muted-foreground">
                  Talab: Level {selectedBoss.requiredLevel}+
                </span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {selectedBoss.descriptionUz}
            </p>
            <div className="p-2.5 rounded-xl bg-muted/50 border border-border/80 text-[11px] text-muted-foreground italic">
              "{selectedBoss.loreUz}"
            </div>

            {/* Victory Badge Reward Preview */}
            <div className="pt-2 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">{selectedBoss.badgeReward.icon}</span>
                <div>
                  <div className="text-xs font-bold text-foreground">
                    {selectedBoss.badgeReward.nameUz}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    Mukofot: {selectedBoss.unlockItem?.nameUz || 'Maxsus Artefakt'}
                  </div>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-amber-500">
                +{selectedBoss.xpReward} XP
              </span>
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols on LG): Combat Editor & Automated Test Runner */}
        <div className={`space-y-4 lg:col-span-7 ${activeTab === 'arena' ? 'hidden lg:block' : 'block'}`}>
          <div className="rounded-2xl bg-card border border-border overflow-hidden shadow-sm flex flex-col">
            
            {/* Editor Toolbar */}
            <div className="h-12 px-4 bg-muted/50 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold text-foreground">
                  Hujum Dasturi: {selectedBoss.language.toUpperCase()}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetCode}
                  className="px-2.5 py-1.5 rounded-lg bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border text-xs flex items-center gap-1.5 transition"
                  title="Kodni boshlang'ich holatga qaytarish"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Qayta tiklash</span>
                </button>

                <button
                  disabled={isRunningTests}
                  onClick={handleRunCombatCode}
                  className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold text-xs flex items-center gap-2 shadow-md transition disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  {isRunningTests ? 'Hujum Qilinmoqda...' : 'Kod Tekshiruvi & Hujum'}
                </button>
              </div>
            </div>

            {/* Monaco Editor Container */}
            <div className="h-[280px] sm:h-[340px] w-full">
              <MonacoCodeEditor
                value={userCode}
                onChange={setUserCode}
                language={selectedBoss.language}
                height="100%"
              />
            </div>

            {/* Combat Test Cases Suite */}
            <div className="p-4 bg-muted/20 border-t border-border space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground flex items-center gap-2">
                  <Shield className="w-4 h-4 text-cyan-500" />
                  Jang Talablari ({battleState.passedCount}/{selectedBoss.testCases.length} Test O'tdi)
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">
                  Har bir test Bossga zarar yetkazadi
                </span>
              </div>

              <div className="space-y-2">
                {selectedBoss.testCases.map((tc, idx) => {
                  const result = battleState.testResults.find((r) => r.testId === tc.id);
                  const isPassed = result?.passed;
                  const hasFailed = result && !result.passed;
                  const isHintRevealed = revealedHints[tc.id];

                  return (
                    <div
                      key={tc.id}
                      className={`p-3 rounded-xl border transition-all text-xs ${
                        isPassed
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                          : hasFailed
                          ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                          : 'bg-card border-border text-foreground'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5">
                            {isPassed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            ) : hasFailed ? (
                              <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border border-muted-foreground/40 flex items-center justify-center text-[9px] font-mono font-bold text-muted-foreground">
                                {idx + 1}
                              </div>
                            )}
                          </span>
                          <div>
                            <div className="font-medium leading-relaxed">
                              {tc.description}
                            </div>
                            {hasFailed && result.error && (
                              <div className="text-[11px] text-rose-400 font-mono mt-1">
                                Xatolik: {result.error}
                              </div>
                            )}
                            {isHintRevealed && tc.hint && (
                              <div className="mt-2 p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] flex items-start gap-2">
                                <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                                <span>{tc.hint}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
                            -{tc.damage} HP
                          </span>
                          {tc.hint && !isPassed && (
                            <button
                              onClick={() => setRevealedHints((prev) => ({ ...prev, [tc.id]: !prev[tc.id] }))}
                              className="p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-amber-400 transition"
                              title="Maslahatni ochish"
                            >
                              <Lightbulb className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
