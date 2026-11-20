// ==========================================
// MYTECH ACADEMY — RPG QUESTS PAGE
// Daily, Weekly & Milestone Missions with Real XP Rewards
// ==========================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Zap,
  Clock,
  CheckCircle,
  Lock,
  ArrowRight,
  Flame,
  Shield,
  Sparkles,
  ArrowLeft,
  Calendar,
  Filter
} from 'lucide-react';
import { useRPG } from '../context/RPGContext';
import { QuestType } from '../types/rpg';

export const QuestsPage: React.FC = () => {
  const navigate = useNavigate();
  const { quests, claimQuestReward, userLevel } = useRPG();
  const [activeTab, setActiveTab] = useState<QuestType | 'all'>('all');

  const filteredQuests =
    activeTab === 'all' ? quests : quests.filter((q) => q.type === activeTab);

  const completedCount = quests.filter((q) => q.status === 'completed' || q.status === 'claimed').length;
  const claimableCount = quests.filter((q) => q.status === 'completed').length;

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Banner Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/courses')}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition flex items-center gap-2 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Kurslarga qaytish</span>
          </button>

          <div className="h-5 w-[1px] bg-border hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm sm:text-base text-foreground tracking-wide flex items-center gap-2">
                RPG Quest Tizimi — Missiyalar
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-mono font-bold">
                  Level {userLevel}
                </span>
              </h1>
              <p className="text-[11px] text-muted-foreground">
                Kundalik vazifalar, tajriba (XP) va maxsus yutuqlar
              </p>
            </div>
          </div>
        </div>

        {/* Claimable badge counter */}
        {claimableCount > 0 && (
          <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2 animate-pulse">
            <Sparkles className="w-4 h-4" />
            <span>{claimableCount} ta mukofot olishga tayyor!</span>
          </div>
        )}
      </div>

      {/* Main Container */}
      <div className="w-full space-y-6">
        
        {/* Hero Progress Banner */}
        <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-500 font-mono">
              O'yin Mexanikasi & XP Marafon
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-foreground">
              Har kuni vazifalarni bajaring va yangi darajalarni oching
            </h2>
            <p className="text-xs text-muted-foreground max-w-xl">
              Har bir dars, mashq yoki listening challenge uchun haqiqiy XP mukofoti beriladi va bu shaxsiy 3D xonangiz hamda bilimlar daraxtini rivojlantiradi.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-xl border border-border text-xs text-center flex-shrink-0">
            <div>
              <span className="text-muted-foreground block text-[11px]">Tugallangan:</span>
              <span className="text-lg font-black text-foreground">{completedCount} / {quests.length}</span>
            </div>
            <div className="h-7 w-[1px] bg-border" />
            <div>
              <span className="text-muted-foreground block text-[11px]">Joriy Level:</span>
              <span className="text-lg font-black text-amber-500">Lvl {userLevel}</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: 'all', label: 'Barcha Questlar' },
            { id: 'daily', label: '📅 Kundalik (Daily)' },
            { id: 'weekly', label: '⚡ Haftalik (Weekly)' },
            { id: 'special', label: '👑 Maxsus (Milestones)' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex-shrink-0 border ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                  : 'bg-card text-muted-foreground hover:text-foreground hover:bg-muted border-border'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Quests Cards List */}
        <div className="space-y-3">
          {filteredQuests.map((quest) => {
            const isCompleted = quest.status === 'completed';
            const isClaimed = quest.status === 'claimed';
            const progressPercent = Math.min(100, Math.round((quest.currentCount / quest.targetCount) * 100));

            return (
              <div
                key={quest.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                  isClaimed
                    ? 'bg-muted/30 border-border opacity-60'
                    : isCompleted
                    ? 'bg-emerald-500/5 border-emerald-500/40 shadow-sm'
                    : 'bg-card border-border hover:border-border/80'
                }`}
              >
                {/* Left: Icon & Info */}
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-muted border border-border flex items-center justify-center text-xl flex-shrink-0">
                    {quest.icon}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-sm text-foreground">
                        {quest.titleUz}
                      </h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground uppercase font-mono font-bold border border-border">
                        {quest.type}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-bold">
                        +{quest.xpReward} XP
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground max-w-lg leading-relaxed">
                      {quest.descriptionUz}
                    </p>

                    {quest.deadlineUz && (
                      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Muddati: {quest.deadlineUz}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Progress & Action */}
                <div className="w-full sm:w-52 flex flex-col items-end gap-2 flex-shrink-0">
                  <div className="w-full flex items-center justify-between text-xs text-muted-foreground font-mono">
                    <span>Progress:</span>
                    <span className="font-bold text-foreground">
                      {quest.currentCount} / {quest.targetCount}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 rounded-full bg-muted border border-border overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isCompleted || isClaimed ? 'bg-emerald-500' : 'bg-primary'
                      }`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  {/* Action Button */}
                  {isCompleted ? (
                    <button
                      onClick={() => claimQuestReward(quest.id)}
                      className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Mukofotni Olish (+{quest.xpReward} XP)</span>
                    </button>
                  ) : isClaimed ? (
                    <div className="w-full py-2 rounded-xl bg-muted text-muted-foreground text-xs font-semibold flex items-center justify-center gap-1.5 border border-border">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Qabul qilingan</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        if (quest.category === 'language') navigate('/mylang');
                        else if (quest.category === 'creative') navigate('/my-room');
                        else navigate('/courses');
                      }}
                      className="w-full py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold flex items-center justify-center gap-1.5 transition border border-border"
                    >
                      <span>Vazifaga o'tish</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
