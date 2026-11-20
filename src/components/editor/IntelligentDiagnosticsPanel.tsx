import React, { useState } from 'react';
import { 
  AlertCircle, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronRight, 
  ChevronDown, 
  Code, 
  Lightbulb, 
  Compass, 
  FileText, 
  Eye, 
  Lock, 
  Unlock,
  Split,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { 
  DetailedDiagnosticError, 
  OutputDiffResult 
} from '../../services/codeDiagnosticsService';

interface IntelligentDiagnosticsPanelProps {
  errors: DetailedDiagnosticError[];
  diffResult?: OutputDiffResult;
  hintLevel1: string;
  hintLevel2: string;
  hintLevel3: string;
  hintLevel4: string;
  onJumpToLine?: (line: number, column: number) => void;
  solutionCode?: string;
}

export const IntelligentDiagnosticsPanel: React.FC<IntelligentDiagnosticsPanelProps> = ({
  errors,
  diffResult,
  hintLevel1,
  hintLevel2,
  hintLevel3,
  hintLevel4,
  onJumpToLine,
  solutionCode
}) => {
  const [activeTab, setActiveTab] = useState<'problems' | 'diff' | 'hints'>('problems');
  const [expandedErrorId, setExpandedErrorId] = useState<string | null>(null);
  const [unlockedHintLevel, setUnlockedHintLevel] = useState<number>(1);
  const [solutionUnlocked, setSolutionUnlocked] = useState<boolean>(false);

  const errorCount = errors.filter(e => e.severity === 'error').length;
  const warningCount = errors.filter(e => e.severity === 'warning').length;

  return (
    <div className="rounded-2xl border border-border bg-card/95 overflow-hidden shadow-lg animate-in fade-in duration-200">
      {/* Top Tab Bar */}
      <div className="flex items-center justify-between border-b border-border bg-muted/40 px-3 py-2 text-xs font-mono">
        <div className="flex items-center gap-1">
          {/* Tab 1: Problems */}
          <button
            onClick={() => setActiveTab('problems')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              activeTab === 'problems'
                ? 'bg-card text-foreground font-bold shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <AlertCircle className={`w-3.5 h-3.5 ${errorCount > 0 ? 'text-destructive' : 'text-emerald-500'}`} />
            <span>Muammolar</span>
            {errors.length > 0 && (
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                errorCount > 0 ? 'bg-destructive/15 text-destructive' : 'bg-amber-500/15 text-amber-500'
              }`}>
                {errors.length}
              </span>
            )}
          </button>

          {/* Tab 2: Output Diff */}
          {diffResult && (
            <button
              onClick={() => setActiveTab('diff')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'diff'
                  ? 'bg-card text-foreground font-bold shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Split className="w-3.5 h-3.5 text-cyan-400" />
              <span>Natija Farqi</span>
              {diffResult.hasDifference && (
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
              )}
            </button>
          )}

          {/* Tab 3: Progressive Hints */}
          <button
            onClick={() => setActiveTab('hints')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${
              activeTab === 'hints'
                ? 'bg-card text-foreground font-bold shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>Bosqichma-bosqich Maslahat</span>
            <span className="text-[10px] text-amber-500 font-bold">
              {unlockedHintLevel}/4
            </span>
          </button>
        </div>

        {/* Status Label */}
        <div className="hidden sm:flex items-center gap-2 text-[11px] text-muted-foreground">
          {errorCount > 0 && (
            <span className="text-destructive font-bold">{errorCount} ta xato</span>
          )}
          {warningCount > 0 && (
            <span className="text-amber-500 font-bold">{warningCount} ta ogohlantirish</span>
          )}
          {errors.length === 0 && (
            <span className="text-emerald-500 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Sintaksis toza
            </span>
          )}
        </div>
      </div>

      {/* Tab 1 Content: Problems Panel */}
      {activeTab === 'problems' && (
        <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
          {errors.length === 0 ? (
            <div className="p-6 text-center text-muted-foreground text-xs space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <p className="font-semibold text-foreground">Sintaktik xatolar aniqlanmadi!</p>
              <p className="text-[11px]">Kodingiz barcha asosiy sintaksis va tuzilish talablariga mos keladi.</p>
            </div>
          ) : (
            errors.map(err => {
              const isExpanded = expandedErrorId === err.id;
              return (
                <div
                  key={err.id}
                  className={`rounded-xl border transition-all ${
                    err.severity === 'error'
                      ? 'border-destructive/30 bg-destructive/5'
                      : 'border-amber-500/30 bg-amber-500/5'
                  }`}
                >
                  {/* Error Header Item */}
                  <div className="p-3 flex items-center justify-between gap-3 text-xs">
                    <button
                      onClick={() => setExpandedErrorId(isExpanded ? null : err.id)}
                      className="flex-1 flex items-center gap-2 text-left hover:opacity-80 transition-opacity"
                    >
                      {err.severity === 'error' ? (
                        <AlertCircle className="w-4 h-4 text-destructive shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-foreground truncate">
                            {err.title}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-background/80 border border-border">
                            {err.category}
                          </span>
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>

                    {/* Jump to Line Button */}
                    {onJumpToLine && (
                      <button
                        onClick={() => onJumpToLine(err.location.line, err.location.column)}
                        className="px-2.5 py-1 rounded-lg bg-background hover:bg-muted border border-border text-[11px] font-mono text-primary font-bold transition-colors shrink-0"
                        title="Editor ichida ushbu qatorga o'tish"
                      >
                        Qator: {err.location.line}:{err.location.column}
                      </button>
                    )}
                  </div>

                  {/* Expandable Deep Diagnostic Breakdown */}
                  {isExpanded && (
                    <div className="p-4 pt-1 border-t border-border/60 space-y-3 text-xs text-muted-foreground">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        {/* 1. What is wrong & Root Cause */}
                        <div className="p-3 rounded-lg bg-background/60 border border-border space-y-1.5">
                          <strong className="text-foreground font-semibold block text-[11px] font-mono">
                            🔍 NIMA XATO & SABABI:
                          </strong>
                          <p className="leading-relaxed">{err.whatIsWrong}</p>
                          <p className="text-[11px] italic text-muted-foreground/80">
                            <strong>Kelib chiqish sababi:</strong> {err.rootCause}
                          </p>
                        </div>

                        {/* 2. How to fix & Principle */}
                        <div className="p-3 rounded-lg bg-background/60 border border-border space-y-1.5">
                          <strong className="text-emerald-500 font-semibold block text-[11px] font-mono">
                            🛠️ QANDAY TUZATILADI:
                          </strong>
                          <p className="leading-relaxed text-foreground">{err.howToFix}</p>
                          <p className="text-[11px] text-muted-foreground/80">
                            <strong>Qoida:</strong> {err.correctPrinciple}
                          </p>
                        </div>
                      </div>

                      {/* 3. Educational Example */}
                      {err.educationalExample && (
                        <div className="p-3 rounded-lg bg-background/40 border border-border space-y-1.5 font-mono text-[11px]">
                          <strong className="text-foreground block uppercase text-[10px] tracking-wider">
                            Ta'limiy Misol:
                          </strong>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <div className="flex-1 p-2 rounded bg-destructive/10 text-destructive border border-destructive/20">
                              ❌ Xato: {err.educationalExample.wrong}
                            </div>
                            <div className="flex-1 p-2 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                              ✅ To'g'ri: {err.educationalExample.right}
                            </div>
                          </div>
                          <p className="text-muted-foreground text-[10px] font-sans">
                            💡 {err.educationalExample.note}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Tab 2 Content: Output Diff View */}
      {activeTab === 'diff' && diffResult && (
        <div className="p-4 space-y-4 max-h-80 overflow-y-auto text-xs">
          <div className="p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20 text-cyan-400 font-medium">
            💡 {diffResult.diffSummary}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Expected Output */}
            <div className="space-y-1.5">
              <span className="font-mono text-emerald-500 font-bold block">
                ✅ Kutilgan Natija (Expected):
              </span>
              <pre className="p-3 rounded-xl bg-black/80 text-emerald-400 font-mono text-xs overflow-x-auto border border-emerald-500/30">
                {diffResult.expectedNormalized || '(Bo\'sh)'}
              </pre>
            </div>

            {/* Actual Output */}
            <div className="space-y-1.5">
              <span className="font-mono text-amber-500 font-bold block">
                ⚠️ Siz Chiqargan Natija (Actual):
              </span>
              <pre className="p-3 rounded-xl bg-black/80 text-amber-400 font-mono text-xs overflow-x-auto border border-amber-500/30">
                {diffResult.actualNormalized || '(Bo\'sh)'}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3 Content: Progressive 4-Level Hints */}
      {activeTab === 'hints' && (
        <div className="p-4 space-y-3 max-h-80 overflow-y-auto text-xs">
          {/* Level 1: Subtle Nudge */}
          <div className="p-3.5 rounded-xl border border-border bg-card space-y-1.5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-amber-500 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" />
                1-Bosqich: Kichik Maslahat
              </span>
              <span className="text-[10px] text-emerald-500 font-bold">Ochiq</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {hintLevel1}
            </p>
          </div>

          {/* Level 2: Deep Explanation */}
          <div className="p-3.5 rounded-xl border border-border bg-card space-y-1.5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                2-Bosqich: Sabab va Tushuntirish
              </span>
              {unlockedHintLevel >= 2 ? (
                <span className="text-[10px] text-emerald-500 font-bold">Ochiq</span>
              ) : (
                <button
                  onClick={() => setUnlockedHintLevel(2)}
                  className="px-2 py-0.5 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-[10px] font-bold font-mono transition-colors"
                >
                  Ochish (2-Bosqich)
                </button>
              )}
            </div>
            {unlockedHintLevel >= 2 ? (
              <p className="text-muted-foreground leading-relaxed animate-in fade-in duration-200">
                {hintLevel2}
              </p>
            ) : (
              <p className="text-muted-foreground/50 italic text-[11px]">
                Xatoning mohiyatini chuqur tushunish uchun oching.
              </p>
            )}
          </div>

          {/* Level 3: Educational Analogous Example */}
          <div className="p-3.5 rounded-xl border border-border bg-card space-y-1.5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-purple-400 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" />
                3-Bosqich: O'xshash Misol
              </span>
              {unlockedHintLevel >= 3 ? (
                <span className="text-[10px] text-emerald-500 font-bold">Ochiq</span>
              ) : (
                <button
                  onClick={() => setUnlockedHintLevel(3)}
                  disabled={unlockedHintLevel < 2}
                  className="px-2 py-0.5 rounded bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 text-[10px] font-bold font-mono transition-colors disabled:opacity-40"
                >
                  Ochish (3-Bosqich)
                </button>
              )}
            </div>
            {unlockedHintLevel >= 3 ? (
              <pre className="whitespace-pre-line p-2.5 rounded-lg bg-black/60 font-mono text-[11px] text-slate-200 overflow-x-auto animate-in fade-in duration-200">
                {hintLevel3}
              </pre>
            ) : (
              <p className="text-muted-foreground/50 italic text-[11px]">
                To'g'ri va noto'g'ri namunaviy misolni ko'rish.
              </p>
            )}
          </div>

          {/* Level 4: Full Solution */}
          <div className="p-3.5 rounded-xl border border-border bg-card space-y-2 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-primary flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                4-Bosqich: To'liq Tayyor Yechim
              </span>
              {solutionUnlocked ? (
                <span className="text-[10px] text-emerald-500 font-bold">Ko'rsatildi</span>
              ) : (
                <button
                  onClick={() => setSolutionUnlocked(true)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-destructive/10 hover:bg-destructive/20 text-destructive text-[10px] font-bold font-mono transition-colors"
                >
                  <Unlock className="w-3 h-3" />
                  <span>Yechimni ko'rish</span>
                </button>
              )}
            </div>
            {solutionUnlocked ? (
              <div className="space-y-2 animate-in fade-in duration-200">
                <pre className="p-3 rounded-xl bg-black text-emerald-400 font-mono text-xs overflow-x-auto border border-emerald-500/30">
                  {solutionCode || hintLevel4}
                </pre>
                <p className="text-[11px] text-muted-foreground">
                  💡 Tavsiya: Kodni shunchaki ko'chirmang. Nima uchun bunday yozilganini tahlil qiling.
                </p>
              </div>
            ) : (
              <p className="text-muted-foreground/50 italic text-[11px]">
                Oxirgi chora sifatida to'liq to'g'ri yechimni ko'rishingiz mumkin.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
