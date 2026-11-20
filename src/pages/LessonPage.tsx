import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight,
  CheckCircle2, 
  Circle, 
  Clock, 
  BookOpen, 
  Code, 
  HelpCircle, 
  Award, 
  ExternalLink, 
  Sparkles, 
  Bot, 
  Check, 
  AlertCircle,
  Copy,
  ChevronRight,
  ChevronDown,
  Play,
  RotateCcw,
  Bug,
  Lightbulb,
  FileText,
  Bookmark,
  Share2,
  Terminal,
  Cpu,
  Layers,
  Compass,
  Briefcase
} from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { Lesson, QuizQuestion } from '../types';
import { useProgress } from '../context/ProgressContext';
import { WebPlayground } from '../components/playground/WebPlayground';
import { PythonPlayground } from '../components/playground/PythonPlayground';
import { AIAssistantModal } from '../components/ai/AIAssistantModal';

// Deep Teaching System Components
import { InteractiveCodeExploder } from '../components/teaching/InteractiveCodeExploder';
import { ClassworkSection } from '../components/teaching/ClassworkSection';
import { HomeworkSection } from '../components/teaching/HomeworkSection';
import { LessonOverviewHeader, LESSON_STEPS } from '../components/teaching/LessonOverviewHeader';
import { LessonCompletionCard } from '../components/teaching/LessonCompletionCard';
import { TodayWeLearnCard } from '../components/teaching/TodayWeLearnCard';
import { TeachingBlocksViewer } from '../components/teaching/TeachingBlocksViewer';
import { CodeReviewModal } from '../components/teaching/CodeReviewModal';
import { VideoLessonPlayer } from '../components/video/VideoLessonPlayer';
import { ShieldCheck, Video, Layout, Volume2 } from 'lucide-react';
import { useComfortLearning } from '../context/ComfortLearningContext';
import { ComfortLearningToolbar } from '../components/comfort/ComfortLearningToolbar';
import { SmartPresentationModal } from '../components/comfort/SmartPresentationModal';

