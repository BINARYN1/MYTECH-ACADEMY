import React, { useState } from 'react';
import { 
  Calendar, 
  RotateCcw, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  AlertCircle,
  HelpCircle,
  Flame,
  Zap
} from 'lucide-react';
import { RevisionItem } from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { 
  getDueRevisions, 
  getUpcomingRevisions, 
  getMasteredRevisions 
} from '../../services/spacedRepetitionService';

export const SmartRevisionPanel: React.FC = () => {
  const { progress, saveRevisionResult, triggerCelebration } = useProgress();
  const [activeDrillItem, setActiveDrillItem] = useState<RevisionItem | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const dueItems = getDueRevisions(progress);
  const upcomingItems = getUpcomingRevisions(progress);
  const masteredItems = getMasteredRevisions(progress);

  const handleStartDrill = (item: RevisionItem) => {
    setActiveDrillItem(item);
    setShowAnswer(false);
  };

  const handleRateDrill = (quality: number, remembered: boolean) => {
    if (!activeDrillItem) return;
    saveRevisionResult(activeDrillItem.id, remembered, quality);
    if (remembered) triggerCelebration();
    setActiveDrillItem(null);
    setShowAnswer(false);
  };

  return (
    <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400">
            <RotateCcw className="w-4 h-4" />
            <span>SMART REVISION (SPACED REPETITION)</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">
            Oraliq Takrorlash Tizimi
          </h3>
          <p className="text-xs text-muted-foreground">
            Ebbingauz unutish egri chizig'iga asoslangan: 1 kun, 3 kun, 7 kun, 14 kun va 30 kunlik oraliqlarda bilimlarni mustahkamlash.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs font-bold">
            Bugun: {dueItems.length} ta dars
          </span>
        </div>
      </div>

      {/* Active Drill Card (if user is practicing) */}
      {activeDrillItem ? (
        <div className="p-6 rounded-2xl bg-cyan-950/20 border border-cyan-500/40 space-y-4 animate-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-400 font-bold uppercase">Tezkor Qayta Xotirlash Mashqi</span>
            <span className="text-muted-foreground">Dars: {activeDrillItem.title}</span>
          </div>

          <div className="p-4 rounded-xl bg-card border border-border">
            <p className="text-sm font-semibold text-foreground">
              {activeDrillItem.keyQuestion}
            </p>
          </div>

          {!showAnswer ? (
            <button
              onClick={() => setShowAnswer(true)}
              className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
            >
              Javobni Ko'rsatish
            </button>
          ) : (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-4 rounded-xl bg-muted/60 border border-border text-xs text-foreground font-mono">
                <span className="text-muted-foreground block mb-1">To'g'ri tushuntirish:</span>
                {activeDrillItem.keyAnswer}
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-mono text-muted-foreground text-center">
                  Qanchalik oson esladingiz?
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleRateDrill(1, false)}
                    className="p-2.5 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-bold hover:bg-destructive/20 transition-all"
                  >
                    Qiynaldim (1 kun)
                  </button>
                  <button
                    onClick={() => handleRateDrill(3, true)}
                    className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold hover:bg-amber-500/20 transition-all"
                  >
                    Esladim (3-7 kun)
                  </button>
                  <button
                    onClick={() => handleRateDrill(5, true)}
                    className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold hover:bg-emerald-500/20 transition-all"
                  >
                    Juda Oson (14-30 kun)
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : null}

      {/* Revisions Due Today */}
      <div className="space-y-3">
        <h4 className="text-xs font-mono uppercase text-muted-foreground font-bold flex items-center gap-2">
          <Calendar className="w-4 h-4 text-cyan-400" />
          <span>Bugun Takrorlanishi Kerak Bo'lgan Mavzular ({dueItems.length})</span>
        </h4>

        {dueItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {dueItems.map(item => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-muted/30 border border-border flex items-center justify-between gap-3 hover:border-cyan-500/40 transition-colors"
              >
                <div>
                  <h5 className="text-xs font-bold text-foreground">{item.title}</h5>
                  <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
                    Oraliq: {item.intervalDays} kun • Takrorlash soni: {item.repetitionCount}
                  </p>
                </div>

                <button
                  onClick={() => handleStartDrill(item)}
                  className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shrink-0 shadow-sm transition-all active:scale-95"
                >
                  Takrorlash
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground p-3 rounded-xl bg-muted/20 border border-border">
            Bugun uchun barcha oraliq takrorlashlar bajarildi. Barakalla!
          </p>
        )}
      </div>

      {/* Upcoming Revisions Queue */}
      <div className="space-y-3 pt-2">
        <h4 className="text-xs font-mono uppercase text-muted-foreground font-bold flex items-center gap-2">
          <Clock className="w-4 h-4 text-purple-400" />
          <span>Kelgusi Takrorlashlar Rejasi ({upcomingItems.length})</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {upcomingItems.slice(0, 6).map(item => (
            <div key={item.id} className="p-3 rounded-xl bg-muted/20 border border-border text-xs">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground">
                {item.nextReviewDate}
              </span>
              <p className="text-xs font-semibold text-foreground line-clamp-1 mt-1">
                {item.title}
              </p>
              <span className="text-[10px] font-mono text-muted-foreground">
                {item.intervalDays} kunlik oraliqda
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
