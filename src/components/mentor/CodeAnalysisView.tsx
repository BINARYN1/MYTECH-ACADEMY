import React, { useState } from 'react';
import { 
  Code2, 
  Terminal, 
  AlertTriangle, 
  Sparkles, 
  Check, 
  Copy, 
  Layers, 
  ChevronRight,
  Info,
  Bug,
  Lightbulb
} from 'lucide-react';
import { InteractiveCodeAnalysis } from '../../types/mentor';

interface CodeAnalysisViewProps {
  analysis: InteractiveCodeAnalysis;
}

export const CodeAnalysisView: React.FC<CodeAnalysisViewProps> = ({ analysis }) => {
  const [activeTab, setActiveTab] = useState<'original' | 'lines' | 'output' | 'errors' | 'improved' | 'hints'>('lines');
  const [selectedLineIndex, setSelectedLineIndex] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selectedLine = analysis.lines[selectedLineIndex] || analysis.lines[0];

  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden space-y-0 my-3">
      {/* Top Header */}
      <div className="p-3 bg-muted/40 border-b border-border flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          <span className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
            INTERAKTIV KOD TAHLILI ({analysis.language})
          </span>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center p-1 bg-muted rounded-xl text-xs overflow-x-auto gap-1">
          <button
            onClick={() => setActiveTab('original')}
            className={`px-2.5 py-1 rounded-lg font-mono transition-all ${
              activeTab === 'original' ? 'bg-card text-foreground font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Original
          </button>
          <button
            onClick={() => setActiveTab('lines')}
            className={`px-2.5 py-1 rounded-lg font-mono transition-all ${
              activeTab === 'lines' ? 'bg-card text-cyan-500 font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Qatorma-Qator
          </button>
          <button
            onClick={() => setActiveTab('hints')}
            className={`px-2.5 py-1 rounded-lg font-mono transition-all ${
              activeTab === 'hints' ? 'bg-card text-amber-500 font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Maslahatlar
          </button>
          <button
            onClick={() => setActiveTab('errors')}
            className={`px-2.5 py-1 rounded-lg font-mono transition-all ${
              activeTab === 'errors' ? 'bg-card text-rose-500 font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Xatolar ({analysis.detectedErrors.length})
          </button>
          <button
            onClick={() => setActiveTab('improved')}
            className={`px-2.5 py-1 rounded-lg font-mono transition-all ${
              activeTab === 'improved' ? 'bg-card text-purple-500 font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Clean Code
          </button>
          <button
            onClick={() => setActiveTab('output')}
            className={`px-2.5 py-1 rounded-lg font-mono transition-all ${
              activeTab === 'output' ? 'bg-card text-emerald-500 font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Natija
          </button>
        </div>
      </div>

      {/* TAB 1: ORIGINAL CODE */}
      {activeTab === 'original' && (
        <div className="p-4 bg-slate-950 font-mono text-xs space-y-2 relative">
          <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
            <span>Original Foydalanuvchi Kodi:</span>
            <button
              onClick={() => handleCopy(analysis.originalCode)}
              className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-[11px] flex items-center gap-1"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>Nusxa olish</span>
            </button>
          </div>
          <pre className="text-slate-100 whitespace-pre-wrap leading-relaxed overflow-x-auto">
            {analysis.originalCode}
          </pre>
        </div>
      )}

      {/* TAB 2: LINE BY LINE */}
      {activeTab === 'lines' && (
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-border">
          {/* Line list */}
          <div className="md:col-span-6 max-h-[360px] overflow-y-auto p-2 space-y-1 bg-muted/20 font-mono text-xs">
            {analysis.lines.map((line, idx) => (
              <button
                key={line.lineNumber}
                onClick={() => setSelectedLineIndex(idx)}
                className={`w-full text-left p-2 rounded-lg flex items-start gap-2.5 transition-all ${
                  selectedLineIndex === idx
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                    : 'hover:bg-muted/60 text-muted-foreground hover:text-foreground'
                }`}
              >
                <span className="text-[10px] opacity-40 select-none min-w-[20px] text-right">
                  {line.lineNumber}
                </span>
                <span className="truncate flex-1 font-mono">{line.code || '<bo\'sh qator>'}</span>
                {selectedLineIndex === idx && <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
              </button>
            ))}
          </div>

          {/* Line explanation */}
          <div className="md:col-span-6 p-4 space-y-3 bg-card min-h-[220px]">
            {selectedLine ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="text-xs font-mono font-bold text-foreground">
                    {selectedLine.lineNumber}-qator tahlili:
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground">
                    Line {selectedLine.lineNumber}
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 font-mono text-xs text-cyan-300 border border-slate-800">
                  {selectedLine.code}
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
                    Qator Vazifasi:
                  </span>
                  <p className="text-xs text-foreground leading-relaxed">
                    {selectedLine.explanation}
                  </p>
                </div>

                {selectedLine.tokens && selectedLine.tokens.length > 0 && (
                  <div className="pt-2 border-t border-border space-y-2">
                    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
                      Tokenlar va Sintaksis Elementlari:
                    </span>
                    <div className="space-y-1.5">
                      {selectedLine.tokens.map((token, tIdx) => (
                        <div key={tIdx} className="p-2 rounded bg-muted/50 border border-border text-[11px] space-y-0.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono font-bold text-primary">{token.token}</span>
                            <span className="text-[10px] text-muted-foreground">{token.meaning}</span>
                          </div>
                          <p className="text-muted-foreground">{token.role}</p>
                          {token.rule && (
                            <p className="text-[10px] text-amber-500 italic">Qoida: {token.rule}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-xs text-muted-foreground italic">
                Tahlil qilish uchun chap tomondan qatorni bosing.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB HINTS: PEDAGOGICAL HINTS */}
      {activeTab === 'hints' && (
        <div className="p-4 space-y-3 bg-card">
          <div className="flex items-center gap-2 text-amber-500 font-bold text-xs border-b border-border pb-2">
            <Lightbulb className="w-4 h-4" />
            <span>Pedagogik Maslahatlar & Yo'nalishlar:</span>
          </div>
          {analysis.pedagogicalHints && analysis.pedagogicalHints.length > 0 ? (
            <div className="space-y-2">
              {analysis.pedagogicalHints.map((hint, hIdx) => (
                <div key={hIdx} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-500 font-bold flex items-center justify-center shrink-0 text-[10px]">
                    {hIdx + 1}
                  </span>
                  <span className="text-foreground leading-relaxed">{hint}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">Ushbu kod uchun qo'shimcha maslahatlar mavjud emas.</p>
          )}
        </div>
      )}

      {/* TAB 3: OUTPUT */}
      {activeTab === 'output' && (
        <div className="p-4 bg-slate-950 font-mono text-xs space-y-2 text-slate-100">
          <div className="flex items-center gap-2 text-cyan-400 text-xs border-b border-slate-800 pb-2">
            <Terminal className="w-4 h-4" />
            <span>Kutilayotgan Natija (Expected Output):</span>
          </div>
          <pre className="p-3 text-emerald-400 whitespace-pre-wrap leading-relaxed">
            {analysis.expectedOutput}
          </pre>

          {analysis.howItWorksStepByStep && (
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-300">
              <span className="text-cyan-400 font-mono text-[11px] block uppercase">
                Bosqichma-bosqich qanday ishlaydi:
              </span>
              {analysis.howItWorksStepByStep.map((step, sIdx) => (
                <div key={sIdx} className="flex items-start gap-2">
                  <span className="text-cyan-500 font-bold">&rarr;</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: ERRORS & WARNINGS */}
      {activeTab === 'errors' && (
        <div className="p-4 space-y-3 bg-card">
          {analysis.detectedErrors.length > 0 ? (
            analysis.detectedErrors.map((err, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-rose-500 font-bold">
                  <Bug className="w-4 h-4 shrink-0" />
                  <span>{err.title}</span>
                </div>
                <p className="text-foreground leading-relaxed">{err.description}</p>
                <div className="pt-1 text-[11px] font-mono text-emerald-500">
                  <strong>Tavsiya etilgan yechim: </strong>
                  {err.suggestedFix}
                </div>
              </div>
            ))
          ) : (
            <div className="p-6 text-center text-xs text-emerald-500 space-y-1">
              <Check className="w-6 h-6 mx-auto" />
              <p className="font-bold">Kodda jiddiy sintaktik yoki xavfsizlik xatolari aniqlanmadi!</p>
              <p className="text-muted-foreground text-[11px]">Siz toza va xavfsiz kod yozishga intilmoqdasiz.</p>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: IMPROVED CODE */}
      {activeTab === 'improved' && (
        <div className="p-4 bg-slate-950 font-mono text-xs space-y-3 relative">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-purple-400 font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Optimallashtirilgan va Tozalangan Variant (Clean Code):</span>
            </span>
            <button
              onClick={() => handleCopy(analysis.improvedCode)}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Nusxalandi' : 'Nusxa olish'}</span>
            </button>
          </div>

          <pre className="text-emerald-400 whitespace-pre-wrap leading-relaxed overflow-x-auto">
            {analysis.improvedCode}
          </pre>

          {analysis.improvementsExplanation && (
            <div className="pt-2 border-t border-slate-800 space-y-1 text-[11px] text-slate-400">
              <span className="text-purple-400 font-bold block uppercase">Kiritilgan yaxshilanishlar:</span>
              {analysis.improvementsExplanation.map((imp, iIdx) => (
                <div key={iIdx} className="flex items-start gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>{imp}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