export const LessonPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { 
    isLessonCompleted, 
    markLessonComplete, 
    saveQuizScore, 
    progress,
    toggleBookmark,
    isBookmarked,
    getClassworkPassedCount,
    setLessonStep,
    getLessonStep
  } = useProgress();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: string]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [codeReviewOpen, setCodeReviewOpen] = useState(false);
  const [showAnalogy, setShowAnalogy] = useState(true);
  const [step1Mode, setStep1Mode] = useState<'overview' | 'video'>('overview');
  const [presentationOpen, setPresentationOpen] = useState(false);
  const [selectionPopup, setSelectionPopup] = useState<{ x: number; y: number; text: string } | null>(null);

  const {
    contentWidth,
    getTypographyStyles,
    speakText,
    isSpeaking
  } = useComfortLearning();

  // Highlight selection text-to-speech listener
  useEffect(() => {
    const handleMouseUp = () => {
      const selection = window.getSelection();
      const text = selection?.toString().trim();
      if (text && text.length > 3) {
        const range = selection?.getRangeAt(0);
        const rect = range?.getBoundingClientRect();
        if (rect) {
          setSelectionPopup({
            x: Math.max(20, rect.left + rect.width / 2 - 70),
            y: Math.max(10, rect.top - 45 + window.scrollY),
            text,
          });
        }
      } else {
        setSelectionPopup(null);
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, []);

  // Find lesson across all tracks and levels
  let foundLesson: Lesson | null = null;
  let foundTrack: any = null;
  let nextLessonId: string | null = null;

  for (const track of TRACKS) {
    for (const lvl of Object.keys(track.levels) as any[]) {
      const modules = track.levels[lvl as keyof typeof track.levels];
      for (const mod of modules) {
        for (let i = 0; i < mod.lessons.length; i++) {
          if (mod.lessons[i].id === lessonId) {
            foundLesson = mod.lessons[i];
            foundTrack = track;
            if (i + 1 < mod.lessons.length) {
              nextLessonId = mod.lessons[i + 1].id;
            }
            break;
          }
        }
        if (foundLesson) break;
      }
      if (foundLesson) break;
    }
    if (foundLesson) break;
  }

  // Restore saved step progress on mount
  useEffect(() => {
    if (lessonId) {
      const savedStep = getLessonStep(lessonId);
      if (savedStep && savedStep >= 1 && savedStep <= 8) {
        setCurrentStep(savedStep);
      }
    }
  }, [lessonId]);

  if (!foundLesson) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Dars topilmadi</h2>
        <p className="text-muted-foreground text-sm">
          So'ralgan identifikatorli dars bazada mavjud emas yoki nomi o'zgartirilgan bo'lishi mumkin.
        </p>
        <Link 
          to="/tracks" 
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Barcha yo'nalishlarga qaytish</span>
        </Link>
      </div>
    );
  }

  const isCompleted = isLessonCompleted(foundLesson.id);
  const bookmarked = isBookmarked(foundLesson.id);

  const handleStepChange = (step: number) => {
    setCurrentStep(step);
    setLessonStep(foundLesson!.id, step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizOptionSelect = (qId: string, optionIndex: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [qId]: optionIndex }));
  };

  const submitQuiz = () => {
    if (!foundLesson?.quiz) return;
    setQuizSubmitted(true);
    let correctCount = 0;
    foundLesson.quiz.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });
    const score = Math.round((correctCount / foundLesson.quiz.length) * 100);
    saveQuizScore(`quiz-${foundLesson.id}`, score, 40);
  };

  // Metrics
  const quizScore = progress.quizScores?.[`quiz-${foundLesson.id}`] || 0;
  const passedClassworkCount = getClassworkPassedCount(foundLesson.id);
  const classworkTasks = foundLesson.classworkTasks || [];
  const homeworkTasks = foundLesson.homeworkTasks || [];

  const homeworkCompletedCount = homeworkTasks.filter(
    t => progress.homeworkSubmissions?.[t.id]?.status === 'completed'
  ).length;

  const speechText = React.useMemo(() => {
    if (!foundLesson) return '';
    if (currentStep === 1) {
      return `${foundLesson.title}. ${foundLesson.summary}. ${foundLesson.conceptExplanation?.whatIsIt || ''} ${foundLesson.conceptExplanation?.whyNeeded || ''}`;
    }
    if (currentStep === 2) {
      return foundLesson.theoryMarkdown || foundLesson.summary;
    }
    if (currentStep === 3) {
      return (foundLesson.deepCodeAnalysis?.lines || []).map(l => `${l.code}: ${l.explanation}`).join('. ');
    }
    return foundLesson.summary;
  }, [foundLesson, currentStep]);

  const widthClass = {
    compact: 'max-w-3xl mx-auto',
    standard: 'max-w-5xl mx-auto',
    wide: 'max-w-7xl mx-auto',
    full: 'max-w-none',
  }[contentWidth] || 'max-w-5xl mx-auto';

  return (
    <div className="space-y-6 pb-16 relative">
      {/* Selection Floating TTS Button */}
      {selectionPopup && (
        <div
          style={{ position: 'absolute', top: `${selectionPopup.y}px`, left: `${selectionPopup.x}px` }}
          className="z-50 animate-in fade-in zoom-in-95 duration-150"
        >
          <button
            onClick={() => {
              speakText(selectionPopup.text);
              setSelectionPopup(null);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground font-mono text-xs font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Tinglash</span>
          </button>
        </div>
      )}

      {/* 1. Universal Top Header & 8-Step Navigation Stepper */}
      <LessonOverviewHeader
        lesson={foundLesson}
        track={foundTrack}
        currentStep={currentStep}
        onSelectStep={handleStepChange}
        isCompleted={isCompleted}
        isBookmarked={bookmarked}
        onToggleBookmark={() => toggleBookmark(foundLesson!.id)}
        onOpenAIMentor={() => setAiModalOpen(true)}
        passedClassworkCount={passedClassworkCount}
        totalClassworkCount={classworkTasks.length}
        quizScore={quizScore}
      />

      {/* 1.5. Comfort Learning & Accessibility Toolbar */}
      <ComfortLearningToolbar
        onOpenPresentation={() => setPresentationOpen(true)}
        textToRead={speechText}
      />

      {/* 2. Step Content Switcher (With Comfort Typography Styles & Dynamic Width) */}
      <div 
        className={`min-h-[500px] transition-all duration-200 ${widthClass}`}
        style={getTypographyStyles()}
      >
        {/* STEP 1: Overview & Learning Objectives */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* View Mode Switcher: Dars Maqsadi vs Video Ma'ruza */}
            <div className="flex items-center justify-between p-2 rounded-2xl bg-card border border-border">
              <div className="flex items-center gap-1.5 pl-2 text-xs font-mono text-muted-foreground">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>1-Bosqich Ko'rinishi:</span>
              </div>
              <div className="flex items-center gap-1 bg-muted p-1 rounded-xl text-xs font-mono">
                <button
                  onClick={() => setStep1Mode('overview')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                    step1Mode === 'overview' ? 'bg-card text-foreground font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Layout className="w-3.5 h-3.5" />
                  <span>Dars Maqsadi</span>
                </button>
                <button
                  onClick={() => setStep1Mode('video')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                    step1Mode === 'video' ? 'bg-card text-foreground font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Video className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Video Ma'ruza (HD)</span>
                </button>
              </div>
            </div>

            {step1Mode === 'video' ? (
              <VideoLessonPlayer
                lessonTitle={foundLesson.title}
                moduleName={foundLesson.moduleName || foundTrack?.uzName}
                chapters={[
                  { id: 'ch-1', title: `1. ${foundLesson.title} — Kirish va Tushuncha`, timeSeconds: 0, durationString: '00:00' },
                  { id: 'ch-2', title: '2. Sintaksis va Asosiy Qoidalar', timeSeconds: 60, durationString: '01:00' },
                  { id: 'ch-3', title: '3. Qatorma-Qator Kod Tahlili', timeSeconds: 180, durationString: '03:00' },
                  { id: 'ch-4', title: '4. Brauzer Natijasi va Xatolardan Saqlanish', timeSeconds: 320, durationString: '05:20' },
                  { id: 'ch-5', title: '5. Amaliy Sinf Ishi Topshiriqlari', timeSeconds: 480, durationString: '08:00' }
                ]}
                notes={foundLesson.todayWeLearn?.whatYouCanDoAtEnd || [
                  `${foundLesson.title} mavzusi bo'yicha toza kod yozish.`,
                  'Sintaktik xatolarni oldini olish.',
                  '6 ta sinf ishi mashqlarini testlardan o\'tkazish.'
                ]}
              />
            ) : (
              <>
                {/* Bugun nimalarni o'rganamiz? Card */}
                <TodayWeLearnCard
                  data={foundLesson.todayWeLearn}
                  fallbackTitle={foundLesson.title}
                  fallbackDuration={foundLesson.durationMinutes}
                />
              </>
            )}

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left Column: Concept Breakdown */}
              <div className="md:col-span-8 space-y-6">
                {foundLesson.conceptExplanation && (
                  <div className="rounded-2xl border border-border bg-card p-6 space-y-6 shadow-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                      <h3 className="text-base font-bold text-foreground">
                        Mavzuning Bosh Mohiyati & Konsepsiyasi
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 text-xs sm:text-sm">
                      <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-1">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5 font-mono">
                          <BookOpen className="w-4 h-4 text-primary" />
                          <span>Bu nima? (What is it):</span>
                        </strong>
                        <p className="text-muted-foreground leading-relaxed pl-5">
                          {foundLesson.conceptExplanation.whatIsIt}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-1">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5 font-mono">
                          <HelpCircle className="w-4 h-4 text-amber-500" />
                          <span>Nima uchun kerak? (Why is it needed):</span>
                        </strong>
                        <p className="text-muted-foreground leading-relaxed pl-5">
                          {foundLesson.conceptExplanation.whyNeeded}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-1">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5 font-mono">
                          <Compass className="w-4 h-4 text-cyan-500" />
                          <span>Qayerda ishlatiladi? (Where is it used):</span>
                        </strong>
                        <p className="text-muted-foreground leading-relaxed pl-5">
                          {foundLesson.conceptExplanation.whereUsed}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-muted/30 border border-border space-y-1">
                        <strong className="text-foreground font-semibold flex items-center gap-1.5 font-mono">
                          <Award className="w-4 h-4 text-emerald-500" />
                          <span>Qanday muammoni hal qiladi? (Problem Solved):</span>
                        </strong>
                        <p className="text-muted-foreground leading-relaxed pl-5">
                          {foundLesson.conceptExplanation.problemSolved}
                        </p>
                      </div>
                    </div>

                    {/* Real-World Analogy */}
                    {foundLesson.conceptExplanation.realWorldAnalogy && (
                      <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold font-mono text-primary flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4" />
                            <span>Hayotiy O'xshatish (Real-World Analogy):</span>
                          </span>
                          <button
                            onClick={() => setShowAnalogy(prev => !prev)}
                            className="text-[11px] font-mono text-primary hover:underline"
                          >
                            {showAnalogy ? 'Yashirish' : 'Ko\'rsatish'}
                          </button>
                        </div>
                        {showAnalogy && (
                          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed italic">
                            "{foundLesson.conceptExplanation.realWorldAnalogy}"
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right Column: Key Terminology Table & Resources */}
              <div className="md:col-span-4 space-y-6">
                {foundLesson.conceptExplanation?.keyTerminology && (
                  <div className="rounded-2xl border border-border bg-card p-5 space-y-4 shadow-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                      <h4 className="text-sm font-bold text-foreground">
                        Asosiy Terminlar Lug'ati
                      </h4>
                    </div>

                    <div className="space-y-2.5">
                      {foundLesson.conceptExplanation.keyTerminology.map((term, tIdx) => (
                        <div
                          key={tIdx}
                          className="p-3 rounded-xl bg-muted/30 border border-border text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono font-bold text-primary">
                              {term.english}
                            </span>
                            <span className="text-muted-foreground font-semibold">
                              {term.uzbek}
                            </span>
                          </div>
                          <p className="text-muted-foreground text-[11px] leading-relaxed">
                            {term.definition}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Official Documentation Resources */}
                {foundLesson.resources && foundLesson.resources.length > 0 && (
                  <div className="rounded-2xl border border-border bg-card p-5 space-y-3 shadow-sm">
                    <h4 className="text-xs font-bold text-foreground uppercase tracking-wider font-mono">
                      Rasmiy Manbalar va Standartlar:
                    </h4>
                    <div className="space-y-2 text-xs">
                      {foundLesson.resources.map((res, rIdx) => (
                        <a
                          key={rIdx}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-2.5 rounded-xl bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground border border-border transition-colors group"
                        >
                          <span className="truncate pr-2 font-medium">{res.title}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0 group-hover:text-primary transition-colors" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Deep Theory & Common Mistakes */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Sequential Teaching Blocks (Har bir tushuncha alohida) */}
            {foundLesson.teachingBlocks && foundLesson.teachingBlocks.length > 0 && (
              <TeachingBlocksViewer
                blocks={foundLesson.teachingBlocks}
                language={foundLesson.codeSnippet?.language || 'python'}
              />
            )}

            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                <h3 className="text-lg font-bold text-foreground">
                  2-Bosqich: To'liq Nazariya va Arxitektura
                </h3>
              </div>

              {/* Formatted Markdown Content */}
              <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed text-muted-foreground space-y-4">
                <div className="whitespace-pre-line">
                  {foundLesson.theoryMarkdown}
                </div>
              </div>

              {/* Common Mistakes Section */}
              {foundLesson.commonMistakes && foundLesson.commonMistakes.length > 0 && (
                <div className="pt-6 border-t border-border space-y-4">
                  <div className="flex items-center gap-2">
                    <Bug className="w-4 h-4 text-destructive" />
                    <h4 className="text-sm font-bold text-foreground font-mono">
                      KENG TARQALGAN XATOLAR ANATOMIYASI (Common Mistakes):
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {foundLesson.commonMistakes.map((mistake, mIdx) => (
                      <div
                        key={mIdx}
                        className="rounded-xl border border-destructive/20 bg-destructive/5 p-4 space-y-3 text-xs"
                      >
                        <div className="font-bold text-foreground text-sm flex items-center justify-between">
                          <span>{mistake.title}</span>
                          {mistake.errorName && (
                            <span className="text-[10px] font-mono text-destructive px-2 py-0.5 rounded bg-destructive/10">
                              {mistake.errorName}
                            </span>
                          )}
                        </div>

                        <div className="space-y-1">
                          <span className="font-mono text-destructive font-bold text-[11px]">
                            ❌ Xato Kod:
                          </span>
                          <pre className="p-2.5 rounded-lg bg-background border border-destructive/30 font-mono text-xs overflow-x-auto text-destructive">
                            {mistake.wrongCode}
                          </pre>
                        </div>

                        <p className="text-muted-foreground leading-relaxed">
                          <strong>Nima uchun xato:</strong> {mistake.whyWrong}
                        </p>

                        <div className="space-y-1 pt-1">
                          <span className="font-mono text-emerald-500 font-bold text-[11px]">
                            ✅ To'g'ri Yechim:
                          </span>
                          <pre className="p-2.5 rounded-lg bg-background border border-emerald-500/30 font-mono text-xs overflow-x-auto text-emerald-500">
                            {mistake.fixedCode}
                          </pre>
                        </div>

                        <p className="text-muted-foreground text-[11px] bg-background/50 p-2 rounded border border-border">
                          💡 <strong>Tuzatish usuli:</strong> {mistake.howToDebug}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: Line-by-Line & Token Exploder (THE MOST IMPORTANT REQUIREMENT) */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <InteractiveCodeExploder
              analysis={foundLesson.deepCodeAnalysis}
              fallbackCode={foundLesson.codeSnippet?.code}
              fallbackLanguage={foundLesson.codeSnippet?.language}
              title={foundLesson.deepCodeAnalysis?.title || `${foundLesson.title} — Qatorma-Qator Kod Tahlili`}
            />
          </div>
        )}

        {/* STEP 4: Live Interactive Playground */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground">
                  4-Bosqich: Amaliy Kod Muhiti (IDE Qumdoni)
                </h3>
                <p className="text-xs text-muted-foreground">
                  Darsda ko'rgan kodingizni o'zgartiring, yangi variantlarni sinab ko'ring va natijani jonli kuzating.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-mono font-bold">
                Jonli Ijro
              </span>
            </div>

            {foundLesson.deepCodeAnalysis?.language === 'python' ? (
              <PythonPlayground
                initialCode={foundLesson.deepCodeAnalysis?.code || foundLesson.codeSnippet?.code || 'print("Salom, MYTECH!")'}
              />
            ) : (
              <WebPlayground
                initialHtml={
                  foundLesson.deepCodeAnalysis?.language === 'html'
                    ? foundLesson.deepCodeAnalysis.code
                    : `<!DOCTYPE html>\n<html>\n<body>\n  <h2>Assalomu alaykum!</h2>\n  <p id="out"></p>\n  <script>\n    const name = "Nodir";\n    document.getElementById("out").innerText = "Foydalanuvchi: " + name;\n    console.log(name);\n  </script>\n</body>\n</html>`
                }
              />
            )}
          </div>
        )}

        {/* STEP 5: Knowledge Check Quiz */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm max-w-3xl mx-auto">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    5-Bosqich: Bilimni Tekshirish Testi
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Darsni yakunlash uchun testdan kamida 80% natija qayd etishingiz zarur.
                  </p>
                </div>
                {quizScore > 0 && (
                  <span className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                    quizScore >= 80 
                      ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                      : 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                  }`}>
                    Natija: {quizScore}% {quizScore >= 80 ? "🎉 (O'tdi)" : "(Qayta urinib ko'ring)"}
                  </span>
                )}
              </div>

              {foundLesson.quiz && foundLesson.quiz.length > 0 ? (
                <div className="space-y-6">
                  {foundLesson.quiz.map((q, qIndex) => {
                    const selected = selectedAnswers[q.id];
                    const isAnswered = selected !== undefined;
                    const isCorrect = selected === q.correctIndex;

                    return (
                      <div
                        key={q.id}
                        className="p-5 rounded-2xl bg-muted/20 border border-border space-y-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5">
                            {qIndex + 1}
                          </span>
                          <h4 className="text-sm font-semibold text-foreground leading-relaxed">
                            {q.question}
                          </h4>
                        </div>

                        <div className="space-y-2 pl-9">
                          {q.options.map((opt, optIndex) => {
                            let btnStyle = 'bg-card hover:bg-muted text-foreground border-border';

                            if (quizSubmitted) {
                              if (optIndex === q.correctIndex) {
                                btnStyle = 'bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold';
                              } else if (selected === optIndex) {
                                btnStyle = 'bg-destructive/15 border-destructive text-destructive font-bold';
                              }
                            } else if (selected === optIndex) {
                              btnStyle = 'bg-primary/15 border-primary text-primary font-bold';
                            }

                            return (
                              <button
                                key={optIndex}
                                onClick={() => handleQuizOptionSelect(q.id, optIndex)}
                                disabled={quizSubmitted}
                                className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                              >
                                <span>{opt}</span>
                                {quizSubmitted && optIndex === q.correctIndex && (
                                  <Check className="w-4 h-4 text-emerald-500" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {quizSubmitted && (
                          <div className="pl-9 text-xs text-muted-foreground bg-background/60 p-3 rounded-xl border border-border">
                            <strong>Izoh:</strong> {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <button
                      onClick={() => {
                        setQuizSubmitted(false);
                        setSelectedAnswers({});
                      }}
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-mono"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Testni qayta topshirish</span>
                    </button>

                    {!quizSubmitted ? (
                      <button
                        onClick={submitQuiz}
                        disabled={Object.keys(selectedAnswers).length < foundLesson.quiz.length}
                        className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
                      >
                        Natijani Tekshirish
                      </button>
                    ) : (
                      <button
                        onClick={() => handleStepChange(6)}
                        className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-md transition-all active:scale-95"
                      >
                        <span>Sinf Ishiga O'tish</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground text-xs text-center py-8">
                  Ushbu dars uchun maxsus test tez orada kiritiladi.
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP 6: Classwork Section (5 Tasks: 2 Easy, 2 Medium, 1 Hard) */}
        {currentStep === 6 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <ClassworkSection
              lessonId={foundLesson.id}
              tasks={classworkTasks}
            />
          </div>
        )}

        {/* STEP 7: Homework Section (5 Tasks: 3 Practice, 1 Real World, 1 Mini Project) */}
        {currentStep === 7 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <HomeworkSection
              lessonId={foundLesson.id}
              tasks={homeworkTasks}
            />
          </div>
        )}

        {/* STEP 8: Lesson Official Completion */}
        {currentStep === 8 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <LessonCompletionCard
              lesson={foundLesson}
              nextLessonId={nextLessonId}
              quizScore={quizScore}
              passedClassworkCount={passedClassworkCount}
              totalClassworkCount={classworkTasks.length}
              homeworkCompletedCount={homeworkCompletedCount}
              totalHomeworkCount={homeworkTasks.length}
            />
          </div>
        )}
      </div>

      {/* 3. Bottom Step Transition Controls */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
        <button
          onClick={() => handleStepChange(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-muted/60 hover:bg-muted text-foreground font-semibold text-xs transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Oldingi Bosqich</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCodeReviewOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-mono text-xs font-bold transition-all"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Kodni Tekshirish (5 Mezonli Review)</span>
          </button>
          <div className="text-xs font-mono text-muted-foreground hidden md:block">
            Bosqich {currentStep} / {LESSON_STEPS.length}: <strong className="text-foreground">{LESSON_STEPS[currentStep - 1]?.shortTitle}</strong>
          </div>
        </div>

        <button
          onClick={() => handleStepChange(Math.min(8, currentStep + 1))}
          disabled={currentStep === 8}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-md transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span>Keyingi Bosqich</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 4. Global AI Mentor Assistant Modal */}
      <AIAssistantModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
      />

      {/* 5. 5-Criteria Automated Code Review Modal */}
      <CodeReviewModal
        isOpen={codeReviewOpen}
        onClose={() => setCodeReviewOpen(false)}
        initialCode={foundLesson.codeSnippet?.code || foundLesson.deepCodeAnalysis?.code || '<p>Salom Dunyo</p>'}
        language={foundLesson.codeSnippet?.language || foundLesson.deepCodeAnalysis?.language || 'html'}
      />

      {/* 6. Smart Presentation Slide Modal */}
      <SmartPresentationModal
        isOpen={presentationOpen}
        onClose={() => setPresentationOpen(false)}
        lesson={foundLesson}
      />
    </div>
  );
};
