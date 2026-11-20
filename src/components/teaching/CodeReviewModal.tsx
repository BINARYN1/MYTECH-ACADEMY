import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Code, 
  Cpu, 
  Eye, 
  Layers, 
  Lock,
  Play,
  RotateCcw
} from 'lucide-react';
import { CodeReviewResult } from '../../types';
import { reviewCode } from '../../services/codeReviewService';
import { useProgress } from '../../context/ProgressContext';
import { MonacoCodeEditor } from '../editor/MonacoCodeEditor';

interface CodeReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCode?: string;
  language?: string;
}

export const CodeReviewModal: React.FC<CodeReviewModalProps> = ({
  isOpen,
  onClose,
  initialCode = '<!DOCTYPE html>\n<html>\n  <head><title>Test</title></head>\n  <body>\n    <p>Salom</p>\n  </body>\n</html>',
  language = 'html'
}) => {
  const { saveCodeReviewResult, triggerCelebration } = useProgress();

  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<CodeReviewResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  if (!isOpen) return null;

  const handleRunReview = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const review = reviewCode(code, language);
      setResult(review);
      saveCodeReviewResult(review);
      if (review.overallScore >= 80) {
        triggerCelebration();
      }
      setIsAnalyzing(false);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl h-[92vh] bg-card border border-border rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <div className="p-4 sm:p-5 border-b border-border flex items-center justify-between gap-4 bg-muted/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400">
                  5-MEZONLI CODE REVIEW
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  To'g'riligi • O'qilishi • Tuzilishi • Xavfsizligi • Samaradorligi
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-foreground">
                Kodni Professional Ekspert Tahlili
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body: Split View (Editor on Left, Review Results on Right) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-border">
          
          {/* Left Column: Monaco Code Editor */}
          <div className="lg:col-span-5 flex flex-col h-full bg-slate-950/50">
            <div className="p-3 border-b border-border flex items-center justify-between bg-card/60">
              <span className="text-xs font-mono font-bold text-muted-foreground">Kodni kiriting / tahrirlang:</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground uppercase">{language}</span>
            </div>

            <div className="flex-1 min-h-[220px]">
              <MonacoCodeEditor
                value={code}
                onChange={(val) => setCode(val)}
                language={language}
                height="100%"
              />
            </div>

            <div className="p-4 border-t border-border bg-card/80 flex items-center justify-between gap-3">
              <button
                onClick={() => setCode(initialCode)}
                className="px-3 py-2 rounded-xl border border-border bg-muted/50 text-muted-foreground hover:text-foreground text-xs font-mono"
              >
                Tiklash
              </button>

              <button
                onClick={handleRunReview}
                disabled={isAnalyzing}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 fill-current" />
                <span>{isAnalyzing ? 'Tahlil qilinmoqda...' : '5 Mezon Bo\'yicha Tekshirish'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: 5 Criteria Results */}
          <div className="lg:col-span-7 overflow-y-auto p-4 sm:p-6 space-y-6">
            {result ? (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Score Summary Banner */}
                <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-mono text-muted-foreground uppercase">Umumiy Natija:</div>
                    <div className="text-2xl font-black text-foreground mt-0.5">
                      {result.overallScore} / 100 Ball
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{result.summary}</p>
                  </div>

                  <span className={`px-4 py-2 rounded-xl text-xs font-mono font-bold border ${
                    result.overallScore >= 80 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  }`}>
                    {result.rating}
                  </span>
                </div>

                {/* 5 Criteria Grid */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold text-muted-foreground uppercase">
                    5 Mezon Bo'yicha Tafsilotlar:
                  </h4>

                  {/* 1. Correctness */}
                  <div className="p-4 rounded-xl bg-muted/20 border border-border space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 font-bold text-foreground">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>1. To'g'riligi (Correctness)</span>
                      </div>
                      <span className="font-mono font-bold text-cyan-400">{result.criteria.correctness.score} / 20</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{result.criteria.correctness.feedback}</p>
                    <ul className="text-[11px] font-mono text-muted-foreground list-disc pl-4 space-y-0.5">
                      {result.criteria.correctness.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 2. Readability */}
                  <div className="p-4 rounded-xl bg-muted/20 border border-border space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 font-bold text-foreground">
                        <Eye className="w-4 h-4 text-cyan-500" />
                        <span>2. O'qilishi (Readability)</span>
                      </div>
                      <span className="font-mono font-bold text-cyan-400">{result.criteria.readability.score} / 20</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{result.criteria.readability.feedback}</p>
                    <ul className="text-[11px] font-mono text-muted-foreground list-disc pl-4 space-y-0.5">
                      {result.criteria.readability.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 3. Structure */}
                  <div className="p-4 rounded-xl bg-muted/20 border border-border space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 font-bold text-foreground">
                        <Layers className="w-4 h-4 text-purple-500" />
                        <span>3. Kod Tuzilishi (Structure)</span>
                      </div>
                      <span className="font-mono font-bold text-cyan-400">{result.criteria.structure.score} / 20</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{result.criteria.structure.feedback}</p>
                    <ul className="text-[11px] font-mono text-muted-foreground list-disc pl-4 space-y-0.5">
                      {result.criteria.structure.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 4. Security */}
                  <div className="p-4 rounded-xl bg-muted/20 border border-border space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 font-bold text-foreground">
                        <Lock className="w-4 h-4 text-amber-500" />
                        <span>4. Xavfsizligi (Security)</span>
                      </div>
                      <span className="font-mono font-bold text-cyan-400">{result.criteria.security.score} / 20</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{result.criteria.security.feedback}</p>
                    <ul className="text-[11px] font-mono text-muted-foreground list-disc pl-4 space-y-0.5">
                      {result.criteria.security.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 5. Efficiency */}
                  <div className="p-4 rounded-xl bg-muted/20 border border-border space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 font-bold text-foreground">
                        <Cpu className="w-4 h-4 text-emerald-500" />
                        <span>5. Samaradorligi (Efficiency)</span>
                      </div>
                      <span className="font-mono font-bold text-cyan-400">{result.criteria.efficiency.score} / 20</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{result.criteria.efficiency.feedback}</p>
                    <ul className="text-[11px] font-mono text-muted-foreground list-disc pl-4 space-y-0.5">
                      {result.criteria.efficiency.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Suggestions List */}
                <div className="p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-2">
                  <h5 className="text-xs font-mono font-bold text-cyan-400 uppercase">
                    Yaxshilash Uchun Tavsiyalar:
                  </h5>
                  <ul className="text-xs text-foreground space-y-1 list-disc pl-4">
                    {result.suggestions.map((sug, i) => (
                      <li key={i}>{sug}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center space-y-3 text-muted-foreground">
                <ShieldCheck className="w-12 h-12 mx-auto text-muted-foreground/40" />
                <h4 className="text-sm font-semibold text-foreground">Kodni Tahlil Qilishga Tayyor</h4>
                <p className="text-xs max-w-sm mx-auto">
                  Chap tomondagi tahrirlovchiga kodingizni yozing va "5 Mezon Bo'yicha Tekshirish" tugmasini bosing.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
