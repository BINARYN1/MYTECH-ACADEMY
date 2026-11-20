// ==========================================
// MYTECH ACADEMY — 3D COMPANIONS CHARACTER ROOM
// PUBG Mobile Lobby Pet Style Character Studio
// ==========================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Shield,
  Zap,
  Flame,
  Award,
  Volume2,
  RotateCw,
  Sun,
  Moon,
  ChevronRight,
  Check,
  Lock,
  ArrowLeft,
  Bot,
  Brain,
  Eye,
  Sliders,
  MessageSquare
} from 'lucide-react';
import { useCompanion } from '../context/CompanionContext';
import { COMPANIONS_ROSTER, COMPANION_EVOLUTION_LEVELS } from '../data/companionsData';
import { Companion3DScene } from '../components/companion/Companion3DScene';
import { CompanionVoiceDialog } from '../components/companion/CompanionVoiceDialog';
import { CompanionId, EvolutionTier, EnvironmentTheme, EmotionState } from '../types/companion';

export const CompanionsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    activeCompanionId,
    setActiveCompanionId,
    activeCompanion,
    activeTier,
    activeXp,
    addCompanionXp,
    emotion,
    setEmotion,
    speak,
    currentTheme,
    setCurrentTheme,
    allProgress,
    equippedWardrobe,
    equipWardrobeItem
  } = useCompanion();

  const [activeTab, setActiveTab] = useState<'evolution' | 'wardrobe' | 'stats' | 'dialogue'>('evolution');
  const [voiceDialogOpen, setVoiceDialogOpen] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  const rosterList = Object.values(COMPANIONS_ROSTER);

  // Calculate XP towards next tier
  const currentTierInfo = COMPANION_EVOLUTION_LEVELS[activeTier - 1];
  const nextTierInfo = activeTier < 5 ? COMPANION_EVOLUTION_LEVELS[activeTier] : null;
  const xpNeeded = nextTierInfo ? nextTierInfo.requiredXp - currentTierInfo.requiredXp : 0;
  const xpProgressInTier = nextTierInfo ? Math.max(0, activeXp - currentTierInfo.requiredXp) : xpNeeded;
  const progressPercent = nextTierInfo ? Math.min(100, Math.round((xpProgressInTier / xpNeeded) * 100)) : 100;

  // Environment themes list
  const themes: { id: EnvironmentTheme; name: string; icon: string }[] = [
    { id: 'cyberpunk', name: 'Cyberpunk Neon', icon: '🌃' },
    { id: 'dojo', name: 'Samuray Dojosi', icon: '🏯' },
    { id: 'deep_space', name: 'Chuqur Kosmos', icon: '🌌' },
    { id: 'arcane', name: 'Sehrli Sanctum', icon: '🔮' },
    { id: 'clean_studio', name: 'Minimal Studiya', icon: '⚪' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col overflow-hidden">
      
      {/* Top Header Bar */}
      <header className="h-16 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md px-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/learn')}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition flex items-center gap-2 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Darslarga qaytish</span>
          </button>
          <div className="h-6 w-[1px] bg-slate-800" />
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-cyan-400" />
            <h1 className="font-bold text-lg text-white tracking-wide">
              3D Anime Hamroh Xonasi
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-400 border border-cyan-800 font-mono">
              Evolution Studio
            </span>
          </div>
        </div>

        {/* Global XP & Voice Dialog trigger */}
        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2 text-xs">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-slate-400">Jami Hamroh XP:</span>
            <span className="font-bold text-amber-400 text-sm">{activeXp} XP</span>
          </div>

          <button
            onClick={() => setVoiceDialogOpen(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20 transition"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ovozli Suhbat (AI)</span>
          </button>
        </div>
      </header>

      {/* Main Studio Viewport */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* ================================================= */}
        {/* LEFT COLUMN: CHARACTER ROSTER SELECTOR            */}
        {/* ================================================= */}
        <aside className="w-80 border-r border-slate-800/80 bg-slate-950/70 backdrop-blur-md flex flex-col z-10 overflow-y-auto">
          <div className="p-4 border-b border-slate-800">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Qahramonlar Rosteri
            </h2>
            <p className="text-xs text-slate-500">
              O'zingizga yoqqan anime IT hamrohingizni tanlang
            </p>
          </div>

          <div className="p-3 space-y-2.5">
            {rosterList.map((char) => {
              const isSelected = char.id === activeCompanionId;
              const charProg = allProgress[char.id] || { tier: 1, xp: 0 };

              return (
                <div
                  key={char.id}
                  onClick={() => setActiveCompanionId(char.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group ${
                    isSelected
                      ? 'bg-slate-900 border-cyan-500 shadow-xl shadow-cyan-500/10'
                      : 'bg-slate-900/50 hover:bg-slate-900/80 border-slate-800'
                  }`}
                >
                  {/* Active Indicator Strip */}
                  {isSelected && (
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1.5"
                      style={{ backgroundColor: char.colors.glow }}
                    />
                  )}

                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg border shadow-inner flex-shrink-0"
                      style={{
                        backgroundColor: char.colors.secondary,
                        borderColor: isSelected ? char.colors.glow : '#334155',
                        color: char.colors.glow
                      }}
                    >
                      {char.name[0]}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-sm text-white truncate">
                          {char.name}
                        </h3>
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase"
                          style={{
                            backgroundColor: `${char.colors.primary}40`,
                            color: char.colors.glow
                          }}
                        >
                          T{charProg.tier} • {COMPANION_EVOLUTION_LEVELS[charProg.tier - 1].rank}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400 truncate">
                        {char.roleUz}
                      </p>

                      <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                        {charProg.xp} XP
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Practice XP Booster Button */}
          <div className="p-4 mt-auto border-t border-slate-800 bg-slate-900/40">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>Amaliyot sinovi XP:</span>
              <span className="text-emerald-400 font-bold">+100 XP</span>
            </div>
            <button
              onClick={() => addCompanionXp(100, 'Mashq bajarildi')}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs border border-slate-700 transition flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Mashq bilan XP oshirish (+100)</span>
            </button>
          </div>
        </aside>

        {/* ================================================= */}
        {/* CENTER COLUMN: 3D VIEWPORT & ENVIRONMENT CONTROLS */}
        {/* ================================================= */}
        <main className="flex-1 relative flex flex-col">
          {/* Environment & View Toolbar */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md p-1.5 rounded-2xl border border-slate-800 shadow-xl">
            {/* Auto Rotate Toggle */}
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`p-2 rounded-xl text-xs flex items-center gap-1.5 transition ${
                autoRotate
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Avtomatik 360 aylanish"
            >
              <RotateCw className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">360° Aylanish</span>
            </button>

            <div className="h-4 w-[1px] bg-slate-800" />

            {/* Theme Selector */}
            <div className="flex items-center gap-1">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setCurrentTheme(t.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition ${
                    currentTheme === t.id
                      ? 'bg-slate-800 text-white border border-slate-700 shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title={t.name}
                >
                  <span className="mr-1">{t.icon}</span>
                  <span className="hidden md:inline">{t.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Emotion State Trigger Overlay */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md p-1.5 rounded-2xl border border-slate-800 shadow-xl">
            {(['idle', 'happy', 'thinking', 'celebrating', 'comforting'] as EmotionState[]).map((em) => (
              <button
                key={em}
                onClick={() => {
                  setEmotion(em);
                  const phrases = activeCompanion.favoritePhrases;
                  if (em === 'happy') speak(phrases.greeting[0]);
                  if (em === 'celebrating') speak(phrases.success[0]);
                  if (em === 'comforting') speak(phrases.errorHelp[0]);
                }}
                className={`px-2.5 py-1 rounded-xl text-xs capitalize transition ${
                  emotion === em
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {em === 'happy' ? '😊 Quvnoq' : em === 'celebrating' ? '🎉 G\'alaba' : em === 'thinking' ? '🤔 Fikr' : em === 'comforting' ? '🤝 Tasalli' : 'Normal'}
              </button>
            ))}
          </div>

          {/* 3D Scene Viewport */}
          <div className="flex-1 w-full h-full">
            <Companion3DScene
              companionId={activeCompanionId}
              tier={activeTier}
              emotion={emotion}
              theme={currentTheme}
              autoRotate={autoRotate}
              enableControls={true}
              scale={1.15}
            />
          </div>

          {/* Bottom Floating Character Info Banner */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-auto max-w-xl px-6 py-3 rounded-2xl bg-slate-950/90 border border-slate-800 backdrop-blur-md shadow-2xl flex items-center gap-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-white text-base">
                  {activeCompanion.name}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {activeCompanion.japaneseTitle}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {activeCompanion.taglineUz}
              </p>
            </div>

            <div className="h-8 w-[1px] bg-slate-800" />

            <div className="text-right">
              <span className="text-[11px] text-slate-500 block">Bosqich</span>
              <span
                className="text-sm font-extrabold"
                style={{ color: activeCompanion.colors.glow }}
              >
                Tier {activeTier} ({COMPANION_EVOLUTION_LEVELS[activeTier - 1].rank})
              </span>
            </div>
          </div>
        </main>

        {/* ================================================= */}
        {/* RIGHT COLUMN: EVOLUTION & WARDROBE INSPECTOR     */}
        {/* ================================================= */}
        <aside className="w-96 border-l border-slate-800/80 bg-slate-950/70 backdrop-blur-md flex flex-col z-10 overflow-hidden">
          
          {/* Tabs */}
          <div className="p-3 border-b border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setActiveTab('evolution')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                activeTab === 'evolution'
                  ? 'bg-slate-800 text-cyan-400 border border-slate-700'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Evolutsiya</span>
            </button>

            <button
              onClick={() => setActiveTab('wardrobe')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                activeTab === 'wardrobe'
                  ? 'bg-slate-800 text-purple-400 border border-slate-700'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Garderob</span>
            </button>

            <button
              onClick={() => setActiveTab('stats')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                activeTab === 'stats'
                  ? 'bg-slate-800 text-amber-400 border border-slate-700'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              <span>Statistika</span>
            </button>
          </div>

          {/* Tab Content Body */}
          <div className="flex-1 p-5 overflow-y-auto space-y-6">
            {activeTab === 'evolution' && (
              <div className="space-y-6">
                
                {/* Level Progress Card */}
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-400">Joriy Bosqich Rangi:</span>
                    <span className="font-bold text-white">
                      Tier {activeTier} — {COMPANION_EVOLUTION_LEVELS[activeTier - 1].rank}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-3 rounded-full bg-slate-950 overflow-hidden border border-slate-800 relative">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${progressPercent}%`,
                        backgroundColor: activeCompanion.colors.glow
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2">
                    <span>{activeXp} XP</span>
                    <span>
                      {nextTierInfo
                        ? `Keyingi daraja: ${nextTierInfo.requiredXp} XP (${nextTierInfo.requiredXp - activeXp} XP qoldi)`
                        : 'Maksimal Afsonaviy Daraja!'}
                    </span>
                  </div>
                </div>

                {/* 5 Evolution Tiers Timeline */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Evolutsiya Yo'li (5 Bosqich)
                  </h3>

                  {COMPANION_EVOLUTION_LEVELS.map((lvl) => {
                    const isUnlocked = activeTier >= lvl.tier;
                    const isCurrent = activeTier === lvl.tier;
                    const tierDetails = activeCompanion.evolutionTiers[lvl.tier - 1];

                    return (
                      <div
                        key={lvl.tier}
                        className={`p-3.5 rounded-2xl border transition-all ${
                          isCurrent
                            ? 'bg-slate-900 border-cyan-500/80 shadow-lg shadow-cyan-500/10'
                            : isUnlocked
                            ? 'bg-slate-900/60 border-slate-800'
                            : 'bg-slate-950/40 border-slate-900 opacity-60'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2.5">
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                                isUnlocked
                                  ? 'bg-cyan-500 text-slate-950'
                                  : 'bg-slate-800 text-slate-500'
                              }`}
                            >
                              {isUnlocked ? <Check className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-white">
                                Tier {lvl.tier}: {lvl.titleUz}
                              </h4>
                              <p className="text-[11px] text-slate-400">
                                {tierDetails?.descriptionUz || lvl.rank}
                              </p>
                            </div>
                          </div>

                          <span className="text-[11px] font-mono text-amber-400/90 font-bold">
                            {lvl.requiredXp} XP
                          </span>
                        </div>

                        {/* Visual Perks */}
                        {tierDetails?.visualUpgrades && (
                          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                            {tierDetails.visualUpgrades.map((u, i) => (
                              <span
                                key={i}
                                className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-mono"
                              >
                                ✦ {u}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* WARDROBE TAB */}
            {activeTab === 'wardrobe' && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Kiber Garderob & Aksessuarlar
                  </h3>
                  <p className="text-xs text-slate-500">
                    Bosqichingiz oshgani sari yangi lazer qurollar, auralar va qanotlar ochiladi.
                  </p>
                </div>

                {/* Slots */}
                <div className="space-y-4">
                  {/* Aura Customizer */}
                  <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                    <div className="flex items-center justify-between text-xs font-bold text-white mb-2">
                      <span className="flex items-center gap-1.5 text-cyan-400">
                        <Sparkles className="w-4 h-4" /> Aura Effekti
                      </span>
                      <span className="text-slate-500">Tier 2+</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button
                        onClick={() => equipWardrobeItem('aura', 'default')}
                        className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
                      >
                        Klassik Nur
                      </button>
                      <button
                        onClick={() => equipWardrobeItem('aura', 'plasma')}
                        disabled={activeTier < 2}
                        className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700 disabled:opacity-40"
                      >
                        Plazma Oqimi
                      </button>
                      <button
                        onClick={() => equipWardrobeItem('aura', 'celestial')}
                        disabled={activeTier < 5}
                        className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700 disabled:opacity-40 col-span-2"
                      >
                        Samoviy Yulduz Portali (T5)
                      </button>
                    </div>
                  </div>

                  {/* Wings Slot */}
                  <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                    <div className="flex items-center justify-between text-xs font-bold text-white mb-2">
                      <span className="flex items-center gap-1.5 text-purple-400">
                        <Shield className="w-4 h-4" /> Kvant Qanotlari
                      </span>
                      <span className="text-slate-500">Tier 4+</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {activeTier >= 4
                        ? 'Kvant nurli qanotlar avtomatik tarzda qurollandi va faol!'
                        : 'Sharpa (Tier 4) darajasiga yetganingizda qanotlar avtomatik paydo bo\'ladi.'}
                    </p>
                  </div>

                  {/* Weapon Slot */}
                  <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                    <div className="flex items-center justify-between text-xs font-bold text-white mb-2">
                      <span className="flex items-center gap-1.5 text-amber-400">
                        <Flame className="w-4 h-4" /> Qurol & Drone
                      </span>
                      <span className="text-slate-500">Tier 3+</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {activeTier >= 3
                        ? 'Asosiy lazer quroli (Katana/Plasma/Grimoire/Drone) o\'ng qo\'lda joylashgan!'
                        : 'Ovchi (Tier 3) darajasida maxsus jangovar qurol taqdim etiladi.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* STATS TAB */}
            {activeTab === 'stats' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Jangovar IT Ko'rsatkichlar
                  </h3>
                  <p className="text-xs text-slate-500">
                    {activeCompanion.name}ning xarakteristik ko'rsatkichlari
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    { name: 'Kod Quvvati (Power)', val: activeCompanion.stats.power, color: '#ef4444' },
                    { name: 'Tezlik & Chaqqonlik (Agility)', val: activeCompanion.stats.agility, color: '#38bdf8' },
                    { name: 'Mantiq & Intellekt (Intellect)', val: activeCompanion.stats.intellect, color: '#22c55e' },
                    { name: 'Donishmandlik (Wisdom)', val: activeCompanion.stats.wisdom, color: '#a855f7' },
                    { name: 'Xarizma & Motivatsiya (Charisma)', val: activeCompanion.stats.charisma, color: '#f59e0b' }
                  ].map((stat, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-slate-300 font-medium">{stat.name}</span>
                        <span className="font-mono font-bold text-white">{stat.val} / 100</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${stat.val}%`, backgroundColor: stat.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Lore Card */}
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 mt-4">
                  <h4 className="text-xs font-bold text-white mb-1">Tarix & Kelib Chiqish (Lore):</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {activeCompanion.loreUz}
                  </p>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Voice Dialog Modal */}
      <CompanionVoiceDialog
        isOpen={voiceDialogOpen}
        onClose={() => setVoiceDialogOpen(false)}
      />
    </div>
  );
};
