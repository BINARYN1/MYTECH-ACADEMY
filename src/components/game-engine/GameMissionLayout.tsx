// ==========================================
// MYTECH ACADEMY — REUSABLE GAME MISSION LAYOUT ENGINE
// 8-Phase Educational Architecture:
// 1. Story -> 2. Objective -> 3. Explanation -> 4. Demonstration
// 5. Practice -> 6. Challenge -> 7. Feedback -> 8. Completion
// ==========================================

import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  BookOpen, 
  Target, 
  Lightbulb, 
  Sparkles, 
  Code2, 
  Award, 
  Check, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { Card, Badge, Button, ProgressBar } from '../ui';

export type GameMissionPhase = 
  | 'story'
  | 'objective'
  | 'explanation'
  | 'demonstration'
  | 'practice'
  | 'challenge'
  | 'feedback'
  | 'completion';

export interface PhaseConfig {
  id: GameMissionPhase;
  num: number;
  label: string;
  shortTitle: string;
}

export const MISSION_PHASES: PhaseConfig[] = [
  { id: 'story', num: 1, label: '1. Tarix', shortTitle: 'Virtual Voqea' },
  { id: 'objective', num: 2, label: '2. Maqsad', shortTitle: 'Kutilayotgan Natija' },
  { id: 'explanation', num: 3, label: '3. Nazariya', shortTitle: 'Sodda Tushuntirish' },
  { id: 'demonstration', num: 4, label: '4. Namuna', shortTitle: 'Interaktiv Sinov' },
  { id: 'practice', num: 5, label: '5. Amaliyot', shortTitle: 'Erkin Mashq' },
  { id: 'challenge', num: 6, label: '6. Sinov', shortTitle: 'Asosiy Topshiriq' },
  { id: 'feedback', num: 7, label: '7. Tahlil', shortTitle: 'Xatoliklar & Natija' },
  { id: 'completion', num: 8, label: '8. Yakun', shortTitle: 'Mukofot & Keyingi Bosqich' }
];

interface GameMissionLayoutProps {
  missionNumber: string;
  title: string;
  topic: string;
  xpReward: number;
  backRoute: string;
  backLabel: string;
  currentPhase: GameMissionPhase;
  onPhaseChange: (phase: GameMissionPhase) => void;
  isCompleted: boolean;
  children: ReactNode;
}

export const GameMissionLayout: React.FC<GameMissionLayoutProps> = ({
  missionNumber,
  title,
  topic,
  xpReward,
  backRoute,
  backLabel,
  currentPhase,
  onPhaseChange,
  isCompleted,
  children
}) => {
  const currentPhaseIndex = MISSION_PHASES.findIndex(p => p.id === currentPhase);
  const currentPhaseConfig = MISSION_PHASES[currentPhaseIndex] || MISSION_PHASES[0];

  const handleNext = () => {
    if (currentPhaseIndex < MISSION_PHASES.length - 1) {
      onPhaseChange(MISSION_PHASES[currentPhaseIndex + 1].id);
    }
  };

  const handlePrev = () => {
    if (currentPhaseIndex > 0) {
      onPhaseChange(MISSION_PHASES[currentPhaseIndex - 1].id);
    }
  };

  const progressPercent = Math.round(((currentPhaseIndex + 1) / MISSION_PHASES.length) * 100);

  return (
    <div className="space-y-6 pb-20 max-w-5xl mx-auto">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center justify-between">
        <Link
          to={backRoute}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9AA8BD] hover:text-[#F3F6FC] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{backLabel}</span>
        </Link>

        {isCompleted && (
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#C7F36B] bg-[#C7F36B]/10 px-2.5 py-1 rounded-md border border-[#C7F36B]/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Missiya Muvaffaqiyatli Bajarilgan (+{xpReward} XP)</span>
          </span>
        )}
      </div>

      {/* Mission Meta Banner */}
      <Card className="p-5 sm:p-6 bg-[#111A29] border-[#253148] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="cyan" size="sm">
              {missionNumber}
            </Badge>
            <span className="text-xs font-mono text-[#9AA8BD]">•</span>
            <span className="text-xs font-mono text-[#C7F36B] font-semibold">
              +{xpReward} XP Mukofot
            </span>
            <span className="text-xs font-mono text-[#9AA8BD]">•</span>
            <span className="text-xs font-mono text-[#8AB4FF]">
              {topic}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#9AA8BD]">
            <span>Bosqich:</span>
            <span className="text-[#F3F6FC] font-bold">{currentPhaseIndex + 1} / {MISSION_PHASES.length}</span>
            <span className="text-[#8AB4FF]">({progressPercent}%)</span>
          </div>
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#F3F6FC] tracking-tight">
            {title}
          </h1>
        </div>

        {/* 8-Phase Step Navigation Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 pt-2 border-t border-[#253148]">
          {MISSION_PHASES.map((p, idx) => {
            const isActive = p.id === currentPhase;
            const isPassed = idx < currentPhaseIndex;

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onPhaseChange(p.id)}
                className={`p-2 rounded-lg border text-left text-xs font-mono transition-all flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#8AB4FF] text-[#080B12] font-bold border-[#8AB4FF] shadow-sm'
                    : isPassed
                    ? 'bg-[#151E2C] text-[#C7F36B] border-[#253148] hover:border-[#8AB4FF]'
                    : 'bg-[#080B12] text-[#9AA8BD] border-[#253148] hover:text-[#F3F6FC]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span>{p.label}</span>
                  {isPassed && <Check className="w-3 h-3 text-[#C7F36B]" />}
                </div>
                <span className={`text-[10px] mt-0.5 truncate block ${isActive ? 'text-[#080B12]/80 font-normal' : 'text-[#9AA8BD]'}`}>
                  {p.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Dynamic Phase Content Container */}
      <div className="min-h-[400px]">
        {children}
      </div>

      {/* Bottom Global Navigation Bar */}
      <div className="flex items-center justify-between pt-4 border-t border-[#253148]">
        <Button
          variant="outline"
          size="sm"
          disabled={currentPhaseIndex === 0}
          onClick={handlePrev}
          icon={<ArrowLeft className="w-3.5 h-3.5" />}
        >
          Oldingi Bosqich
        </Button>

        <span className="text-xs font-mono text-[#9AA8BD] hidden sm:inline-block">
          Hozirgi: <strong className="text-[#F3F6FC]">{currentPhaseConfig.label} ({currentPhaseConfig.shortTitle})</strong>
        </span>

        {currentPhaseIndex < MISSION_PHASES.length - 1 ? (
          <Button
            variant="primary"
            size="sm"
            onClick={handleNext}
            icon={<ArrowRight className="w-3.5 h-3.5" />}
          >
            Keyingi Bosqich
          </Button>
        ) : (
          <Link to={backRoute}>
            <Button
              variant="primary"
              size="sm"
              icon={<ShieldCheck className="w-3.5 h-3.5" />}
            >
              Shaharga Qaytish
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};
