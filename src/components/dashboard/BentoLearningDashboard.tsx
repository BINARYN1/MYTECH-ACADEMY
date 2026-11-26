import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, 
  Flame, 
  AlertTriangle, 
  RotateCcw, 
  ChevronRight, 
  Terminal, 
  Sparkles, 
  GitBranch,
  Cpu
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { TRACKS } from '../../data/tracksData';
import { getDueRevisions } from '../../services/spacedRepetitionService';
import { Card, Badge, Button, ProgressBar } from '../ui';

export const BentoLearningDashboard: React.FC = () => {
  const { progress, dailyGoal, isLessonCompleted } = useProgress();

  // Find last unfinished lesson in user's enrolled track
  const allTracks = TRACKS;
  const enrolledTrackId = progress.enrolledTracks?.[0] || 'frontend';
  const activeTrack = allTracks.find(t => t.id === enrolledTrackId) || allTracks[0];
  const allLessons = Object.values(activeTrack.levels).flatMap(mods => mods.flatMap(m => m.lessons));
  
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
        <Card className="md:col-span-7 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="cyan" size="sm">
                DAVOM ETTIRISH
              </Badge>
              <span className="text-xs text-muted-foreground font-mono">
                {activeTrack.uzName}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              {resumeLesson ? resumeLesson.title : 'HTML5 Asoslari'}
            </h3>

            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {resumeLesson ? resumeLesson.summary : 'Qatorma-qator kod tahlili, 6 ta sinf ishi va 5 ta amaliy uy vazifasi.'}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <ProgressBar
              value={completedLessonsCount}
              max={allLessons.length}
              label={`Umumiy kurs progressi: ${completedLessonsCount} / ${allLessons.length} dars`}
              showPercent
              color="primary"
              size="sm"
            />

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] font-mono text-muted-foreground">
                Taxminiy vaqt: {resumeLesson?.durationMinutes || 20} daqiqa
              </span>

              {resumeLesson && (
                <Link to={`/lesson/${resumeLesson.id}`}>
                  <Button variant="primary" size="sm" icon={<Play className="w-3.5 h-3.5 fill-current" />}>
                    Darsni Boshlash
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </Card>

        {/* BENTO ITEM 2: Daily Streak & Target (Span 5) */}
        <Card className="md:col-span-5 p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-500">
              <Flame className="w-4 h-4 fill-current" />
              <span>KUNLIK MAQSAD & STREAK</span>
            </div>

            <span className="text-xs font-mono font-semibold text-foreground px-2 py-0.5 rounded bg-muted">
              {progress.dailyStreak} kun
            </span>
          </div>

          <div className="flex items-center gap-4 my-auto">
            <div className="w-16 h-16 rounded-xl bg-amber-500/10 border border-amber-500/20 flex flex-col items-center justify-center shrink-0">
              <Flame className="w-7 h-7 text-amber-500 fill-current mb-0.5" />
              <span className="text-[10px] font-mono font-bold text-amber-500">
                {progress.dailyStreak} KUN
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-xs sm:text-sm font-semibold text-foreground">
                Bugungi O'quv Rejasi
              </div>
              <p className="text-xs text-muted-foreground">
                Nishon: <strong>{dailyGoal.completedMinutesToday} / {dailyGoal.targetMinutes} daqiqa</strong>
              </p>
              <p className="text-[11px] font-mono text-muted-foreground">
                Streakni saqlash uchun darslarni davom ettiring.
              </p>
            </div>
          </div>

          <ProgressBar
            value={dailyGoal.completedMinutesToday}
            max={dailyGoal.targetMinutes}
            color="amber"
            size="sm"
          />
        </Card>

        {/* BENTO ITEM 3: Smart Spaced Revision Alert (Span 4) */}
        <Card className="md:col-span-4 p-4 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-primary flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ORALIQ TAKRORLASH</span>
            </span>

            <Badge variant="cyan" size="sm">
              {dueRevisions.length} dars
            </Badge>
          </div>

          <div>
            <h4 className="text-xs sm:text-sm font-bold text-foreground">Spaced Repetition</h4>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
              {dueRevisions.length > 0
                ? `${dueRevisions[0]?.title} mavzusi bugun takrorlanishi kerak.`
                : 'Bugungi barcha takrorlashlar muvaffaqiyatli topshirildi.'}
            </p>
          </div>

          <Link
            to="/progress"
            className="flex items-center justify-between p-2 rounded-lg bg-muted/40 hover:bg-muted text-xs font-medium text-foreground transition-colors"
          >
            <span>Takrorlash Paneli</span>
            <ChevronRight className="w-3.5 h-3.5 text-primary" />
          </Link>
        </Card>

        {/* BENTO ITEM 4: Weakness Detector & Gap Analyzer (Span 4) */}
        <Card className="md:col-span-4 p-4 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-amber-500 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>BO'SHLIQLAR TAHLILI</span>
            </span>

            <Badge variant="warning" size="sm">
              {weaknesses.length} ta mavzu
            </Badge>
          </div>

          <div>
            <h4 className="text-xs sm:text-sm font-bold text-foreground">Zaif Nuqtalar</h4>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
              {weaknesses.length > 0
                ? `${weaknesses[0]?.topicName} mavzusi bo'yicha qayta mashq tavsiya etiladi.`
                : 'Aniqlangan bo\'shliqlar yo\'q. Zo\'r natija!'}
            </p>
          </div>

          <Link
            to="/progress"
            className="flex items-center justify-between p-2 rounded-lg bg-muted/40 hover:bg-muted text-xs font-medium text-foreground transition-colors"
          >
            <span>Mashqlarni Bajarish</span>
            <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
          </Link>
        </Card>

        {/* BENTO ITEM 5: Quick Launch Station (Span 4) */}
        <Card className="md:col-span-4 p-4 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-foreground flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-primary" />
              <span>QUICK TOOLS</span>
            </span>

            <span className="text-[10px] font-mono text-muted-foreground">
              Workspace
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/playground"
              className="p-2 rounded-lg bg-muted/40 hover:bg-muted border border-border text-xs font-medium text-foreground flex items-center gap-2 transition-colors"
            >
              <Terminal className="w-3.5 h-3.5 text-primary" />
              <span>VS Code IDE</span>
            </Link>

            <Link
              to="/lab"
              className="p-2 rounded-lg bg-muted/40 hover:bg-muted border border-border text-xs font-medium text-foreground flex items-center gap-2 transition-colors"
            >
              <Cpu className="w-3.5 h-3.5 text-emerald-500" />
              <span>3D Lab</span>
            </Link>

            <Link
              to="/skill-tree"
              className="p-2 rounded-lg bg-muted/40 hover:bg-muted border border-border text-xs font-medium text-foreground flex items-center gap-2 transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5 text-purple-500" />
              <span>Skill Tree</span>
            </Link>

            <Link
              to="/mentor"
              className="p-2 rounded-lg bg-muted/40 hover:bg-muted border border-border text-xs font-medium text-foreground flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>AI Ustoz</span>
            </Link>
          </div>
        </Card>

      </div>
    </div>
  );
};
