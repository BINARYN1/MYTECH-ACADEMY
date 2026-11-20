// ==========================================
// MYTECH ACADEMY — PERSONAL 3D ROOM STUDIO (SIMPLIFIED & UNIFIED)
// Virtual 3D Dev Sanctuary with 1-Click Presets & Real XP-Unlocked Items
// ==========================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  RotateCw,
  Save,
  Sparkles,
  ArrowLeft,
  Check,
  Lock,
  Eye,
  Sliders,
  Maximize2,
  Box,
  Layers,
  Palette,
  Wand2
} from 'lucide-react';
import { useRPG } from '../context/RPGContext';
import { ROOM_ITEMS_CATALOG } from '../data/rpg/roomItemsData';
import { RoomItemCategory, UserRoomConfig } from '../types/rpg';
import { ThreeDPersonalRoom } from '../components/room/ThreeDPersonalRoom';
import { useToast } from '../context/ModalContext';

export const PersonalRoomPage: React.FC = () => {
  const navigate = useNavigate();
  const showToast = useToast();
  const {
    roomConfig,
    updateRoomItem,
    toggleRoomItem,
    setRoomTheme,
    saveRoom,
    isItemUnlocked,
    userLevel
  } = useRPG();

  const [selectedCategory, setSelectedCategory] = useState<RoomItemCategory>('desk');
  const [autoRotate, setAutoRotate] = useState(false);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState(false);

  const categories: { id: RoomItemCategory; labelUz: string; icon: string }[] = [
    { id: 'desk', labelUz: 'Stollar', icon: '🪵' },
    { id: 'chair', labelUz: 'Kreslolar', icon: '💺' },
    { id: 'monitor', labelUz: 'Monitorlar', icon: '🖥️' },
    { id: 'shelf', labelUz: 'Javonlar', icon: '📚' },
    { id: 'lighting', labelUz: 'Chiroqlar', icon: '💡' },
    { id: 'wall_art', labelUz: 'Posterlar', icon: '🖼️' },
    { id: 'plant', labelUz: 'O\'simliklar', icon: '🪴' },
    { id: 'gadget', labelUz: 'Gadjetlar', icon: '☕' },
    { id: 'rug', labelUz: 'Gilamchalar', icon: '💠' }
  ];

  const categoryItems = ROOM_ITEMS_CATALOG.filter((it) => it.category === selectedCategory);

  const handleSave = () => {
    saveRoom();
    setSaveSuccessNotice(true);
    showToast('3D xonangiz muvaffaqiyatli saqlandi!', 'success');
    setTimeout(() => setSaveSuccessNotice(false), 3000);
  };

  // 1-Click Simplified Presets
  const applyPreset = (theme: UserRoomConfig['theme']) => {
    setRoomTheme(theme);
    showToast(`"${theme}" uslubi xonaga qo'llanildi!`, 'info');
  };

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
            <span className="hidden sm:inline">Darslarga qaytish</span>
          </button>

          <div className="h-5 w-[1px] bg-border hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-xs">
              <Box className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-sm sm:text-base text-foreground tracking-wide">
                  Shaxsiy 3D Virtual Xona
                </h1>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono font-bold">
                  Level {userLevel}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground font-mono">
                Three.js WebGL fazosida mebellarni joylashtiring va xonangizni bezang
              </p>
            </div>
          </div>
        </div>

        {/* Save button and status */}
        <div className="flex items-center gap-3 self-end sm:self-auto">
          {saveSuccessNotice && (
            <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold flex items-center gap-1.5">
              <Check className="w-4 h-4" />
              <span>Saqlandi!</span>
            </div>
          )}

          <button
            onClick={handleSave}
            className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs flex items-center gap-2 shadow-sm hover:opacity-90 transition active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>Xonani Saqlash</span>
          </button>
        </div>
      </div>

      {/* Quick Theme Presets Toolbar */}
      <div className="p-3.5 rounded-2xl bg-card border border-border shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Wand2 className="w-4 h-4 text-primary" />
          <span className="font-bold text-foreground">Xona Mavzulari:</span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'cyberpunk', name: 'Cyberpunk', icon: '🌃' },
            { id: 'scandi_wood', name: 'Yog\'och', icon: '🪵' },
            { id: 'dark_minimal', name: 'Minimal', icon: '🌑' },
            { id: 'retro_arcade', name: 'Arcade', icon: '🕹️' }
          ].map((th) => (
            <button
              key={th.id}
              onClick={() => applyPreset(th.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                roomConfig.theme === th.id
                  ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                  : 'bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border-border'
              }`}
            >
              <span className="mr-1.5">{th.icon}</span>
              <span>{th.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Studio Viewport */}
      <div className="rounded-3xl border border-border bg-card shadow-sm overflow-hidden flex flex-col lg:flex-row min-h-[550px] relative">
        
        {/* CENTER: 3D VIEWPORT */}
        <div className="flex-1 relative flex flex-col bg-slate-950 min-h-[360px] lg:min-h-[550px]">
          
          {/* Viewport Control Bar */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md p-1.5 rounded-2xl border border-slate-800 shadow-xl">
            {/* Auto Rotate Toggle */}
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`p-2 rounded-xl text-xs flex items-center gap-1.5 transition ${
                autoRotate
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Avtomatik aylanish"
            >
              <RotateCw className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">360° Ko'rish</span>
            </button>
          </div>

          {/* 3D Scene Viewport */}
          <div className="w-full h-full min-h-[360px]">
            <ThreeDPersonalRoom config={roomConfig} autoRotate={autoRotate} />
          </div>

          {/* Bottom Hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-800 text-[11px] text-slate-400 pointer-events-none whitespace-nowrap">
            🖱️ Sichqoncha yoki barmoq bilan xonani 360° aylantiring
          </div>
        </div>

        {/* RIGHT / DRAWER: FURNITURE & GADGET CATALOG */}
        <aside className="w-full lg:w-96 border-t lg:border-t-0 lg:border-l border-border bg-card flex flex-col z-10 max-h-[50vh] lg:max-h-full overflow-hidden">
          
          {/* Category Tabs */}
          <div className="p-3 border-b border-border overflow-x-auto flex items-center gap-1.5 no-scrollbar">
            {categories.map((cat) => {
              const isSelected = cat.id === selectedCategory;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 border ${
                    isSelected
                      ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                      : 'bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground border-border'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.labelUz}</span>
                </button>
              );
            })}
          </div>

          {/* Catalog Items Grid */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {categoryItems.map((item) => {
              const unlocked = isItemUnlocked(item);
              const placed = roomConfig.placedItems[item.id];
              const isActive = placed?.active;

              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    isActive
                      ? 'bg-muted/80 border-primary shadow-xs'
                      : unlocked
                      ? 'bg-card border-border hover:border-border/80'
                      : 'bg-muted/20 border-border/60 opacity-60'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-xl shrink-0">
                        {item.iconVisual}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-foreground">
                            {item.nameUz}
                          </h4>
                          {isActive && (
                            <span className="text-[10px] px-2 py-0.2 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold">
                              Xonada
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                          {item.descriptionUz}
                        </p>
                      </div>
                    </div>

                    {!unlocked && (
                      <div className="flex items-center gap-1 text-[11px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20 shrink-0">
                        <Lock className="w-3 h-3" />
                        <span>Lvl {item.unlockLevel}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions & Color Picker if Unlocked */}
                  {unlocked && (
                    <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                      {/* Color Palette Choices */}
                      {item.colorOptions.length > 1 ? (
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] text-muted-foreground mr-1">Rang:</span>
                          {item.colorOptions.map((c, i) => (
                            <button
                              key={i}
                              onClick={() => updateRoomItem(item.id, { color: c })}
                              className={`w-5 h-5 rounded-full border-2 transition ${
                                placed?.color === c ? 'border-primary scale-110' : 'border-transparent'
                              }`}
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </div>
                      ) : (
                        <span className="text-[11px] text-muted-foreground">Standart rang</span>
                      )}

                      {/* Toggle Active Button */}
                      <button
                        onClick={() => toggleRoomItem(item.id)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                          isActive
                            ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20 hover:bg-rose-500/20'
                            : 'bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-xs'
                        }`}
                      >
                        {isActive ? 'Olib tashlash' : 'Xonaga qo\'yish'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
