import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Compass, 
  MapPin, 
  Lock, 
  Unlock, 
  ArrowRight, 
  Cpu, 
  Code2, 
  Sparkles, 
  Brain, 
  Box, 
  Layers, 
  Eye, 
  Play, 
  Award,
  Zap,
  RotateCcw,
  Monitor
} from 'lucide-react';
import { LearningWorld3D, WORLD_AREAS, WorldAreaInfo } from '../components/world/LearningWorld3D';
import { TechCanvas } from '../components/3d/TechCanvas';
import { useProgress } from '../context/ProgressContext';
import { useRPG } from '../context/RPGContext';
import { useTheme } from '../context/ThemeContext';
import { PageHeader, Card, Badge, Button, ProgressBar } from '../components/ui';

export const WorldMapPage: React.FC = () => {
  const navigate = useNavigate();
  const { progress } = useProgress();
  const { userLevel } = useRPG();
  const { performanceMode, togglePerformanceMode } = useTheme();

  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [selectedArea, setSelectedArea] = useState<WorldAreaInfo | null>(WORLD_AREAS['code-city']);

  const areasList = Object.values(WORLD_AREAS);

  const handleEnterArea = (area: WorldAreaInfo) => {
    if (area.status === 'locked' && userLevel < area.unlockedLevel) {
      return;
    }
    navigate(area.route);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* World Map Header */}
      <PageHeader
        badge="MYTECH — 3D LEARNING UNIVERSE"
        badgeVariant="cyan"
        title="Virtual Ta'lim Dunyosi"
        description="LEARN. BUILD. EXPLORE. EVOLVE. — Texnologiya orollari bo'ylab virtual sayohat qiling, kiber-shaharlarda topshiriqlarni bajaring va bilim darajangizni oshiring."
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setViewMode(v => v === '3d' ? '2d' : '3d')}
              icon={<Monitor className="w-3.5 h-3.5 text-[#8AB4FF]" />}
              className="text-xs font-mono"
            >
              Ko'rinish: {viewMode === '3d' ? '3D Virtual World' : '2D Xarita'}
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
        }
      />

      {/* Main World Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: 3D / 2D Interactive World Map (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <Card className="p-2 sm:p-3 bg-[#111A29] border-[#253148] relative overflow-hidden shadow-2xl">
            {viewMode === '3d' ? (
              <div className="w-full h-[380px] sm:h-[480px] bg-[#080B12] rounded-xl overflow-hidden relative border border-[#253148]">
                {/* 3D Viewport Controls & HUD Overlay */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-2 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-md bg-[#111A29]/90 border border-[#253148] text-[11px] font-mono text-[#8AB4FF]">
                    ● Interaktiv 3D Fazosi (Aylantiring va Hududlarni Tanlang)
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2 pointer-events-none">
                  <span className="px-2 py-0.5 rounded bg-[#080B12]/80 border border-[#253148] text-[10px] font-mono text-[#9AA8BD]">
                    Sichqoncha: Chap tugma (Orbit) • G'ildirak (Zoom)
                  </span>
                </div>

                {/* 3D Canvas */}
                <TechCanvas
                  cameraPosition={[0, 3.5, 7.5]}
                  fov={45}
                  enableOrbit={true}
                  autoRotate={performanceMode !== 'eco'}
                  className="w-full h-full"
                >
                  <LearningWorld3D
                    onSelectArea={(area) => setSelectedArea(area)}
                    selectedAreaId={selectedArea?.id}
                  />
                </TechCanvas>
              </div>
            ) : (
              /* Lightweight 2D World Map Fallback (Optimized for low-end mobile devices) */
              <div className="p-4 sm:p-6 bg-[#080B12] rounded-xl border border-[#253148] space-y-4 min-h-[380px] sm:h-[480px] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-[#253148] pb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#8AB4FF]">
                    <MapPin className="w-4 h-4" />
                    <span>2D Taktik Dunyo Xaritasi</span>
                  </div>
                  <Badge variant="cyan" size="sm">2D Mode</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-auto">
                  {areasList.map(area => {
                    const isSelected = selectedArea?.id === area.id;
                    return (
                      <button
                        key={area.id}
                        onClick={() => setSelectedArea(area)}
                        className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between space-y-2.5 ${
                          isSelected
                            ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC] shadow-sm'
                            : 'bg-[#111A29]/70 border-[#253148] text-[#9AA8BD] hover:text-[#F3F6FC] hover:border-[#8AB4FF]/40'
                        }`}
                      >
                        <div className="flex items-start justify-between w-full">
                          <span className="text-xs font-mono font-bold text-[#F3F6FC]">{area.title}</span>
                          <Badge variant={area.status === 'unlocked' ? 'success' : 'secondary'} size="sm">
                            {area.status.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-[11px] text-[#9AA8BD] line-clamp-2">{area.tagline}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="text-[11px] font-mono text-[#9AA8BD] border-t border-[#253148] pt-2">
                  To'liq 3D fazoviy tajribaga qaytish uchun yuqoridagi "3D Virtual World" tugmasini bosing.
                </div>
              </div>
            )}
          </Card>

          {/* Quick World Exploration Tiers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {areasList.map(area => (
              <button
                key={area.id}
                onClick={() => setSelectedArea(area)}
                className={`p-3 rounded-xl border text-left text-xs transition-all ${
                  selectedArea?.id === area.id
                    ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC] font-semibold'
                    : 'bg-[#111A29] border-[#253148] text-[#9AA8BD] hover:text-[#F3F6FC]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: area.accentColor }}
                  />
                  <span className="truncate font-mono">{area.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Selected Area Telemetry Drawer & Enter Portal (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          {selectedArea ? (
            <Card className="p-5 sm:p-6 bg-[#111A29] border-[#253148] space-y-4">
              <div className="space-y-1.5 border-b border-[#253148] pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant={selectedArea.status === 'unlocked' ? 'success' : 'secondary'} size="sm">
                    {selectedArea.status === 'unlocked' ? 'OCHIQ HUDIR' : `DARAXA ${selectedArea.unlockedLevel} DA OCHILADI`}
                  </Badge>
                  <span className="text-[11px] font-mono text-[#9AA8BD]">
                    {selectedArea.category}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#F3F6FC] mt-2">
                  {selectedArea.title}
                </h3>
                <p className="text-xs text-[#8AB4FF] font-mono">
                  {selectedArea.tagline}
                </p>
              </div>

              <p className="text-xs text-[#9AA8BD] leading-relaxed">
                {selectedArea.description}
              </p>

              {/* Topics List */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#9AA8BD] font-semibold">
                  O'rganiladigan Asosiy Mavzular:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedArea.topics.map((t, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-[#080B12] text-[#F3F6FC] border border-[#253148] text-[11px] font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Enter Button CTA */}
              <div className="pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => handleEnterArea(selectedArea)}
                  disabled={selectedArea.status === 'locked' && userLevel < selectedArea.unlockedLevel}
                  icon={<Play className="w-4 h-4 fill-current" />}
                >
                  {selectedArea.status === 'unlocked' ? 'Hududga Kirish' : 'Tadqiq Qilish'}
                </Button>
              </div>
            </Card>
          ) : (
            <Card className="p-6 bg-[#111A29] border-[#253148] text-center text-xs text-[#9AA8BD]">
              Hududni tanlash uchun 3D xaritadagi orollardan birini bosing.
            </Card>
          )}

          {/* Player Universe Telemetry Card */}
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#9AA8BD] font-semibold">
                Sizning O'quv Darajangiz
              </span>
              <Award className="w-4 h-4 text-[#C7F36B]" />
            </div>

            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#F3F6FC] font-bold">Muhandis Darajasi {userLevel || 1}</span>
              <span className="text-[#C7F36B] font-semibold">{progress.xp} XP</span>
            </div>

            <p className="text-[11px] text-[#9AA8BD] leading-relaxed">
              Code City va Robotics Island bo'yicha amaliy topshiriqlarni yakunlab yangi hududlarni oching.
            </p>
          </Card>
        </div>

      </div>
    </div>
  );
};
