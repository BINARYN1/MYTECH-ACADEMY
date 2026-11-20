import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  Circle, 
  Award, 
  Sparkles, 
  ArrowRight, 
  Check, 
  AlertCircle,
  FileCheck2,
  Trophy,
  RotateCcw
} from 'lucide-react';
import { Lesson } from '../../types';
import { useProgress } from '../../context/ProgressContext';

interface LessonCompletionCardProps {
  lesson: Lesson;
  nextLessonId?: string | null;
  quizScore?: number;
  passedClassworkCount: number;
  totalClassworkCount: number;
  homeworkCompletedCount: number;
  totalHomeworkCount: number;
}

export const LessonCompletionCard: React.FC<LessonCompletionCardProps> = ({
  lesson,
  nextLessonId,
  quizScore = 0,
  passedClassworkCount,
  totalClassworkCount,
  homeworkCompletedCount,
  totalHomeworkCount
}) => {
  const { markLessonComplete, isLessonCompleted, progress } = useProgress();

  const isCompleted = isLessonCompleted(lesson.id);

  // Criteria checks
  const quizPassed = quizScore >= 80;
  const classworkPassed = totalClassworkCount > 0 ? passedClassworkCount >= totalClassworkCount : true;
  const homeworkPassed = totalHomeworkCount > 0 ? homeworkCompletedCount >= 1 : true;

  const canOfficiallyComplete = quizPassed && classworkPassed;

  const handleCompleteLesson = () => {
    if (!canOfficiallyComplete) return;
    markLessonComplete(lesson.id, 100);
  };

  return (
    <div className="space-y-6">
      {/* Celebration Header */}
      <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-sm text-center max-w-3xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-md">
          {isCompleted ? (
            <Trophy className="w-8 h-8 text-amber-500 animate-bounce" />
          ) : (
            <Award className="w-8 h-8 text-primary" />
          )}
        </div>

        <div className="space-y-1">
          <span className="text-xs font-mono font-bold text-primary uppercase tracking-wider">
            8-BOSQICH: DARSNI RASMIY YAKUNLASH
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {isCompleted ? "Tabriklaymiz! Dars To'liq Yakunlandi 🎉" : "Dars Yakunlash Audit Mezonlari"}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
            MYTECH ACADEMY tizimida dars shunchaki ko'rish bilan yakunlanmaydi. Talaba barcha bosqichlarni to'laqonli bajargan bo'lishi shart.
          </p>
        </div>

        {/* Criteria Checklist */}
        <div className="p-4 sm:p-5 rounded-xl bg-muted/30 border border-border text-left space-y-3">
          <div className="text-xs font-bold text-foreground font-mono uppercase tracking-wider">
            Yakunlash Shartlari Holati:
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm">
            {/* Condition 1: Theory & Code */}
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-background border border-border">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-foreground">Nazariya va Kod Tahlili O'rganildi</span>
              </div>
              <span className="text-xs font-mono text-emerald-500 font-bold">Bajarildi</span>
            </div>

            {/* Condition 2: Quiz */}
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-background border border-border">
              <div className="flex items-center gap-2.5">
                {quizPassed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-muted-foreground shrink-0" />
                )}
                <span className="text-foreground">
                  Bilimni tekshirish testi (Kamida 80% to'g'ri javob)
                </span>
              </div>
              <span className={`text-xs font-mono font-bold ${quizPassed ? 'text-emerald-500' : 'text-amber-500'}`}>
                {quizScore}% {quizPassed ? "(O'tdi)" : "(80% talab etiladi)"}
              </span>
            </div>

            {/* Condition 3: Classwork */}
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-background border border-border">
              <div className="flex items-center gap-2.5">
                {classworkPassed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-muted-foreground shrink-0" />
                )}
                <span className="text-foreground">
                  Sinf ishi mashqlari to'liq yechildi
                </span>
              </div>
              <span className={`text-xs font-mono font-bold ${classworkPassed ? 'text-emerald-500' : 'text-amber-500'}`}>
                {passedClassworkCount} / {totalClassworkCount} Bajarildi
              </span>
            </div>

            {/* Condition 4: Homework */}
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-background border border-border">
              <div className="flex items-center gap-2.5">
                {homeworkPassed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-muted-foreground shrink-0" />
                )}
                <span className="text-foreground">
                  Mustaqil uy vazifasi topshirildi va ko'rib chiqildi
                </span>
              </div>
              <span className={`text-xs font-mono font-bold ${homeworkPassed ? 'text-emerald-500' : 'text-muted-foreground'}`}>
                {homeworkCompletedCount} / {totalHomeworkCount} Qabul qilingan
              </span>
            </div>
          </div>
        </div>

        {/* DARS XULOSASI VA YAKUNI (Requirement #7) */}
        <div className="p-4 sm:p-5 rounded-xl bg-card border border-border text-left space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary">
            <Sparkles className="w-4 h-4" />
            <span>BUGUN NIMALARNI O'RGANDIM? (DARS YAKUNI)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {/* 1. What learned */}
            <div className="p-3.5 rounded-lg bg-muted/40 border border-border space-y-1.5">
              <span className="font-bold text-foreground font-mono">1. Egallangan Bilimlar:</span>
              <ul className="space-y-1 text-muted-foreground">
                {lesson.conclusion?.whatLearnedToday ? (
                  lesson.conclusion.whatLearnedToday.map((item, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-primary">•</span>
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <>
                    <li>• {lesson.title} mavzusi asoslari</li>
                    <li>• Kod tuzilmasi va sintaksis qoidalari</li>
                  </>
                )}
              </ul>
            </div>

            {/* 2. Functions mastered */}
            <div className="p-3.5 rounded-lg bg-muted/40 border border-border space-y-1.5">
              <span className="font-bold text-emerald-500 font-mono">2. O'rganilgan Funksiyalar:</span>
              <div className="flex flex-wrap gap-1 pt-1">
                {lesson.conclusion?.functionsMastered ? (
                  lesson.conclusion.functionsMastered.map((func, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-muted text-emerald-500 font-mono text-[11px] font-bold border border-border">
                      {func}
                    </span>
                  ))
                ) : (
                  <span className="text-muted-foreground text-xs">Asosiy sintaksis va operatorlar</span>
                )}
              </div>
            </div>

            {/* 3. Next lesson preview */}
            <div className="p-3.5 rounded-lg bg-muted/40 border border-border space-y-1.5">
              <span className="font-bold text-amber-500 font-mono">3. Keyingi Darsda:</span>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {lesson.conclusion?.nextLessonPreview || 'Navbatdagi darsda yangi mavzuni amaliy loyihalar bilan o\'rganishni davom ettiramiz.'}
              </p>
            </div>
          </div>
        </div>

        {/* Completion CTA Action */}
        <div className="pt-2">
          {!isCompleted ? (
            <button
              onClick={handleCompleteLesson}
              disabled={!canOfficiallyComplete}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm shadow-lg shadow-primary/25 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Award className="w-4 h-4" />
              <span>Darsni Rasman Yakunlash (+100 XP)</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-bold font-mono">
              <Check className="w-4 h-4" />
              <span>Dars to'liq yakunlangan va XP balansingizga qo'shilgan</span>
            </div>
          )}

          {!canOfficiallyComplete && (
            <p className="text-[11px] text-muted-foreground mt-2">
              ⚠️ Darsni yakunlash uchun testdan kamida 80% to'plang va sinf ishining barcha topshiriqlarini bajaring.
            </p>
          )}
        </div>

        {/* Next Lesson Link */}
        {nextLessonId && (
          <div className="pt-4 border-t border-border flex items-center justify-center">
            <Link
              to={`/lesson/${nextLessonId}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-bold text-xs border border-border transition-all"
            >
              <span>Keyingi Darsga O'tish</span>
              <ArrowRight className="w-4 h-4 text-primary" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
