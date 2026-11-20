import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, 
  Flame, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  Award, 
  ChevronRight, 
  Layers, 
  Terminal, 
  Sparkles, 
  ShieldCheck, 
  BookOpen,
  ArrowRight,
  GitBranch,
  Cpu
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { TRACKS } from '../../data/tracksData';
import { getDueRevisions } from '../../services/spacedRepetitionService';

export const BentoLearningDashboard: React.FC = () => {
  const { progress, dailyGoal, isLessonCompleted } = useProgress();

  // Find last unfinished lesson or first lesson
  const allTracks = TRACKS;
  const frontendTrack = allTracks.find(t => t.id === 'frontend') || allTracks[0];
  const allLessons = Object.values(frontendTrack.levels).flatMap(mods => mods.flatMap(m => m.lessons));
  
  const resumeLesson = allLessons.find(l => !isLessonCompleted(l.id)) || allLessons[0];
  const completedLessonsCount = allLessons.filter(l => isLessonCompleted(l.id)).length;
  const progressPercent = Math.round((completedLessonsCount / (allLessons.length || 1)) * 100);

  const dueRevisions = getDueRevisions(progress);
  const weaknesses = progress.detectedWeaknesses || [];

  return (
    <div className="space-y-4">
      {/* Bento Grid Layout (12 Columns) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        
        {/* BENTO ITEM 1: Resume Active Lesson (Span 7) */}
        <div className="md:col-span-7 p-6 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-4 relative overflow-hidden group">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                DAVOM ETTIRISH
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                {frontendTrack.uzName}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground">
              {resumeLesson ? resumeLesson.title : 'HTML5 Asoslari'}
            </h3>

            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {resumeLesson ? resumeLesson.summary : 'Qatorma-qator kod tahlili, 6 ta sinf ishi va 5 ta amaliy uy vazifasi.'}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-muted-foreground">Umumiy kurs progressi:</span>
              <span className="text-cyan-400 font-bold">{completedLessonsCount} / {allLessons.length} ({progressPercent}%)</span>
            </div>

            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-400 rounded-full transition-all duration-700"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] font-mono text-muted-foreground">
                Taxminiy vaqt: {resumeLesson?.durationMinutes || 20} daqiqa
              </span>

              {resumeLesson && (
                <Link
                  to={`/lesson/${resumeLesson.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Darsni Boshlash</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* BENTO ITEM 2: Daily Streak & Target Ring (Span 5) */}
        <div className="md:col-span-5 p-6 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-500">
              <Flame className="w-4 h-4 fill-current" />
              <span>KUNLIK MAQSAD & STREAK</span>
            </div>

            <span className="text-xs font-mono font-bold text-foreground px-2 py-0.5 rounded bg-muted">
              {progress.dailyStreak} kun davomiy
            </span>
          </div>

          <div className="flex items-center gap-5 my-auto">
            {/* Minimal Metric Ring Indicator */}
            <div className="w-20 h-20 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col items-center justify-center shrink-0">
              <Flame className="w-8 h-8 text-amber-500 fill-current mb-0.5" />
              <span className="text-[10px] font-mono font-bold text-amber-400">
                {progress.dailyStreak} KUN
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-sm font-bold text-foreground">
                Bugungi O'quv Rejasi
              </div>
              <p className="text-xs text-muted-foreground">
                Kunlik nishon: <strong>{dailyGoal.completedMinutesToday} / {dailyGoal.targetMinutes} daqiqa</strong>
              </p>
              <p className="text-[11px] font-mono text-muted-foreground">
                Streakni saqlab qolish uchun har kuni kamida bitta dars o'rganing.
              </p>
            </div>
          </div>

          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all duration-700"
              style={{ width: `${Math.min(100, (dailyGoal.completedMinutesToday / dailyGoal.targetMinutes) * 100)}%` }}
            />
          </div>
        </div>

        {/* BENTO ITEM 3: Smart Spaced Revision Alert (Span 4) */}
        <div className="md:col-span-4 p-5 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-cyan-400 flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>SMART REVISION</span>
            </span>

            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-bold">
              {dueRevisions.length} dars kutmoqda
            </span>
          </div>

          <div>
            <h4 className="text-sm font-bold text-foreground">Oraliq Takrorlash</h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              {dueRevisions.length > 0
                ? `${dueRevisions[0]?.title} mavzusi bugun mustahkamlanishi kerak.`
                : 'Bugungi barcha takrorlashlar muvaffaqiyatli topshirildi.'}
            </p>
          </div>

          <Link
            to="/progress"
            className="flex items-center justify-between p-2.5 rounded-xl bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground transition-colors"
          >
            <span>Takrorlash Paneliga O'tish</span>
            <ChevronRight className="w-4 h-4 text-cyan-400" />
          </Link>
        </div>

        {/* BENTO ITEM 4: Weakness Detector & Gap Analyzer (Span 4) */}
        <div className="md:col-span-4 p-5 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-amber-500 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>WEAKNESS DETECTOR</span>
            </span>

            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 font-bold">
              {weaknesses.length} ta mavzu
            </span>
          </div>

          <div>
            <h4 className="text-sm font-bold text-foreground">Zaif Mavzular Tahlili</h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              {weaknesses.length > 0
                ? `${weaknesses[0]?.topicName} mavzusi bo'yicha qayta mashq tavsiya etiladi.`
                : 'Hozirda aniqlangan bo\'shliqlar yo\'q. Zo\'r natija!'}
            </p>
          </div>

          <Link
            to="/progress"
            className="flex items-center justify-between p-2.5 rounded-xl bg-muted/40 hover:bg-muted text-xs font-semibold text-foreground transition-colors"
          >
            <span>Mashqlarni Bajarish</span>
            <ChevronRight className="w-4 h-4 text-amber-400" />
          </Link>
        </div>

        {/* BENTO ITEM 5: Quick Launch Station (Span 4) */}
        <div className="md:col-span-4 p-5 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-purple-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              <span>QUICK TOOLS</span>
            </span>

            <span className="text-[10px] font-mono text-muted-foreground">
              Monaco • WebGL
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/playground"
              className="p-2.5 rounded-xl bg-muted/30 hover:bg-muted border border-border text-xs font-semibold text-foreground flex items-center gap-2 transition-colors"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>VS Code IDE</span>
            </Link>

            <Link
              to="/lab"
              className="p-2.5 rounded-xl bg-muted/30 hover:bg-muted border border-border text-xs font-semibold text-foreground flex items-center gap-2 transition-colors"
            >
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>3D WebGL Lab</span>
            </Link>

            <Link
              to="/tracks/frontend"
              className="p-2.5 rounded-xl bg-muted/30 hover:bg-muted border border-border text-xs font-semibold text-foreground flex items-center gap-2 transition-colors"
            >
              <GitBranch className="w-4 h-4 text-purple-400" />
              <span>Bilim Daraxti</span>
            </Link>

            <Link
              to="/mentor"
              className="p-2.5 rounded-xl bg-muted/30 hover:bg-muted border border-border text-xs font-semibold text-foreground flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>AI Ustoz</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
