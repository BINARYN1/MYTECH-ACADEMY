import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, 
  Code2, 
  BookOpenCheck, 
  Compass, 
  CheckCircle2, 
  Clock, 
  Flame, 
  Award, 
  TrendingUp, 
  Target, 
  Bot, 
  ChevronRight, 
  FolderGit2, 
  Terminal, 
  ArrowRight,
  ShieldCheck,
  Brain,
  Layers,
  Sparkles,
  Cpu,
  RotateCcw,
  AlertTriangle,
  GitBranch,
  Zap,
  Box,
  Globe
} from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { useProgress } from '../context/ProgressContext';
import { useAuth } from '../context/AuthContext';
import { useRPG } from '../context/RPGContext';
import { getDueRevisions } from '../services/spacedRepetitionService';
import { AdaptiveRecommendationService } from '../services/adaptiveRecommendationService';
import { AIAssistantModal } from '../components/ai/AIAssistantModal';
import { 
  Button, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  Badge, 
  ProgressBar, 
  StatCard, 
  EmptyState 
} from '../components/ui';

export const HomePage: React.FC = () => {
  const { progress, dailyGoal, isLessonCompleted } = useProgress();
  const { user } = useAuth();
  const { userLevel, quests } = useRPG();
  const [aiModalOpen, setAiModalOpen] = useState(false);

  // Compute Adaptive Learning Recommendation Profile
  const adaptiveProfile = useMemo(() => AdaptiveRecommendationService.analyzeAndRecommend(progress), [progress]);

  // 1. Flatten all available lessons across all tracks to calculate authentic totals
  const allCurriculumLessons = useMemo(() => {
    const list: Array<{
      lesson: any;
      track: typeof TRACKS[0];
      level: string;
      moduleTitle: string;
    }> = [];

    TRACKS.forEach(track => {
      Object.entries(track.levels).forEach(([lvl, modules]) => {
        modules.forEach(mod => {
          mod.lessons.forEach(l => {
            list.push({
              lesson: l,
              track,
              level: lvl,
              moduleTitle: mod.title
            });
          });
        });
      });
    });
    return list;
  }, []);

  const totalCurriculumLessons = allCurriculumLessons.length;
  const completedLessonsCount = progress.completedLessons.length;
  const overallProgressPercent = totalCurriculumLessons > 0
    ? Math.min(100, Math.round((completedLessonsCount / totalCurriculumLessons) * 100))
    : 0;

  // 2. Identify the prominent "Continue Learning" target based on actual progress
  const currentLearningTarget = useMemo(() => {
    // Check user's preferred track first
    const preferredTrackId = progress.enrolledTracks?.[0] || 'frontend';
    const preferredLessons = allCurriculumLessons.filter(i => i.track.id === preferredTrackId);
    
    // Find first uncompleted in preferred track
    const nextInPreferred = preferredLessons.find(
      item => !progress.completedLessons.includes(item.lesson.id)
    );

    if (nextInPreferred) {
      return {
        lesson: nextInPreferred.lesson,
        track: nextInPreferred.track,
        level: nextInPreferred.level,
        moduleTitle: nextInPreferred.moduleTitle,
        isStarted: completedLessonsCount > 0
      };
    }

    // Otherwise find first uncompleted anywhere
    const nextUnfinished = allCurriculumLessons.find(
      item => !progress.completedLessons.includes(item.lesson.id)
    );

    if (nextUnfinished) {
      return {
        lesson: nextUnfinished.lesson,
        track: nextUnfinished.track,
        level: nextUnfinished.level,
        moduleTitle: nextUnfinished.moduleTitle,
        isStarted: completedLessonsCount > 0
      };
    }

    // Fallback if all finished or initial state
    const firstItem = allCurriculumLessons[0];
    return {
      lesson: firstItem.lesson,
      track: firstItem.track,
      level: firstItem.level,
      moduleTitle: firstItem.moduleTitle,
      isStarted: false
    };
  }, [allCurriculumLessons, progress.completedLessons, completedLessonsCount, progress.enrolledTracks]);

  // 3. Active Learning Tracks with REAL progress calculations
  const enrolledTrackIds = progress.enrolledTracks && progress.enrolledTracks.length > 0
    ? progress.enrolledTracks
    : ['frontend', 'backend', 'python', 'ai-ml'];

  const activeTracksData = useMemo(() => {
    return TRACKS.filter(t => enrolledTrackIds.includes(t.id)).map(track => {
      const trackLessons: any[] = [];
      Object.values(track.levels).forEach(modules => {
        modules.forEach(mod => {
          mod.lessons.forEach(l => trackLessons.push(l));
        });
      });

      const trackTotal = trackLessons.length;
      const trackCompleted = trackLessons.filter(l => progress.completedLessons.includes(l.id)).length;
      const percent = trackTotal > 0 ? Math.round((trackCompleted / trackTotal) * 100) : 0;

      return {
        track,
        total: trackTotal,
        completed: trackCompleted,
        percent
      };
    });
  }, [enrolledTrackIds, progress.completedLessons]);

  // 4. Daily Goal calculations
  const targetMinutes = dailyGoal.targetMinutes || 30;
  const completedMinutes = dailyGoal.completedMinutesToday || 0;
  const goalPercent = Math.min(100, Math.round((completedMinutes / targetMinutes) * 100));

  // 5. Spaced repetition and weak points
  const dueRevisions = useMemo(() => getDueRevisions(progress), [progress]);
  const detectedWeaknesses = progress.detectedWeaknesses || [];

  // 6. Derive REAL activity feed dynamically from actual user actions
  const realActivities = useMemo(() => {
    const list: Array<{
      id: string;
      title: string;
      detail: string;
      date: string;
      icon: any;
      type: 'lesson' | 'project' | 'quiz' | 'exam';
    }> = [];

    // From completed lessons
    progress.completedLessons.forEach((lessonId, idx) => {
      const found = allCurriculumLessons.find(c => c.lesson.id === lessonId);
      if (found) {
        list.push({
          id: `lesson-${lessonId}-${idx}`,
          title: 'Dars yakunlandi',
          detail: `${found.track.uzName}: "${found.lesson.title}"`,
          date: progress.lastStudyDate || 'Bugun',
          icon: CheckCircle2,
          type: 'lesson'
        });
      }
    });

    // From saved projects
    (progress.savedProjects || []).forEach(proj => {
      list.push({
        id: proj.id,
        title: 'Loyiha saqlandi',
        detail: `"${proj.title}" (${proj.language.toUpperCase()})`,
        date: proj.createdAt ? new Date(proj.createdAt).toLocaleDateString() : 'Yaqinda',
        icon: FolderGit2,
        type: 'project'
      });
    });

    // From module exams
    if (progress.moduleExamResults) {
      Object.entries(progress.moduleExamResults).forEach(([examId, submission]) => {
        list.push({
          id: examId,
          title: 'Modul imtihoni',
          detail: `Natija: ${submission.score}% ${submission.passed ? '(Muvaffaqiyatli)' : '(Qayta topshirish)'}`,
          date: submission.completedAt ? new Date(submission.completedAt).toLocaleDateString() : 'Yaqinda',
          icon: Award,
          type: 'exam'
        });
      });
    }

    return list.slice(0, 5);
  }, [progress, allCurriculumLessons]);

  // 7. Recommended next lessons across active tracks
  const recommendedNextLessons = useMemo(() => {
    const results: Array<{
      lesson: any;
      track: typeof TRACKS[0];
      level: string;
    }> = [];

    activeTracksData.forEach(({ track }) => {
      for (const [lvl, modules] of Object.entries(track.levels)) {
        for (const mod of modules) {
          const uncompleted = mod.lessons.find(l => !progress.completedLessons.includes(l.id));
          if (uncompleted) {
            results.push({ lesson: uncompleted, track, level: lvl });
            return;
          }
        }
      }
    });

    return results.slice(0, 3);
  }, [activeTracksData, progress.completedLessons]);

  return (
    <div className="space-y-6 pb-12">
      {/* 1. PERSONALIZED WELCOME & STATUS COCKPIT */}
      <div className="p-6 sm:p-7 rounded-xl bg-card border border-border flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>MYTECH ACADEMY</span>
            <span className="text-muted-foreground">•</span>
            <span>FUTURISTIC UNIVERSE</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Xush kelibsiz, {user?.name || "Bo'lajak Muhandis"}
          </h1>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Haqiqiy IT loyihalari, 3D laboratoriyalar, interaktiv sinf ishlari va sun'iy intellekt murabbiyi bilan professional mahoratingizni rivojlantiring.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <Zap className="w-3.5 h-3.5 text-success" />
              <span>Daraja {userLevel || 1}</span>
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>{progress.dailyStreak} kunlik ketma-ketlik</span>
            </span>
            <span>•</span>
            <span className="text-success font-semibold">
              {progress.xp.toLocaleString()} XP
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start md:self-auto">
          <Link to="/world">
            <Button variant="outline" size="md" icon={<Globe className="w-3.5 h-3.5 text-[#8AB4FF]" />}>
              3D Virtual Dunyo
            </Button>
          </Link>
          <Link to={`/lesson/${currentLearningTarget.lesson.id}`}>
            <Button variant="primary" size="md" icon={<Play className="w-3.5 h-3.5 fill-current" />}>
              Darsni Davom Ettirish
            </Button>
          </Link>
          <Link to="/playground">
            <Button variant="outline" size="md" icon={<Code2 className="w-3.5 h-3.5" />}>
              VS Code Studio
            </Button>
          </Link>
        </div>
      </div>

      {/* ADAPTIVE LEARNING INTELLIGENCE COCKPIT */}
      <Card className="p-5 bg-[#111A29] border-[#253148] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8AB4FF]">
                  AI ADAPTIV O'QUV TAVSIYASI
                </span>
                <Badge variant="cyan" size="sm">
                  {adaptiveProfile.currentFocusUz}
                </Badge>
              </div>
              <p className="text-xs text-[#9AA8BD] mt-0.5">
                Bilim darajangiz va amaliyot natijalaringiz asosida shakllantirilgan tavsiya.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#9AA8BD]">Akademik Tayyorgarlik:</span>
            <span className="text-xs font-mono font-bold text-[#C7F36B]">{adaptiveProfile.masteryPercentage}%</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant={adaptiveProfile.primaryRecommendation.priority === 'high' ? 'warning' : 'primary'} size="sm">
                ASOSIY VAZIFA
              </Badge>
              <span className="text-sm font-bold text-[#F3F6FC]">
                {adaptiveProfile.primaryRecommendation.titleUz}
              </span>
              <span className="text-xs font-mono text-[#C7F36B] font-semibold">
                +{adaptiveProfile.primaryRecommendation.xpReward} XP
              </span>
            </div>
            <p className="text-xs text-[#9AA8BD]">
              {adaptiveProfile.primaryRecommendation.descriptionUz}
            </p>
            <span className="text-[11px] font-mono text-[#8AB4FF] block">
              💡 {adaptiveProfile.primaryRecommendation.reasonUz} ({adaptiveProfile.primaryRecommendation.estimatedMinutes} daqiqa)
            </span>
          </div>

          <Link to={adaptiveProfile.primaryRecommendation.actionUrl} className="shrink-0">
            <Button variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />}>
              {adaptiveProfile.primaryRecommendation.actionLabelUz}
            </Button>
          </Link>
        </div>
      </Card>

      {/* 2. CONTINUE LEARNING — THE MOST PROMINENT HERO SECTION */}
      <Card className="p-6 border-primary/30 relative overflow-hidden bg-card">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3.5 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="cyan" size="sm">
                CONTINUE LEARNING
              </Badge>
              <span className="text-xs font-mono text-foreground font-semibold">
                {currentLearningTarget.track.uzName}
              </span>
              <span className="text-muted-foreground text-xs">•</span>
              <span className="text-xs font-mono text-muted-foreground">
                {currentLearningTarget.level}
              </span>
              <span className="text-muted-foreground text-xs">•</span>
              <span className="text-xs font-mono text-muted-foreground">
                {currentLearningTarget.moduleTitle}
              </span>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
                {currentLearningTarget.lesson.title}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                {currentLearningTarget.lesson.summary || 
                  'Chuqur nazariya, qatorma-qator kod tahlili, 6 ta interaktiv sinf mashqi va 5 ta amaliy uy vazifasi.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground pt-1">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                <span>{currentLearningTarget.lesson.durationMinutes || 25} daqiqa</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-success font-semibold">
                <Award className="w-3.5 h-3.5 text-success" />
                <span>+50 XP mukofot</span>
              </span>
              <span>•</span>
              <span className="text-muted-foreground">
                Status: {currentLearningTarget.isStarted ? "Jarayonda" : "Yangi dars"}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4 shrink-0">
            <div className="text-left lg:text-right font-mono">
              <span className="text-[11px] text-muted-foreground block">Akademik o'zlashtirish:</span>
              <span className="text-sm font-bold text-foreground">
                {completedLessonsCount} / {totalCurriculumLessons} dars ({overallProgressPercent}%)
              </span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Link to={`/tracks/${currentLearningTarget.track.id}`} className="w-full sm:w-auto">
                <Button variant="outline" size="md">
                  Syllabus
                </Button>
              </Link>
              <Link to={`/lesson/${currentLearningTarget.lesson.id}`} className="w-full sm:w-auto">
                <Button variant="primary" size="md" icon={<Play className="w-4 h-4 fill-current" />}>
                  Darsga Kirish
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>

      {/* 3. CURRENT LEARNING PROGRESS METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Umumiy O'zlashtirish"
          value={`${overallProgressPercent}%`}
          subtitle={`${completedLessonsCount} / ${totalCurriculumLessons} dars yakunlangan`}
          icon={TrendingUp}
          trend={{ value: `${completedLessonsCount} ta dars o'rganildi`, isPositive: true }}
        />
        <StatCard
          title="Kunlik Maqsad"
          value={`${completedMinutes} m`}
          subtitle={`Reja: ${targetMinutes} daqiqa (${goalPercent}%)`}
          icon={Target}
          trend={{ value: goalPercent >= 100 ? "Bugungi norma bajarildi!" : `${Math.max(1, targetMinutes - completedMinutes)} daqiqa qoldi` }}
        />
        <StatCard
          title="O'quv Ketma-Ketligi"
          value={`${progress.dailyStreak} kun`}
          subtitle="Doimiy o'rganish faol"
          icon={Flame}
          trend={{ value: "Streak xavfsiz holatda", isPositive: true }}
        />
        <StatCard
          title="Yig'ilgan Tajriba (XP)"
          value={`${progress.xp.toLocaleString()}`}
          subtitle={`${progress.savedProjects?.length || 0} ta saqlangan loyiha`}
          icon={Award}
          trend={{ value: "Muhandislik darajasi " + (userLevel || 1), isPositive: true }}
        />
      </div>

      {/* 4. UNIVERSE SHORTCUTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <Link
          to="/mentor"
          className="p-4 rounded-xl bg-card border border-border hover:border-[#B9A2FF]/50 transition-all flex items-start gap-3.5 group"
        >
          <div className="w-10 h-10 rounded-lg bg-[#B9A2FF]/10 text-[#B9A2FF] flex items-center justify-center shrink-0">
            <Brain className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-mono font-bold text-[#B9A2FF] uppercase">AI Mentor</div>
            <div className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-[#B9A2FF] transition-colors truncate">
              Shaxsiy AI Ustoz
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
              5 ta pedagogik rejim va kod tahlili
            </p>
          </div>
        </Link>

        <Link
          to="/lab"
          className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all flex items-start gap-3.5 group"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Box className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-mono font-bold text-primary uppercase">3D Lab</div>
            <div className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
              Texnologiya Showroom
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
              7 ta interaktiv WebGL simulyatsiyasi
            </p>
          </div>
        </Link>

        <Link
          to="/playground"
          className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all flex items-start gap-3.5 group"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Terminal className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-mono font-bold text-primary uppercase">Playground</div>
            <div className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
              VS Code Studio
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
              Multi-til kompilyator & WASM terminal
            </p>
          </div>
        </Link>

        <Link
          to="/project-lab"
          className="p-4 rounded-xl bg-card border border-border hover:border-success/50 transition-all flex items-start gap-3.5 group"
        >
          <div className="w-10 h-10 rounded-lg bg-success/10 text-success flex items-center justify-center shrink-0">
            <FolderGit2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-mono font-bold text-success uppercase">Projects</div>
            <div className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-success transition-colors truncate">
              Loyiha Laboratoriyasi
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
              Portfoliobop haqiqiy amaliy loyihalar
            </p>
          </div>
        </Link>
      </div>

      {/* 5. MAIN TWO-COLUMN WORKSPACE: 8 COLS & 4 COLS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): Learning Paths, Spaced Revision, Recommended Lessons */}
        <div className="lg:col-span-8 space-y-6">
          {/* Active Learning Paths */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-foreground tracking-tight">
                  O'rganilayotgan IT Yo'nalishlari
                </h3>
                <p className="text-xs text-muted-foreground">
                  Tanlangan ixtisosliklar va ulardagi real dars o'zlashtirish ko'rsatkichlari
                </p>
              </div>
              <Link to="/tracks" className="text-xs font-mono text-primary hover:underline flex items-center gap-1">
                <span>Barcha yo'nalishlar (13)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {activeTracksData.map(({ track, total, completed, percent }) => (
                <Link
                  key={track.id}
                  to={`/tracks/${track.id}`}
                  className="p-4 rounded-xl bg-card border border-border hover:border-primary/40 transition-all flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-muted text-foreground border border-border">
                        {track.badge}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground font-semibold">
                        {percent}%
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {track.uzName}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {track.shortDesc}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border">
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                      <span>{completed} / {total} dars</span>
                      <span className="text-foreground group-hover:text-primary font-semibold flex items-center gap-1">
                        Kirish <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Spaced Repetition & Weakness Detector Dual Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="p-4 flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase text-primary flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>ORALIQ TAKRORLASH</span>
                </span>
                <Badge variant="cyan" size="sm">
                  {dueRevisions.length} ta dars
                </Badge>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm font-bold text-foreground">Spaced Repetition</h4>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {dueRevisions.length > 0
                    ? `${dueRevisions[0]?.title} mavzusi bugun oraliq takrorlashga yetib keldi.`
                    : 'Bugungi barcha oraliq takrorlashlar muvaffaqiyatli topshirildi.'}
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

            <Card className="p-4 flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase text-amber-500 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>BO'SHLIQLAR TAHLILI</span>
                </span>
                <Badge variant="warning" size="sm">
                  {detectedWeaknesses.length} ta mavzu
                </Badge>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm font-bold text-foreground">Zaif Nuqtalar</h4>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {detectedWeaknesses.length > 0
                    ? `${detectedWeaknesses[0]?.topicName} mavzusi bo'yicha qo'shimcha amaliyot tavsiya etiladi.`
                    : 'Aniqlangan bo\'shliqlar yo\'q. Barcha testlar va sinf ishlari a\'lo!'}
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
          </div>

          {/* Recommended Next Lessons */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-foreground tracking-tight">
                  Tavsiya Etilgan Keyingi Darslar
                </h3>
                <p className="text-xs text-muted-foreground">
                  O'quv rejangiz bo'yicha ketma-ket o'zlashtirilishi kerak bo'lgan bosqichlar
                </p>
              </div>
              <Link to="/courses" className="text-xs font-mono text-primary hover:underline flex items-center gap-1">
                <span>Kurslar katalogi</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-2.5">
              {recommendedNextLessons.map(({ lesson, track, level }) => (
                <Link
                  key={lesson.id}
                  to={`/lesson/${lesson.id}`}
                  className="p-3.5 rounded-xl bg-card border border-border hover:border-primary/40 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
                        <span className="text-primary font-semibold">{track.uzName}</span>
                        <span>•</span>
                        <span>{level}</span>
                        <span>•</span>
                        <span>{lesson.durationMinutes || 20}m</span>
                      </div>
                      <h5 className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                        {lesson.title}
                      </h5>
                    </div>
                  </div>

                  <Button variant="secondary" size="sm" className="shrink-0 group-hover:bg-primary group-hover:text-primary-foreground">
                    Boshlash
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Today's Plan, AI Mentor, Recent Real Activity */}
        <div className="lg:col-span-4 space-y-6">
          {/* Today's Learning Plan */}
          <Card className="p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                Bugungi O'quv Rejasi
              </span>
              <Target className="w-4 h-4 text-primary" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-muted-foreground">Kunlik maqsad:</span>
                <span className="font-bold text-foreground">
                  {completedMinutes} / {targetMinutes} daqiqa ({goalPercent}%)
                </span>
              </div>
              <ProgressBar value={completedMinutes} max={targetMinutes} color="primary" size="md" />
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {goalPercent >= 100
                ? "Ajoyib natija! Bugungi o'quv normangiz to'liq bajarildi. Streak xavfsiz holatda."
                : `Streak-ni yo'qotmaslik uchun bugun yana kamida ${Math.max(1, targetMinutes - completedMinutes)} daqiqa dars o'zlashtiring.`}
            </p>
          </Card>

          {/* AI Mentor Access Card */}
          <Card className="p-4 sm:p-5 space-y-3 border-[#B9A2FF]/30">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#B9A2FF]/10 text-[#B9A2FF] flex items-center justify-center font-bold">
                <Brain className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground">AI Shaxsiy Ustoz</h4>
                <span className="text-[10px] font-mono text-muted-foreground">5 ta pedagogik rejim</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Koddagi xatoliklar, arxitektura savollari yoki tushunarsiz mavzular bo'yicha sun'iy intellekt murabbiyidan darhol yo'l-yo'riq oling.
            </p>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAiModalOpen(true)}
                className="w-full text-xs"
              >
                Savol Berish
              </Button>
              <Link to="/mentor" className="w-full">
                <Button variant="secondary" size="sm" className="w-full text-xs">
                  To'liq Rejim
                </Button>
              </Link>
            </div>
          </Card>

          {/* Recent Real Activity (AUTHENTIC, NO FAKE DATA) */}
          <Card className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                Oxirgi O'quv Faoliyati
              </span>
              <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            </div>

            {realActivities.length > 0 ? (
              <div className="space-y-2.5">
                {realActivities.map(act => {
                  const Icon = act.icon;
                  return (
                    <div
                      key={act.id}
                      className="p-2.5 rounded-lg bg-muted/40 border border-border flex items-start gap-2.5 text-xs"
                    >
                      <div className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-foreground truncate">{act.title}</div>
                        <p className="text-[11px] text-muted-foreground truncate">{act.detail}</p>
                        <span className="text-[10px] font-mono text-muted-foreground block mt-0.5">
                          {act.date}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                icon={BookOpenCheck}
                title="Hali faoliyat mavjud emas"
                description="Siz hali dars yoki loyiha bajarmadingiz. Darsni boshlaganingizda bu yerda real harakatlaringiz qayd etiladi."
                actionLabel="Birinchi darsni boshlash"
                onAction={() => {
                  window.location.href = `/lesson/${currentLearningTarget.lesson.id}`;
                }}
              />
            )}
          </Card>
        </div>
      </div>

      <AIAssistantModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
      />
    </div>
  );
};
