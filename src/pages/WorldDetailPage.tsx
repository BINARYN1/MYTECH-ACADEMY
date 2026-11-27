import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  Play, 
  Zap, 
  Cpu, 
  Monitor, 
  Award,
  ChevronRight,
  ShieldCheck,
  Compass
} from 'lucide-react';
import { LEARNING_WORLDS } from '../data/universeData';
import { LearningWorldId, WorldSectorNode } from '../types/universe';
import { UniverseProgressionService } from '../services/universeProgressionService';
import { WorldSectorView3D } from '../components/universe/WorldSectorView3D';
import { SectorMissionTerminal } from '../components/universe/SectorMissionTerminal';
import { TechCanvas } from '../components/3d/TechCanvas';
import { useRPG } from '../context/RPGContext';
import { useTheme } from '../context/ThemeContext';
import { PageHeader, Card, Badge, Button, ProgressBar } from '../components/ui';

export const WorldDetailPage: React.FC = () => {
  const { worldId } = useParams<{ worldId: string }>();
  const navigate = useNavigate();
  const { userLevel } = useRPG();
  const { performanceMode, togglePerformanceMode } = useTheme();

  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [activeSector, setActiveSector] = useState<WorldSectorNode | null>(null);
  const [completedNodeIds, setCompletedNodeIds] = useState<string[]>([]);

  // Find world
  const currentWorldId = (worldId as LearningWorldId) || 'html';
  const world = LEARNING_WORLDS[currentWorldId] || LEARNING_WORLDS.html;

  // Load progression state on mount
  useEffect(() => {
    const state = UniverseProgressionService.getProgressionState();
    setCompletedNodeIds(state.completedNodeIds);
  }, []);

  const totalSectors = world.sectors.length;
  const completedCount = world.sectors.filter((s) => completedNodeIds.includes(s.id)).length;
  const progressPercent = totalSectors > 0 ? Math.round((completedCount / totalSectors) * 100) : 0;
  const isWorldUnlocked = userLevel >= world.unlockedLevel;

  const handleSelectSector = (sector: WorldSectorNode) => {
    const isCompleted = completedNodeIds.includes(sector.id);
    const sectorIndex = world.sectors.findIndex((s) => s.id === sector.id);
    const isUnlocked = sectorIndex === 0 || completedNodeIds.includes(world.sectors[sectorIndex - 1]?.id);

    if (!isUnlocked && !isCompleted) {
      return; // Cannot open locked sector
    }

    setActiveSector(sector);
  };

  const handleSectorSuccess = (sectorId: string, awardedXP: number, nextSector?: WorldSectorNode) => {
    const updated = UniverseProgressionService.getProgressionState().completedNodeIds;
    setCompletedNodeIds(updated);

    // If next sector exists and user wants to continue
    if (nextSector) {
      setTimeout(() => {
        setActiveSector(nextSector);
      }, 700);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-mono">
          <Link
            to="/world"
            className="flex items-center gap-1 text-[#9AA8BD] hover:text-[#8AB4FF] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Koinot Xaritasi</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-[#253148]" />
          <span className="text-[#8AB4FF] font-bold">{world.name}</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setViewMode((v) => (v === '3d' ? '2d' : '3d'))}
            icon={<Monitor className="w-3.5 h-3.5 text-[#8AB4FF]" />}
            className="text-xs font-mono"
          >
            {viewMode === '3d' ? '3D Virtual Qasr' : '2D Taktik Reja'}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={togglePerformanceMode}
            icon={<Cpu className="w-3.5 h-3.5" />}
            className="text-xs font-mono hidden sm:inline-flex"
          >
            {performanceMode === 'eco' ? 'Eco Mode' : 'HD 60FPS'}
          </Button>
        </div>
      </div>

      {/* World Page Header */}
      <PageHeader
        badge={`SEKTOR: ${world.category.toUpperCase()}`}
        badgeVariant="cyan"
        title={world.name}
        description={`${world.titleUz} — ${world.tagline}. Har bir sektorni ketma-ket bosib o'ting, kod yozing va qasrni to'liq faollashtiring.`}
      />

      {/* Main World Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: 3D or 2D Interactive Sector Environment (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <Card className="p-2 sm:p-3 bg-[#111A29] border-[#253148] relative overflow-hidden shadow-2xl">
            {viewMode === '3d' ? (
              <div className="w-full h-[420px] sm:h-[520px] bg-[#080B12] rounded-xl overflow-hidden relative border border-[#253148]">
                {/* 3D Viewport HUD Overlay */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-2 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-md bg-[#111A29]/90 border border-[#253148] text-[11px] font-mono text-[#8AB4FF]">
                    ● Qasr Sektorlari (Mayoq ustiga bosing va Terminalni oching)
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2 pointer-events-none">
                  <span className="px-2 py-0.5 rounded bg-[#080B12]/80 border border-[#253148] text-[10px] font-mono text-[#9AA8BD]">
                    Yashil = Bajarilgan • Ko'k = Hozirgi Sektor • Qizil/Kulrang = Qulflangan
                  </span>
                </div>

                {/* 3D World Canvas */}
                <TechCanvas
                  cameraPosition={[0, 4.2, 7.8]}
                  fov={45}
                  enableOrbit={true}
                  autoRotate={false}
                  className="w-full h-full"
                >
                  <WorldSectorView3D
                    world={world}
                    selectedSectorId={activeSector?.id}
                    completedNodeIds={completedNodeIds}
                    onSelectSector={handleSelectSector}
                  />
                </TechCanvas>
              </div>
            ) : (
              /* 2D Sector Map Fallback */
              <div className="p-5 bg-[#080B12] rounded-xl border border-[#253148] space-y-4 min-h-[420px] sm:h-[520px] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-[#253148] pb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#8AB4FF]">
                    <MapPin className="w-4 h-4" />
                    <span>2D Taktik Sektor Xaritasi ({totalSectors} ta bosqich)</span>
                  </div>
                  <Badge variant="cyan" size="sm">2D Mode</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-auto">
                  {world.sectors.map((sector, idx) => {
                    const isCompleted = completedNodeIds.includes(sector.id);
                    const isUnlocked = idx === 0 || completedNodeIds.includes(world.sectors[idx - 1]?.id);

                    return (
                      <button
                        key={sector.id}
                        onClick={() => handleSelectSector(sector)}
                        disabled={!isUnlocked && !isCompleted}
                        className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between space-y-3 ${
                          isCompleted
                            ? 'bg-[#080B12] border-[#10B981]/50 text-[#F3F6FC]'
                            : isUnlocked
                            ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC] hover:border-[#8AB4FF]'
                            : 'bg-[#080B12]/40 border-[#253148]/50 text-[#9AA8BD]/40 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-start justify-between w-full">
                          <span className="text-xs font-mono font-bold">{idx + 1}. {sector.title}</span>
                          <Badge
                            variant={isCompleted ? 'success' : isUnlocked ? 'cyan' : 'secondary'}
                            size="sm"
                          >
                            {isCompleted ? 'TUGATILDI' : isUnlocked ? 'OCHIQ' : 'QULFLI'}
                          </Badge>
                        </div>
                        <p className="text-[11px] text-[#9AA8BD] line-clamp-2">{sector.subtitle}</p>
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#F59E0B]">
                          <span>+{sector.xpReward} XP</span>
                          <span className="text-[#8AB4FF]">{sector.type.toUpperCase()}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="text-[11px] font-mono text-[#9AA8BD] border-t border-[#253148] pt-2">
                  Bosqichlarni ketma-ket bajaring va qasrni to'liq quvvatga keltiring.
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Right Column: World Status, Sectors Checklist & Mission Launcher (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* World Progress Summary Card */}
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#9AA8BD]">Qasr Integratsiyasi</span>
              <span className="text-sm font-mono font-bold text-[#10B981]">{progressPercent}%</span>
            </div>
            <ProgressBar value={progressPercent} color="cyan" size="md" />

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 bg-[#080B12] rounded-lg border border-[#253148]">
                <div className="text-[10px] font-mono text-[#9AA8BD]">Sektorlar</div>
                <div className="text-base font-bold font-mono text-[#F3F6FC]">
                  {completedCount} / {totalSectors}
                </div>
              </div>
              <div className="p-3 bg-[#080B12] rounded-lg border border-[#253148]">
                <div className="text-[10px] font-mono text-[#9AA8BD]">Jami Mukofot</div>
                <div className="text-base font-bold font-mono text-[#F59E0B]">
                  +{world.sectors.reduce((s, c) => s + c.xpReward, 0)} XP
                </div>
              </div>
            </div>
          </Card>

          {/* Sequential Sectors Roadmap */}
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#9AA8BD]">
              O'quv Sektorlari ({totalSectors})
            </h3>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {world.sectors.map((sector, idx) => {
                const isCompleted = completedNodeIds.includes(sector.id);
                const isUnlocked = idx === 0 || completedNodeIds.includes(world.sectors[idx - 1]?.id);
                const isCurrent = activeSector?.id === sector.id;

                return (
                  <button
                    key={sector.id}
                    onClick={() => handleSelectSector(sector)}
                    disabled={!isUnlocked && !isCompleted}
                    className={`w-full p-3 rounded-lg border text-left flex items-center justify-between text-xs font-mono transition-all ${
                      isCurrent
                        ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC]'
                        : isCompleted
                        ? 'bg-[#080B12] border-[#10B981]/40 text-[#F3F6FC] hover:border-[#10B981]'
                        : isUnlocked
                        ? 'bg-[#080B12] border-[#253148] text-[#F3F6FC] hover:border-[#8AB4FF]'
                        : 'bg-[#080B12]/40 border-[#253148]/40 text-[#9AA8BD]/40 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                      ) : isUnlocked ? (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#8AB4FF] shrink-0" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-[#9AA8BD]/40 shrink-0" />
                      )}
                      <div className="truncate">
                        <div className="font-bold truncate text-[#F3F6FC]">
                          {idx + 1}. {sector.title}
                        </div>
                        <div className="text-[10px] text-[#9AA8BD] truncate">{sector.subtitle}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      <span className="text-[10px] text-[#F59E0B]">+{sector.xpReward} XP</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#9AA8BD]" />
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Sector Mission Terminal Modal */}
      {activeSector && (
        <SectorMissionTerminal
          sector={activeSector}
          worldId={world.id}
          worldName={world.name}
          isCompleted={completedNodeIds.includes(activeSector.id)}
          onClose={() => setActiveSector(null)}
          onCompletedSuccess={handleSectorSuccess}
        />
      )}
    </div>
  );
};
