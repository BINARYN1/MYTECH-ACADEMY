import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Lock, 
  Unlock, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  Award,
  Zap,
  Globe2,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { LearningWorld, LearningWorldId } from '../../types/universe';
import { LEARNING_WORLDS } from '../../data/universeData';
import { Card, Badge, Button, ProgressBar } from '../ui';

interface UniverseNavigationHUDProps {
  selectedWorld: LearningWorld;
  onSelectWorld: (world: LearningWorld) => void;
  completedNodeIds: string[];
  userLevel: number;
  viewMode: '3d' | '2d';
  onToggleViewMode: () => void;
}

export const UniverseNavigationHUD: React.FC<UniverseNavigationHUDProps> = ({
  selectedWorld,
  onSelectWorld,
  completedNodeIds,
  userLevel,
  viewMode,
  onToggleViewMode
}) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const worldsList = Object.values(LEARNING_WORLDS);

  // Filter categories
  const categories = [
    { id: 'all', label: 'Barcha Dunyolar' },
    { id: 'Veb Poydevori', label: 'Veb Poydevori' },
    { id: 'Dasturlash Tillari', label: 'Dasturlash Tillari' },
    { id: 'Sun\'iy Intellekt', label: 'AI & Neyron Tarmoqlar' },
    { id: 'Tizimlar & Xavfsizlik', label: 'Muhandislik & Xavfsizlik' }
  ];

  const filteredWorlds = worldsList.filter((world) => {
    const matchesSearch = 
      world.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      world.titleUz.toLowerCase().includes(searchQuery.toLowerCase()) ||
      world.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      world.sectors.some(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = 
      selectedCategory === 'all' || 
      world.category.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const isWorldUnlocked = userLevel >= selectedWorld.unlockedLevel;
  const worldSectors = selectedWorld.sectors;
  const completedCount = worldSectors.filter(s => completedNodeIds.includes(s.id)).length;
  const totalSectors = worldSectors.length;
  const progressPercent = totalSectors > 0 ? Math.round((completedCount / totalSectors) * 100) : 0;
  const totalWorldXP = worldSectors.reduce((sum, s) => sum + s.xpReward, 0);

  const handleEnterWorld = () => {
    if (!isWorldUnlocked) return;
    navigate(`/world/${selectedWorld.id}`);
  };

  return (
    <div className="space-y-6">
      {/* Search & Category Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between bg-[#111A29] p-3 rounded-xl border border-[#253148]">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#9AA8BD] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Dunyo nomi yoki texnologiya bo'yicha qidiruv (HTML, Python, AI)..."
            className="w-full bg-[#080B12] border border-[#253148] rounded-lg pl-9 pr-4 py-2 text-xs font-mono text-[#F3F6FC] placeholder-[#9AA8BD] focus:outline-none focus:border-[#8AB4FF]"
          />
        </div>

        {/* Categories */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#151E2C] text-[#8AB4FF] border border-[#8AB4FF]'
                  : 'bg-[#080B12] text-[#9AA8BD] border border-[#253148] hover:text-[#F3F6FC]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2D Fallback Map Grid (when viewMode === '2d') */}
      {viewMode === '2d' && (
        <div className="p-4 bg-[#111A29] rounded-xl border border-[#253148] space-y-4">
          <div className="flex items-center justify-between border-b border-[#253148] pb-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#8AB4FF]">
              <Globe2 className="w-4 h-4" />
              <span>2D Taktik Galaktika Xaritasi (10 ta Dunyo)</span>
            </div>
            <Badge variant="cyan" size="sm">2D Lightweight Mode</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredWorlds.map((world) => {
              const isSelected = selectedWorld.id === world.id;
              const isUnlocked = userLevel >= world.unlockedLevel;
              const compCount = world.sectors.filter(s => completedNodeIds.includes(s.id)).length;
              const pct = world.sectors.length > 0 ? Math.round((compCount / world.sectors.length) * 100) : 0;

              return (
                <button
                  key={world.id}
                  onClick={() => onSelectWorld(world)}
                  className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? 'bg-[#151E2C] border-[#8AB4FF] shadow-sm'
                      : 'bg-[#080B12] border-[#253148] hover:border-[#8AB4FF]/50'
                  }`}
                >
                  <div className="flex items-start justify-between w-full">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: world.accentColor }}
                      />
                      <span className="text-xs font-mono font-bold text-[#F3F6FC]">{world.name}</span>
                    </div>
                    <Badge variant={isUnlocked ? (pct === 100 ? 'success' : 'cyan') : 'destructive'} size="sm">
                      {isUnlocked ? `${pct}%` : `LVL ${world.unlockedLevel}`}
                    </Badge>
                  </div>

                  <p className="text-[11px] text-[#9AA8BD] line-clamp-2">{world.tagline}</p>

                  <div className="w-full pt-1">
                    <ProgressBar value={pct} color="cyan" size="sm" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected World Mission Control Drawer / Overview Card */}
      <Card className="p-5 bg-[#111A29] border-[#253148] space-y-5">
        {/* World Header Info */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#253148] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div
                className="w-3.5 h-3.5 rounded-full"
                style={{ backgroundColor: selectedWorld.accentColor }}
              />
              <span className="text-xs font-mono uppercase tracking-wider text-[#9AA8BD]">
                {selectedWorld.category}
              </span>
              <Badge variant={isWorldUnlocked ? 'success' : 'destructive'} size="sm">
                {isWorldUnlocked ? 'FAOL DUNYO' : `DARAJA ${selectedWorld.unlockedLevel} TALAB QILINADI`}
              </Badge>
            </div>
            <h2 className="text-xl font-bold font-mono text-[#F3F6FC]">{selectedWorld.name}</h2>
            <p className="text-xs text-[#8AB4FF] font-mono">{selectedWorld.titleUz}</p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant={isWorldUnlocked ? 'primary' : 'outline'}
              size="md"
              disabled={!isWorldUnlocked}
              onClick={handleEnterWorld}
              icon={isWorldUnlocked ? <ArrowRight className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              className="font-mono text-xs w-full md:w-auto"
            >
              {isWorldUnlocked ? 'Dunyoni Tadqiq Qilish' : 'Qulflangan'}
            </Button>
          </div>
        </div>

        {/* World Description */}
        <p className="text-xs text-[#9AA8BD] leading-relaxed">
          {selectedWorld.description}
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="p-3 bg-[#080B12] rounded-lg border border-[#253148] space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#9AA8BD]">
              <Layers className="w-3.5 h-3.5 text-[#8AB4FF]" />
              <span>Sektorlar</span>
            </div>
            <div className="text-base font-bold font-mono text-[#F3F6FC]">
              {completedCount} / {totalSectors}
            </div>
          </div>

          <div className="p-3 bg-[#080B12] rounded-lg border border-[#253148] space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#9AA8BD]">
              <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Taraqqiyot</span>
            </div>
            <div className="text-base font-bold font-mono text-[#10B981]">
              {progressPercent}%
            </div>
          </div>

          <div className="p-3 bg-[#080B12] rounded-lg border border-[#253148] space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#9AA8BD]">
              <Zap className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Maksimal XP</span>
            </div>
            <div className="text-base font-bold font-mono text-[#F59E0B]">
              +{totalWorldXP} XP
            </div>
          </div>

          <div className="p-3 bg-[#080B12] rounded-lg border border-[#253148] space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#9AA8BD]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Standart</span>
            </div>
            <div className="text-base font-bold font-mono text-[#F3F6FC] uppercase">
              {selectedWorld.shape}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-mono text-[#9AA8BD]">
            <span>Umumiy Dunyo Matritsasi</span>
            <span className="text-[#8AB4FF] font-bold">{progressPercent}%</span>
          </div>
          <ProgressBar value={progressPercent} color="cyan" size="md" />
        </div>

        {/* Sector Waypoints Preview */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#9AA8BD]">
            Dunyo Sektorlari va O'quv Bosqichlari ({totalSectors})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {worldSectors.map((sector, idx) => {
              const isCompleted = completedNodeIds.includes(sector.id);
              const isSectorUnlocked = idx === 0 || completedNodeIds.includes(worldSectors[idx - 1]?.id);

              return (
                <div
                  key={sector.id}
                  className={`p-3 rounded-lg border flex items-center justify-between text-xs font-mono transition-all ${
                    isCompleted
                      ? 'bg-[#080B12] border-[#10B981]/50 text-[#F3F6FC]'
                      : isSectorUnlocked
                      ? 'bg-[#151E2C] border-[#253148] text-[#F3F6FC]'
                      : 'bg-[#080B12]/60 border-[#253148]/50 text-[#9AA8BD]/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    ) : isSectorUnlocked ? (
                      <div className="w-2 h-2 rounded-full bg-[#8AB4FF] shrink-0" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-[#9AA8BD]/60 shrink-0" />
                    )}
                    <div className="truncate">
                      <div className="font-bold truncate text-[#F3F6FC]">{sector.title}</div>
                      <div className="text-[10px] text-[#9AA8BD] truncate">{sector.subtitle}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-2">
                    <span className="text-[11px] text-[#F59E0B]">+{sector.xpReward} XP</span>
                    <Badge variant={sector.type === 'boss' ? 'destructive' : sector.type === 'challenge' ? 'warning' : 'secondary'} size="sm">
                      {sector.type.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
};
