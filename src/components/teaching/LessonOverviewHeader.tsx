import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Clock, 
  Award, 
  Bookmark, 
  BookmarkCheck, 
  Bot, 
  CheckCircle2, 
  Circle, 
  Sparkles, 
  Target, 
  Share2,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { Lesson, Track } from '../../types';

export interface LessonStep {
  id: number;
  key: 'overview' | 'theory' | 'code' | 'playground' | 'quiz' | 'classwork' | 'homework' | 'complete';
  title: string;
  shortTitle: string;
}

export const LESSON_STEPS: LessonStep[] = [
  { id: 1, key: 'overview', title: "1. Mavzu va Maqsadlar", shortTitle: "Mavzu" },
  { id: 2, key: 'theory', title: "2. Chuqur Nazariya", shortTitle: "Nazariya" },
  { id: 3, key: 'code', title: "3. Kod Tahlili (Qatorma-Qator)", shortTitle: "Kod Tahlili" },
  { id: 4, key: 'playground', title: "4. Interaktiv Amaliyot", shortTitle: "Amaliyot" },
  { id: 5, key: 'quiz', title: "5. Bilimni Tekshirish", shortTitle: "Test" },
  { id: 6, key: 'classwork', title: "6. Sinf Ishi (5 Mashq)", shortTitle: "Sinf Ishi" },
  { id: 7, key: 'homework', title: "7. Uyga Vazifa (5 Topshiriq)", shortTitle: "Uy Vazifasi" },
  { id: 8, key: 'complete', title: "8. Darsni Yakunlash", shortTitle: "Yakunlash" },
];

interface LessonOverviewHeaderProps {
  lesson: Lesson;
  track?: Track;
  currentStep: number; // 1 to 8
  onSelectStep: (stepNumber: number) => void;
  isCompleted: boolean;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onOpenAIMentor: () => void;
  passedClassworkCount: number;
  totalClassworkCount: number;
  quizScore?: number;
}

export const LessonOverviewHeader: React.FC<LessonOverviewHeaderProps> = ({
  lesson,
  track,
  currentStep,
  onSelectStep,
  isCompleted,
  isBookmarked,
  onToggleBookmark,
  onOpenAIMentor,
  passedClassworkCount,
  totalClassworkCount,
  quizScore
}) => {
  const objectives = lesson.learningObjectives || [
    `${lesson.title} mavzusining nazariy va konseptual mohiyatini to'liq anglash.`,
    "Namuna kodni qatorma-qator va har bir token darajasida tahlil qilib chiqish.",
    "5 ta amaliy sinf ishi mashqlarini mustaqil bajarib, avtomatlashtirilgan testdan o'tkazish.",
    "Mustaqil va real loyihaga asoslangan 5 ta uy vazifasini topshirish."
  ];

  // Calculate completion percentage across 8 steps
  const progressPercent = Math.min(100, Math.round(((currentStep - 1) / (LESSON_STEPS.length - 1)) * 100));

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-muted-foreground font-mono flex-wrap">
          <Link to="/courses" className="hover:text-foreground transition-colors">
            Kurslar
          </Link>
          <ChevronRight className="w-3 h-3 text-muted-foreground/60" />
          {track ? (
            <Link to={`/tracks/${track.id}`} className="hover:text-foreground transition-colors">
              {track.uzName}
            </Link>
          ) : (
            <span>Frontend</span>
          )}
          <ChevronRight className="w-3 h-3 text-muted-foreground/60" />
          <span className="text-foreground font-semibold truncate max-w-xs">
            {lesson.moduleName || "Asosiy Modul"}
          </span>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2">
          {/* AI Mentor Trigger */}
          <button
            onClick={onOpenAIMentor}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-semibold text-xs transition-colors"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Ustozdan So'rash</span>
          </button>

          {/* Bookmark Toggle */}
          <button
            onClick={onToggleBookmark}
            className={`p-2 rounded-xl border transition-colors ${
              isBookmarked
                ? 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-muted'
            }`}
            title={isBookmarked ? "Saqlanganlardan o'chirish" : "Saqlab qo'yish"}
          >
            {isBookmarked ? <BookmarkCheck className="w-4 h-4 fill-current" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Title & Metadata Card */}
      <div className="p-6 sm:p-7 rounded-2xl bg-card border border-border shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/20">
            {lesson.level} Daraja
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-muted text-muted-foreground border border-border">
            <Clock className="w-3.5 h-3.5" />
            <span>{lesson.durationMinutes} daqiqa</span>
          </span>
          {isCompleted && (
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Dars Yakunlangan (+100 XP)</span>
            </span>
          )}
        </div>

        <h1 className="text-xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight">
          {lesson.title}
        </h1>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-4xl">
          {lesson.summary}
        </p>

        {/* Darsning Maqsadlari (Learning Objectives) */}
        <div className="pt-2 border-t border-border">
          <div className="p-4 rounded-xl bg-muted/30 border border-border/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-foreground uppercase tracking-wider font-mono">
              <Target className="w-4 h-4 text-primary" />
              <span>Darsning Ta'lim Maqsadlari:</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
              {objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center font-mono text-[10px] font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 8-Step Navigation Stepper */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-muted-foreground px-1">
          <span className="font-bold text-foreground">
            DARSNI O'RGANISH TARTIBI ({currentStep} / {LESSON_STEPS.length}):
          </span>
          <span>{LESSON_STEPS[currentStep - 1]?.title}</span>
        </div>

        {/* Stepper Buttons Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
          {LESSON_STEPS.map((step) => {
            const isCurrent = currentStep === step.id;
            const isPast = currentStep > step.id;

            return (
              <button
                key={step.id}
                onClick={() => onSelectStep(step.id)}
                className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-1.5 ${
                  isCurrent
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm font-semibold'
                    : isPast
                    ? 'bg-muted/70 text-foreground border-border hover:bg-muted'
                    : 'bg-card text-muted-foreground border-border hover:text-foreground hover:bg-muted/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono ${isCurrent ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    #{step.id}
                  </span>
                  {isPast ? (
                    <CheckCircle2 className={`w-3.5 h-3.5 ${isCurrent ? 'text-primary-foreground' : 'text-emerald-500'}`} />
                  ) : (
                    <Circle className={`w-3.5 h-3.5 opacity-40`} />
                  )}
                </div>

                <div className="truncate text-xs font-bold leading-tight">
                  {step.shortTitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
