import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  Lock, 
  Play, 
  Layers, 
  Sparkles, 
  Award,
  Terminal,
  FileCode,
  GraduationCap
} from 'lucide-react';
import { Module, Lesson, Level } from '../../types';
import { useProgress } from '../../context/ProgressContext';

interface CodexCurriculumNavigatorProps {
  modules: Module[];
  trackTitle?: string;
  badge?: string;
}

export const CodexCurriculumNavigator: React.FC<CodexCurriculumNavigatorProps> = ({
  modules,
  trackTitle = 'HTML & Web Me\'morchiligi',
  badge = 'ACADEMIC SYLLABUS'
}) => {
  const { isLessonCompleted } = useProgress();
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);

  const activeModule = modules[activeModuleIndex] || modules[0];

  return (
    <div className="rounded-3xl bg-card border border-border overflow-hidden shadow-2xl space-y-0">
      
      {/* Film-Slate Academic Header */}
      <div className="p-6 sm:p-8 bg-muted/20 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              {badge}
            </span>
            <span className="text-xs font-mono text-muted-foreground">
              {modules.length} ta Modul • Rasmiy Universitet Standarti
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {trackTitle}
          </h3>

          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
            Har bir texnologiya eng oddiy elementidan boshlab, chuqur tahlil, 6 ta sinf ishi, 5 ta uy vazifasi va modul imtihonlari orqali professional darajagacha o'rgatiladi.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="p-4 rounded-2xl bg-card border border-border text-center min-w-[110px]">
            <div className="text-xl font-black text-cyan-400 font-mono">
              {modules.reduce((acc, m) => acc + m.lessons.length, 0)}
            </div>
            <div className="text-[10px] font-mono text-muted-foreground uppercase">Jami Darslar</div>
          </div>

          <div className="p-4 rounded-2xl bg-card border border-border text-center min-w-[110px]">
            <div className="text-xl font-black text-emerald-400 font-mono">
              {modules.filter(m => m.moduleExam).length}
            </div>
            <div className="text-[10px] font-mono text-muted-foreground uppercase">Sinov Imtihonlari</div>
          </div>
        </div>
      </div>

      {/* Main Split Syllabus View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border min-h-[500px]">
        
        {/* Left Column: Module Film-Strip Navigation (4 cols) */}
        <div className="lg:col-span-5 bg-card/40 p-4 sm:p-5 space-y-2 overflow-y-auto max-h-[600px]">
          <div className="text-[10px] font-mono uppercase text-muted-foreground font-bold px-2 mb-2">
            O'quv Modullari Ketma-ketligi:
          </div>

          {modules.map((m, idx) => {
            const isSelected = activeModuleIndex === idx;
            const completedInModule = m.lessons.filter(l => isLessonCompleted(l.id)).length;
            const isComplete = completedInModule === m.lessons.length && m.lessons.length > 0;

            return (
              <button
                key={m.id}
                onClick={() => setActiveModuleIndex(idx)}
                className={`w-full p-4 rounded-2xl border text-left transition-all relative ${
                  isSelected
                    ? 'bg-cyan-950/20 border-cyan-500/60 shadow-md text-foreground'
                    : 'bg-muted/20 border-border/60 hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className={`font-mono text-[10px] px-2 py-0.5 rounded font-bold ${
                    isSelected ? 'bg-cyan-500 text-slate-950' : 'bg-muted text-muted-foreground'
                  }`}>
                    MODUL 0{idx + 1}
                  </span>

                  <span className="text-[11px] font-mono text-muted-foreground">
                    {completedInModule} / {m.lessons.length} dars
                  </span>
                </div>

                <h4 className={`text-sm font-bold line-clamp-1 mt-1 ${isSelected ? 'text-cyan-400' : 'text-foreground'}`}>
                  {m.title}
                </h4>

                <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                  {m.description}
                </p>

                {/* Progress bar inside module item */}
                <div className="w-full h-1 bg-muted rounded-full mt-2.5 overflow-hidden">
                  <div
                    className="h-full bg-cyan-400 rounded-full"
                    style={{ width: `${Math.round((completedInModule / (m.lessons.length || 1)) * 100)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Active Module Lessons Showcase (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[600px] bg-slate-950/30">
          {activeModule && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Module Header Banner */}
              <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-cyan-400 uppercase font-bold">
                    Tanlangan Bo'lim:
                  </div>
                  <h4 className="text-lg font-bold text-foreground">
                    {activeModule.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {activeModule.description}
                  </p>
                </div>

                {activeModule.moduleExam && (
                  <div className="px-3.5 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono font-bold shrink-0 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    <span>Sinov Imtihoni: {activeModule.moduleExam.passScore}%</span>
                  </div>
                )}
              </div>

              {/* Lesson Items In Active Module */}
              <div className="space-y-2.5">
                <div className="text-xs font-mono uppercase text-muted-foreground font-bold">
                  Modul Ichidagi Darslar ({activeModule.lessons.length}):
                </div>

                {activeModule.lessons.map((lesson, lIdx) => {
                  const done = isLessonCompleted(lesson.id);

                  return (
                    <Link
                      key={lesson.id}
                      to={`/lesson/${lesson.id}`}
                      className="p-3.5 sm:p-4 rounded-2xl bg-card border border-border/80 hover:border-cyan-500/50 flex items-center justify-between gap-4 transition-all group"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-colors ${
                          done
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-muted text-muted-foreground border border-border group-hover:border-cyan-500/50 group-hover:text-cyan-400'
                        }`}>
                          {done ? <CheckCircle2 className="w-4 h-4" /> : `0${lIdx + 1}`}
                        </div>

                        <div>
                          <h5 className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-cyan-400 transition-colors">
                            {lesson.title}
                          </h5>
                          <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                            {lesson.summary}
                          </p>
                          <div className="flex items-center gap-2.5 mt-1.5 text-[10px] font-mono text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {lesson.durationMinutes} daqiqa
                            </span>
                            <span>•</span>
                            <span>6 ta sinf ishi</span>
                            <span>•</span>
                            <span>5 ta uy vazifasi</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-xs font-bold text-cyan-400 group-hover:translate-x-1 transition-transform shrink-0">
                        <span className="hidden sm:inline">Darsga o'tish</span>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
