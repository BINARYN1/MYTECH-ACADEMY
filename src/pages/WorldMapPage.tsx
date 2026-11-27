import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Monitor, 
  Globe2, 
  Layers, 
  Sparkles, 
  Zap, 
  ShieldCheck,
  Compass
} from 'lucide-react';
import { LEARNING_WORLDS } from '../data/universeData';
import { LearningWorld, LearningWorldId } from '../types/universe';
import { UniverseProgressionService } from '../services/universeProgressionService';
import { UniverseStarMap3D } from '../components/universe/UniverseStarMap3D';
import { UniverseNavigationHUD } from '../components/universe/UniverseNavigationHUD';
import { TechCanvas } from '../components/3d/TechCanvas';
import { useRPG } from '../context/RPGContext';
import { useTheme } from '../context/ThemeContext';
import { PageHeader, Card, Badge, Button } from '../components/ui';

export const WorldMapPage: React.FC = () => {
  const { userLevel } = useRPG();
  const { performanceMode, togglePerformanceMode } = useTheme();

  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [selectedWorld, setSelectedWorld] = useState<LearningWorld>(LEARNING_WORLDS.html);
  const [completedNodeIds, setCompletedNodeIds] = useState<string[]>([]);

  // Load progression state on mount
  useEffect(() => {
    const state = UniverseProgressionService.getProgressionState();
    setCompletedNodeIds(state.completedNodeIds);
  }, []);

  const worldsList = Object.values(LEARNING_WORLDS);
  const totalWorlds = worldsList.length;
  const unlockedWorldsCount = worldsList.filter((w) => userLevel >= w.unlockedLevel).length;
  const totalUniverseSectors = worldsList.reduce((sum, w) => sum + w.sectors.length, 0);
  const totalCompletedSectors = completedNodeIds.length;
  const totalUniverseXP = worldsList.reduce(
    (sum, w) => sum + w.sectors.reduce((sSum, s) => sSum + s.xpReward, 0),
    0
  );

  return (
    <div className="space-y-6 pb-16">
      {/* Top Universe Header */}
      <PageHeader
        badge="MYTECH ACADEMY — 3D LEARNING UNIVERSE"
        badgeVariant="cyan"
        title="Interaktiv Ta'lim Galaktikasi"
        description="LEARN. BUILD. EXPLORE. EVOLVE. — 10 ta o'zaro bog'langan texnologiya dunyosi bo'ylab virtual sayohat qiling, qasrlarni tiklang, kod yozing va kiber-me'mor unvoniga erishing."
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setViewMode((v) => (v === '3d' ? '2d' : '3d'))}
              icon={<Monitor className="w-3.5 h-3.5 text-[#8AB4FF]" />}
              className="text-xs font-mono"
            >
              Ko'rinish: {viewMode === '3d' ? '3D Galaktika' : '2D Xarita'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={togglePerformanceMode}
              icon={<Cpu className="w-3.5 h-3.5" />}
              className="text-xs font-mono hidden sm:inline-flex"
            >
              {performanceMode === 'eco' ? 'Eco Mode (8GB RAM)' : 'HD 60FPS'}
            </Button>
          </div>
        }
      />

      {/* Universe Macro Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-3.5 bg-[#111A29] rounded-xl border border-[#253148] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#9AA8BD]">
            <Globe2 className="w-4 h-4 text-[#8AB4FF]" />
            <span>Dunyolar</span>
          </div>
          <div className="text-xl font-bold font-mono text-[#F3F6FC]">
            {unlockedWorldsCount} / {totalWorlds} <span className="text-xs font-normal text-[#10B981]">OCHIQ</span>
          </div>
        </div>

        <div className="p-3.5 bg-[#111A29] rounded-xl border border-[#253148] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#9AA8BD]">
            <Layers className="w-4 h-4 text-[#38BDF8]" />
            <span>Sektorlar</span>
          </div>
          <div className="text-xl font-bold font-mono text-[#F3F6FC]">
            {totalCompletedSectors} / {totalUniverseSectors}
          </div>
        </div>

        <div className="p-3.5 bg-[#111A29] rounded-xl border border-[#253148] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#9AA8BD]">
            <Zap className="w-4 h-4 text-[#F59E0B]" />
            <span>Koinot XP Imkoniyati</span>
          </div>
          <div className="text-xl font-bold font-mono text-[#F59E0B]">
            +{totalUniverseXP} XP
          </div>
        </div>

        <div className="p-3.5 bg-[#111A29] rounded-xl border border-[#253148] space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#9AA8BD]">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>Foydalanuvchi Darajasi</span>
          </div>
          <div className="text-xl font-bold font-mono text-[#10B981]">
            Daraja {userLevel}
          </div>
        </div>
      </div>

      {/* Main 3D Universe Stage (if 3D mode active) */}
      {viewMode === '3d' && (
        <Card className="p-2 sm:p-3 bg-[#111A29] border-[#253148] relative overflow-hidden shadow-2xl">
          <div className="w-full h-[400px] sm:h-[520px] bg-[#080B12] rounded-xl overflow-hidden relative border border-[#253148]">
            {/* 3D Viewport Controls HUD Overlay */}
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2 pointer-events-none">
              <span className="px-2.5 py-1 rounded-md bg-[#111A29]/90 border border-[#253148] text-[11px] font-mono text-[#8AB4FF]">
                ● 10 ta Ta'lim Sayyorasi (Sayyorani tanlash uchun uning ustiga bosing)
              </span>
            </div>

            <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2 pointer-events-none">
              <span className="px-2 py-0.5 rounded bg-[#080B12]/80 border border-[#253148] text-[10px] font-mono text-[#9AA8BD]">
                Sichqoncha: Aylantirish (Orbit) • Yaqinlashtirish (Zoom) • Klik (Tanlash)
              </span>
            </div>

            {/* 3D Canvas */}
            <TechCanvas
              cameraPosition={[0, 4.5, 9.5]}
              fov={45}
              enableOrbit={true}
              autoRotate={performanceMode !== 'eco'}
              className="w-full h-full"
            >
              <UniverseStarMap3D
                onSelectWorld={(world) => setSelectedWorld(world)}
                selectedWorldId={selectedWorld.id}
                completedNodeIds={completedNodeIds}
                userLevel={userLevel}
              />
            </TechCanvas>
          </div>
        </Card>
      )}

      {/* Universe Navigation HUD & World Mission Control Drawer */}
      <UniverseNavigationHUD
        selectedWorld={selectedWorld}
        onSelectWorld={(world) => setSelectedWorld(world)}
        completedNodeIds={completedNodeIds}
        userLevel={userLevel}
        viewMode={viewMode}
        onToggleViewMode={() => setViewMode((v) => (v === '3d' ? '2d' : '3d'))}
      />
    </div>
  );
};
