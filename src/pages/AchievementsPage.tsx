// ==========================================
// MYTECH ACADEMY — ACHIEVEMENTS COLLECTION PAGE
// Professional 3D Medals, 7 Categories, Dynamic Progress & Idempotent XP Claims
// ==========================================

import React, { useState } from 'react';
import { 
  Award, 
  Trophy, 
  Sparkles, 
  Lock, 
  CheckCircle2, 
  Flame, 
  Star, 
  Layers, 
  ShieldCheck, 
  Filter, 
  Clock,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ACHIEVEMENTS_CATALOG } from '../data/achievementsData';
import { AchievementCategory, AchievementItem } from '../types/ecosystem';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ModalContext';
import { XPTransactionService } from '../services/xpTransactionService';

const STORAGE_CLAIMED_ACHIEVEMENTS_KEY = 'mytech_claimed_achievements';

export const AchievementsPage: React.FC = () => {
  const { progress, markLessonComplete } = useProgress();
  const showToast = useToast();

  const [activeCategory, setActiveCategory] = useState<AchievementCategory | 'all'>('all');
  const [claimedIds, setClaimedIds] = useState<string[]>(() => {
    try {
      const s = localStorage.getItem(STORAGE_CLAIMED_ACHIEVEMENTS_KEY);
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });

  const categories: { id: AchievementCategory | 'all'; label: string; icon: string }[] = [
    { id: 'all', label: 'Barchasi', icon: '🏆' },
    { id: 'learning', label: 'O\'quv', icon: '📚' },
    { id: 'programming', label: 'Dasturlash', icon: '⚡' },
    { id: 'projects', label: 'Loyihalar', icon: '🚀' },
    { id: 'boss_battles', label: 'Boss Janglari', icon: '⚔️' },
    { id: 'competitions', label: 'Musobaqalar', icon: '🎯' },
    { id: 'consistency', label: 'Uzluksizlik', icon: '🔥' },
    { id: 'special', label: 'Maxsus', icon: '✨' }
  ];

  const filtered = activeCategory === 'all'
    ? ACHIEVEMENTS_CATALOG
    : ACHIEVEMENTS_CATALOG.filter((a) => a.category === activeCategory);

  const totalUnlocked = ACHIEVEMENTS_CATALOG.filter((a) => a.checkUnlocked(progress)).length;

  // Claim Achievement XP
  const handleClaim = async (ach: AchievementItem) => {
    if (claimedIds.includes(ach.id)) return;

    const txId = `ach_${ach.id}`;
    const claimRes = await XPTransactionService.claimIdempotentXP(
      txId,
      'achievement_claim',
      ach.id,
      ach.xpReward
    );

    const nextClaimed = [...claimedIds, ach.id];
    setClaimedIds(nextClaimed);
    try {
      localStorage.setItem(STORAGE_CLAIMED_ACHIEVEMENTS_KEY, JSON.stringify(nextClaimed));
    } catch {}

    if (!claimRes.alreadyAwarded) {
      markLessonComplete(`achievement_${ach.id}`, ach.xpReward);
      showToast(`Tabriklaymiz! "${ach.titleUz}" yutug'i ochildi: +${ach.xpReward} XP! 🎉`, 'success');
    } else {
      showToast(`Yutuq qayd etildi!`, 'info');
    }

    try {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    } catch {}
  };

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-500 to-amber-600 flex items-center justify-center text-white shadow-md shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-base sm:text-lg text-foreground tracking-wide flex items-center gap-2">
              Yutuqlar Kolleksiyasi (Achievement Collection)
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-mono font-bold">
                {totalUnlocked} / {ACHIEVEMENTS_CATALOG.length} Ochilgan
              </span>
            </h1>
            <p className="text-xs text-muted-foreground">
              Haqiqiy dasturlash faoliyati, darslar, loyihalar va boss janglari asosida beriladigan mukofotlar
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-muted border border-border text-xs font-mono">
          <span className="text-muted-foreground">To'plangan Yutuq XP:</span>
          <span className="text-amber-500 font-bold">
            +{claimedIds.reduce((sum, id) => {
              const item = ACHIEVEMENTS_CATALOG.find((a) => a.id === id);
              return sum + (item?.xpReward || 0);
            }, 0)} XP
          </span>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 select-none scrollbar-none">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold whitespace-nowrap transition ${
              activeCategory === c.id
                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                : 'bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40'
            }`}
          >
            <span>{c.icon}</span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((ach) => {
          const isUnlocked = ach.checkUnlocked(progress);
          const isClaimed = claimedIds.includes(ach.id);
          const prog = ach.getProgress(progress);

          return (
            <div
              key={ach.id}
              className={`p-5 rounded-2xl border transition-all relative overflow-hidden flex flex-col justify-between ${
                isUnlocked
                  ? 'bg-card border-border shadow-sm hover:border-primary/50'
                  : 'bg-card/50 border-border/60 opacity-70'
              }`}
            >
              <div className="space-y-3">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-2xl shadow-xs">
                      {ach.icon}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-foreground">{ach.titleUz}</h3>
                      <span className="text-[10px] uppercase font-mono text-muted-foreground">
                        {ach.rarity}
                      </span>
                    </div>
                  </div>

                  {isClaimed ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Qabul qilingan
                    </span>
                  ) : isUnlocked ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-bold animate-pulse">
                      ✨ Ochildi!
                    </span>
                  ) : (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground flex items-center gap-1 font-mono">
                      <Lock className="w-3 h-3" /> Qulflangan
                    </span>
                  )}
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {ach.descriptionUz}
                </p>

                {/* Unlock Condition Box */}
                <div className="p-2.5 rounded-xl bg-muted/40 border border-border text-[11px] text-muted-foreground font-mono space-y-1.5">
                  <div className="flex justify-between items-center text-[10px]">
                    <span>Shart: {ach.unlockConditionUz}</span>
                    <span>{prog.current}/{prog.target}</span>
                  </div>
                  {/* Progress bar */}
                  <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${isUnlocked ? 'bg-emerald-500' : 'bg-primary'}`}
                      style={{ width: `${prog.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Bottom Action / Reward */}
              <div className="pt-3 mt-3 border-t border-border flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-500">
                  +{ach.xpReward} XP
                </span>

                {isUnlocked && !isClaimed && (
                  <button
                    onClick={() => handleClaim(ach)}
                    className="px-3 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold shadow-sm transition active:scale-95"
                  >
                    Mukofotni Olish 🎁
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
