import React from 'react';
import { TechLabShowroom } from '../components/3d/TechLabShowroom';
import { Zap, Cpu, Sparkles, Layers, ShieldCheck, Box } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ThreeDLabPage: React.FC = () => {
  const { performanceMode, togglePerformanceMode } = useTheme();

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-cyan-500 text-xs font-mono font-semibold">
            <Zap className="w-4 h-4" />
            <span>REAL-TIME THREE.JS + WEBGL LABORATORIYASI</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            3D Texnologik Laboratoriya
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Har bir IT yo'nalishi uchun haqiqiy 3D geometriya, kamera va yorug'likka ega interaktiv modellar. Sichqoncha orqali 360° aylantiring va obyektlar bilan muloqot qiling.
          </p>
        </div>

        <button
          onClick={togglePerformanceMode}
          className={`px-4 py-2.5 rounded-xl text-xs font-mono border transition-all flex items-center gap-2 self-start md:self-auto ${
            performanceMode === 'eco'
              ? 'bg-amber-500/10 text-amber-500 border-amber-500/30'
              : 'bg-cyan-500/10 text-cyan-500 border-cyan-500/30'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Rejim: {performanceMode === 'eco' ? 'Eco (Tejamkor)' : 'HD 60FPS (Ultra)'}</span>
        </button>
      </div>

      {/* Main 3D Lab Showroom */}
      <div className="rounded-3xl border border-border overflow-hidden bg-card shadow-sm p-4">
        <TechLabShowroom initialScene="frontend" />
      </div>

      {/* 3D Capabilities Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        <div className="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-sm">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center border border-cyan-500/20">
            <Box className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-foreground">Haqiqiy 3D Geometriya</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            CSS transform yoki 2D rasmlar emas. Three.js va React Three Fiber orqali hisoblanuvchi haqiqiy mesh, vertex, kamera va materiallar.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-sm">
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center border border-purple-500/20">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-foreground">FPS va Tejamkorlik Nazorati</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Past quvvatli va eski kompyuterlarda ham qotmasdan ishlashi uchun moslashuvchan DPR (Device Pixel Ratio) va Eco rejimi o'rnatilgan.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-border space-y-2 shadow-sm">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-foreground">Mavzuni Vizual Tushunish</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Neyron tarmoqlar qanday ishlashi, serverda ma'lumotlar qanday uzatilishi va ultratovush signallari qanday tarqalishini ko'z bilan ko'ring.
          </p>
        </div>
      </div>
    </div>
  );
};
