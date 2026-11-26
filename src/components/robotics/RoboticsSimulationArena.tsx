// ==========================================
// MYTECH ACADEMY — ROBOTICS SIMULATION ARENA & PHYSICS ENGINE
// 2D/3D Kinematics, Ultrasonic Raycasting, Custom Obstacles & Arena Persistence
// ==========================================

import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  StepForward, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Compass, 
  Activity, 
  Terminal,
  Layers,
  Flag,
  Plus,
  Trash2,
  Save,
  FolderOpen,
  X,
  Sliders,
  Settings2
} from 'lucide-react';
import { Card, Badge, Button, ProgressBar } from '../ui';
import { RobotConfig, DEFAULT_ROBOT_CONFIG } from './RobotBuilder3D';
import { useToast } from '../../context/ModalContext';

export interface ArenaObstacle {
  id: string;
  x: number; // Center x (0 - 500)
  y: number; // Center y (0 - 320)
  width: number;
  height: number;
  label?: string;
}

export interface SimulationCommand {
  type: 'forward' | 'backward' | 'turn_left' | 'turn_right' | 'stop';
  value: number; // cm for distance, degrees for turns
  durationMs?: number;
}

export interface SavedArenaLayout {
  id: string;
  name: string;
  obstacles: ArenaObstacle[];
  targetZone: { x: number; y: number; radius: number };
}

const STORAGE_ARENA_LAYOUTS_KEY = 'mytech_saved_arena_layouts_v1';

// Preset Scenarios
const PRESET_SCENARIOS: { id: string; name: string; obstacles: ArenaObstacle[] }[] = [
  {
    id: 'preset-standard',
    name: 'Standart Maydon (3 Ta To\'siq)',
    obstacles: [
      { id: 'obs-1', x: 220, y: 160, width: 40, height: 90, label: 'Konteyner' },
      { id: 'obs-2', x: 330, y: 70, width: 70, height: 40, label: 'Generator' },
      { id: 'obs-3', x: 140, y: 80, width: 40, height: 40, label: 'Ustun' }
    ]
  },
  {
    id: 'preset-slalom',
    name: 'Slalom Yo\'lagi (Zig-zag To\'siqlar)',
    obstacles: [
      { id: 'obs-s1', x: 150, y: 80, width: 30, height: 140, label: 'Devor 1' },
      { id: 'obs-s2', x: 280, y: 230, width: 30, height: 140, label: 'Devor 2' },
      { id: 'obs-s3', x: 390, y: 100, width: 30, height: 130, label: 'Devor 3' }
    ]
  },
  {
    id: 'preset-maze',
    name: 'Labirint Sinovi (Tor Yo\'laklar)',
    obstacles: [
      { id: 'obs-m1', x: 130, y: 110, width: 25, height: 180, label: 'To\'siq A' },
      { id: 'obs-m2', x: 250, y: 210, width: 25, height: 180, label: 'To\'siq B' },
      { id: 'obs-m3', x: 250, y: 50, width: 120, height: 25, label: 'Shift' },
      { id: 'obs-m4', x: 370, y: 140, width: 25, height: 160, label: 'To\'siq C' }
    ]
  },
  {
    id: 'preset-open',
    name: 'Ochiq Poligon (To\'siqlarsiz)',
    obstacles: []
  }
];

export interface SimulationArenaProps {
  robotConfig?: RobotConfig;
  obstacles?: ArenaObstacle[];
  targetZone?: { x: number; y: number; radius: number };
  customCommands?: SimulationCommand[];
  autonomousAvoidance?: boolean;
  onMissionSuccess?: () => void;
  onMissionFail?: (reason: string) => void;
}

