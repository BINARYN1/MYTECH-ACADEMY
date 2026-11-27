import React, { useState, useEffect } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Minimize2, 
  BookOpen, 
  Sparkles, 
  Code, 
  Monitor, 
  Bug, 
  Award,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Lesson } from '../../types';
import { sanitizeHtml } from '../../utils/sanitizeHtml';

interface SmartPresentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  lesson: Lesson;
}

export const SmartPresentationModal: React.FC<SmartPresentationModalProps> = ({
  isOpen,
  onClose,
  lesson
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCurrentSlide(prev => Math.min(prev + 1, totalSlides - 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentSlide(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalSlides = 7;

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-200 text-foreground overflow-y-auto">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <span>{lesson.moduleName || 'MYTECH ACADEMY'}</span>
              <span>•</span>
              <span className="text-primary font-bold">{lesson.level}</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-foreground truncate max-w-xl">
              {lesson.title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleFullscreen}
            className="p-2.5 rounded-xl border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            title="To'liq ekran (Fullscreen)"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            title="Yopish (Escape)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Slide Presentation Stage */}
      <div className="flex-1 flex items-center justify-center py-6 sm:py-10 max-w-5xl mx-auto w-full">
        {/* SLIDE 1: Title & Purpose */}
        {currentSlide === 0 && (
          <div className="w-full space-y-6 text-center animate-in zoom-in-95 duration-200">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary font-mono text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              1-Slayd: Kirish va Maqsad
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight max-w-3xl mx-auto leading-tight">
              {lesson.title}
            </h1>
            <p className="text-lg sm:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {lesson.summary}
            </p>

            {lesson.todayWeLearn?.concepts && (
              <div className="pt-6 flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
                {lesson.todayWeLearn.concepts.map((c, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-xl bg-card border border-border text-sm font-medium shadow-sm"
                  >
                    ✨ {c}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SLIDE 2: Concept & Real-World Analogy */}
        {currentSlide === 1 && (
          <div className="w-full space-y-6 animate-in zoom-in-95 duration-200">
            <div className="text-center space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 font-mono text-xs font-bold">
                <BookOpen className="w-3.5 h-3.5" />
                2-Slayd: Mavzuning Mohiyati
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                Bu nima va nima uchun kerak?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="p-6 rounded-2xl bg-card border border-border space-y-3 shadow-md">
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  Bu nima? (What is it?)
                </h3>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {lesson.conceptExplanation?.whatIsIt || lesson.summary}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border space-y-3 shadow-md">
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Nima uchun kerak? (Why is it needed?)
                </h3>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {lesson.conceptExplanation?.whyNeeded || "Zamonaviy veb standartlariga mos, toza va to'g'ri arxitektura qurish uchun kerak."}
                </p>
              </div>
            </div>

            {lesson.conceptExplanation?.realWorldAnalogy && (
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 text-center space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
                  🌟 Hayotiy O'xshatish (Real-World Analogy):
                </div>
                <p className="text-base sm:text-xl font-medium italic text-foreground max-w-3xl mx-auto">
                  "{lesson.conceptExplanation.realWorldAnalogy}"
                </p>
              </div>
            )}
          </div>
        )}

        {/* SLIDE 3: Syntax & Token Anatomy */}
        {currentSlide === 2 && (
          <div className="w-full space-y-6 animate-in zoom-in-95 duration-200">
            <div className="text-center space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 font-mono text-xs font-bold">
                <Code className="w-3.5 h-3.5" />
                3-Slayd: Sintaksis va Belgilar
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                Kodni Belgilarigacha Tushunish
              </h2>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-black border border-border font-mono text-lg sm:text-2xl text-emerald-400 overflow-x-auto shadow-xl text-center">
              {lesson.deepCodeAnalysis?.code || lesson.codeSnippet?.code || '<tag>Matn</tag>'}
            </div>

            {lesson.deepCodeAnalysis?.lines && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {lesson.deepCodeAnalysis.lines.map((lineItem, i: number) => (
                  <div key={i} className="p-4 rounded-xl bg-card border border-border space-y-1 shadow-sm">
                    <div className="font-mono font-bold text-primary text-sm truncate">
                      {lineItem.code}
                    </div>
                    <div className="text-xs text-muted-foreground leading-relaxed">
                      {lineItem.explanation}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SLIDE 4: Line-by-Line Code Breakdown */}
        {currentSlide === 3 && (
          <div className="w-full space-y-6 animate-in zoom-in-95 duration-200">
            <div className="text-center space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-500 font-mono text-xs font-bold">
                <Layers className="w-3.5 h-3.5" />
                4-Slayd: Qatorma-Qator Tahlil
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                Namunaviy Kod Tahlili
              </h2>
            </div>

            <div className="space-y-3 max-w-4xl mx-auto">
              {(lesson.deepCodeAnalysis?.lines || [
                { lineNumber: 1, code: lesson.codeSnippet?.code || '', explanation: 'Namunaviy kod' }
              ]).map((item, idx: number) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-card border border-border flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
                >
                  <pre className="font-mono text-sm sm:text-base font-bold text-primary bg-background p-3 rounded-xl border border-border overflow-x-auto md:w-1/2">
                    {item.code}
                  </pre>
                  <p className="text-xs sm:text-sm text-muted-foreground md:w-1/2 leading-relaxed">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SLIDE 5: Visual Execution Output */}
        {currentSlide === 4 && (
          <div className="w-full space-y-6 text-center animate-in zoom-in-95 duration-200">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 font-mono text-xs font-bold">
                <Monitor className="w-3.5 h-3.5" />
                5-Slayd: Brauzerdagi Natija
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                Foydalanuvchi Ekranda Nimani Ko'radi?
              </h2>
            </div>

            <div className="max-w-2xl mx-auto rounded-2xl border border-border bg-card p-8 shadow-xl space-y-4">
              <div className="flex items-center gap-2 border-b border-border pb-3">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs font-mono text-muted-foreground pl-2">brauzer-oynasi.html</span>
              </div>
              <div className="py-6 text-left">
                <div
                  className="text-foreground text-lg sm:text-2xl leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHtml(lesson.deepCodeAnalysis?.executionResult?.browserOutput || lesson.deepCodeAnalysis?.code || '<p>Natija ko\'rinishi</p>')
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 6: Common Mistakes */}
        {currentSlide === 5 && (
          <div className="w-full space-y-6 animate-in zoom-in-95 duration-200">
            <div className="text-center space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 font-mono text-xs font-bold">
                <Bug className="w-3.5 h-3.5" />
                6-Slayd: Xatolardan Saqlanish
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                Keng Tarqalgan Xatolar
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {(lesson.commonMistakes || []).slice(0, 2).map((m, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-destructive/5 border border-destructive/20 space-y-3">
                  <div className="font-bold text-foreground text-base">
                    ❌ {m.title}
                  </div>
                  <pre className="p-3 rounded-xl bg-background border border-destructive/30 font-mono text-xs text-destructive overflow-x-auto">
                    {m.wrongCode}
                  </pre>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong>Nega xato:</strong> {m.whyWrong}
                  </p>
                  <pre className="p-3 rounded-xl bg-background border border-emerald-500/30 font-mono text-xs text-emerald-500 overflow-x-auto">
                    ✅ To'g'ri: {m.fixedCode}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SLIDE 7: Exercises & Conclusion */}
        {currentSlide === 6 && (
          <div className="w-full space-y-6 text-center animate-in zoom-in-95 duration-200">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary font-mono text-xs font-bold">
                <Award className="w-3.5 h-3.5" />
                7-Slayd: Amaliyot va Yakun
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                Mashqlar va Uyga Vazifalar
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="p-6 rounded-2xl bg-card border border-border space-y-2 shadow-sm">
                <div className="text-3xl font-black text-primary">6 ta</div>
                <div className="text-sm font-bold text-foreground">Sinf Ishi Mashqi</div>
                <p className="text-xs text-muted-foreground">Oson, o'rtacha va murakkab testlar</p>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border space-y-2 shadow-sm">
                <div className="text-3xl font-black text-cyan-500">5 ta</div>
                <div className="text-sm font-bold text-foreground">Mustaqil Uyga Vazifa</div>
                <p className="text-xs text-muted-foreground">Amaliyot, real-world va loyiha</p>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border space-y-2 shadow-sm">
                <div className="text-3xl font-black text-emerald-500">100%</div>
                <div className="text-sm font-bold text-foreground">Mastery Standart</div>
                <p className="text-xs text-muted-foreground">Toza Clean Code ko'nikmasi</p>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm shadow-xl transition-all active:scale-95"
              >
                <span>Dars Amaliyotiga O'tish</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation & Indicator Dots */}
      <div className="flex items-center justify-between border-t border-border pt-4">
        <button
          onClick={() => setCurrentSlide(prev => Math.max(prev - 1, 0))}
          disabled={currentSlide === 0}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-muted font-bold text-xs disabled:opacity-40 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Oldingi (←)</span>
        </button>

        {/* Slide Indicator Dots */}
        <div className="flex items-center gap-2">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === currentSlide
                  ? 'w-8 bg-primary shadow-sm'
                  : 'w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/60'
              }`}
              title={`${idx + 1}-slayd`}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrentSlide(prev => Math.min(prev + 1, totalSlides - 1))}
          disabled={currentSlide === totalSlides - 1}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-md disabled:opacity-40 transition-colors"
        >
          <span>Keyingi (→)</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
