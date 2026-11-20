// ============================================================================
// MYLANG — VOCABULARY & LISTENING CHALLENGE (REDESIGNED)
// Unified Design System (Light/Dark mode), Uniform Flashcards, Interactive 3-Stage
// ============================================================================

import React, { useState } from 'react';
import {
  Volume2,
  Play,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Headphones,
  EyeOff,
  Zap,
  HelpCircle,
  Check,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  ChallengeTopic,
  ChallengeStage,
  WordDiffResult,
  ListeningAttemptResult
} from '../../types/mylangChallenge';
import { LISTENING_CHALLENGE_TOPICS } from '../../data/languages/listeningChallengeData';

interface VocabularyListeningChallengeProps {
  onChallengeCompleted?: (earnedXp: number) => void;
}

export const VocabularyListeningChallenge: React.FC<VocabularyListeningChallengeProps> = ({
  onChallengeCompleted
}) => {
  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number>(0);
  const [stage, setStage] = useState<ChallengeStage>('learn');
  
  // Image Challenge State
  const [imageWordIndex, setImageWordIndex] = useState<number>(0);
  const [imageAnswerInput, setImageAnswerInput] = useState<string>('');
  const [imageFeedback, setImageFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [correctImageCount, setCorrectImageCount] = useState<number>(0);

  // Listen & Type State
  const [sentenceIndex, setSentenceIndex] = useState<number>(0);
  const [listenInput, setListenInput] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [attemptResult, setAttemptResult] = useState<ListeningAttemptResult | null>(null);
  const [totalXpEarned, setTotalXpEarned] = useState<number>(0);

  const topic: ChallengeTopic = LISTENING_CHALLENGE_TOPICS[selectedTopicIndex] || LISTENING_CHALLENGE_TOPICS[0];
  const currentSentence = topic.sentences[sentenceIndex] || topic.sentences[0];
  const currentWord = topic.words[imageWordIndex] || topic.words[0];

  // Audio Engine
  const playAudio = (text: string, rate: number = 1.0) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = currentSentence?.audioVoiceLang || 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  // Evaluation engine
  const evaluateSentence = (userText: string, targetText: string): ListeningAttemptResult => {
    const cleanUser = userText.trim().toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?!]/g, '');
    const cleanTarget = targetText.trim().toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?!]/g, '');

    const userTokens = cleanUser.split(/\s+/).filter(Boolean);
    const targetTokens = cleanTarget.split(/\s+/).filter(Boolean);

    const diffTokens: WordDiffResult[] = [];
    let correctMatches = 0;

    targetTokens.forEach((expectedWord, i) => {
      const userWord = userTokens[i];
      if (!userWord) {
        diffTokens.push({
          expected: expectedWord,
          actual: '(qolib ketdi)',
          isCorrect: false,
          type: 'missing'
        });
      } else if (userWord === expectedWord) {
        diffTokens.push({
          expected: expectedWord,
          actual: userWord,
          isCorrect: true,
          type: 'correct'
        });
        correctMatches++;
      } else {
        diffTokens.push({
          expected: expectedWord,
          actual: userWord,
          isCorrect: false,
          type: 'typo'
        });
      }
    });

    const totalWords = Math.max(targetTokens.length, 1);
    const accuracy = Math.round((correctMatches / totalWords) * 100);
    const earnedXp = accuracy >= 60 ? Math.round(accuracy * 0.5) : 10;

    return {
      targetSentence: targetText,
      userInput: userText,
      accuracyScore: accuracy,
      diffTokens,
      grammarExplanationUz: currentSentence.grammarNotesUz || 'Sodda gap tuzilishi',
      translationUz: currentSentence.sentenceUz,
      earnedXp
    };
  };

  const handleImageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageAnswerInput.trim()) return;

    const cleanInput = imageAnswerInput.trim().toLowerCase();
    const cleanTarget = currentWord.wordEn.toLowerCase();

    if (cleanInput === cleanTarget) {
      setImageFeedback({ isCorrect: true, message: `Barakalla! To'g'ri javob: "${currentWord.wordEn}" (+15 XP)` });
      setCorrectImageCount(prev => prev + 1);
      setTotalXpEarned(prev => prev + 15);
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    } else {
      setImageFeedback({
        isCorrect: false,
        message: `Noaniq. To'g'ri so'z: "${currentWord.wordEn}" (${currentWord.phonetic})`
      });
    }
  };

  const handleNextImage = () => {
    setImageFeedback(null);
    setImageAnswerInput('');
    if (imageWordIndex < topic.words.length - 1) {
      setImageWordIndex(prev => prev + 1);
    } else {
      setStage('listen_and_type');
    }
  };

  const handleListenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!listenInput.trim() || isSubmitted) return;

    const result = evaluateSentence(listenInput, currentSentence.sentenceEn);
    setAttemptResult(result);
    setIsSubmitted(true);
    setTotalXpEarned(prev => prev + result.earnedXp);

    if (result.accuracyScore >= 60) {
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleNextSentence = () => {
    setListenInput('');
    setIsSubmitted(false);
    setAttemptResult(null);

    if (sentenceIndex < topic.sentences.length - 1) {
      setSentenceIndex(prev => prev + 1);
    } else {
      if (onChallengeCompleted) {
        onChallengeCompleted(totalXpEarned);
      }
      setStage('result');
    }
  };

  return (
    <div className="bg-card border border-border rounded-3xl shadow-sm overflow-hidden flex flex-col select-none">
      
      {/* Top Banner & Topic Selector */}
      <div className="px-5 py-4 bg-muted/40 border-b border-border flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center text-xl shadow-xs">
            {topic.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-sm sm:text-base text-foreground">
                {topic.titleUz}
              </h2>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono font-bold">
                {topic.level}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {topic.titleEn} • 3-Bosqichli Interaktiv Sinov
            </p>
          </div>
        </div>

        {/* Topic Selector Dropdown */}
        <select
          value={selectedTopicIndex}
          onChange={(e) => {
            setSelectedTopicIndex(Number(e.target.value));
            setStage('learn');
            setImageWordIndex(0);
            setSentenceIndex(0);
            setIsSubmitted(false);
            setAttemptResult(null);
            setImageFeedback(null);
            setImageAnswerInput('');
            setListenInput('');
          }}
          className="px-3.5 py-1.5 rounded-xl bg-card border border-border text-xs text-foreground focus:outline-none focus:border-primary font-medium"
        >
          {LISTENING_CHALLENGE_TOPICS.map((t, idx) => (
            <option key={t.id} value={idx}>
              {t.icon} {t.titleUz}
            </option>
          ))}
        </select>
      </div>

      {/* Stage Stepper Navigation Bar */}
      <div className="px-5 py-2.5 bg-muted/20 border-b border-border flex items-center justify-between text-xs font-bold">
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            onClick={() => setStage('learn')}
            className={`flex items-center gap-2 transition ${
              stage === 'learn' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="w-5 h-5 rounded-full border flex items-center justify-center text-[10px] border-current">
              1
            </span>
            <span className="hidden sm:inline">O'RGANISH</span>
            <span className="sm:hidden">So'zlar</span>
          </button>

          <button
            onClick={() => setStage('image_challenge')}
            className={`flex items-center gap-2 transition ${
              stage === 'image_challenge' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="w-5 h-5 rounded-full border flex items-center justify-center text-[10px] border-current">
              2
            </span>
            <span className="hidden sm:inline">RASM SINOVI</span>
            <span className="sm:hidden">Rasm</span>
          </button>

          <button
            onClick={() => setStage('listen_and_type')}
            className={`flex items-center gap-2 transition ${
              stage === 'listen_and_type' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="w-5 h-5 rounded-full border flex items-center justify-center text-[10px] border-current">
              3
            </span>
            <span className="hidden sm:inline">TINGLASH & YOZISH</span>
            <span className="sm:hidden">Audio</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-amber-500 font-mono font-bold text-xs">
          <Zap className="w-4 h-4 fill-amber-500" />
          <span>+{totalXpEarned} XP</span>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 1. STAGE: LEARN (UNIFORM, POLISHED VOCABULARY CARDS)                 */}
      {/* ==================================================================== */}
      {stage === 'learn' && (
        <div className="p-5 sm:p-7 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              1-Bosqich: So'zlarni Vizual va Talaffuz Bilan O'rganing
            </h3>
            <p className="text-xs text-muted-foreground">
              Har bir kartochkadagi talaffuzni tinglang va eslab qoling. So'ngra rasm va tinglab yozish sinoviga o'tasiz.
            </p>
          </div>

          {/* Cards Grid: Uniform dimensions and clean cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {topic.words.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all shadow-xs hover:shadow-md flex flex-col justify-between h-[210px] group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-4xl filter drop-shadow-sm">{item.iconVisual}</span>
                    <button
                      onClick={() => playAudio(item.wordEn, 0.9)}
                      className="p-2.5 rounded-xl bg-muted hover:bg-primary/10 text-primary border border-border transition hover:scale-105"
                      title="Talaffuzni eshitish"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h4 className="text-lg font-black text-foreground capitalize tracking-tight">
                    {item.wordEn}
                  </h4>
                  <p className="text-xs font-mono text-primary font-semibold mt-0.5">
                    {item.phonetic}
                  </p>
                  <p className="text-sm font-bold text-foreground/90 mt-1">
                    {item.wordUz}
                  </p>
                </div>

                <p className="text-[11px] text-muted-foreground italic pt-2 border-t border-border/60 truncate">
                  {item.hintEn}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                setStage('image_challenge');
                setImageWordIndex(0);
                setImageFeedback(null);
                setImageAnswerInput('');
              }}
              className="px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md hover:opacity-90 transition active:scale-95"
            >
              <span>2-Bosqich: Rasm Sinoviga O'tish</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 2. STAGE: IMAGE CHALLENGE                                            */}
      {/* ==================================================================== */}
      {stage === 'image_challenge' && (
        <div className="p-6 sm:p-8 max-w-xl mx-auto space-y-6 text-center">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Rasm Sinovi (Image Challenge)</span>
            <span className="font-mono">
              {imageWordIndex + 1} / {topic.words.length} ta so'z
            </span>
          </div>

          {/* Large Visual Card */}
          <div className="p-8 sm:p-10 rounded-3xl bg-muted/30 border border-border shadow-xs flex flex-col items-center justify-center space-y-3">
            <span className="text-7xl animate-bounce duration-1000">
              {currentWord.iconVisual}
            </span>
            <p className="text-xs text-muted-foreground">
              Ushbu rasmda nima tasvirlangan? Ingliz tilida yozing:
            </p>
            <p className="text-sm font-bold text-primary">
              (O'zbekcha: "{currentWord.wordUz}")
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleImageSubmit} className="space-y-4">
            <input
              type="text"
              value={imageAnswerInput}
              onChange={(e) => setImageAnswerInput(e.target.value)}
              disabled={imageFeedback?.isCorrect}
              placeholder="Inglizcha so'zni yozing (masalan: carrot)..."
              autoFocus
              className="w-full px-5 py-3.5 bg-card border border-border rounded-2xl text-foreground text-center font-bold text-base focus:outline-none focus:border-primary shadow-xs"
            />

            {!imageFeedback ? (
              <button
                type="submit"
                disabled={!imageAnswerInput.trim()}
                className="w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm transition disabled:opacity-40"
              >
                Javobni Tekshirish
              </button>
            ) : (
              <div className="space-y-3">
                <div
                  className={`p-4 rounded-2xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 ${
                    imageFeedback.isCorrect
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                      : 'bg-rose-500/10 border-rose-500/20 text-rose-500'
                  }`}
                >
                  {imageFeedback.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-500" />
                  )}
                  <span>{imageFeedback.message}</span>
                </div>

                <button
                  type="button"
                  onClick={handleNextImage}
                  className="w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition shadow-md"
                >
                  <span>
                    {imageWordIndex < topic.words.length - 1
                      ? 'Keyingi Rasm'
                      : '3-Bosqich: Listen & Type Challenge ga O\'tish'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </form>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 3. STAGE: LISTEN & TYPE (MAIN CHALLENGE)                             */}
      {/* ==================================================================== */}
      {stage === 'listen_and_type' && (
        <div className="p-6 sm:p-8 max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5 text-primary font-bold">
              <Headphones className="w-4 h-4" /> 3-Bosqich: Listen & Type
            </span>
            <span className="font-mono">
              {sentenceIndex + 1} / {topic.sentences.length} ta gap
            </span>
          </div>

          {/* Audio Controller Box */}
          <div className="p-8 rounded-3xl bg-muted/30 border border-border shadow-xs flex flex-col items-center justify-center space-y-4 text-center">
            
            {/* Hidden Text Shield Badge */}
            <div className="px-3 py-1 rounded-full bg-card border border-border text-xs text-muted-foreground flex items-center gap-2 font-mono">
              <EyeOff className="w-3.5 h-3.5 text-amber-500" />
              <span>Matn yashiringan — Eshitib yozing</span>
            </div>

            {/* Play Button */}
            <button
              onClick={() => playAudio(currentSentence.sentenceEn, 1.0)}
              className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 group"
              title="Gapni tinglash (Normal tezlik)"
            >
              <Volume2 className="w-8 h-8 group-hover:scale-110 transition" />
            </button>

            {/* Speed Options */}
            <div className="flex items-center gap-2 text-xs font-mono">
              <button
                onClick={() => playAudio(currentSentence.sentenceEn, 1.0)}
                className="px-3 py-1.5 rounded-xl bg-card hover:bg-muted text-foreground border border-border transition"
              >
                1.0x (Normal)
              </button>
              <button
                onClick={() => playAudio(currentSentence.sentenceEn, 0.75)}
                className="px-3 py-1.5 rounded-xl bg-card hover:bg-muted text-foreground border border-border transition"
              >
                0.75x (Sekin)
              </button>
              <button
                onClick={() => playAudio(currentSentence.sentenceEn, 0.5)}
                className="px-3 py-1.5 rounded-xl bg-card hover:bg-muted text-foreground border border-border transition"
              >
                0.5x (Juda sekin)
              </button>
            </div>
          </div>

          {/* Typing Input Form */}
          <form onSubmit={handleListenSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground block mb-1.5">
                Eshitgan gapingizni kiriting:
              </label>
              <input
                type="text"
                value={listenInput}
                onChange={(e) => setListenInput(e.target.value)}
                disabled={isSubmitted}
                placeholder="Eshitgan inglizcha jumlani kiriting..."
                autoFocus
                className="w-full px-5 py-3.5 bg-card border border-border rounded-2xl text-foreground text-sm font-semibold focus:outline-none focus:border-primary shadow-xs"
              />
            </div>

            {!isSubmitted ? (
              <button
                type="submit"
                disabled={!listenInput.trim()}
                className="w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm shadow-md transition disabled:opacity-40"
              >
                Javobni Tekshirish
              </button>
            ) : null}
          </form>

          {/* Detailed Evaluation & Word Diff */}
          {isSubmitted && attemptResult && (
            <div className="p-6 rounded-3xl bg-muted/30 border border-border shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <div>
                  <span className="text-xs text-muted-foreground">Aniqlik Natijasi:</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className={`text-2xl font-black font-mono ${
                        attemptResult.accuracyScore >= 80
                          ? 'text-emerald-500'
                          : attemptResult.accuracyScore >= 60
                          ? 'text-amber-500'
                          : 'text-rose-500'
                      }`}
                    >
                      {attemptResult.accuracyScore}%
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold font-mono">
                      +{attemptResult.earnedXp} XP
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleNextSentence}
                  className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs flex items-center gap-1.5 shadow-sm"
                >
                  <span>{sentenceIndex < topic.sentences.length - 1 ? 'Keyingi Gap' : 'Yakuniy Natija'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Word by word breakdown */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-muted-foreground block">
                  So'zma-so'z Tahlil:
                </span>
                <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-card border border-border">
                  {attemptResult.diffTokens.map((token, i) => (
                    <span
                      key={i}
                      className={`px-2 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1 ${
                        token.isCorrect
                          ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                      }`}
                    >
                      <span>{token.actual}</span>
                      {token.isCorrect ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                    </span>
                  ))}
                </div>
              </div>

              {/* Target correct sentence */}
              <div className="p-3.5 rounded-xl bg-card border border-border text-xs space-y-1">
                <span className="text-muted-foreground text-[10px] uppercase font-mono block">
                  To'liq To'g'ri Gap:
                </span>
                <p className="font-bold text-foreground text-sm">
                  "{currentSentence.sentenceEn}"
                </p>
                <p className="text-muted-foreground">
                  "{currentSentence.sentenceUz}"
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* RESULT SCREEN                                                        */}
      {/* ==================================================================== */}
      {stage === 'result' && (
        <div className="p-10 max-w-md mx-auto text-center space-y-5">
          <div className="w-16 h-16 rounded-3xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center mx-auto text-3xl shadow-sm">
            🏆
          </div>

          <div className="space-y-1">
            <h3 className="text-xl font-black text-foreground">
              Challenge Muvaffaqiyatli Yakunlandi!
            </h3>
            <p className="text-xs text-muted-foreground">
              Siz barcha 3 ta bosqichdan a'lo darajada o'tib, bilimingizni mustahkamladingiz.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-muted/40 border border-border">
            <span className="text-xs text-muted-foreground block">Qo'lga kiritilgan tajriba:</span>
            <span className="text-3xl font-black text-primary font-mono">+{totalXpEarned} XP</span>
          </div>

          <button
            onClick={() => {
              setStage('learn');
              setImageWordIndex(0);
              setSentenceIndex(0);
              setTotalXpEarned(0);
            }}
            className="w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm shadow-md"
          >
            Yana Qayta Boshlash
          </button>
        </div>
      )}
    </div>
  );
};