export const RoboticsSimulationArena: React.FC<SimulationArenaProps> = ({
  robotConfig = DEFAULT_ROBOT_CONFIG,
  obstacles: initialObstacles = PRESET_SCENARIOS[0].obstacles,
  targetZone: initialTarget = { x: 440, y: 260, radius: 35 },
  customCommands,
  autonomousAvoidance = true,
  onMissionSuccess,
  onMissionFail
}) => {
  const showToast = useToast();

  const ARENA_WIDTH = 500;
  const ARENA_HEIGHT = 320;
  const ROBOT_RADIUS = 16;

  // Active Obstacles & Layout State
  const [obstacles, setObstacles] = useState<ArenaObstacle[]>(initialObstacles);
  const [targetZone, setTargetZone] = useState<{ x: number; y: number; radius: number }>(initialTarget);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [activePreset, setActivePreset] = useState<string>('preset-standard');

  // New Obstacle Form State
  const [newObsX, setNewObsX] = useState<number>(250);
  const [newObsY, setNewObsY] = useState<number>(160);
  const [newObsW, setNewObsW] = useState<number>(40);
  const [newObsH, setNewObsH] = useState<number>(60);
  const [newObsLabel, setNewObsLabel] = useState<string>('Yangi To\'siq');

  // Saved Custom Layouts
  const [savedLayouts, setSavedLayouts] = useState<SavedArenaLayout[]>(() => {
    try {
      const data = localStorage.getItem(STORAGE_ARENA_LAYOUTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  const [layoutSaveName, setLayoutSaveName] = useState('');
  const [isSaveLayoutModalOpen, setIsSaveLayoutModalOpen] = useState(false);

  // Robot State
  const [posX, setPosX] = useState<number>(50);
  const [posY, setPosY] = useState<number>(160);
  const [angle, setAngle] = useState<number>(0);
  const [speed, setSpeed] = useState<number>(0);
  const [sonarDist, setSonarDist] = useState<number>(120);
  const [leftPWM, setLeftPWM] = useState<number>(0);
  const [rightPWM, setRightPWM] = useState<number>(0);
  const [simState, setSimState] = useState<'idle' | 'running' | 'paused' | 'crashed' | 'success'>('idle');
  const [failReason, setFailReason] = useState<string>('');
  const [simSpeedMultiplier, setSimSpeedMultiplier] = useState<number>(1);
  const [executionIndex, setExecutionIndex] = useState<number>(0);

  const requestRef = useRef<number>();
  const lastTimeRef = useRef<number>(Date.now());

  // Reset Arena State
  const handleReset = () => {
    setSimState('idle');
    setPosX(50);
    setPosY(160);
    setAngle(0);
    setSpeed(0);
    setLeftPWM(0);
    setRightPWM(0);
    setFailReason('');
    setExecutionIndex(0);
  };

  // Raycasting for Sonar
  const calculateSonarDistance = (x: number, y: number, ang: number): { distance: number; hitX: number; hitY: number } => {
    const rad = (ang * Math.PI) / 180;
    const dirX = Math.cos(rad);
    const dirY = Math.sin(rad);

    let minDistance = 250; // cm
    let hitX = x + dirX * minDistance;
    let hitY = y + dirY * minDistance;

    // Boundaries
    if (dirX > 0) {
      const d = (ARENA_WIDTH - x) / dirX;
      if (d > 0 && d < minDistance) minDistance = d;
    }
    if (dirX < 0) {
      const d = -x / dirX;
      if (d > 0 && d < minDistance) minDistance = d;
    }
    if (dirY > 0) {
      const d = (ARENA_HEIGHT - y) / dirY;
      if (d > 0 && d < minDistance) minDistance = d;
    }
    if (dirY < 0) {
      const d = -y / dirY;
      if (d > 0 && d < minDistance) minDistance = d;
    }

    // Obstacles
    for (const obs of obstacles) {
      const left = obs.x - obs.width / 2;
      const right = obs.x + obs.width / 2;
      const top = obs.y - obs.height / 2;
      const bottom = obs.y + obs.height / 2;

      const invDirX = 1 / (dirX === 0 ? 0.00001 : dirX);
      const invDirY = 1 / (dirY === 0 ? 0.00001 : dirY);

      const t1 = (left - x) * invDirX;
      const t2 = (right - x) * invDirX;
      const t3 = (top - y) * invDirY;
      const t4 = (bottom - y) * invDirY;

      const tmin = Math.max(Math.min(t1, t2), Math.min(t3, t4));
      const tmax = Math.min(Math.max(t1, t2), Math.max(t3, t4));

      if (tmax >= 0 && tmin <= tmax && tmin < minDistance && tmin > 0) {
        minDistance = tmin;
      }
    }

    hitX = x + dirX * minDistance;
    hitY = y + dirY * minDistance;

    return { distance: Math.round(minDistance), hitX, hitY };
  };

  // Collision Check
  const checkCollision = (x: number, y: number): boolean => {
    if (x - ROBOT_RADIUS <= 0 || x + ROBOT_RADIUS >= ARENA_WIDTH ||
        y - ROBOT_RADIUS <= 0 || y + ROBOT_RADIUS >= ARENA_HEIGHT) {
      return true;
    }

    for (const obs of obstacles) {
      const left = obs.x - obs.width / 2;
      const right = obs.x + obs.width / 2;
      const top = obs.y - obs.height / 2;
      const bottom = obs.y + obs.height / 2;

      const closestX = Math.max(left, Math.min(x, right));
      const closestY = Math.max(top, Math.min(y, bottom));

      const distX = x - closestX;
      const distY = y - closestY;
      if (distX * distX + distY * distY < ROBOT_RADIUS * ROBOT_RADIUS) {
        return true;
      }
    }
    return false;
  };

  // Target Check
  const checkTargetReached = (x: number, y: number): boolean => {
    const dx = x - targetZone.x;
    const dy = y - targetZone.y;
    return Math.sqrt(dx * dx + dy * dy) <= (targetZone.radius + ROBOT_RADIUS / 2);
  };

  // Simulation Tick
  const updateSimulation = () => {
    if (simState !== 'running') return;

    const now = Date.now();
    const dt = Math.min((now - lastTimeRef.current) / 1000, 0.1) * simSpeedMultiplier;
    lastTimeRef.current = now;

    const ray = calculateSonarDistance(posX, posY, angle);
    setSonarDist(ray.distance);

    let linearVel = 40;
    let angularVel = 0;

    if (customCommands && customCommands.length > 0) {
      const cmd = customCommands[executionIndex];
      if (cmd) {
        if (cmd.type === 'forward') {
          linearVel = 40;
          setLeftPWM(200); setRightPWM(200);
        } else if (cmd.type === 'backward') {
          linearVel = -30;
          setLeftPWM(150); setRightPWM(150);
        } else if (cmd.type === 'turn_left') {
          linearVel = 5; angularVel = -60;
          setLeftPWM(80); setRightPWM(200);
        } else if (cmd.type === 'turn_right') {
          linearVel = 5; angularVel = 60;
          setLeftPWM(200); setRightPWM(80);
        } else if (cmd.type === 'stop') {
          linearVel = 0;
          setLeftPWM(0); setRightPWM(0);
        }
      }
    } else if (autonomousAvoidance) {
      if (ray.distance < 35) {
        linearVel = 5;
        angularVel = 85;
        setLeftPWM(220); setRightPWM(60);
      } else {
        const targetAng = (Math.atan2(targetZone.y - posY, targetZone.x - posX) * 180) / Math.PI;
        let angDiff = targetAng - angle;
        while (angDiff > 180) angDiff -= 360;
        while (angDiff < -180) angDiff += 360;

        angularVel = Math.max(-45, Math.min(45, angDiff * 1.2));
        linearVel = 45;
        setLeftPWM(200); setRightPWM(200);
      }
    }

    const newAngle = (angle + angularVel * dt) % 360;
    const rad = (newAngle * Math.PI) / 180;
    const newX = posX + Math.cos(rad) * linearVel * dt;
    const newY = posY + Math.sin(rad) * linearVel * dt;

    setSpeed(Math.round(linearVel));
    setAngle(newAngle);

    if (checkCollision(newX, newY)) {
      setSimState('crashed');
      setLeftPWM(0); setRightPWM(0);
      const msg = 'Robot to\'siqqa yoki devorga urildi! Masofa datchigi chegara masofasini (masalan: 35 sm) tekshirib, o\'z vaqtida burilish buyrug\'ini bering.';
      setFailReason(msg);
      if (onMissionFail) onMissionFail(msg);
      return;
    }

    setPosX(newX);
    setPosY(newY);

    if (checkTargetReached(newX, newY)) {
      setSimState('success');
      setLeftPWM(0); setRightPWM(0);
      if (onMissionSuccess) onMissionSuccess();
      return;
    }

    requestRef.current = requestAnimationFrame(updateSimulation);
  };

  useEffect(() => {
    if (simState === 'running') {
      lastTimeRef.current = Date.now();
      requestRef.current = requestAnimationFrame(updateSimulation);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [simState, posX, posY, angle, simSpeedMultiplier, obstacles]);

  const handleStartPause = () => {
    if (simState === 'running') {
      setSimState('paused');
    } else {
      if (simState === 'crashed' || simState === 'success') {
        handleReset();
      }
      setSimState('running');
    }
  };

  // Obstacle Management
  const handleSelectPreset = (presetId: string) => {
    const p = PRESET_SCENARIOS.find(s => s.id === presetId);
    if (p) {
      setObstacles([...p.obstacles]);
      setActivePreset(presetId);
      handleReset();
      showToast(`"${p.name}" stsenariysi faollashtirildi`, 'info');
    }
  };

  const handleAddCustomObstacle = () => {
    const newObs: ArenaObstacle = {
      id: `custom-obs-${Date.now()}`,
      x: Math.max(50, Math.min(ARENA_WIDTH - 50, newObsX)),
      y: Math.max(50, Math.min(ARENA_HEIGHT - 50, newObsY)),
      width: Math.max(20, Math.min(150, newObsW)),
      height: Math.max(20, Math.min(150, newObsH)),
      label: newObsLabel.trim() || 'To\'siq'
    };

    setObstacles(prev => [...prev, newObs]);
    handleReset();
    showToast('Yangi to\'siq arenaga qo\'shildi', 'success');
  };

  const handleRemoveObstacle = (id: string) => {
    setObstacles(prev => prev.filter(o => o.id !== id));
    handleReset();
  };

  const handleClearAllObstacles = () => {
    setObstacles([]);
    handleReset();
    showToast('Barcha to\'siqlar tozalandi (Ochiq maydon)', 'info');
  };

  // Save Layout
  const handleSaveCurrentLayout = () => {
    const name = layoutSaveName.trim() || `Shaxsiy Sxema ${savedLayouts.length + 1}`;
    const newLayout: SavedArenaLayout = {
      id: `layout-${Date.now()}`,
      name,
      obstacles: [...obstacles],
      targetZone: { ...targetZone }
    };
    const updated = [newLayout, ...savedLayouts];
    setSavedLayouts(updated);
    try {
      localStorage.setItem(STORAGE_ARENA_LAYOUTS_KEY, JSON.stringify(updated));
      showToast(`"${name}" sxemasi xotiraga saqlandi!`, 'success');
    } catch (_) {}
    setIsSaveLayoutModalOpen(false);
    setLayoutSaveName('');
  };

  const handleLoadSavedLayout = (layout: SavedArenaLayout) => {
    setObstacles([...layout.obstacles]);
    setTargetZone({ ...layout.targetZone });
    handleReset();
    showToast(`"${layout.name}" sxemasi yuklandi`, 'info');
  };

  const sonarRay = calculateSonarDistance(posX, posY, angle);

  return (
    <Card className="p-5 sm:p-6 bg-[#111A29] border-[#253148] space-y-5">
      {/* Simulation Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#C7F36B]/15 text-[#C7F36B] flex items-center justify-center font-bold font-mono border border-[#C7F36B]/30">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#F3F6FC]">
                Kengaytirilgan Simulyatsiya Arenasi (Phase 3.1 Custom Layouts)
              </span>
              <Badge variant={simState === 'success' ? 'success' : simState === 'crashed' ? 'destructive' : simState === 'running' ? 'cyan' : 'outline'} size="sm">
                {simState === 'success' ? 'NIShONGA ETILDI' : simState === 'crashed' ? 'TO\'QNAShUV' : simState === 'running' ? 'HARAKATDA' : 'KUTIShDA'}
              </Badge>
            </div>
            <span className="text-[11px] font-mono text-[#9AA8BD]">
              {obstacles.length} ta faol to'siq • Avtonom sonar navigatsiyasi
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditorOpen(!isEditorOpen)}
            icon={<Settings2 className="w-3.5 h-3.5 text-[#8AB4FF]" />}
          >
            {isEditorOpen ? 'Muharrirni Yopish' : 'Maydonni Sozlash'}
          </Button>

          <div className="flex rounded-lg bg-[#0E1420] border border-[#253148] p-0.5 text-xs font-mono">
            {[1, 2].map(s => (
              <button
                key={s}
                type="button"
                onClick={() => setSimSpeedMultiplier(s)}
                className={`px-2 py-1 rounded ${simSpeedMultiplier === s ? 'bg-[#8AB4FF] text-[#080B12] font-bold' : 'text-[#9AA8BD]'}`}
              >
                {s}x
              </button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            icon={<RotateCcw className="w-3.5 h-3.5" />}
          >
            Qayta
          </Button>

          <Button
            variant={simState === 'running' ? 'outline' : 'primary'}
            size="sm"
            onClick={handleStartPause}
            icon={simState === 'running' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          >
            {simState === 'running' ? 'To\'xtatish' : 'Simulyatsiyani Boshlash'}
          </Button>
        </div>
      </div>

      {/* Preset Scenario Selector Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-mono">
        <span className="text-[#9AA8BD] text-[11px] shrink-0 font-bold uppercase">Stsenariylar:</span>
        {PRESET_SCENARIOS.map(p => (
          <button
            key={p.id}
            type="button"
            onClick={() => handleSelectPreset(p.id)}
            className={`px-2.5 py-1 rounded-lg border whitespace-nowrap transition-all ${
              activePreset === p.id && obstacles.length === p.obstacles.length
                ? 'bg-[#151E2C] border-[#8AB4FF] text-[#8AB4FF] font-bold'
                : 'bg-[#0E1420] border-[#253148] text-[#9AA8BD] hover:text-[#F3F6FC]'
            }`}
          >
            {p.name}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setIsSaveLayoutModalOpen(true)}
          className="px-2.5 py-1 rounded-lg bg-[#111A29] border border-[#253148] text-[#C7F36B] hover:border-[#C7F36B] whitespace-nowrap flex items-center gap-1 shrink-0"
        >
          <Save className="w-3 h-3" />
          <span>Sxemani Saqlash</span>
        </button>
      </div>

      {/* Arena Customizer Drawer (Openable) */}
      {isEditorOpen && (
        <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-4 animate-in fade-in text-xs font-mono">
          <div className="flex items-center justify-between border-b border-[#253148] pb-2">
            <span className="font-bold text-[#F3F6FC] flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#8AB4FF]" />
              Maydon To'siqlari Muharriri
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClearAllObstacles}
                className="text-rose-400 hover:underline text-[11px]"
              >
                Barchasini O'chirish
              </button>
              <button onClick={() => setIsEditorOpen(false)} className="text-[#9AA8BD] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Add Obstacle Inputs */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            <div>
              <span className="text-[10px] text-[#9AA8BD] block">Nomi:</span>
              <input
                type="text"
                value={newObsLabel}
                onChange={e => setNewObsLabel(e.target.value)}
                className="w-full px-2 py-1.5 rounded bg-[#111A29] border border-[#253148] text-[#F3F6FC]"
              />
            </div>
            <div>
              <span className="text-[10px] text-[#9AA8BD] block">X (sm):</span>
              <input
                type="number"
                value={newObsX}
                onChange={e => setNewObsX(Number(e.target.value))}
                className="w-full px-2 py-1.5 rounded bg-[#111A29] border border-[#253148] text-[#F3F6FC]"
              />
            </div>
            <div>
              <span className="text-[10px] text-[#9AA8BD] block">Y (sm):</span>
              <input
                type="number"
                value={newObsY}
                onChange={e => setNewObsY(Number(e.target.value))}
                className="w-full px-2 py-1.5 rounded bg-[#111A29] border border-[#253148] text-[#F3F6FC]"
              />
            </div>
            <div>
              <span className="text-[10px] text-[#9AA8BD] block">Kenglik:</span>
              <input
                type="number"
                value={newObsW}
                onChange={e => setNewObsW(Number(e.target.value))}
                className="w-full px-2 py-1.5 rounded bg-[#111A29] border border-[#253148] text-[#F3F6FC]"
              />
            </div>
            <div>
              <span className="text-[10px] text-[#9AA8BD] block">Balandlik:</span>
              <input
                type="number"
                value={newObsH}
                onChange={e => setNewObsH(Number(e.target.value))}
                className="w-full px-2 py-1.5 rounded bg-[#111A29] border border-[#253148] text-[#F3F6FC]"
              />
            </div>
            <div className="flex items-end">
              <Button
                variant="primary"
                size="sm"
                onClick={handleAddCustomObstacle}
                className="w-full"
                icon={<Plus className="w-3.5 h-3.5" />}
              >
                Qo'shish
              </Button>
            </div>
          </div>

          {/* Current Active Obstacles Pill List */}
          <div className="space-y-1.5 pt-1">
            <span className="text-[11px] text-[#9AA8BD]">Hozirgi to'siqlar ({obstacles.length} ta):</span>
            <div className="flex flex-wrap gap-2">
              {obstacles.map(obs => (
                <span
                  key={obs.id}
                  className="px-2.5 py-1 rounded bg-[#111A29] border border-[#253148] text-[11px] flex items-center gap-2 text-[#F3F6FC]"
                >
                  <span>{obs.label} ({obs.x}, {obs.y})</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveObstacle(obs.id)}
                    className="text-rose-400 hover:text-rose-300"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Arena Canvas Viewport */}
      <div className="relative w-full rounded-xl bg-[#080B12] border border-[#253148] overflow-hidden select-none">
        
        {/* SVG Simulation Field */}
        <svg
          viewBox={`0 0 ${ARENA_WIDTH} ${ARENA_HEIGHT}`}
          className="w-full h-auto block"
          style={{ maxHeight: '420px', aspectRatio: `${ARENA_WIDTH}/${ARENA_HEIGHT}` }}
        >
          {/* Grid Lines */}
          <defs>
            <pattern id="arena-grid-custom" width="25" height="25" patternUnits="userSpaceOnUse">
              <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#151E2C" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width={ARENA_WIDTH} height={ARENA_HEIGHT} fill="url(#arena-grid-custom)" />

          {/* Target Zone (Finish Dock) */}
          <circle
            cx={targetZone.x}
            cy={targetZone.y}
            r={targetZone.radius}
            fill="#C7F36B"
            fillOpacity="0.12"
            stroke="#C7F36B"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text
            x={targetZone.x}
            y={targetZone.y + 4}
            textAnchor="middle"
            fill="#C7F36B"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="bold"
          >
            QUVVATLASH
          </text>

          {/* Obstacle Blocks */}
          {obstacles.map(obs => (
            <g key={obs.id}>
              <rect
                x={obs.x - obs.width / 2}
                y={obs.y - obs.height / 2}
                width={obs.width}
                height={obs.height}
                rx="4"
                fill="#151E2C"
                stroke="#253148"
                strokeWidth="1.5"
              />
              <text
                x={obs.x}
                y={obs.y + 3}
                textAnchor="middle"
                fill="#9AA8BD"
                fontSize="9"
                fontFamily="monospace"
              >
                {obs.label || 'TO\'SIQ'}
              </text>
            </g>
          ))}

          {/* Ultrasonic Sensor Beam (Sonar Raycast) */}
          <line
            x1={posX}
            y1={posY}
            x2={sonarRay.hitX}
            y2={sonarRay.hitY}
            stroke={sonarRay.distance < 35 ? '#EF4444' : '#8AB4FF'}
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <circle
            cx={sonarRay.hitX}
            cy={sonarRay.hitY}
            r="3.5"
            fill={sonarRay.distance < 35 ? '#EF4444' : '#8AB4FF'}
          />

          {/* Robot Unit */}
          <g transform={`translate(${posX}, ${posY}) rotate(${angle})`}>
            <rect
              x={-ROBOT_RADIUS}
              y={-ROBOT_RADIUS * 0.8}
              width={ROBOT_RADIUS * 2}
              height={ROBOT_RADIUS * 1.6}
              rx="4"
              fill="#111A29"
              stroke="#8AB4FF"
              strokeWidth="1.5"
            />
            <rect
              x={-ROBOT_RADIUS * 0.8}
              y={-ROBOT_RADIUS * 0.8 - 4}
              width={ROBOT_RADIUS * 1.6}
              height="4"
              fill="#080B12"
              stroke="#253148"
            />
            <rect
              x={-ROBOT_RADIUS * 0.8}
              y={ROBOT_RADIUS * 0.8}
              width={ROBOT_RADIUS * 1.6}
              height="4"
              fill="#080B12"
              stroke="#253148"
            />
            <circle cx={ROBOT_RADIUS - 1} cy="-4" r="2.5" fill="#F3F6FC" />
            <circle cx={ROBOT_RADIUS - 1} cy="4" r="2.5" fill="#F3F6FC" />
            <polygon
              points={`${ROBOT_RADIUS + 5},0 ${ROBOT_RADIUS - 3},-4 ${ROBOT_RADIUS - 3},4`}
              fill="#C7F36B"
            />
          </g>
        </svg>

        {/* Telemetry HUD Floating Card */}
        <div className="absolute bottom-2 left-2 right-2 sm:right-auto z-10 flex items-center gap-3 bg-[#0E1420]/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#253148] text-xs font-mono">
          <span className="text-[#9AA8BD]">Sonar Masofa:</span>
          <span className={`font-bold ${sonarDist < 35 ? 'text-rose-400' : 'text-[#8AB4FF]'}`}>
            {sonarDist} sm
          </span>
          <span className="text-[#9AA8BD]">•</span>
          <span className="text-[#9AA8BD]">Burchak:</span>
          <span className="text-[#F3F6FC]">{Math.round(angle)}°</span>
          <span className="text-[#9AA8BD] hidden sm:inline">•</span>
          <span className="text-[#9AA8BD] hidden sm:inline">Tezlik:</span>
          <span className="text-[#C7F36B] hidden sm:inline">{speed} sm/s</span>
        </div>
      </div>

      {/* Failure Banner */}
      {simState === 'crashed' && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs space-y-2">
          <div className="flex items-center gap-2 text-rose-400 font-mono font-bold">
            <AlertTriangle className="w-4 h-4" />
            <span>AVARIYA: ROBOT TO'QNAShDI!</span>
          </div>
          <p className="text-[#F3F6FC] leading-relaxed">
            {failReason}
          </p>
          <div className="flex items-center gap-2 pt-1">
            <Button variant="primary" size="sm" onClick={handleReset} icon={<RotateCcw className="w-3.5 h-3.5" />}>
              Qaytadan Urinish
            </Button>
          </div>
        </div>
      )}

      {/* Success Banner */}
      {simState === 'success' && (
        <div className="p-4 rounded-xl bg-[#C7F36B]/10 border border-[#C7F36B]/30 text-xs space-y-2">
          <div className="flex items-center gap-2 text-[#C7F36B] font-mono font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>TABRIKLAYMIZ: ROBOT NISHONGA MUVAFAQIYATLI YETIB BORDI!</span>
          </div>
          <p className="text-[#F3F6FC] leading-relaxed">
            Avtonom reaktiv boshqaruv barcha {obstacles.length} ta to'siqni aylanib o'tdi va zaryadlash stansiyasiga yetib keldi.
          </p>
        </div>
      )}

      {/* Save Layout Modal */}
      {isSaveLayoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#111A29] border border-[#253148] rounded-xl p-5 space-y-4 text-[#F3F6FC]">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold font-mono">Maydon Sxemasini Saqlash</h3>
              <button onClick={() => setIsSaveLayoutModalOpen(false)} className="text-[#9AA8BD] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono text-[#9AA8BD]">Sxema Nomi:</label>
              <input
                type="text"
                placeholder="Masalan: Sinov Labirinti #2"
                value={layoutSaveName}
                onChange={e => setLayoutSaveName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#080B12] border border-[#253148] text-xs font-mono text-[#F3F6FC] focus:outline-none focus:border-[#8AB4FF]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setIsSaveLayoutModalOpen(false)}>Bekor Qilish</Button>
              <Button variant="primary" size="sm" onClick={handleSaveCurrentLayout} icon={<Save className="w-3.5 h-3.5" />}>Saqlash</Button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};
