import React, { useState, useEffect } from 'react';
import { 
  X, 
  Award, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ArrowRight, 
  ArrowLeft, 
  RotateCcw, 
  Play, 
  Bug, 
  Code, 
  HelpCircle,
  FileCheck2,
  Sparkles
} from 'lucide-react';
import { 
  ModuleExam, 
  ExamTheoryQuestion, 
  ExamCodeAnalysisQuestion, 
  ExamBugHuntingQuestion, 
  ExamIndependentCodingTask 
} from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { MonacoCodeEditor } from '../editor/MonacoCodeEditor';

interface ModuleExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  exam: ModuleExam;
}

export const ModuleExamModal: React.FC<ModuleExamModalProps> = ({
  isOpen,
  onClose,
  exam
}) => {
  const { submitModuleExam, triggerCelebration } = useProgress();

  const [currentPart, setCurrentPart] = useState<1 | 2 | 3 | 4 | 5>(1); // 1: Theory, 2: Analysis, 3: Bug Hunt, 4: Coding, 5: Results
  const [timeLeft, setTimeLeft] = useState<number>((exam.durationMinutes || 30) * 60);

  // Part 1: Theory answers
  const [theoryAnswers, setTheoryAnswers] = useState<{ [qId: string]: number }>({});
  
  // Part 2: Code analysis answers
  const [analysisAnswers, setAnalysisAnswers] = useState<{ [qId: string]: number }>({});

  // Part 3: Bug hunting code edits
  const [bugHuntCodes, setBugHuntCodes] = useState<{ [qId: string]: string }>({});

  // Part 4: Independent coding
  const [independentCode, setIndependentCode] = useState<string>('');
  const [codingPassed, setCodingPassed] = useState<boolean>(false);
  const [codingFeedback, setCodingFeedback] = useState<string>('');

  // Results
  const [examFinished, setExamFinished] = useState<boolean>(false);
  const [finalScore, setFinalScore] = useState<number>(0);

  // Normalize questions
  const theoryQuestions: ExamTheoryQuestion[] = exam.part1Theory || exam.questions || [];
  const analysisQuestions: ExamCodeAnalysisQuestion[] = exam.part2CodeAnalysis || [];
  const bugHuntingQuestions: ExamBugHuntingQuestion[] = exam.part3BugHunting || [];
  const codingTask: ExamIndependentCodingTask | undefined = Array.isArray(exam.part4IndependentCoding) 
    ? exam.part4IndependentCoding[0] 
    : exam.part4IndependentCoding;

  useEffect(() => {
    if (codingTask && !independentCode) {
      setIndependentCode(codingTask.starterCode || '');
    }
  }, [codingTask]);

  // Timer countdown
  useEffect(() => {
    if (!isOpen || examFinished) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, examFinished]);

  if (!isOpen) return null;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Run test validation for Part 4
  const handleValidateIndependentCoding = () => {
    if (!codingTask) {
      setCodingPassed(true);
      return;
    }

    const code = independentCode.trim();
    const missingKeyword = codingTask.requiredKeywords.find(kw => !code.includes(kw));

    if (missingKeyword) {
      setCodingPassed(false);
      setCodingFeedback(`Xatolik: Talab qilingan "${missingKeyword}" kodingizda topilmadi. Qaytadan tekshiring.`);
      return;
    }

    if (codingTask.testCases) {
      for (const tc of codingTask.testCases) {
        if (!code.includes(tc.expectedSnippet)) {
          setCodingPassed(false);
          setCodingFeedback(`Test xatosi: "${tc.description}" sharti bajarilmadi (${tc.expectedSnippet} talab qilinadi).`);
          return;
        }
      }
    }

    setCodingPassed(true);
    setCodingFeedback('A\'lo! Barcha avtotestlar muvaffaqiyatli yakunlandi (100% o\'tdi).');
    triggerCelebration();
  };

  // Calculate final score across all 4 parts
  const handleFinishExam = () => {
    let theoryCorrect = 0;
    theoryQuestions.forEach(q => {
      if (theoryAnswers[q.id] === q.correctIndex) theoryCorrect++;
    });
    const theoryPartScore = theoryQuestions.length > 0 ? (theoryCorrect / theoryQuestions.length) * 30 : 30;

    let analysisCorrect = 0;
    analysisQuestions.forEach(q => {
      if (analysisAnswers[q.id] === q.correctIndex) analysisCorrect++;
    });
    const analysisPartScore = analysisQuestions.length > 0 ? (analysisCorrect / analysisQuestions.length) * 20 : 20;

    let bugHuntCorrect = 0;
    bugHuntingQuestions.forEach(q => {
      const userCode = bugHuntCodes[q.id] || '';
      if (userCode.includes(q.requiredFixSnippet)) bugHuntCorrect++;
    });
    const bugHuntPartScore = bugHuntingQuestions.length > 0 ? (bugHuntCorrect / bugHuntingQuestions.length) * 25 : 25;

    const codingPartScore = codingPassed ? 25 : (independentCode.length > 40 ? 15 : 0);

    const total = Math.round(theoryPartScore + analysisPartScore + bugHuntPartScore + codingPartScore);
    const passed = total >= (exam.passScore || 80);

    setFinalScore(total);
    setExamFinished(true);
    setCurrentPart(5);

    submitModuleExam({
      examId: exam.id || `exam-${Date.now()}`,
      moduleId: exam.moduleId || 'module-general',
      score: total,
      passed,
      completedAt: new Date().toISOString(),
      theoryScore: Math.round(theoryPartScore),
      analysisScore: Math.round(analysisPartScore),
      bugHuntScore: Math.round(bugHuntPartScore),
      codingScore: Math.round(codingPartScore)
    });

    if (passed) {
      triggerCelebration();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl h-[92vh] bg-card border border-border rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <div className="p-4 sm:p-5 border-b border-border flex items-center justify-between gap-4 bg-muted/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-purple-500/10 text-purple-400">
                  MODULE EXAM
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  O'tish bali: {exam.passScore}%
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-foreground">
                {exam.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!examFinished && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTimer(timeLeft)}</span>
              </div>
            )}
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4-Part Navigation Stepper */}
        {!examFinished && (
          <div className="grid grid-cols-4 border-b border-border text-xs font-mono bg-card/60">
            <button
              onClick={() => setCurrentPart(1)}
              className={`py-3 text-center border-b-2 transition-all ${
                currentPart === 1 ? 'border-purple-500 text-purple-400 font-bold bg-purple-500/5' : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              1. Nazariya
            </button>
            <button
              onClick={() => setCurrentPart(2)}
              className={`py-3 text-center border-b-2 transition-all ${
                currentPart === 2 ? 'border-purple-500 text-purple-400 font-bold bg-purple-500/5' : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              2. Kod Tahlili
            </button>
            <button
              onClick={() => setCurrentPart(3)}
              className={`py-3 text-center border-b-2 transition-all ${
                currentPart === 3 ? 'border-purple-500 text-purple-400 font-bold bg-purple-500/5' : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              3. Xatoni Topish
            </button>
            <button
              onClick={() => setCurrentPart(4)}
              className={`py-3 text-center border-b-2 transition-all ${
                currentPart === 4 ? 'border-purple-500 text-purple-400 font-bold bg-purple-500/5' : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              4. Amaliy Kod
            </button>
          </div>
        )}

        {/* Body Content by Part */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* PART 1: THEORY QUESTIONS */}
          {currentPart === 1 && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-muted/30 border border-border">
                <h3 className="text-sm font-bold text-foreground">1-Qism: Nazariy Savollar</h3>
                <p className="text-xs text-muted-foreground">Har bir savol uchun yagona to'g'ri javobni belgilang.</p>
              </div>

              {theoryQuestions.map((q, idx) => (
                <div key={q.id} className="p-5 rounded-2xl bg-muted/20 border border-border space-y-3">
                  <div className="flex items-start gap-2.5">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground">
                      #{idx + 1}
                    </span>
                    <h4 className="text-sm font-semibold text-foreground">{q.question}</h4>
                  </div>

                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = theoryAnswers[q.id] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          onClick={() => setTheoryAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                          className={`p-3 rounded-xl border text-left text-xs transition-all ${
                            isSelected
                              ? 'bg-purple-500/15 border-purple-500/50 text-foreground font-semibold'
                              : 'bg-card border-border text-muted-foreground hover:text-foreground hover:border-purple-500/30'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PART 2: CODE ANALYSIS */}
          {currentPart === 2 && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-muted/30 border border-border">
                <h3 className="text-sm font-bold text-foreground">2-Qism: Kod Tahlili</h3>
                <p className="text-xs text-muted-foreground">Kodni diqqat bilan o'rganing va natijani bashorat qiling.</p>
              </div>

              {analysisQuestions.map((q, idx) => (
                <div key={q.id} className="p-5 rounded-2xl bg-muted/20 border border-border space-y-3">
                  <div className="flex items-start gap-2.5">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground">
                      #{idx + 1}
                    </span>
                    <h4 className="text-sm font-semibold text-foreground">{q.question}</h4>
                  </div>

                  {q.code && (
                    <pre className="p-3.5 rounded-xl bg-slate-950 border border-border font-mono text-xs text-cyan-400 overflow-x-auto">
                      {q.code}
                    </pre>
                  )}

                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = analysisAnswers[q.id] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          onClick={() => setAnalysisAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                          className={`p-3 rounded-xl border text-left text-xs transition-all ${
                            isSelected
                              ? 'bg-purple-500/15 border-purple-500/50 text-foreground font-semibold'
                              : 'bg-card border-border text-muted-foreground hover:text-foreground hover:border-purple-500/30'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PART 3: BUG HUNTING */}
          {currentPart === 3 && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-muted/30 border border-border">
                <h3 className="text-sm font-bold text-foreground">3-Qism: Xatoni Topish va Tuzatish (Bug Hunting)</h3>
                <p className="text-xs text-muted-foreground">Koddagi xatoni aniqlang va uni to'g'rilab yozing.</p>
              </div>

              {bugHuntingQuestions.map((q, idx) => {
                const currentVal = bugHuntCodes[q.id] !== undefined ? bugHuntCodes[q.id] : q.buggyCode;
                const isFixed = currentVal.includes(q.requiredFixSnippet);

                return (
                  <div key={q.id} className="p-5 rounded-2xl bg-muted/20 border border-border space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground">
                        #{idx + 1}: {q.title}
                      </span>
                      {isFixed && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold">
                          Tuzatildi
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground">{q.description}</p>

                    <div className="space-y-1.5">
                      <div className="text-[11px] font-mono text-muted-foreground">Kodni to'g'rilang:</div>
                      <textarea
                        value={currentVal}
                        onChange={(e) => setBugHuntCodes(prev => ({ ...prev, [q.id]: e.target.value }))}
                        rows={3}
                        className="w-full p-3 rounded-xl bg-slate-950 border border-border font-mono text-xs text-foreground focus:outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* PART 4: INDEPENDENT CODING */}
          {currentPart === 4 && codingTask && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-muted/30 border border-border">
                <h3 className="text-sm font-bold text-foreground">4-Qism: Mustaqil Kod Yozish Topshirig'i</h3>
                <p className="text-xs text-muted-foreground">{codingTask.instruction}</p>
              </div>

              <div className="h-[280px] rounded-2xl overflow-hidden border border-border">
                <MonacoCodeEditor
                  value={independentCode}
                  onChange={(val) => setIndependentCode(val)}
                  language={codingTask.language || 'html'}
                  height="100%"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={handleValidateIndependentCoding}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Testlarni Tekshirish</span>
                </button>

                {codingFeedback && (
                  <p className={`text-xs font-mono ${codingPassed ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {codingFeedback}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* PART 5: FINAL RESULTS SCREEN */}
          {currentPart === 5 && (
            <div className="p-8 rounded-3xl bg-card border border-border text-center space-y-6 max-w-xl mx-auto my-6 animate-in zoom-in-95 duration-200">
              <div className={`w-20 h-20 mx-auto rounded-3xl flex items-center justify-center ${
                finalScore >= (exam.passScore || 80)
                  ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                  : 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
              }`}>
                <Award className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Imtihon Yakunlandi
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mt-1">
                  Natijangiz: {finalScore} / 100 Ball
                </h3>
                <p className="text-xs text-muted-foreground mt-1 font-mono">
                  O'tish chegarasi: {exam.passScore || 80}%
                </p>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {finalScore >= (exam.passScore || 80)
                  ? 'Tabriklaymiz! Siz ushbu modulning barcha nazariya va amaliyot sinovlaridan muvaffaqiyatli o\'tdingiz. Profilingizga +150 XP qo\'shildi!'
                  : 'Natijangiz o\'tish ballidan biroz pastroq bo\'ldi. Zaif mavzularni yana bir bor takrorlab, imtihonni qaytadan topshirishingiz mumkin.'}
              </p>

              <div className="pt-2 flex items-center justify-center gap-3">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
                >
                  Tugatish va Yopish
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation Bar */}
        {!examFinished && (
          <div className="p-4 border-t border-border bg-card flex items-center justify-between">
            <button
              onClick={() => setCurrentPart(prev => Math.max(1, prev - 1) as any)}
              disabled={currentPart === 1}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-muted/50 hover:bg-muted text-foreground text-xs font-semibold disabled:opacity-30"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Oldingi Qism</span>
            </button>

            {currentPart < 4 ? (
              <button
                onClick={() => setCurrentPart(prev => Math.min(4, prev + 1) as any)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
              >
                <span>Keyingi Qism</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleFinishExam}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Imtihonni Yakunlash</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
