import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  X, 
  GitBranch, 
  CheckCircle2, 
  Circle, 
  Lock, 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  Layers,
  ChevronRight,
  Search,
  Award
} from 'lucide-react';
import { Module, Lesson, TrackId } from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { htmlModules } from '../../data/lessons/htmlCurriculum';

interface KnowledgeTreeModalProps {
  isOpen: boolean;
  onClose: () => void;
  modules?: Module[];
  trackName?: string;
  trackId?: TrackId;
}

export const KnowledgeTreeModal: React.FC<KnowledgeTreeModalProps> = ({
  isOpen,
  onClose,
  modules = htmlModules,
  trackName = 'HTML & Frontend Muhandisligi',
  trackId = 'frontend'
}) => {
  const { isLessonCompleted, progress } = useProgress();
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModuleId, setSelectedModuleId] = useState<string>('all');

  if (!isOpen) return null;

  // Flatten all lessons
  const allLessons = modules.flatMap(m => m.lessons);
  const completedLessonsCount = allLessons.filter(l => isLessonCompleted(l.id)).length;
  const progressPercent = Math.round((completedLessonsCount / (allLessons.length || 1)) * 100);

  const filteredModules = modules.filter(m => {
    if (selectedModuleId !== 'all' && m.id !== selectedModuleId) return false;
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl h-[90vh] bg-card border border-border rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Top Header */}
        <div className="p-5 sm:p-6 border-b border-border flex items-center justify-between gap-4 bg-muted/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400">
                  KNOWLEDGE TREE
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  {completedLessonsCount} / {allLessons.length} mavzu o'zlashtirildi ({progressPercent}%)
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-foreground">
                Bilimlar Daraxti: {trackName}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter and Legend Bar */}
        <div className="p-4 border-b border-border bg-card/60 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Status Legend */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-muted-foreground">O'rganilgan</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-cyan-500 animate-pulse" />
              <span className="text-muted-foreground">O'rganilayotgan</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-slate-700" />
              <span className="text-muted-foreground">Qulflangan</span>
            </div>
          </div>

          {/* Module Filter Selector */}
          <div className="flex items-center gap-2">
            <select
              value={selectedModuleId}
              onChange={(e) => setSelectedModuleId(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-muted border border-border text-foreground text-xs font-medium focus:outline-none focus:border-cyan-500"
            >
              <option value="all">Barcha Modullar (9 ta)</option>
              {modules.map(m => (
                <option key={m.id} value={m.id}>{m.title}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tree Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-8">
          {filteredModules.map((module, mIdx) => {
            const moduleDoneCount = module.lessons.filter(l => isLessonCompleted(l.id)).length;
            const isModuleFullyMastered = moduleDoneCount === module.lessons.length && module.lessons.length > 0;

            return (
              <div key={module.id} className="space-y-4">
                {/* Module Branch Header */}
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-mono font-bold border ${
                    isModuleFullyMastered
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-muted border-border text-muted-foreground'
                  }`}>
                    0{mIdx + 1}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                      <span>{module.title}</span>
                      {isModuleFullyMastered && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-semibold">
                          O'zlashtirilgan
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-muted-foreground">{module.description}</p>
                  </div>
                </div>

                {/* Lesson Nodes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pl-4 border-l-2 border-border/70 ml-4">
                  {module.lessons.map((lesson, lIdx) => {
                    const isDone = isLessonCompleted(lesson.id);
                    // Determine if unlocked (first lesson is always unlocked, or if previous is completed)
                    const prevLesson = lIdx > 0 ? module.lessons[lIdx - 1] : (mIdx > 0 ? modules[mIdx - 1].lessons[modules[mIdx - 1].lessons.length - 1] : null);
                    const isUnlocked = isDone || !prevLesson || isLessonCompleted(prevLesson.id);
                    const isCurrent = isUnlocked && !isDone;

                    return (
                      <div
                        key={lesson.id}
                        onClick={() => setSelectedLesson(lesson)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer text-left relative group ${
                          isDone
                            ? 'bg-emerald-950/20 border-emerald-500/30 hover:border-emerald-500/60'
                            : isCurrent
                            ? 'bg-cyan-950/30 border-cyan-500/50 hover:border-cyan-400 shadow-sm'
                            : 'bg-card/40 border-border/60 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md font-bold ${
                            isDone 
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : isCurrent
                              ? 'bg-cyan-500/10 text-cyan-400'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {lesson.id}
                          </span>

                          <div className="w-5 h-5 flex items-center justify-center">
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            ) : isCurrent ? (
                              <Circle className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                            ) : (
                              <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                            )}
                          </div>
                        </div>

                        <h4 className="text-xs font-semibold text-foreground line-clamp-1 group-hover:text-cyan-400 transition-colors">
                          {lesson.title}
                        </h4>
                        <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1">
                          {lesson.summary}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Lesson Bottom Detail Sheet */}
        {selectedLesson && (
          <div className="p-4 sm:p-5 border-t border-border bg-slate-900/90 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in slide-in-from-bottom-2 duration-150">
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400">
                  {selectedLesson.moduleName || 'HTML Moduli'}
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  Davomiyligi: {selectedLesson.durationMinutes} daqiqa
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-bold text-foreground">
                {selectedLesson.title}
              </h4>
              <p className="text-xs text-muted-foreground line-clamp-1">
                {selectedLesson.summary}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setSelectedLesson(null)}
                className="px-4 py-2 rounded-xl border border-border bg-muted/60 text-foreground text-xs font-semibold"
              >
                Yopish
              </button>
              <Link
                to={`/lesson/${selectedLesson.id}`}
                onClick={onClose}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
              >
                <span>Darsni Boshlash</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
