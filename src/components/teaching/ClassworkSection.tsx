import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Play, 
  Lightbulb, 
  RotateCcw, 
  AlertCircle, 
  Award, 
  Lock, 
  Unlock, 
  Check, 
  HelpCircle,
  FileCode,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ClassworkTask } from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { useConfirm, useToast } from '../../context/ModalContext';
import { MonacoCodeEditor } from '../editor/MonacoCodeEditor';
import { 
  performFullCodeDiagnostics, 
  DetailedDiagnosticError, 
  OutputDiffResult 
} from '../../services/codeDiagnosticsService';
import { IntelligentDiagnosticsPanel } from '../editor/IntelligentDiagnosticsPanel';

interface ClassworkSectionProps {
  lessonId: string;
  tasks: ClassworkTask[];
}

export const ClassworkSection: React.FC<ClassworkSectionProps> = ({
  lessonId,
  tasks
}) => {
  const { 
    passClassworkTask, 
    isClassworkTaskPassed, 
    getClassworkPassedCount,
    saveClassworkDraft,
    progress 
  } = useProgress();
  const confirm = useConfirm();
  const showToast = useToast();

  const [activeTaskIdx, setActiveTaskIdx] = useState<number>(0);
  const [taskCodes, setTaskCodes] = useState<{ [taskId: string]: string }>({});
  const [revealedHints, setRevealedHints] = useState<{ [taskId: string]: boolean }>({});
  const [revealedSolutions, setRevealedSolutions] = useState<{ [taskId: string]: boolean }>({});
  const [validationResults, setValidationResults] = useState<{
    [taskId: string]: { pass: boolean; message: string; reason?: string; hintSuggestion?: string } | null;
  }>({});
  const [diagnosticResults, setDiagnosticResults] = useState<{
    [taskId: string]: {
      passed: boolean;
      errors: DetailedDiagnosticError[];
      diffResult?: OutputDiffResult;
      hintLevel1: string;
      hintLevel2: string;
      hintLevel3: string;
      hintLevel4: string;
    } | null;
  }>({});
  const [jumpTarget, setJumpTarget] = useState<{ line: number; column: number; timestamp: number } | null>(null);

  const currentTask = tasks[activeTaskIdx] || tasks[0];
  const isPython = lessonId.startsWith('py-') || currentTask?.initialCode?.includes('print(') || currentTask?.initialCode?.includes('#') || currentTask?.hint?.includes('print(');
  const isHtml = lessonId.includes('html') || currentTask?.initialCode?.includes('<') || currentTask?.solutionCode?.includes('<') || currentTask?.testValidation?.requiredSnippet?.includes('<');
  const taskLanguage = isPython ? 'python' : isHtml ? 'html' : 'javascript';

  // Initialize draft code
  useEffect(() => {
    if (currentTask && !taskCodes[currentTask.id]) {
      const savedDraft = progress.classworkDrafts?.[currentTask.id];
      setTaskCodes(prev => ({
        ...prev,
        [currentTask.id]: savedDraft ?? currentTask.initialCode
      }));
    }
  }, [currentTask, progress.classworkDrafts]);

  if (!tasks || tasks.length === 0) {
    return (
      <div className="p-8 text-center rounded-2xl border border-border bg-card">
        <p className="text-muted-foreground text-sm">Ushbu dars uchun sinf ishi topshiriqlari tayyorlanmoqda.</p>
      </div>
    );
  }

  const userCode = currentTask ? (taskCodes[currentTask.id] ?? currentTask.initialCode) : '';
  const isPassed = currentTask ? isClassworkTaskPassed(lessonId, currentTask.id) : false;
  const passedCount = getClassworkPassedCount(lessonId);
  const totalCount = tasks.length;
  const allCompleted = passedCount >= totalCount;

  const handleCodeChange = (val: string) => {
    if (!currentTask) return;
    setTaskCodes(prev => ({ ...prev, [currentTask.id]: val }));
    saveClassworkDraft(currentTask.id, val);
  };

  const handleResetCode = async () => {
    if (!currentTask) return;
    const confirmed = await confirm({
      title: "Kodni qaytarish",
      description: "Kodni boshlang'ich holatiga qaytarishni xohlaysizmi? Yozgan kodingiz o'chiriladi.",
      confirmText: "Ha, qaytarish",
      cancelText: "Bekor qilish",
      variant: "warning"
    });
    if (confirmed) {
      setTaskCodes(prev => ({ ...prev, [currentTask.id]: currentTask.initialCode }));
      saveClassworkDraft(currentTask.id, currentTask.initialCode);
      setValidationResults(prev => ({ ...prev, [currentTask.id]: null }));
      showToast("Kod boshlang'ich holatiga qaytarildi", "info");
    }
  };

  const handleRunValidation = () => {
    if (!currentTask) return;
    const code = (taskCodes[currentTask.id] ?? currentTask.initialCode).trim();
    const rules = currentTask.testValidation;

    // Run Deep Intelligent Diagnostics
    const diag = performFullCodeDiagnostics(code, taskLanguage, {
      requiredSnippet: rules.requiredSnippet,
      forbiddenSnippet: rules.forbiddenSnippet,
      message: rules.message,
      expectedOutput: currentTask.solutionCode
    });

    setDiagnosticResults(prev => ({ ...prev, [currentTask.id]: diag }));

    if (diag.passed) {
      setValidationResults(prev => ({
        ...prev,
        [currentTask.id]: {
          pass: true,
          message: "Ofarin! Kod barcha test talablariga to'liq javob berdi."
        }
      }));
      passClassworkTask(lessonId, currentTask.id, code, currentTask.xpReward || 25);
    } else {
      const topError = diag.errors[0];
      setValidationResults(prev => ({
        ...prev,
        [currentTask.id]: {
          pass: false,
          message: topError?.title || rules.message || "Kodda xatolik aniqlandi.",
          reason: topError?.whatIsWrong,
          hintSuggestion: topError?.howToFix
        }
      }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Progress Header */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-base font-bold text-foreground">
              Amaliy Sinf Ishi ({tasks.length} Ta Bosqichli Topshiriq)
            </h3>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Darsda o'rganilgan barcha tushunchalarni mustaqil kod yozib amalda sinab ko'ring.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col text-right">
            <span className="text-xs font-mono font-bold text-foreground">
              {passedCount} / {totalCount} Bajarildi
            </span>
            <span className="text-[10px] text-muted-foreground font-mono">
              {allCompleted ? 'Barcha topshiriqlar tayyor' : 'Jarayonda'}
            </span>
          </div>
          <div className="w-24 h-2.5 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${Math.round((passedCount / totalCount) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Task Stepper Tabs (Responsive for 5-6 tasks) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {tasks.map((task, idx) => {
          const taskPassed = isClassworkTaskPassed(lessonId, task.id);
          const isCurrent = activeTaskIdx === idx;
          const diffColor = 
            task.difficulty === 'easy' 
              ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' 
              : task.difficulty === 'medium'
              ? 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20'
              : 'text-purple-500 bg-purple-500/10 border-purple-500/20';

          return (
            <button
              key={task.id}
              onClick={() => setActiveTaskIdx(idx)}
              className={`p-3 rounded-xl border text-left transition-all relative flex flex-col justify-between gap-2 ${
                isCurrent
                  ? 'bg-primary/10 border-primary shadow-sm'
                  : 'bg-card border-border hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border font-semibold ${diffColor}`}>
                  {task.difficultyLabel}
                </span>
                {taskPassed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-muted-foreground/40 shrink-0" />
                )}
              </div>

              <div className="truncate text-xs font-bold text-foreground">
                #{idx + 1}. {task.title.split(':')[1] || task.title}
              </div>

              <span className="text-[10px] text-muted-foreground font-mono">
                +{task.xpReward || 25} XP
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Task Workspace */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
        {/* Task Header */}
        <div className="p-4 sm:p-5 border-b border-border bg-muted/30 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-primary">
                TOPSHIRIQ #{activeTaskIdx + 1}
              </span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs font-semibold text-muted-foreground">
                {currentTask.difficultyLabel} daraja
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-bold text-foreground">
              {currentTask.title}
            </h4>
          </div>

          <div className="flex items-center gap-2">
            {isPassed && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-semibold">
                <Check className="w-3.5 h-3.5" />
                <span>Muvaffaqiyatli Bajarilgan</span>
              </span>
            )}
            <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20 font-bold">
              +{currentTask.xpReward || 25} XP
            </span>
          </div>
        </div>

        {/* Task Instruction Box */}
        <div className="p-4 sm:p-5 bg-background border-b border-border space-y-2">
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider font-mono">
            Vazifa Sharti:
          </div>
          <p className="text-xs sm:text-sm text-foreground leading-relaxed font-medium">
            {currentTask.instruction}
          </p>
        </div>

        {/* Code Editor Section */}
        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
            <span className="flex items-center gap-1.5 font-bold text-foreground">
              <FileCode className="w-3.5 h-3.5 text-primary" />
              <span>Sizning Yechimingiz (Kodni shu yerda yozing):</span>
            </span>
            <button
              onClick={handleResetCode}
              className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-[11px] transition-colors"
              title="Kodni boshiga qaytarish"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Tiklash</span>
            </button>
          </div>

          {/* Monaco Professional Code Editor */}
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <MonacoCodeEditor
              value={userCode}
              onChange={handleCodeChange}
              language={taskLanguage}
              height="220px"
              onSave={handleRunValidation}
              markers={(diagnosticResults[currentTask.id]?.errors || []).map(e => ({
                line: e.location.line,
                column: e.location.column,
                message: `${e.category}: ${e.whatIsWrong}`,
                severity: e.severity
              }))}
              jumpToLine={jumpTarget}
            />
          </div>

          {/* Validation Feedback Alert if tested */}
          {validationResults[currentTask.id] && (
            <div
              className={`p-4 rounded-xl border text-xs sm:text-sm transition-all space-y-2 ${
                validationResults[currentTask.id]!.pass
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                  : 'bg-destructive/10 border-destructive/30 text-destructive'
              }`}
            >
              <div className="flex items-start gap-2.5 font-bold">
                {validationResults[currentTask.id]!.pass ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0" />
                )}
                <div className="flex-1">
                  <span>{validationResults[currentTask.id]!.message}</span>
                </div>
              </div>
            </div>
          )}

          {/* Intelligent Diagnostics Panel (Line-by-line, Problems, Diff, 4-Level Progressive Hints) */}
          {diagnosticResults[currentTask.id] && (
            <IntelligentDiagnosticsPanel
              errors={diagnosticResults[currentTask.id]!.errors}
              diffResult={diagnosticResults[currentTask.id]!.diffResult}
              hintLevel1={diagnosticResults[currentTask.id]!.hintLevel1}
              hintLevel2={diagnosticResults[currentTask.id]!.hintLevel2}
              hintLevel3={diagnosticResults[currentTask.id]!.hintLevel3}
              hintLevel4={diagnosticResults[currentTask.id]!.hintLevel4}
              onJumpToLine={(line, column) => setJumpTarget({ line, column, timestamp: Date.now() })}
              solutionCode={currentTask.solutionCode}
            />
          )}

          {/* Actions Row: Hint, Solution, Run Test */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {/* Hint Toggle */}
              <button
                onClick={() =>
                  setRevealedHints(prev => ({ ...prev, [currentTask.id]: !prev[currentTask.id] }))
                }
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-amber-500/30 text-amber-500 bg-amber-500/10 hover:bg-amber-500/20 transition-colors"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>{revealedHints[currentTask.id] ? "Maslahatni yopish" : "Maslahat (Hint)"}</span>
              </button>

              {/* Solution Toggle */}
              <button
                onClick={async () => {
                  if (!revealedSolutions[currentTask.id]) {
                    const confirmed = await confirm({
                      title: "Tayyor yechimni ko'rish",
                      description: "Haqiqatan ham tayyor javobni ko'rmoqchimisiz? Dastlab mustaqil urinib ko'rish ko'proq foyda keltiradi.",
                      confirmText: "Ha, yechimni ko'rsat",
                      cancelText: "O'zim urinaman",
                      variant: "info"
                    });
                    if (confirmed) {
                      setRevealedSolutions(prev => ({ ...prev, [currentTask.id]: true }));
                    }
                  } else {
                    setRevealedSolutions(prev => ({ ...prev, [currentTask.id]: false }));
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-border bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
              >
                {revealedSolutions[currentTask.id] ? <Unlock className="w-3.5 h-3.5 text-primary" /> : <Lock className="w-3.5 h-3.5" />}
                <span>{revealedSolutions[currentTask.id] ? "Yechimni yashirish" : "Yechimni ko'rish"}</span>
              </button>
            </div>

            {/* Run Button */}
            <button
              onClick={handleRunValidation}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-md transition-all active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Kodni Tekshirish</span>
            </button>
          </div>

          {/* Revealed Hint Box */}
          {revealedHints[currentTask.id] && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-600 dark:text-amber-400 space-y-1 animate-in fade-in duration-150">
              <div className="font-bold flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>O'qituvchi Maslahati (Hint):</span>
              </div>
              <p className="leading-relaxed pl-5 font-mono">{currentTask.hint}</p>
            </div>
          )}

          {/* Revealed Solution Box */}
          {revealedSolutions[currentTask.id] && (
            <div className="p-4 rounded-xl bg-muted/60 border border-border space-y-2.5 text-xs animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <span className="font-bold text-foreground font-mono flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Namunaviy To'g'ri Yechim:</span>
                </span>
                <button
                  onClick={() => handleCodeChange(currentTask.solutionCode)}
                  className="text-xs text-primary hover:underline font-mono"
                >
                  Yechimni muharrirga ko'chirish
                </button>
              </div>

              <pre className="p-3 rounded-lg bg-background border border-border font-mono text-xs text-foreground overflow-x-auto">
                {currentTask.solutionCode}
              </pre>

              <p className="text-muted-foreground leading-relaxed">
                <strong>Izoh:</strong> {currentTask.solutionExplanation}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
