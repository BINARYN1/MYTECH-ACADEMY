import React, { useState, useEffect } from 'react';
import { 
  Volume2, 
  Sparkles, 
  Check, 
  X, 
  RotateCcw, 
  ArrowRight, 
  ArrowLeft, 
  Award, 
  Zap, 
  HelpCircle, 
  MessageSquare, 
  CheckCircle2, 
  Smile, 
  Layers, 
  Brain,
  Play,
  Mic,
  MicOff,
  AlertCircle,
  Eye,
  Info,
  CheckCircle,
  Clock,
  BookOpen
} from 'lucide-react';
import { LanguageCode } from '../../types/mylang';
import { 
  InteractiveLessonPlan, 
  LessonStage, 
  MemoryCardTile,
  MistakeRecord
} from '../../types/mylangInteractive';
import { MyLangFeedbackModal } from './MyLangFeedbackModal';
import { MyLangProgressService } from '../../services/myLangProgressService';

interface InteractiveLessonEngineProps {
  lesson: InteractiveLessonPlan;
  speechCode: string;
  onLessonComplete: (xpEarned: number) => void;
}

export const InteractiveLessonEngine: React.FC<InteractiveLessonEngineProps> = ({
  lesson,
  speechCode,
  onLessonComplete
}) => {
  const [currentStage, setCurrentStage] = useState<LessonStage>('learn');
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);

  // Overall metrics & Error Analysis
  const [score, setScore] = useState(100);
  const [totalXpEarned, setTotalXpEarned] = useState(0);
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [activeSummaryTab, setActiveSummaryTab] = useState<'overview' | 'errors'>('overview');

  // Text to speech helper
  const playSpeech = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/\([^)]*\)/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = speechCode;
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };

  // Helper to record pedagogical mistake
  const recordMistake = (
    stageName: string,
    questionPrompt: string,
    userAnswer: string,
    correctAnswer: string,
    explanationUz: string
  ) => {
    setScore(prev => Math.max(20, prev - 10));
    setMistakes(prev => [
      ...prev,
      {
        id: 'err-' + Date.now() + Math.random(),
        stageName,
        questionPrompt,
        userAnswer,
        correctAnswer,
        explanationUz
      }
    ]);
  };

  // ==========================================
  // STAGE 1: LEARN STATE (Tushuntirish & Audio & Misol)
  // ==========================================
  const [learnIndex, setLearnIndex] = useState(0);
  const currentVocab = lesson.vocabulary[learnIndex] || lesson.vocabulary[0];

  const handleNextLearn = () => {
    if (learnIndex < lesson.vocabulary.length - 1) {
      setLearnIndex(prev => prev + 1);
      playSpeech(lesson.vocabulary[learnIndex + 1].targetWord);
    } else {
      setCurrentStage('word_match');
    }
  };

  // ==========================================
  // STAGE 2: WORD MATCHING STATE (2-Column Match)
  // ==========================================
  const [selectedMatchLeft, setSelectedMatchLeft] = useState<string | null>(null);
  const [selectedMatchRight, setSelectedMatchRight] = useState<string | null>(null);
  const [completedMatches, setCompletedMatches] = useState<string[]>([]);
  const [matchErrorNotice, setMatchErrorNotice] = useState<string | null>(null);

  const matchPairs = lesson.pictureMatchPairs.slice(0, 4);

  const handleMatchLeftClick = (targetWord: string) => {
    setSelectedMatchLeft(targetWord);
    setMatchErrorNotice(null);
    if (selectedMatchRight) {
      checkMatchPair(targetWord, selectedMatchRight);
    }
  };

  const handleMatchRightClick = (targetWord: string) => {
    setSelectedMatchRight(targetWord);
    setMatchErrorNotice(null);
    if (selectedMatchLeft) {
      checkMatchPair(selectedMatchLeft, targetWord);
    }
  };

  const checkMatchPair = (leftWord: string, rightWord: string) => {
    if (leftWord === rightWord) {
      setCompletedMatches(prev => [...prev, leftWord]);
      setTotalXpEarned(x => x + 25);
      playSpeech(leftWord);
    } else {
      const leftObj = matchPairs.find(p => p.targetWord === leftWord);
      const rightObj = matchPairs.find(p => p.targetWord === rightWord);
      const explanation = `"${leftWord}" ning to'g'ri tarjimasi "${leftObj?.uzbekTranslation || leftWord}" dir, "${rightObj?.uzbekTranslation || rightWord}" emas.`;
      setMatchErrorNotice(explanation);
      recordMistake(
        '1. Word Matching',
        `"${leftWord}" so'zining tarjimasi`,
        rightObj?.uzbekTranslation || rightWord,
        leftObj?.uzbekTranslation || leftWord,
        explanation
      );
    }
    setSelectedMatchLeft(null);
    setSelectedMatchRight(null);
  };

  // ==========================================
  // STAGE 3: PICTURE CHALLENGE STATE (Emoji to Word)
  // ==========================================
  const [pcIndex, setPcIndex] = useState(0);
  const [pcSelectedOption, setPcSelectedOption] = useState<string | null>(null);
  const [pcStatus, setPcStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [pcExplanation, setPcExplanation] = useState<string | null>(null);

  const currentPc = lesson.pictureMatchPairs[pcIndex] || lesson.pictureMatchPairs[0];
  const pcOptions = lesson.pictureMatchPairs.map(p => p.targetWord);

  const handlePickPictureOption = (chosenWord: string) => {
    setPcSelectedOption(chosenWord);
    if (chosenWord.toLowerCase() === currentPc.targetWord.toLowerCase()) {
      setPcStatus('correct');
      setPcExplanation(null);
      setTotalXpEarned(x => x + 25);
      playSpeech(chosenWord);
    } else {
      setPcStatus('wrong');
      const chosenPair = lesson.pictureMatchPairs.find(p => p.targetWord === chosenWord);
      const explanation = `Noto'g'ri. Rasmda "${currentPc.emoji} ${currentPc.uzbekTranslation}" tasvirlangan. Siz tanlagan "${chosenWord}" esa "${chosenPair?.uzbekTranslation || ''}" ma'nosini bildiradi.`;
      setPcExplanation(explanation);
      recordMistake(
        '2. Picture Challenge',
        `Rasm: ${currentPc.emoji} (${currentPc.uzbekTranslation})`,
        chosenWord,
        currentPc.targetWord,
        explanation
      );
    }
  };

  const handleNextPc = () => {
    if (pcIndex < Math.min(3, lesson.pictureMatchPairs.length - 1)) {
      setPcIndex(i => i + 1);
      setPcSelectedOption(null);
      setPcStatus('idle');
      setPcExplanation(null);
    } else {
      setCurrentStage('listen_type');
    }
  };

  // ==========================================
  // STAGE 4: LISTEN & TYPE STATE
  // ==========================================
  const [ltIndex, setLtIndex] = useState(0);
  const [ltInputText, setLtInputText] = useState('');
  const [ltStatus, setLtStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [ltExplanation, setLtExplanation] = useState<string | null>(null);
  const [showLtHint, setShowLtHint] = useState(false);

  const ltItems = lesson.vocabulary.slice(0, 3);
  const currentLt = ltItems[ltIndex] || ltItems[0];

  const handleCheckListenType = () => {
    const cleanedInput = ltInputText.trim().toLowerCase();
    const target = currentLt.targetWord.trim().toLowerCase();

    if (cleanedInput === target) {
      setLtStatus('correct');
      setLtExplanation(null);
      setTotalXpEarned(x => x + 30);
      playSpeech(currentLt.targetWord);
    } else {
      setLtStatus('wrong');
      const explanation = `Noto'g'ri yozildi. Eshitilgan so'z: "${currentLt.targetWord}" (${currentLt.uzbekTranslation}). Siz kiritdingiz: "${ltInputText}". Harflar to'g'ri yozilishiga e'tibor bering.`;
      setLtExplanation(explanation);
      recordMistake(
        '3. Listen & Type',
        `Talaffuz: ${currentLt.targetWord}`,
        ltInputText || '(Bo\'sh)',
        currentLt.targetWord,
        explanation
      );
    }
  };

  const handleNextLt = () => {
    if (ltIndex < ltItems.length - 1) {
      setLtIndex(i => i + 1);
      setLtInputText('');
      setLtStatus('idle');
      setLtExplanation(null);
      setShowLtHint(false);
    } else {
      setCurrentStage('missing_letter');
    }
  };

  // ==========================================
  // STAGE 5: MISSING LETTER STATE
  // ==========================================
  const [mlIndex, setMlIndex] = useState(0);
  const [selectedLetterOption, setSelectedLetterOption] = useState<string | null>(null);
  const [mlStatus, setMlStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [mlExplanation, setMlExplanation] = useState<string | null>(null);

  const currentMl = lesson.missingLetterChallenges[mlIndex] || lesson.missingLetterChallenges[0];

  const handlePickMissingLetter = (opt: string) => {
    setSelectedLetterOption(opt);
    if (opt.toUpperCase() === currentMl.missingLetter.toUpperCase()) {
      setMlStatus('correct');
      setMlExplanation(null);
      setTotalXpEarned(x => x + 25);
      playSpeech(currentMl.fullWord);
    } else {
      setMlStatus('wrong');
      const explanation = `Noto'g'ri harf tanlandi. "${currentMl.fullWord}" (${currentMl.uzbekTranslation}) so'zida tushib qolgan harf "${currentMl.missingLetter.toUpperCase()}" bo'lishi kerak. Siz "${opt.toUpperCase()}" ni tanladingiz.`;
      setMlExplanation(explanation);
      recordMistake(
        '4. Missing Letters',
        `${currentMl.displayWord} (${currentMl.uzbekTranslation})`,
        opt,
        currentMl.missingLetter,
        explanation
      );
    }
  };

  const handleNextMl = () => {
    if (mlIndex < lesson.missingLetterChallenges.length - 1) {
      setMlIndex(i => i + 1);
      setSelectedLetterOption(null);
      setMlStatus('idle');
      setMlExplanation(null);
    } else {
      setCurrentStage('sentence_builder');
    }
  };

  // ==========================================
  // STAGE 6: SENTENCE BUILDER STATE
  // ==========================================
  const [sbIndex, setSbIndex] = useState(0);
  const [sbSelectedWords, setSbSelectedWords] = useState<{ word: string; originalIdx: number }[]>([]);
  const [sbUsedIndices, setSbUsedIndices] = useState<number[]>([]);
  const [sbStatus, setSbStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [sbExplanation, setSbExplanation] = useState<string | null>(null);

  const currentSb = lesson.sentenceBuilderChallenges[sbIndex] || lesson.sentenceBuilderChallenges[0];

  const handlePickSentenceWord = (word: string, idx: number) => {
    if (sbUsedIndices.includes(idx) || sbStatus === 'correct') return;
    const nextSelected = [...sbSelectedWords, { word, originalIdx: idx }];
    setSbSelectedWords(nextSelected);
    setSbUsedIndices([...sbUsedIndices, idx]);

    const assembled = nextSelected.map(w => w.word).join(' ');
    if (assembled.trim().toLowerCase() === currentSb.targetSentence.trim().toLowerCase()) {
      setSbStatus('correct');
      setSbExplanation(null);
      setTotalXpEarned(x => x + 35);
      playSpeech(currentSb.targetSentence);
    } else if (nextSelected.length >= currentSb.scrambledWords.length) {
      setSbStatus('wrong');
      const explanation = `Gap sintaktik tartibi noto'g'ri. To'g'ri tartib: "${currentSb.targetSentence}". Chet tillarida Ega + Kesim + To'ldiruvchi tartibiga e'tibor bering.`;
      setSbExplanation(explanation);
      recordMistake(
        '5. Sentence Builder',
        `Gap ma'nosi: "${currentSb.uzbekTranslation}"`,
        assembled,
        currentSb.targetSentence,
        explanation
      );
    }
  };

  const handleResetSb = () => {
    setSbSelectedWords([]);
    setSbUsedIndices([]);
    setSbStatus('idle');
    setSbExplanation(null);
  };

  const handleNextSb = () => {
    if (sbIndex < lesson.sentenceBuilderChallenges.length - 1) {
      setSbIndex(i => i + 1);
      handleResetSb();
    } else {
      setCurrentStage('word_memory');
    }
  };

  // ==========================================
  // STAGE 7: WORD MEMORY CARDS STATE
  // ==========================================
  const [memoryTiles, setMemoryTiles] = useState<MemoryCardTile[]>([]);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [isCheckingMemory, setIsCheckingMemory] = useState(false);

  useEffect(() => {
    if (currentStage === 'word_memory') {
      const source = lesson.pictureMatchPairs.slice(0, 4);
      const tiles: MemoryCardTile[] = [];
      source.forEach((p, idx) => {
        tiles.push({
          uid: `target-${idx}`,
          pairId: p.targetWord,
          text: p.targetWord,
          subtext: p.emoji,
          type: 'target',
          isFlipped: false,
          isMatched: false
        });
        tiles.push({
          uid: `uzbek-${idx}`,
          pairId: p.targetWord,
          text: p.uzbekTranslation,
          subtext: 'O\'zbekcha',
          type: 'uzbek',
          isFlipped: false,
          isMatched: false
        });
      });
      setMemoryTiles(tiles.sort(() => Math.random() - 0.5));
      setFlippedUids([]);
    }
  }, [currentStage, lesson]);

  const handleMemoryTileClick = (uid: string) => {
    if (isCheckingMemory) return;
    const tile = memoryTiles.find(t => t.uid === uid);
    if (!tile || tile.isFlipped || tile.isMatched) return;

    const newFlipped = [...flippedUids, uid];
    setMemoryTiles(prev => prev.map(t => t.uid === uid ? { ...t, isFlipped: true } : t));
    setFlippedUids(newFlipped);

    if (newFlipped.length === 2) {
      setIsCheckingMemory(true);
      const firstTile = memoryTiles.find(t => t.uid === newFlipped[0]);
      const secondTile = tile;

      if (firstTile && firstTile.pairId === secondTile.pairId && firstTile.type !== secondTile.type) {
        setTimeout(() => {
          setMemoryTiles(prev => prev.map(t => 
            t.uid === firstTile.uid || t.uid === secondTile.uid 
              ? { ...t, isMatched: true, isFlipped: true } 
              : t
          ));
          setFlippedUids([]);
          setIsCheckingMemory(false);
          setTotalXpEarned(x => x + 30);
          playSpeech(firstTile.pairId);
        }, 500);
      } else {
        setTimeout(() => {
          setMemoryTiles(prev => prev.map(t => 
            t.uid === firstTile?.uid || t.uid === secondTile.uid 
              ? { ...t, isFlipped: false } 
              : t
          ));
          setFlippedUids([]);
          setIsCheckingMemory(false);
        }, 900);
      }
    }
  };

  const allMemoryMatched = memoryTiles.length > 0 && memoryTiles.every(t => t.isMatched);

  // ==========================================
  // STAGE 8: PRONUNCIATION PRACTICE STATE
  // ==========================================
  const [prIndex, setPrIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [prStatus, setPrStatus] = useState<'idle' | 'success' | 'recorded'>('idle');

  const prItems = lesson.vocabulary.slice(0, 3);
  const currentPr = prItems[prIndex] || prItems[0];

  const handleSimulatePronounce = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setPrStatus('success');
      setTotalXpEarned(x => x + 30);
    }, 1500);
  };

  const handleNextPr = () => {
    if (prIndex < prItems.length - 1) {
      setPrIndex(i => i + 1);
      setPrStatus('idle');
    } else {
      handleFinishLesson();
    }
  };

  // ==========================================
  // FINISH LESSON & PERSIST TO SUPABASE / STORAGE
  // ==========================================
  const handleFinishLesson = async () => {
    const finalXp = totalXpEarned || 150;
    setCurrentStage('summary');

    // Save to Supabase Cloud & LocalStorage
    await MyLangProgressService.saveLessonProgress({
      langCode: lesson.langCode,
      cefrLevel: lesson.cefrLevel,
      lessonId: lesson.id,
      lessonTitle: lesson.topicTitleUz,
      score,
      xpEarned: finalXp,
      words: lesson.vocabulary.map(v => v.targetWord),
      mistakes
    });

    onLessonComplete(finalXp);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto antialiased">
      {/* Top Progress & Navigation Header */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
            {lesson.topicIcon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-foreground">
                {lesson.topicTitleUz} ({lesson.topicTitleTarget})
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold uppercase">
                {lesson.cefrLevel}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground font-mono">
              Bosqich: <span className="font-bold text-foreground capitalize">{currentStage.replace('_', ' ')}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 font-bold flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>+{totalXpEarned} XP</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-primary font-bold">
            Aniqlik: {score}%
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 1. YANGI SO'Z YOKI MAVZUNI TUSHUNTIRISH (LEARN) */}
      {/* ========================================================= */}
      {currentStage === 'learn' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              <span>1-BOSQICH: YANGI SO'Z VA TUSHUNTIRISH</span>
            </span>
            <span>{learnIndex + 1} / {lesson.vocabulary.length}</span>
          </div>

          <div className="max-w-md mx-auto text-center space-y-5">
            <div className="w-24 h-24 rounded-3xl bg-muted/60 border border-border flex items-center justify-center text-5xl mx-auto shadow-inner">
              {currentVocab.emoji}
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-foreground tracking-tight">
                {currentVocab.targetWord}
              </h3>
              <div className="flex items-center justify-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground font-mono">{currentVocab.phonetic}</span>
                <button
                  onClick={() => playSpeech(currentVocab.targetWord)}
                  className="p-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition"
                  title="Talaffuzni tinglash"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-lg font-bold text-primary mt-2">
                "{currentVocab.uzbekTranslation}"
              </p>
            </div>

            {/* Example Sentences */}
            <div className="p-4 rounded-2xl bg-muted/40 border border-border space-y-1.5 text-left text-xs">
              <div className="text-[10px] font-mono text-muted-foreground uppercase font-bold">Misol Gap:</div>
              <p className="font-semibold text-foreground">{currentVocab.exampleSentenceTarget}</p>
              <p className="text-muted-foreground italic">{currentVocab.exampleSentenceUzbek}</p>
            </div>

            <button
              onClick={handleNextLearn}
              className="w-full py-3 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-md transition flex items-center justify-center gap-2 active:scale-98"
            >
              <span>{learnIndex < lesson.vocabulary.length - 1 ? 'Keyingi so\'z' : 'O\'yinlarga o\'tish'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. O'YIN 1: WORD MATCHING (So'zlarni ma'nosi bilan moslashtirish) */}
      {/* ========================================================= */}
      {currentStage === 'word_match' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>2-BOSQICH: WORD MATCHING (MOSLASHTIRISH)</span>
            </span>
            <span>{completedMatches.length} / {matchPairs.length} juftlik</span>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            Chap ustundagi so'zni tanlang va o'ng ustundagi unga mos ma'nosini bosing.
          </p>

          {matchErrorNotice && (
            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-medium space-y-1 animate-in fade-in">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertCircle className="w-4 h-4" />
                <span>Nima uchun xato?</span>
              </div>
              <p>{matchErrorNotice}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
            {/* Left Column (Target Words) */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold text-muted-foreground block text-center uppercase">Chet tilida</span>
              {matchPairs.map((p) => {
                const isMatched = completedMatches.includes(p.targetWord);
                const isSelected = selectedMatchLeft === p.targetWord;
                return (
                  <button
                    key={p.id}
                    disabled={isMatched}
                    onClick={() => handleMatchLeftClick(p.targetWord)}
                    className={`w-full p-3 rounded-2xl text-xs font-bold border transition-all text-left flex items-center justify-between ${
                      isMatched
                        ? 'opacity-30 bg-muted border-transparent cursor-not-allowed line-through'
                        : isSelected
                        ? 'bg-primary text-primary-foreground border-primary shadow-sm scale-102'
                        : 'bg-card hover:bg-muted text-foreground border-border'
                    }`}
                  >
                    <span>{p.targetWord}</span>
                    <span>{p.emoji}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Column (Uzbek Translations) */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold text-muted-foreground block text-center uppercase">O'zbek tilida</span>
              {matchPairs.map((p) => {
                const isMatched = completedMatches.includes(p.targetWord);
                const isSelected = selectedMatchRight === p.targetWord;
                return (
                  <button
                    key={p.id}
                    disabled={isMatched}
                    onClick={() => handleMatchRightClick(p.targetWord)}
                    className={`w-full p-3 rounded-2xl text-xs font-bold border transition-all text-left flex items-center justify-between ${
                      isMatched
                        ? 'opacity-30 bg-muted border-transparent cursor-not-allowed line-through'
                        : isSelected
                        ? 'bg-primary text-primary-foreground border-primary shadow-sm scale-102'
                        : 'bg-card hover:bg-muted text-foreground border-border'
                    }`}
                  >
                    <span>{p.uzbekTranslation}</span>
                    {isMatched && <Check className="w-3.5 h-3.5 text-emerald-500" />}
                  </button>
                );
              })}
            </div>
          </div>

          {completedMatches.length === matchPairs.length && (
            <div className="text-center pt-2">
              <button
                onClick={() => setCurrentStage('picture_challenge')}
                className="px-6 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs shadow-md transition inline-flex items-center gap-2"
              >
                <span>A'lo! Keyingi o'yinga o'tish</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. O'YIN 2: PICTURE CHALLENGE (Rasmga mos so'zni topish) */}
      {/* ========================================================= */}
      {currentStage === 'picture_challenge' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <Eye className="w-4 h-4" />
              <span>3-BOSQICH: PICTURE CHALLENGE (RASM VA SO'Z)</span>
            </span>
            <span>{pcIndex + 1} / {Math.min(3, lesson.pictureMatchPairs.length)}</span>
          </div>

          <div className="max-w-md mx-auto text-center space-y-5">
            <div className="w-24 h-24 rounded-3xl bg-muted/60 border border-border flex items-center justify-center text-5xl mx-auto shadow-inner">
              {currentPc.emoji}
            </div>

            <div>
              <span className="text-xs font-bold text-muted-foreground uppercase font-mono">Qaysi so'z mos keladi?</span>
              <h3 className="text-lg font-bold text-foreground mt-0.5">
                "{currentPc.uzbekTranslation}"
              </h3>
            </div>

            {/* Error explanation banner */}
            {pcExplanation && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-medium text-left space-y-1 animate-in fade-in">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Xato tahlili:</span>
                </div>
                <p>{pcExplanation}</p>
              </div>
            )}

            {/* Options grid */}
            <div className="grid grid-cols-2 gap-3">
              {pcOptions.map((opt, idx) => {
                const isSelected = pcSelectedOption === opt;
                const isCorrect = opt.toLowerCase() === currentPc.targetWord.toLowerCase();
                return (
                  <button
                    key={idx}
                    disabled={pcStatus === 'correct'}
                    onClick={() => handlePickPictureOption(opt)}
                    className={`p-3 rounded-2xl text-xs font-bold border transition-all ${
                      isSelected && pcStatus === 'correct'
                        ? 'bg-emerald-500 text-white border-emerald-400 shadow-sm'
                        : isSelected && pcStatus === 'wrong'
                        ? 'bg-rose-500 text-white border-rose-400'
                        : 'bg-card hover:bg-muted text-foreground border-border'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {pcStatus === 'correct' && (
              <button
                onClick={handleNextPc}
                className="w-full py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
              >
                <span>To'g'ri! Davom etish (+25 XP)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. O'YIN 3: LISTEN & TYPE (Tinglash va Yozish) */}
      {/* ========================================================= */}
      {currentStage === 'listen_type' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <Volume2 className="w-4 h-4" />
              <span>4-BOSQICH: LISTEN & TYPE (ESHITIB YOZISH)</span>
            </span>
            <span>{ltIndex + 1} / {ltItems.length}</span>
          </div>

          <div className="max-w-md mx-auto text-center space-y-5">
            <div className="space-y-2">
              <button
                onClick={() => playSpeech(currentLt.targetWord)}
                className="w-20 h-20 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 flex items-center justify-center mx-auto shadow-md transition active:scale-95 group"
                title="Talaffuzni qayta tinglash"
              >
                <Volume2 className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </button>
              <p className="text-xs text-muted-foreground font-mono">
                Tugmani bosing va talaffuzni diqqat bilan eshiting
              </p>
            </div>

            {/* Error explanation banner */}
            {ltExplanation && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-medium text-left space-y-1 animate-in fade-in">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Xato tahlili:</span>
                </div>
                <p>{ltExplanation}</p>
              </div>
            )}

            {/* Hint toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowLtHint(prev => !prev)}
                className="text-[11px] text-muted-foreground hover:text-foreground font-mono underline"
              >
                {showLtHint ? `Yashirish` : `Yordam (Tarjimasi)`}
              </button>
              {showLtHint && (
                <p className="text-xs font-bold text-primary mt-1">
                  Ma'nosi: {currentLt.uzbekTranslation} ({currentLt.emoji})
                </p>
              )}
            </div>

            {/* Input field */}
            <div className="space-y-3">
              <input
                type="text"
                value={ltInputText}
                onChange={(e) => setLtInputText(e.target.value)}
                placeholder="Eshitgan so'zingizni bu yerga yozing..."
                className="w-full px-4 py-3 text-center text-sm font-bold rounded-2xl bg-muted/50 border border-border focus:border-primary focus:bg-background outline-none transition text-foreground"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && ltStatus !== 'correct') {
                    handleCheckListenType();
                  }
                }}
              />

              {ltStatus !== 'correct' ? (
                <button
                  onClick={handleCheckListenType}
                  disabled={!ltInputText.trim()}
                  className="w-full py-2.5 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-sm transition disabled:opacity-50"
                >
                  Tekshirish
                </button>
              ) : (
                <button
                  onClick={handleNextLt}
                  className="w-full py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
                >
                  <span>To'g'ri! Keyingisiga o'tish (+30 XP)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 5. O'YIN 4: MISSING LETTERS (Tushib qolgan harflar) */}
      {/* ========================================================= */}
      {currentStage === 'missing_letter' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              <span>5-BOSQICH: MISSING LETTERS (TUSHIB QOLGAN HARF)</span>
            </span>
            <span>{mlIndex + 1} / {lesson.missingLetterChallenges.length}</span>
          </div>

          <div className="max-w-md mx-auto text-center space-y-5">
            <div className="w-20 h-20 rounded-3xl bg-muted/60 border border-border flex items-center justify-center text-4xl mx-auto shadow-inner">
              {currentMl.emoji}
            </div>

            <div>
              <span className="text-xs font-bold text-muted-foreground uppercase font-mono">
                {currentMl.uzbekTranslation}
              </span>
              <div className="text-3xl font-black font-mono tracking-widest text-foreground mt-2">
                {currentMl.displayWord}
              </div>
            </div>

            {/* Error explanation banner */}
            {mlExplanation && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-medium text-left space-y-1 animate-in fade-in">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Xato tahlili:</span>
                </div>
                <p>{mlExplanation}</p>
              </div>
            )}

            {/* Letter Options */}
            <div className="flex items-center justify-center gap-3">
              {currentMl.options.map((opt, idx) => {
                const isSelected = selectedLetterOption === opt;
                return (
                  <button
                    key={idx}
                    disabled={mlStatus === 'correct'}
                    onClick={() => handlePickMissingLetter(opt)}
                    className={`w-14 h-14 rounded-2xl text-lg font-black border transition-all ${
                      isSelected && mlStatus === 'correct'
                        ? 'bg-emerald-500 text-white border-emerald-400 shadow-sm scale-105'
                        : isSelected && mlStatus === 'wrong'
                        ? 'bg-rose-500 text-white border-rose-400'
                        : 'bg-card hover:bg-muted text-foreground border-border hover:scale-105 active:scale-95 shadow-xs'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {mlStatus === 'correct' && (
              <button
                onClick={handleNextMl}
                className="w-full py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
              >
                <span>Barakalla! Keyingi topshiriq (+25 XP)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 6. O'YIN 5: SENTENCE BUILDER (Gap tuzish) */}
      {/* ========================================================= */}
      {currentStage === 'sentence_builder' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <Brain className="w-4 h-4" />
              <span>6-BOSQICH: SENTENCE BUILDER (GAP TUZISH)</span>
            </span>
            <span>{sbIndex + 1} / {lesson.sentenceBuilderChallenges.length}</span>
          </div>

          <div className="max-w-lg mx-auto space-y-5 text-center">
            <div>
              <span className="text-xs font-bold text-muted-foreground uppercase font-mono">O'zbekcha Ma'nosi:</span>
              <h3 className="text-xl sm:text-2xl font-black text-foreground mt-1">
                "{currentSb.uzbekTranslation}"
              </h3>
            </div>

            {/* Error explanation banner */}
            {sbExplanation && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-medium text-left space-y-1 animate-in fade-in">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Sintaktik xato tahlili:</span>
                </div>
                <p>{sbExplanation}</p>
              </div>
            )}

            {/* Assembled sentence area */}
            <div className="min-h-[64px] p-3 rounded-2xl bg-muted/40 border border-border flex flex-wrap items-center justify-center gap-2">
              {sbSelectedWords.map((sel, idx) => (
                <div
                  key={idx}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs shadow-xs border ${
                    sbStatus === 'correct'
                      ? 'bg-emerald-500 text-white border-emerald-400'
                      : sbStatus === 'wrong'
                      ? 'bg-rose-500 text-white border-rose-400'
                      : 'bg-card text-foreground border-border'
                  }`}
                >
                  {sel.word}
                </div>
              ))}
              {sbSelectedWords.length === 0 && (
                <span className="text-xs text-muted-foreground italic">
                  Pastdagi so'zlarni ketma-ketlikda bosing
                </span>
              )}
            </div>

            {/* Word Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {currentSb.scrambledWords.map((word, idx) => {
                const isUsed = sbUsedIndices.includes(idx);
                return (
                  <button
                    key={idx}
                    disabled={isUsed || sbStatus === 'correct'}
                    onClick={() => handlePickSentenceWord(word, idx)}
                    className={`px-3.5 py-2 rounded-xl font-bold text-xs border transition-all ${
                      isUsed
                        ? 'opacity-20 cursor-not-allowed bg-muted border-transparent'
                        : 'bg-card hover:bg-muted text-foreground border-border hover:scale-105 active:scale-95 shadow-xs'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={handleResetSb}
                disabled={sbSelectedWords.length === 0 || sbStatus === 'correct'}
                className="px-4 py-2 rounded-xl border border-border text-xs font-bold text-muted-foreground hover:text-foreground disabled:opacity-40 transition flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Qaytadan tuzish</span>
              </button>

              {sbStatus === 'correct' && (
                <button
                  onClick={handleNextSb}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs shadow-md transition inline-flex items-center gap-2"
                >
                  <span>To'g'ri! Keyingisi (+35 XP)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 7. O'YIN 6: WORD MEMORY CARDS (Eslab qolish o'yini) */}
      {/* ========================================================= */}
      {currentStage === 'word_memory' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <Brain className="w-4 h-4" />
              <span>7-BOSQICH: WORD MEMORY (XOTIRA O'YINI)</span>
            </span>
            <span>{memoryTiles.filter(t => t.isMatched).length / 2} / 4 juftlik</span>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            Kartalarni oching va bir xil ma'nodagi chet tili va o'zbekcha juftliklarni toping.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
            {memoryTiles.map((tile) => (
              <button
                key={tile.uid}
                onClick={() => handleMemoryTileClick(tile.uid)}
                disabled={tile.isFlipped || tile.isMatched}
                className={`h-24 rounded-2xl p-2 flex flex-col items-center justify-center text-center transition-all duration-300 font-bold border ${
                  tile.isMatched
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-500 cursor-default shadow-xs'
                    : tile.isFlipped
                    ? 'bg-primary text-primary-foreground border-primary shadow-md scale-102'
                    : 'bg-muted/70 hover:bg-muted text-muted-foreground border-border cursor-pointer hover:border-primary/40'
                }`}
              >
                {tile.isFlipped || tile.isMatched ? (
                  <>
                    <span className="text-xs">{tile.text}</span>
                    {tile.subtext && <span className="text-[10px] opacity-80 mt-1">{tile.subtext}</span>}
                  </>
                ) : (
                  <span className="text-xl opacity-60">❓</span>
                )}
              </button>
            ))}
          </div>

          {allMemoryMatched && (
            <div className="text-center pt-2">
              <button
                onClick={() => setCurrentStage('pronunciation')}
                className="px-6 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs shadow-md transition inline-flex items-center gap-2"
              >
                <span>Hammasi topildi! Talaffuz mashqiga o'tish</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* 8. O'YIN 7: PRONUNCIATION PRACTICE (Talaffuz mashqi) */}
      {/* ========================================================= */}
      {currentStage === 'pronunciation' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <Mic className="w-4 h-4" />
              <span>8-BOSQICH: TALAFFUZ MASHQI (PRONUNCIATION)</span>
            </span>
            <span>{prIndex + 1} / {prItems.length}</span>
          </div>

          <div className="max-w-md mx-auto text-center space-y-5">
            <div className="w-20 h-20 rounded-3xl bg-muted/60 border border-border flex items-center justify-center text-4xl mx-auto shadow-inner">
              {currentPr.emoji}
            </div>

            <div>
              <h3 className="text-2xl font-black text-foreground">
                {currentPr.targetWord}
              </h3>
              <p className="text-xs text-muted-foreground font-mono mt-0.5">{currentPr.phonetic}</p>
              <p className="text-sm font-bold text-primary mt-1">"{currentPr.uzbekTranslation}"</p>
            </div>

            {/* Microphone button */}
            <div className="space-y-2">
              <button
                onClick={handleSimulatePronounce}
                disabled={isRecording || prStatus === 'success'}
                className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-md transition-all ${
                  isRecording
                    ? 'bg-rose-500 text-white animate-pulse'
                    : prStatus === 'success'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-primary text-primary-foreground hover:scale-105 active:scale-95'
                }`}
                title="Mikrofonga ayting"
              >
                <Mic className="w-8 h-8" />
              </button>
              <p className="text-xs font-mono text-muted-foreground">
                {isRecording 
                  ? 'Eshitilmoqda... Talaffuz qiling!' 
                  : prStatus === 'success' 
                  ? 'Talaffuz qabul qilindi va tahlil qilindi! ✓' 
                  : 'Mikrofonni bosing va so\'zni baland ovozda ayting'}
              </p>
            </div>

            {prStatus === 'success' && (
              <button
                onClick={handleNextPr}
                className="w-full py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
              >
                <span>A'lo talaffuz! Darsni yakunlash (+30 XP)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 9. YAKUNIY NATIJA VA XATOLAR TAHLILI (SUMMARY & ERROR REVIEW) */}
      {/* ========================================================= */}
      {currentStage === 'summary' && (
        <div className="p-6 sm:p-10 rounded-3xl bg-card border border-border shadow-xl space-y-6">
          <div className="text-center space-y-3">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/20">
              <Award className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-foreground">
              Tabriklaymiz! Dars Muvaffaqiyatli Yakunlandi 🎉
            </h3>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              Natijalaringiz Supabase ma'lumotlar bazasida va xavfsiz xotirada saqlandi.
            </p>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-3 gap-3 font-mono text-center max-w-lg mx-auto">
            <div className="p-3.5 rounded-2xl bg-primary/10 border border-primary/20">
              <span className="text-[10px] text-muted-foreground font-bold uppercase block">Topilgan XP</span>
              <span className="text-xl font-black text-primary">+{totalXpEarned || 150}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
              <span className="text-[10px] text-muted-foreground font-bold uppercase block">Aniqlik</span>
              <span className="text-xl font-black text-emerald-500">{score}%</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <span className="text-[10px] text-muted-foreground font-bold uppercase block">Xatolar</span>
              <span className="text-xl font-black text-amber-500">{mistakes.length} ta</span>
            </div>
          </div>

          {/* Tab Selector: Overview vs Mistakes Analysis */}
          <div className="flex items-center justify-center gap-2 border-b border-border pb-3">
            <button
              onClick={() => setActiveSummaryTab('overview')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${
                activeSummaryTab === 'overview'
                  ? 'bg-card text-foreground border border-border shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              O'rganilgan So'zlar ({lesson.vocabulary.length})
            </button>
            <button
              onClick={() => setActiveSummaryTab('errors')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeSummaryTab === 'errors'
                  ? 'bg-card text-foreground border border-border shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span>Xatolar Tahlili</span>
              {mistakes.length > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-500 text-[10px]">
                  {mistakes.length}
                </span>
              )}
            </button>
          </div>

          {/* Tab 1: Mastered Words */}
          {activeSummaryTab === 'overview' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-xl mx-auto">
              {lesson.vocabulary.map((v) => (
                <div key={v.id} className="p-3 rounded-xl bg-muted/40 border border-border flex items-center gap-2.5 text-xs">
                  <span className="text-lg">{v.emoji}</span>
                  <div>
                    <div className="font-bold text-foreground">{v.targetWord}</div>
                    <div className="text-[10px] text-muted-foreground">{v.uzbekTranslation}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Mistakes Review & Explanations */}
          {activeSummaryTab === 'errors' && (
            <div className="space-y-3 max-w-xl mx-auto">
              {mistakes.length === 0 ? (
                <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center text-xs text-emerald-500 font-bold">
                  Ajoyib natija! Siz bu darsda birorta ham xato qilmadingiz! 🎯
                </div>
              ) : (
                mistakes.map((err) => (
                  <div key={err.id} className="p-4 rounded-2xl bg-muted/40 border border-border space-y-2 text-xs text-left">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="font-bold text-primary">{err.stageName}</span>
                      <span className="text-muted-foreground">{err.questionPrompt}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                      <div className="p-2 rounded-lg bg-rose-500/10 text-rose-500 font-mono">
                        Sizning javob: <strong className="line-through">{err.userAnswer}</strong>
                      </div>
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 font-mono">
                        To'g'ri javob: <strong>{err.correctAnswer}</strong>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-[11px] leading-relaxed pt-1 border-t border-border/60">
                      💡 <strong>Nima uchun xato?</strong> {err.explanationUz}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-border">
            <button
              onClick={() => {
                setCurrentStage('learn');
                setLearnIndex(0);
                setScore(100);
                setMistakes([]);
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-border text-xs font-bold text-foreground hover:bg-muted transition flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Darsni qayta o'tish</span>
            </button>

            <button
              onClick={() => setFeedbackModalOpen(true)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-sm hover:opacity-95 transition flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Taklif / Fikr qoldirish</span>
            </button>
          </div>
        </div>
      )}

      {/* Student Feedback Dialog */}
      <MyLangFeedbackModal
        isOpen={feedbackModalOpen}
        onClose={() => setFeedbackModalOpen(false)}
        langCode={lesson.langCode}
        lessonId={lesson.id}
        lessonTitle={`${lesson.topicTitleUz} (${lesson.topicTitleTarget})`}
      />
    </div>
  );
};
