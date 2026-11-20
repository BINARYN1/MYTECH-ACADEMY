// ==========================================
// MYTECH ACADEMY — MYLANG SPACED REPETITION FLASHCARDS
// Interactive 3D Flip Card & Anki-Style SRS
// ==========================================

import React, { useState } from 'react';
import {
  Volume2,
  RotateCw,
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Award,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { VocabItem, LanguageCode } from '../../types/mylang';
import { SUPPORTED_LANGUAGES } from '../../data/languages/myLangCurriculum';

interface VocabFlashcardsProps {
  items: VocabItem[];
  langCode: LanguageCode;
  onCardReviewed?: (cardId: string, rating: 'again' | 'hard' | 'good' | 'easy') => void;
}

export const VocabFlashcards: React.FC<VocabFlashcardsProps> = ({
  items,
  langCode,
  onCardReviewed
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewedCards, setReviewedCards] = useState<Record<string, string>>({});

  const currentItem = items[currentIndex];
  const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === langCode);

  if (!currentItem) {
    return (
      <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center">
        <p className="text-sm text-slate-400">Ushbu darsda hali lug'at kartochkalari yo'q.</p>
      </div>
    );
  }

  // Play audio
  const playAudio = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(currentItem.term);
    utterance.lang = langMeta?.speechCode || 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const handleRating = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    setReviewedCards((prev) => ({ ...prev, [currentItem.id]: rating }));
    if (onCardReviewed) {
      onCardReviewed(currentItem.id, rating);
    }

    if (currentIndex < items.length - 1) {
      setIsFlipped(false);
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Completed all cards in batch
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const isCompletedAll = Object.keys(reviewedCards).length === items.length;

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span className="font-semibold text-white">SRS Lug'at Kartochkalari</span>
        </div>
        <span>
          {currentIndex + 1} / {items.length} ta so'z
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-cyan-400 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
        />
      </div>

      {/* 3D Flip Flashcard */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-full h-72 rounded-3xl bg-card border-2 border-border hover:border-primary/50 shadow-sm hover:shadow-md p-8 cursor-pointer select-none transition-all duration-300 relative flex flex-col items-center justify-center text-center group"
      >
        {/* Flip hint chip */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-muted/80 border border-border text-[11px] text-muted-foreground flex items-center gap-1.5 font-mono">
          <RotateCw className="w-3 h-3 group-hover:rotate-180 transition duration-300" />
          <span>{isFlipped ? 'Old tomoni' : 'Aylantirish'}</span>
        </div>

        {/* Audio speaker button */}
        <button
          onClick={playAudio}
          className="absolute top-4 left-4 p-2.5 rounded-full bg-muted/80 hover:bg-primary/20 text-primary border border-border transition hover:scale-105"
          title="Talaffuzni eshitish"
        >
          <Volume2 className="w-4 h-4" />
        </button>

        {!isFlipped ? (
          // FRONT: Foreign Term & Phonetic
          <div className="space-y-3 animate-fade-in">
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground font-mono">
              {currentItem.partOfSpeech}
            </span>
            <h2 className="text-3xl font-extrabold text-foreground tracking-wide">
              {currentItem.term}
            </h2>
            <p className="text-sm font-mono text-primary font-semibold">
              {currentItem.phonetic}
            </p>
            <p className="text-xs text-muted-foreground pt-2">
              (Tarjimani ko'rish uchun kartochkaga bosing)
            </p>
          </div>
        ) : (
          // BACK: Uzbek Meaning & Example
          <div className="space-y-4 animate-fade-in">
            <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider font-mono">
              O'zbekcha Ma'nosi:
            </span>
            <h3 className="text-2xl font-bold text-foreground">
              {currentItem.uzbekTranslation}
            </h3>
            
            <div className="p-3.5 rounded-xl bg-muted/50 border border-border max-w-md text-left text-xs space-y-1">
              <p className="text-primary font-medium">"{currentItem.exampleTarget}"</p>
              <p className="text-muted-foreground">"{currentItem.exampleUzbek}"</p>
            </div>
          </div>
        )}
      </div>

      {/* SRS Rating Action Buttons */}
      <div className="space-y-2">
        <span className="text-xs text-slate-400 text-center block">
          Xotirada saqlash darajangizni baholang:
        </span>
        <div className="grid grid-cols-4 gap-2.5">
          <button
            onClick={() => handleRating('again')}
            className="py-3 px-2 rounded-2xl bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800 text-xs font-semibold flex flex-col items-center gap-1 transition"
          >
            <span>Qayta</span>
            <span className="text-[10px] text-rose-400/80">1 kun</span>
          </button>

          <button
            onClick={() => handleRating('hard')}
            className="py-3 px-2 rounded-2xl bg-amber-950/60 hover:bg-amber-900 text-amber-300 border border-amber-800 text-xs font-semibold flex flex-col items-center gap-1 transition"
          >
            <span>Qiyin</span>
            <span className="text-[10px] text-amber-400/80">2 kun</span>
          </button>

          <button
            onClick={() => handleRating('good')}
            className="py-3 px-2 rounded-2xl bg-blue-950/60 hover:bg-blue-900 text-blue-300 border border-blue-800 text-xs font-semibold flex flex-col items-center gap-1 transition"
          >
            <span>Yaxshi</span>
            <span className="text-[10px] text-blue-400/80">4 kun</span>
          </button>

          <button
            onClick={() => handleRating('easy')}
            className="py-3 px-2 rounded-2xl bg-emerald-950/60 hover:bg-emerald-900 text-emerald-300 border border-emerald-800 text-xs font-semibold flex flex-col items-center gap-1 transition"
          >
            <span>Oson</span>
            <span className="text-[10px] text-emerald-400/80">7 kun</span>
          </button>
        </div>
      </div>

      {/* Navigation arrows */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => {
            setIsFlipped(false);
            setCurrentIndex((prev) => Math.max(0, prev - 1));
          }}
          disabled={currentIndex === 0}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 text-xs flex items-center gap-1.5 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Oldingi so'z</span>
        </button>

        <button
          onClick={() => {
            setIsFlipped(false);
            setCurrentIndex((prev) => Math.min(items.length - 1, prev + 1));
          }}
          disabled={currentIndex === items.length - 1}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 text-xs flex items-center gap-1.5 transition"
        >
          <span>Keyingi so'z</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
