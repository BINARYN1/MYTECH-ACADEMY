// ==========================================
// MYTECH ACADEMY — RPG CHARACTER EVOLUTION & INVENTORY STUDIO
// 3D Avatar Customization, Equipment Gear & Stat Bonuses
// ==========================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Shield, 
  Swords, 
  Zap, 
  Award, 
  ArrowLeft, 
  Lock, 
  Check, 
  Layers, 
  Palette, 
  RotateCcw,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ModalContext';
import { 
  EVOLUTION_STAGES, 
  EQUIPMENT_CATALOG, 
  getEvolutionStageByLevel 
} from '../data/characterEvolutionData';
import { 
  EquipmentSlot, 
  EquipmentItem, 
  UserCharacterState 
} from '../types/characterEvolution';
import { Character3DViewer } from '../components/character/Character3DViewer';

const STORAGE_CHARACTER_KEY = 'mytech_rpg_character_state';

export const CharacterEvolutionPage: React.FC = () => {
  const navigate = useNavigate();
  const { progress } = useProgress();
  const showToast = useToast();

  const userLevel = Math.max(1, Math.floor((progress?.xp || 0) / 250) + 1);
  const currentStage = getEvolutionStageByLevel(userLevel);

  // Character Equipment & Colors State
  const [characterState, setCharacterState] = useState<UserCharacterState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CHARACTER_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}

    return {
      evolutionStage: currentStage.stage,
      titleUz: currentStage.titleUz,
      equipped: {
        helmet: 'helm_starter_visor',
        armor: 'armor_starter_suit',
        weapon: 'weapon_code_stylus',
        aura: 'aura_beginner_glow',
        accessory: 'acc_codex_holopad'
      },
      inventoryItemIds: EQUIPMENT_CATALOG.filter((i) => i.unlockLevel <= 1).map((i) => i.id),
      customColors: {
        suitColor: '#334155',
        visorColor: '#38bdf8',
        auraColor: currentStage.baseColor
      }
    };
  });

  // Save to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHARACTER_KEY, JSON.stringify(characterState));
    } catch {}
  }, [characterState]);

  const [activeSlotFilter, setActiveSlotFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'inventory' | 'stages' | 'colors'>('inventory');

  // Equipped items objects
  const equippedItems = {
    helmet: EQUIPMENT_CATALOG.find((i) => i.id === characterState.equipped.helmet) || null,
    armor: EQUIPMENT_CATALOG.find((i) => i.id === characterState.equipped.armor) || null,
    weapon: EQUIPMENT_CATALOG.find((i) => i.id === characterState.equipped.weapon) || null,
    aura: EQUIPMENT_CATALOG.find((i) => i.id === characterState.equipped.aura) || null,
    accessory: EQUIPMENT_CATALOG.find((i) => i.id === characterState.equipped.accessory) || null
  };

  // Calculate Cumulative Bonus Stats
  const totalStats = Object.values(equippedItems).reduce(
    (acc, item) => {
      if (item) {
        acc.bossDamage += item.bonusStats.bossDamageBonusPercent;
        acc.xpBonus += item.bonusStats.xpBonusPercent;
        acc.shield += item.bonusStats.shieldBonus;
      }
      return acc;
    },
    { bossDamage: 0, xpBonus: 0, shield: 0 }
  );

  // Equip an Item
  const handleEquipItem = (item: EquipmentItem) => {
    if (userLevel < item.unlockLevel) {
      showToast(`Ushbu jihoz uchun kamida Level ${item.unlockLevel} talab qilinadi!`, 'warning');
      return;
    }

    setCharacterState((prev) => ({
      ...prev,
      equipped: {
        ...prev.equipped,
        [item.slot]: item.id
      }
    }));

    showToast(`${item.nameUz} kiyildi!`, 'success');
    try {
      confetti({ particleCount: 30, spread: 40, origin: { y: 0.8 } });
    } catch {}
  };

  // Unequip an Item
  const handleUnequipSlot = (slot: EquipmentSlot) => {
    setCharacterState((prev) => ({
      ...prev,
      equipped: {
        ...prev.equipped,
        [slot]: null
      }
    }));
  };

  // Filtered Catalog
  const filteredCatalog = EQUIPMENT_CATALOG.filter(
    (item) => activeSlotFilter === 'all' || item.slot === activeSlotFilter
  );

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Banner Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/my-room')}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition flex items-center gap-2 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">3D Xonaga</span>
          </button>

          <div className="h-5 w-[1px] bg-border hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm sm:text-base text-foreground tracking-wide flex items-center gap-2">
                RPG Qahramon Evolyutsiyasi & Jihozlar
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 font-mono font-bold">
                  Bosqich {currentStage.stage} / 5
                </span>
              </h1>
              <p className="text-[11px] text-muted-foreground">
                Leveling, 3D qahramon ko'rinishi, qurollar va jangovar parametrlar
              </p>
            </div>
          </div>
        </div>

        {/* Level & Bonus Stats Quick HUD */}
        <div className="flex items-center gap-2 text-xs flex-wrap">
          <div className="px-3 py-1.5 rounded-xl bg-muted/60 border border-border flex items-center gap-1.5 font-mono">
            <Swords className="w-3.5 h-3.5 text-red-400" />
            <span>+{totalStats.bossDamage}% Zarar</span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-muted/60 border border-border flex items-center gap-1.5 font-mono">
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            <span>+{totalStats.shield} Qalqon</span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center gap-1.5 font-mono font-bold">
            <Award className="w-3.5 h-3.5" />
            <span>Lvl {userLevel}</span>
          </div>
        </div>
      </div>

      {/* Main Grid: 3D Character Studio & Inventory Management */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (5 Cols): 3D Viewer & Equipped Slots */}
        <div className="space-y-4 lg:col-span-5">
          {/* 3D Model Stage */}
          <Character3DViewer
            stage={currentStage}
            equippedItems={equippedItems}
            customColors={characterState.customColors}
          />

          {/* Equipped Slots Quick Bar */}
          <div className="p-4 rounded-2xl bg-card border border-border space-y-3">
            <div className="text-xs font-bold text-foreground flex items-center justify-between">
              <span>Hozirgi Jihozlar (5 Slot):</span>
              <span className="text-[11px] text-muted-foreground font-mono">
                {Object.values(characterState.equipped).filter(Boolean).length}/5 Taquvda
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {(['helmet', 'armor', 'weapon', 'aura', 'accessory'] as EquipmentSlot[]).map((slot) => {
                const item = equippedItems[slot];
                return (
                  <div
                    key={slot}
                    className={`p-2 rounded-xl border text-center flex flex-col items-center justify-between min-h-[72px] transition ${
                      item
                        ? 'bg-primary/10 border-primary/30'
                        : 'bg-muted/30 border-dashed border-border'
                    }`}
                  >
                    <span className="text-lg">{item ? item.icon : '➕'}</span>
                    <span className="text-[10px] font-mono truncate w-full text-foreground">
                      {item ? item.nameUz.split(' ')[0] : slot}
                    </span>
                    {item && (
                      <button
                        onClick={() => handleUnequipSlot(slot)}
                        className="text-[9px] text-muted-foreground hover:text-red-400 transition"
                        title="Yechish"
                      >
                        Yechish
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): Inventory & Evolutions Tabs */}
        <div className="space-y-4 lg:col-span-7">
          
          {/* Studio Navigation Tabs */}
          <div className="flex items-center gap-2 p-1 bg-muted rounded-xl text-xs">
            <button
              onClick={() => setActiveTab('inventory')}
              className={`flex-1 py-2 font-semibold rounded-lg transition ${
                activeTab === 'inventory' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
              }`}
            >
              Jihozlar Ombori
            </button>
            <button
              onClick={() => setActiveTab('stages')}
              className={`flex-1 py-2 font-semibold rounded-lg transition ${
                activeTab === 'stages' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
              }`}
            >
              Evolyutsiya Bosqichlari (1-50)
            </button>
            <button
              onClick={() => setActiveTab('colors')}
              className={`flex-1 py-2 font-semibold rounded-lg transition ${
                activeTab === 'colors' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
              }`}
            >
              Ranglar & Vizor
            </button>
          </div>

          {/* TAB 1: INVENTORY CATALOG */}
          {activeTab === 'inventory' && (
            <div className="space-y-4">
              {/* Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
                {[
                  { id: 'all', label: 'Barchasi' },
                  { id: 'helmet', label: 'Shlemlar' },
                  { id: 'armor', label: 'Zirhlar' },
                  { id: 'weapon', label: 'Qurollar' },
                  { id: 'aura', label: 'Auralar' },
                  { id: 'accessory', label: 'Aksessuarlar' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveSlotFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg border font-medium shrink-0 transition ${
                      activeSlotFilter === f.id
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card text-muted-foreground border-border hover:text-foreground'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Items Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredCatalog.map((item) => {
                  const isLocked = userLevel < item.unlockLevel;
                  const isEquipped = characterState.equipped[item.slot] === item.id;

                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-3 ${
                        isEquipped
                          ? 'bg-primary/10 border-primary shadow-sm'
                          : isLocked
                          ? 'bg-muted/30 border-border opacity-70'
                          : 'bg-card border-border hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-xl shrink-0">
                          {item.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <h3 className="font-bold text-xs text-foreground truncate">
                              {item.nameUz}
                            </h3>
                            <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0">
                              {item.rarity}
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">
                            {item.descriptionUz}
                          </p>
                        </div>
                      </div>

                      {/* Stat Bonuses & Equip Action */}
                      <div className="flex items-center justify-between pt-2 border-t border-border/80">
                        <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
                          {item.bonusStats.bossDamageBonusPercent > 0 && (
                            <span className="text-red-400">+{item.bonusStats.bossDamageBonusPercent}% Dmg</span>
                          )}
                          {item.bonusStats.xpBonusPercent > 0 && (
                            <span className="text-amber-400">+{item.bonusStats.xpBonusPercent}% XP</span>
                          )}
                          {item.bonusStats.shieldBonus > 0 && (
                            <span className="text-cyan-400">+{item.bonusStats.shieldBonus} Shld</span>
                          )}
                        </div>

                        {isEquipped ? (
                          <button
                            onClick={() => handleUnequipSlot(item.slot)}
                            className="px-2.5 py-1 rounded-lg bg-primary/20 text-primary border border-primary/30 text-xs font-bold flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Kiyilgan
                          </button>
                        ) : isLocked ? (
                          <div className="flex items-center gap-1 text-[11px] text-muted-foreground font-mono">
                            <Lock className="w-3 h-3" />
                            <span>Lvl {item.unlockLevel}</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleEquipItem(item)}
                            className="px-3 py-1 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition shadow-sm"
                          >
                            Kiyish
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: EVOLUTION STAGES */}
          {activeTab === 'stages' && (
            <div className="space-y-3">
              {EVOLUTION_STAGES.map((st) => {
                const isCurrent = currentStage.stage === st.stage;
                const isUnlocked = userLevel >= st.minLevel;

                return (
                  <div
                    key={st.stage}
                    className={`p-4 rounded-2xl border transition-all ${
                      isCurrent
                        ? 'bg-primary/10 border-primary shadow-sm'
                        : isUnlocked
                        ? 'bg-card border-border'
                        : 'bg-muted/20 border-border opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: st.baseColor }}
                        />
                        <div>
                          <div className="text-xs font-bold text-foreground">
                            {st.titleUz}
                          </div>
                          <div className="text-[10px] text-muted-foreground font-mono">
                            Daraja: Level {st.minLevel} - {st.maxLevel}
                          </div>
                        </div>
                      </div>

                      {isCurrent ? (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-primary text-primary-foreground font-bold">
                          Hozirgi Bosqich
                        </span>
                      ) : isUnlocked ? (
                        <span className="text-[10px] text-emerald-400 font-bold">
                          ✓ Ochilgan
                        </span>
                      ) : (
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          <Lock className="w-3 h-3" />
                          <span>Lvl {st.minLevel}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      {st.descriptionUz}
                    </p>
                    <div className="text-[10px] text-muted-foreground font-mono mt-1">
                      Aura effekti: {st.auraEffect}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: CUSTOM COLORS */}
          {activeTab === 'colors' && (
            <div className="p-4 rounded-2xl bg-card border border-border space-y-4">
              <div className="text-xs font-bold text-foreground">
                3D Kostyum va Nurlar Rangini Sozlash:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] text-muted-foreground block mb-1">
                    Kostyum Zirhi Rangi:
                  </label>
                  <input
                    type="color"
                    value={characterState.customColors.suitColor}
                    onChange={(e) =>
                      setCharacterState((prev) => ({
                        ...prev,
                        customColors: { ...prev.customColors, suitColor: e.target.value }
                      }))
                    }
                    className="w-full h-9 rounded-lg cursor-pointer bg-muted border border-border p-1"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-muted-foreground block mb-1">
                    Optik Vizor Rangi:
                  </label>
                  <input
                    type="color"
                    value={characterState.customColors.visorColor}
                    onChange={(e) =>
                      setCharacterState((prev) => ({
                        ...prev,
                        customColors: { ...prev.customColors, visorColor: e.target.value }
                      }))
                    }
                    className="w-full h-9 rounded-lg cursor-pointer bg-muted border border-border p-1"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-muted-foreground block mb-1">
                    Aura Maydoni Rangi:
                  </label>
                  <input
                    type="color"
                    value={characterState.customColors.auraColor}
                    onChange={(e) =>
                      setCharacterState((prev) => ({
                        ...prev,
                        customColors: { ...prev.customColors, auraColor: e.target.value }
                      }))
                    }
                    className="w-full h-9 rounded-lg cursor-pointer bg-muted border border-border p-1"
                  />
                </div>
              </div>

              {/* Quick Presets */}
              <div className="pt-2 border-t border-border">
                <span className="text-[11px] text-muted-foreground block mb-2">
                  Tayyor Kiber Mavzular:
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  {[
                    { label: 'Cyberpunk Neon', suit: '#0f172a', visor: '#22d3ee', aura: '#ec4899' },
                    { label: 'Emerald Hacker', suit: '#064e3b', visor: '#34d399', aura: '#10b981' },
                    { label: 'Solaris Gold', suit: '#78350f', visor: '#fcd34d', aura: '#f59e0b' },
                    { label: 'Dark Matter', suit: '#020617', visor: '#a855f7', aura: '#6366f1' }
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() =>
                        setCharacterState((prev) => ({
                          ...prev,
                          customColors: {
                            suitColor: preset.suit,
                            visorColor: preset.visor,
                            auraColor: preset.aura
                          }
                        }))
                      }
                      className="px-3 py-1 rounded-lg bg-muted hover:bg-muted/80 text-foreground text-xs border border-border transition"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
