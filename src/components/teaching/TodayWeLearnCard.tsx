import React from 'react';
import { 
  Target, 
  BookOpen, 
  Code, 
  CheckCircle2, 
  Clock, 
  ArrowLeftRight, 
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';
import { TodayWeLearn } from '../../types';

interface TodayWeLearnCardProps {
  data?: TodayWeLearn;
  fallbackTitle?: string;
  fallbackDuration?: number;
}

export const TodayWeLearnCard: React.FC<TodayWeLearnCardProps> = ({
  data,
  fallbackTitle = 'Dars Rejasi',
  fallbackDuration = 25
}) => {
  if (!data) {
    return (
      <div className="p-5 sm:p-6 rounded-2xl bg-[#111827] border border-[#263244] text-[#F1F5F9] space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#06B6D4]">
          <Target className="w-4 h-4" />
          <span>BUGUN NIMALARNI O'RGANAMIZ?</span>
        </div>
        <h3 className="text-base sm:text-lg font-bold text-[#F1F5F9]">{fallbackTitle}</h3>
        <p className="text-xs text-[#94A3B8]">
          Ushbu darsda siz yangi dasturlash tushunchalarini o'rganasiz, namunaviy kodlarni tahlil qilasiz, 6 ta sinf ishi va 5 ta uy vazifasini bajarasiz.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-[#111827] border border-[#263244] overflow-hidden text-[#F1F5F9] shadow-sm">
      {/* Header bar */}
      <div className="p-5 sm:p-6 border-b border-[#263244] bg-[#151D2D] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#06B6D4]">
            <Target className="w-4 h-4" />
            <span>BUGUN NIMALARNI O'RGANAMIZ?</span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#F1F5F9] tracking-tight">
            {data.lessonTitle}
          </h2>
          <p className="text-xs text-[#94A3B8] leading-relaxed max-w-2xl">
            <strong className="text-[#F1F5F9]">Asosiy Maqsad:</strong> {data.goal}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="px-3 py-1.5 rounded-xl bg-[#0B0F19] border border-[#263244] flex items-center gap-1.5 text-xs font-mono text-[#94A3B8]">
            <Clock className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>{data.estimatedDurationMinutes || fallbackDuration} daqiqa</span>
          </div>
        </div>
      </div>

      {/* Grid: Concepts, Functions, What you'll achieve */}
      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Col 1: Concepts */}
        <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#263244] space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#06B6D4]">
            <Layers className="w-4 h-4" />
            <span>O'rganiladigan Tushunchalar:</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#94A3B8]">
            {data.concepts.map((concept, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#06B6D4] font-bold shrink-0">{idx + 1}.</span>
                <span className="text-[#F1F5F9]">{concept}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 2: Functions & Keywords */}
        <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#263244] space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#22C55E]">
            <Code className="w-4 h-4" />
            <span>Funksiyalar va Kalit Kodlar:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.functionsAndKeywords.map((codeItem, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-[#151D2D] border border-[#263244] text-[#06B6D4] font-mono text-xs font-bold"
              >
                {codeItem}
              </span>
            ))}
          </div>
        </div>

        {/* Col 3: What you can do at the end */}
        <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#263244] space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#F59E0B]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Dars Yakunida Qila Olasiz:</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#94A3B8]">
            {data.whatYouCanDoAtEnd.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#22C55E] font-bold shrink-0">✓</span>
                <span className="text-[#F1F5F9]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Prerequisite & Connection */}
      {data.prerequisitesOrConnection && (
        <div className="px-5 py-3 bg-[#151D2D] border-t border-[#263244] flex items-center gap-2 text-xs text-[#94A3B8]">
          <ArrowLeftRight className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />
          <span>
            <strong className="text-[#F1F5F9]">Oldingi dars bilan bog'liqligi:</strong> {data.prerequisitesOrConnection}
          </span>
        </div>
      )}
    </div>
  );
};
