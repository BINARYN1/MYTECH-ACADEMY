import React, { useState } from 'react';
import { 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  Lightbulb, 
  RotateCcw, 
  Sparkles, 
  Check, 
  X,
  Target
} from 'lucide-react';
import { WeaknessTopic } from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { generateDrillForWeakness, WeaknessDrill } from '../../services/weaknessDetectorService';

export const WeaknessDetectorCard: React.FC = () => {
  const { progress, clearWeakness } = useProgress();
  const weaknesses = progress.detectedWeaknesses || [];

  const [activeDrill, setActiveDrill] = useState<{ weakness: WeaknessTopic; drill: WeaknessDrill } | null>(null);
  const [drillInput, setDrillInput] = useState('');
  const [drillSuccess, setDrillSuccess] = useState(false);
  const [drillError, setDrillError] = useState('');

  const handleLaunchDrill = (weakness: WeaknessTopic) => {
    const drill = generateDrillForWeakness(weakness);
    setActiveDrill({ weakness, drill });
    setDrillInput(drill.starterCode);
    setDrillSuccess(false);
    setDrillError('');
  };

  const handleVerifyDrill = () => {
    if (!activeDrill) return;
    const cleanInput = drillInput.trim();
    if (cleanInput.includes(activeDrill.drill.requiredPattern)) {
      setDrillSuccess(true);
      setDrillError('');
    } else {
      setDrillSuccess(false);
      setDrillError(`Yechim noto'g'ri. Talab qilingan '${activeDrill.drill.requiredPattern}' qoidasiga amal qiling.`);
    }
  };

  const handleCompleteAndResolve = () => {
    if (!activeDrill) return;
    clearWeakness(activeDrill.weakness.id);
    setActiveDrill(null);
  };

  return (
    <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-500">
            <AlertTriangle className="w-4 h-4" />
            <span>WEAKNESS DETECTOR & GAP ANALYZER</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">
            Zaif Mavzular Tahlili
          </h3>
          <p className="text-xs text-muted-foreground">
            Test va amaliyotlarda yo'l qo'yilgan xatoliklaringiz tahlili va maxsus mashqlar orqali bo'shliqlarni to'ldirish.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 font-mono text-xs font-bold shrink-0">
          Aniqlangan: {weaknesses.length} ta mavzu
        </span>
      </div>

      {/* Interactive Drill Runner */}
      {activeDrill && (
        <div className="p-6 rounded-2xl bg-amber-950/20 border border-amber-500/40 space-y-4 animate-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-500 font-bold uppercase">Bo'shliqni Yo'qotish Mashqi</span>
            <button
              onClick={() => setActiveDrill(null)}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div>
            <h4 className="text-sm font-bold text-foreground">{activeDrill.weakness.topicName}</h4>
            <p className="text-xs text-muted-foreground mt-0.5">{activeDrill.drill.instruction}</p>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-mono text-muted-foreground">Kodni to'g'ri yozing:</div>
            <textarea
              value={drillInput}
              onChange={(e) => setDrillInput(e.target.value)}
              rows={3}
              className="w-full p-3 rounded-xl bg-slate-950 border border-border font-mono text-xs text-foreground focus:outline-none focus:border-amber-500"
            />
          </div>

          {drillError && (
            <p className="text-xs text-destructive font-mono">{drillError}</p>
          )}

          {drillSuccess ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>To'g'ri yechildi! Bo'shliq muvaffaqiyatli bartaraf etildi.</span>
              </div>
              <button
                onClick={handleCompleteAndResolve}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 shadow-sm transition-all active:scale-95"
              >
                Tugatish (+30 XP)
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-muted-foreground">
                Maslahat: {activeDrill.drill.explanation}
              </span>
              <button
                onClick={handleVerifyDrill}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
              >
                Tekshirish
              </button>
            </div>
          )}
        </div>
      )}

      {/* Weakness List */}
      <div className="space-y-3">
        {weaknesses.length > 0 ? (
          <div className="divide-y divide-border">
            {weaknesses.map(w => (
              <div key={w.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground">
                      {w.category}
                    </span>
                    <span className="text-[11px] font-mono text-amber-500">
                      {w.mistakeCount} marta adashilgan
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-foreground">{w.topicName}</h4>
                  <p className="text-xs text-muted-foreground">
                    💡 <strong>Sabab:</strong> {w.reason}
                  </p>
                </div>

                <button
                  onClick={() => handleLaunchDrill(w)}
                  className="self-start sm:self-auto flex items-center gap-2 px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 border border-border text-foreground text-xs font-semibold hover:border-amber-500/50 transition-colors"
                >
                  <Target className="w-3.5 h-3.5 text-amber-500" />
                  <span>Qayta Mustahkamlash</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Ajoyib! Hozirda aniqlangan zaif mavzular mavjud emas.</span>
          </div>
        )}
      </div>
    </div>
  );
};
