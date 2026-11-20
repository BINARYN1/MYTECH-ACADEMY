import React, { useState } from 'react';
import { 
  BookOpen, 
  Code, 
  HelpCircle, 
  Layers, 
  Terminal, 
  AlertTriangle, 
  Sparkles, 
  ChevronRight, 
  Check, 
  Play, 
  ArrowRight,
  Info
} from 'lucide-react';
import { TeachingBlock } from '../../types';

interface TeachingBlocksViewerProps {
  blocks: TeachingBlock[];
  language?: string;
}

export const TeachingBlocksViewer: React.FC<TeachingBlocksViewerProps> = ({
  blocks,
  language = 'python'
}) => {
  const [activeBlockIdx, setActiveBlockIdx] = useState(0);
  const [selectedExampleLevel, setSelectedExampleLevel] = useState<number>(0);

  if (!blocks || blocks.length === 0) {
    return null;
  }

  const currentBlock = blocks[activeBlockIdx] || blocks[0];

  return (
    <div className="space-y-6">
      {/* Block Stepper / Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-[#263244]">
        {blocks.map((block, idx) => {
          const isActive = idx === activeBlockIdx;
          return (
            <button
              key={idx}
              onClick={() => {
                setActiveBlockIdx(idx);
                setSelectedExampleLevel(0);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-[#06B6D4] text-[#0B0F19] shadow-sm'
                  : 'bg-[#111827] text-[#94A3B8] border border-[#263244] hover:text-[#F1F5F9]'
              }`}
            >
              <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold ${
                isActive ? 'bg-[#0B0F19] text-[#06B6D4]' : 'bg-[#151D2D] text-[#94A3B8]'
              }`}>
                {idx + 1}
              </span>
              <span>{block.conceptName}</span>
            </button>
          );
        })}
      </div>

      {/* Main Concept Card */}
      <div className="rounded-2xl bg-[#111827] border border-[#263244] overflow-hidden text-[#F1F5F9] shadow-sm space-y-6 p-6">
        {/* Title & Core Overview */}
        <div className="space-y-2 border-b border-[#263244] pb-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#06B6D4]">
            <span>{activeBlockIdx + 1}-TUSHUNCHA TAHLILI</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#F1F5F9] tracking-tight">
            {currentBlock.conceptName}
          </h3>
        </div>

        {/* 1. What is it? & Why needed? & Where used? (3-card grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#263244] space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#06B6D4]">
              <Info className="w-3.5 h-3.5" />
              <span>1. BU NIMA?</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {currentBlock.whatIsIt}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#263244] space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#22C55E]">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>2. NIMA UCHUN KERAK?</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {currentBlock.whyNeeded}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#263244] space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#F59E0B]">
              <Layers className="w-3.5 h-3.5" />
              <span>3. QAYERDA ISHLATILADI?</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {currentBlock.whereUsed}
            </p>
          </div>
        </div>

        {/* 2. Syntax Box */}
        <div className="p-4 rounded-xl bg-[#151D2D] border border-[#263244] space-y-2">
          <div className="text-xs font-mono font-bold text-[#94A3B8] uppercase">
            Umumiy Sintaksisi (Syntax Formula):
          </div>
          <div className="p-3 rounded-lg bg-[#0B0F19] border border-[#263244] font-mono text-xs text-[#06B6D4]">
            <code>{currentBlock.syntax}</code>
          </div>
        </div>

        {/* 3. Base Code Example & Output */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
            <span className="font-bold text-[#F1F5F9] flex items-center gap-1.5">
              <Code className="w-4 h-4 text-[#06B6D4]" />
              <span>Namunaviy Kod Misoli:</span>
            </span>
            <span className="text-[11px] uppercase">{language}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Code */}
            <div className="lg:col-span-7 rounded-xl bg-[#0B0F19] border border-[#263244] p-4 font-mono text-xs overflow-x-auto text-[#F1F5F9] leading-relaxed">
              <pre>{currentBlock.codeExample}</pre>
            </div>

            {/* Execution Output */}
            <div className="lg:col-span-5 rounded-xl bg-[#0B0F19] border border-[#263244] p-4 flex flex-col justify-between space-y-2 font-mono text-xs">
              <div className="text-[11px] font-bold text-[#22C55E] flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" />
                <span>KODNING NATIJASI (OUTPUT):</span>
              </div>
              <div className="p-2.5 rounded bg-[#151D2D] border border-[#263244] text-[#22C55E] flex-1">
                <pre className="whitespace-pre-wrap">{currentBlock.executionOutput}</pre>
              </div>
              <div className="text-[10px] text-[#94A3B8]">
                {language === 'html' ? '* Brauzer ushbu HTML natijasini ekranda chizadi.' : '* Interpretator ushbu natijani ekranga chop etadi.'}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Line-by-Line Breakdown */}
        {currentBlock.lineByLineExplanation && currentBlock.lineByLineExplanation.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-[#F1F5F9] uppercase tracking-wider">
              Har Bir Qatorning Qatorma-Qator Izohi:
            </h4>
            <div className="space-y-2">
              {currentBlock.lineByLineExplanation.map((item, lIdx) => (
                <div
                  key={lIdx}
                  className="p-3 rounded-xl bg-[#0B0F19] border border-[#263244] flex flex-col sm:flex-row sm:items-start gap-3 text-xs"
                >
                  <div className="p-2 rounded bg-[#151D2D] font-mono text-[#06B6D4] text-xs font-bold shrink-0 sm:min-w-[200px]">
                    <code>{item.line}</code>
                  </div>
                  <div className="text-[#94A3B8] leading-relaxed flex-1 pt-1">
                    {item.explanation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. Token Anatomy (Belgi va Parametrlar Izohi) */}
        {currentBlock.tokenAnatomy && currentBlock.tokenAnatomy.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-[#F1F5F9] uppercase tracking-wider">
              Koddagi Muhim Belgilar va Parametrlar Anatomiyasi:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {currentBlock.tokenAnatomy.map((tok, tIdx) => (
                <div
                  key={tIdx}
                  className="p-3.5 rounded-xl bg-[#0B0F19] border border-[#263244] space-y-1.5 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#151D2D] border border-[#263244] font-mono text-[#06B6D4] font-bold">
                      {tok.token}
                    </span>
                  </div>
                  <p className="text-[#94A3B8] text-[11px] leading-relaxed">
                    {tok.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. Progressive Code Examples (1-oddiy, 2-murakkabroq, 3-integratsiyalashgan) */}
        {currentBlock.progressiveExamples && currentBlock.progressiveExamples.length > 0 && (
          <div className="space-y-4 pt-2 border-t border-[#263244]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h4 className="text-xs font-mono font-bold text-[#F1F5F9] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#06B6D4]" />
                <span>Bosqichma-Bosqich Murakkablashuvchi Misollar (3 Bosqich):</span>
              </h4>

              {/* Level Selector */}
              <div className="flex items-center gap-1.5 p-1 bg-[#0B0F19] border border-[#263244] rounded-xl overflow-x-auto">
                {currentBlock.progressiveExamples.map((ex, eIdx) => (
                  <button
                    key={eIdx}
                    onClick={() => setSelectedExampleLevel(eIdx)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all whitespace-nowrap ${
                      selectedExampleLevel === eIdx
                        ? 'bg-[#06B6D4] text-[#0B0F19]'
                        : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                    }`}
                  >
                    {ex.levelTitle}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Progressive Example Body */}
            {currentBlock.progressiveExamples[selectedExampleLevel] && (
              <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#263244] space-y-3">
                <div className="font-bold text-xs font-mono text-[#06B6D4]">
                  {currentBlock.progressiveExamples[selectedExampleLevel].levelTitle}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                  <div className="lg:col-span-8 p-3 rounded-lg bg-[#151D2D] font-mono text-xs text-[#F1F5F9] overflow-x-auto">
                    <pre>{currentBlock.progressiveExamples[selectedExampleLevel].code}</pre>
                  </div>
                  <div className="lg:col-span-4 p-3 rounded-lg bg-[#151D2D] border border-[#263244] font-mono text-xs space-y-1">
                    <div className="text-[10px] text-[#94A3B8] uppercase">Kutilgan Natija:</div>
                    <div className="text-[#22C55E] font-bold">
                      {currentBlock.progressiveExamples[selectedExampleLevel].output}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  <strong className="text-[#F1F5F9]">Tushuntirish:</strong> {currentBlock.progressiveExamples[selectedExampleLevel].explanation}
                </p>
              </div>
            )}
          </div>
        )}

        {/* 7. Common Mistakes (Ko'p uchraydigan xatolar) */}
        {currentBlock.commonMistakes && currentBlock.commonMistakes.length > 0 && (
          <div className="space-y-3 pt-2 border-t border-[#263244]">
            <h4 className="text-xs font-mono font-bold text-[#EF4444] uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              <span>Ko'p Uchraydigan Xatolar va Bartaraf Etish:</span>
            </h4>

            <div className="space-y-3">
              {currentBlock.commonMistakes.map((mis, mIdx) => (
                <div
                  key={mIdx}
                  className="p-4 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 space-y-3 text-xs"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-[#EF4444]">{mis.errorName}</span>
                    <span className="text-[10px] text-[#94A3B8]">Sintaktik / Semantik xato</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-[#0B0F19] border border-[#EF4444]/40 font-mono text-xs text-[#EF4444]">
                      <div className="text-[10px] text-[#94A3B8] uppercase mb-1">❌ XATO YOZILGAN KOD:</div>
                      <pre className="whitespace-pre-wrap">{mis.wrongCode}</pre>
                    </div>

                    <div className="p-3 rounded-lg bg-[#0B0F19] border border-[#22C55E]/40 font-mono text-xs text-[#22C55E]">
                      <div className="text-[10px] text-[#94A3B8] uppercase mb-1">✓ TO'G'RILANGAN KOD:</div>
                      <pre className="whitespace-pre-wrap">{mis.fixedCode}</pre>
                    </div>
                  </div>

                  <p className="text-xs text-[#F1F5F9] leading-relaxed">
                    <strong className="text-[#EF4444]">Sababi:</strong> {mis.whyWrong}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next Concept button */}
        {activeBlockIdx < blocks.length - 1 && (
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => {
                setActiveBlockIdx(prev => prev + 1);
                setSelectedExampleLevel(0);
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#06B6D4] text-[#0B0F19] font-bold text-xs shadow-sm hover:opacity-90 transition-opacity"
            >
              <span>Keyingi tushunchaga o'tish ({blocks[activeBlockIdx + 1]?.conceptName})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
