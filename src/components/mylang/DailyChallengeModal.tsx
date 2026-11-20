// ==========================================
// MYTECH ACADEMY — MYLANG DAILY CHALLENGE MODAL
// 8th Game Mode: 5-Question Daily Workout with Streak & Bonus XP
// ==========================================

import React, { useState } from 'react';
import { 
  Flame, 
  Award, 
  Zap, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Volume2, 
  ArrowRight, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LanguageCode } from '../../types/mylang';
import { DailyChallengeItem } from '../../types/mylangInteractive';
import { MyLangProgressService } from '../../services/myLangProgressService';
import { useProgress } from '../../context/ProgressContext';

interface DailyChallengeModalProps {
  isOpen: boolean;
  onClose: () => void;
  langCode: LanguageCode;
  speechCode: string;
}

const DEFAULT_DAILY_ITEMS: Record<LanguageCode, DailyChallengeItem[]> = {
  en: [
    {
      id: 'dc-en-1',
      type: 'picture',
      titleUz: 'Rasmga mos so\'zni toping',
      targetText: 'Non',
      emoji: '🍞',
      options: ['Bread', 'Apple', 'Water', 'Carrot'],
      correctAnswer: 'Bread',
      explanationUz: '"Bread" non demakdir. "Apple" esa olma.'
    },
    {
      id: 'dc-en-2',
      type: 'listen',
      titleUz: 'Talaffuz qilingan so\'zni tanlang',
      targetText: 'Water',
      audioPrompt: 'Water',
      options: ['Water', 'Waiter', 'Winter', 'Weather'],
      correctAnswer: 'Water',
      explanationUz: '"Water" toza suv ma\'nosini bildiradi.'
    },
    {
      id: 'dc-en-3',
      type: 'letter',
      titleUz: 'Tushib qolgan harfni toping',
      targetText: 'C A _ R O T (Sabzi)',
      emoji: '🥕',
      options: ['R', 'L', 'M', 'T'],
      correctAnswer: 'R',
      explanationUz: '"Carrot" so\'zida ikkita R harfi yoziladi: C-A-R-R-O-T.'
    },
    {
      id: 'dc-en-4',
      type: 'match',
      titleUz: 'Ma\'nosiga mos tarjimani tanlang',
      targetText: 'Fresh red apple',
      options: ['Barra qizil olma', 'Issiq non', 'Toza suv', 'Achchiq qahva'],
      correctAnswer: 'Barra qizil olma',
      explanationUz: '"Fresh" — barra/yangi, "red" — qizil, "apple" — olma.'
    },
    {
      id: 'dc-en-5',
      type: 'sentence',
      titleUz: 'Gapni to\'g\'ri yakunlang',
      targetText: 'I drink a glass of _____ every morning.',
      options: ['milk', 'bread', 'table', 'chair'],
      correctAnswer: 'milk',
      explanationUz: 'Ertalab ichiladigan suyuqlik "milk" (sut) bo\'ladi.'
    }
  ],
  de: [
    {
      id: 'dc-de-1',
      type: 'picture',
      titleUz: 'Rasmga mos nemischa so\'zni toping',
      targetText: 'Olma',
      emoji: '🍎',
      options: ['Apfel', 'Brot', 'Wasser', 'Milch'],
      correctAnswer: 'Apfel',
      explanationUz: '"Der Apfel" nemis tilida olma demakdir.'
    },
    {
      id: 'dc-de-2',
      type: 'match',
      titleUz: 'Tarjimani toping',
      targetText: 'Guten Morgen',
      options: ['Xayrli tong', 'Xayrli kech', 'Salom', 'Rahmat'],
      correctAnswer: 'Xayrli tong',
      explanationUz: '"Guten Morgen" — ertalabki salomlashish (Xayrli tong).'
    },
    {
      id: 'dc-de-3',
      type: 'letter',
      titleUz: 'Tushib qolgan harf',
      targetText: 'W A S _ E R (Suv)',
      emoji: '💧',
      options: ['S', 'Z', 'T', 'D'],
      correctAnswer: 'S',
      explanationUz: 'Nemischa "Wasser" so\'zi ikkita S bilan yoziladi.'
    },
    {
      id: 'dc-de-4',
      type: 'listen',
      titleUz: 'Eshitilgan so\'zni tanlang',
      targetText: 'Danke',
      audioPrompt: 'Danke',
      options: ['Danke', 'Bitte', 'Hallo', 'Tschüss'],
      correctAnswer: 'Danke',
      explanationUz: '"Danke" nemis tilida "Rahmat" degani.'
    },
    {
      id: 'dc-de-5',
      type: 'match',
      titleUz: 'Nemischa sonni toping',
      targetText: 'Eins, Zwei, Drei',
      options: ['1, 2, 3', '4, 5, 6', '7, 8, 9', '10, 20, 30'],
      correctAnswer: '1, 2, 3',
      explanationUz: 'Eins = 1, Zwei = 2, Drei = 3.'
    }
  ],
  ru: [
    {
      id: 'dc-ru-1',
      type: 'picture',
      titleUz: 'Rasmga mos so\'zni toping',
      targetText: 'Kitob',
      emoji: '📚',
      options: ['Книга', 'Ручка', 'Стол', 'Окно'],
      correctAnswer: 'Книга',
      explanationUz: '"Книга" — rus tilida kitob.'
    },
    {
      id: 'dc-ru-2',
      type: 'match',
      titleUz: 'Tarjimani toping',
      targetText: 'Здравствуйте',
      options: ['Assalomu alaykum', 'Xayr', 'Rahmat', 'Kechirasiz'],
      correctAnswer: 'Assalomu alaykum',
      explanationUz: '"Здравствуйте" — rasmiy salomlashish.'
    },
    {
      id: 'dc-ru-3',
      type: 'listen',
      titleUz: 'Eshitilgan so\'z',
      targetText: 'Спасибо',
      audioPrompt: 'Спасибо',
      options: ['Спасибо', 'Пожалуйста', 'Привет', 'Пока'],
      correctAnswer: 'Спасибо',
      explanationUz: '"Спасибо" — Rahmat.'
    },
    {
      id: 'dc-ru-4',
      type: 'letter',
      titleUz: 'Harfni to\'ldiring',
      targetText: 'М _ Л О К О (Sut)',
      emoji: '🥛',
      options: ['О', 'А', 'Е', 'И'],
      correctAnswer: 'О',
      explanationUz: 'Rus tilida "Молоко" deb yoziladi va "малако" deb talaffuz qilinadi.'
    },
    {
      id: 'dc-ru-5',
      type: 'sentence',
      titleUz: 'Gapni to\'ldiring',
      targetText: 'Я учусь в академии _____ (MYTECH)',
      options: ['программирования', 'кулинарии', 'спорта', 'музыки'],
      correctAnswer: 'программирования',
      explanationUz: 'MYTECH — dasturlash akademiyasi.'
    }
  ],
  ja: [
    {
      id: 'dc-ja-1',
      type: 'match',
      titleUz: 'Salomlashish',
      targetText: 'こんにちは (Konnichiwa)',
      options: ['Salom', 'Xayr', 'Rahmat', 'Kechirasiz'],
      correctAnswer: 'Salom',
      explanationUz: 'Konnichiwa — kunduzgi salomlashish.'
    },
    {
      id: 'dc-ja-2',
      type: 'picture',
      titleUz: 'Rasmga mos so\'z',
      targetText: 'Suv',
      emoji: '💧',
      options: ['水 (Mizu)', '火 (Hi)', '木 (Ki)', '金 (Kane)'],
      correctAnswer: '水 (Mizu)',
      explanationUz: '水 (Mizu) — yaponcha suv.'
    },
    {
      id: 'dc-ja-3',
      type: 'match',
      titleUz: 'Minnatdorchilik',
      targetText: 'ありがとう (Arigatou)',
      options: ['Rahmat', 'Iltimos', 'Kechirasiz', 'Salom'],
      correctAnswer: 'Rahmat',
      explanationUz: 'Arigatou gozaimasu — Rahmat.'
    },
    {
      id: 'dc-ja-4',
      type: 'listen',
      titleUz: 'Eshitilgan so\'z',
      targetText: 'Hai',
      audioPrompt: 'Hai',
      options: ['Hai (Ha)', 'Iie (Yo\'q)', 'Moshi moshi', 'Sayonara'],
      correctAnswer: 'Hai (Ha)',
      explanationUz: 'Hai — Ha / Rozilik belgisi.'
    },
    {
      id: 'dc-ja-5',
      type: 'match',
      titleUz: 'Sonlar',
      targetText: 'Ichi, Ni, San',
      options: ['1, 2, 3', '4, 5, 6', '7, 8, 9', '10, 20, 30'],
      correctAnswer: '1, 2, 3',
      explanationUz: 'Ichi = 1, Ni = 2, San = 3.'
    }
  ],
  ko: [
    {
      id: 'dc-ko-1',
      type: 'match',
      titleUz: 'Salomlashish',
      targetText: '안녕하세요 (Annyeonghaseyo)',
      options: ['Assalomu alaykum', 'Xayr', 'Rahmat', 'Kechirasiz'],
      correctAnswer: 'Assalomu alaykum',
      explanationUz: 'Annyeonghaseyo — koreyscha hurmat bilan salomlashish.'
    },
    {
      id: 'dc-ko-2',
      type: 'picture',
      titleUz: 'Rasmga mos so\'z',
      targetText: 'Suv',
      emoji: '💧',
      options: ['물 (Mul)', '불 (Bul)', '밥 (Bap)', '차 (Cha)'],
      correctAnswer: '물 (Mul)',
      explanationUz: '물 (Mul) — koreyscha suv.'
    },
    {
      id: 'dc-ko-3',
      type: 'match',
      titleUz: 'Minnatdorchilik',
      targetText: '감사합니다 (Gamsahamnida)',
      options: ['Rahmat', 'Iltimos', 'Kechirasiz', 'Salom'],
      correctAnswer: 'Rahmat',
      explanationUz: 'Gamsahamnida — Rahmat.'
    },
    {
      id: 'dc-ko-4',
      type: 'listen',
      titleUz: 'Eshitilgan so\'z',
      targetText: 'Ne',
      audioPrompt: 'Ne',
      options: ['Ne (Ha)', 'Aniyo (Yo\'q)', 'Gaja', 'Chukha'],
      correctAnswer: 'Ne (Ha)',
      explanationUz: 'Ne — Ha / Tasdiq.'
    },
    {
      id: 'dc-ko-5',
      type: 'match',
      titleUz: 'Sonlar',
      targetText: 'Hana, Dul, Set',
      options: ['1, 2, 3', '4, 5, 6', '7, 8, 9', '10, 20, 30'],
      correctAnswer: '1, 2, 3',
      explanationUz: 'Hana = 1, Dul = 2, Set = 3.'
    }
  ],
  fr: [
    {
      id: 'dc-fr-1',
      type: 'picture',
      titleUz: 'Rasmga mos so\'z',
      targetText: 'Non',
      emoji: '🍞',
      options: ['Pain', 'Eau', 'Pomme', 'Lait'],
      correctAnswer: 'Pain',
      explanationUz: '"Le pain" fransuz tilida non.'
    },
    {
      id: 'dc-fr-2',
      type: 'match',
      titleUz: 'Salomlashish',
      targetText: 'Bonjour',
      options: ['Xayrli kun', 'Xayrli tun', 'Xayr', 'Rahmat'],
      correctAnswer: 'Xayrli kun',
      explanationUz: '"Bonjour" — Xayrli kun / Salom.'
    },
    {
      id: 'dc-fr-3',
      type: 'listen',
      titleUz: 'Eshitilgan so\'z',
      targetText: 'Merci',
      audioPrompt: 'Merci',
      options: ['Merci', 'Pardon', 'Salut', 'Au revoir'],
      correctAnswer: 'Merci',
      explanationUz: '"Merci" — Rahmat.'
    },
    {
      id: 'dc-fr-4',
      type: 'match',
      titleUz: 'Suv so\'zi',
      targetText: "L'eau",
      options: ['Suv', 'Sharbat', 'Sut', 'Qahva'],
      correctAnswer: 'Suv',
      explanationUz: "L'eau — suv."
    },
    {
      id: 'dc-fr-5',
      type: 'letter',
      titleUz: 'Harfni to\'ldiring',
      targetText: 'P O M _ E (Olma)',
      emoji: '🍎',
      options: ['M', 'N', 'L', 'R'],
      correctAnswer: 'M',
      explanationUz: 'Fransuzcha "Pomme" ikkita M bilan yoziladi.'
    }
  ],
  es: [
    {
      id: 'dc-es-1',
      type: 'picture',
      titleUz: 'Rasmga mos so\'z',
      targetText: 'Suv',
      emoji: '💧',
      options: ['Agua', 'Pan', 'Leche', 'Café'],
      correctAnswer: 'Agua',
      explanationUz: '"El agua" ispan tilida suv.'
    },
    {
      id: 'dc-es-2',
      type: 'match',
      titleUz: 'Salomlashish',
      targetText: '¡Hola!',
      options: ['Salom!', 'Xayr!', 'Rahmat!', 'Kechirasiz!'],
      correctAnswer: 'Salom!',
      explanationUz: '¡Hola! — ispancha salom.'
    },
    {
      id: 'dc-es-3',
      type: 'listen',
      titleUz: 'Eshitilgan so\'z',
      targetText: 'Gracias',
      audioPrompt: 'Gracias',
      options: ['Gracias', 'Por favor', 'De nada', 'Adiós'],
      correctAnswer: 'Gracias',
      explanationUz: 'Gracias — Rahmat.'
    },
    {
      id: 'dc-es-4',
      type: 'match',
      titleUz: 'Do\'st so\'zi',
      targetText: 'Amigo',
      options: ['Do\'st', 'Ustoz', 'Talaba', 'Aka'],
      correctAnswer: 'Do\'st',
      explanationUz: 'Amigo — do\'st.'
    },
    {
      id: 'dc-es-5',
      type: 'letter',
      titleUz: 'Harfni to\'ldiring',
      targetText: 'L E _ H E (Sut)',
      emoji: '🥛',
      options: ['C', 'S', 'Z', 'T'],
      correctAnswer: 'C',
      explanationUz: '"Leche" (sut) so\'zi C-H bilan yoziladi.'
    }
  ],
  zh: [
    {
      id: 'dc-zh-1',
      type: 'match',
      titleUz: 'Salomlashish',
      targetText: '你好 (Nǐ hǎo)',
      options: ['Salom', 'Xayr', 'Rahmat', 'Kechirasiz'],
      correctAnswer: 'Salom',
      explanationUz: 'Nǐ hǎo — xitoy tilida salom.'
    },
    {
      id: 'dc-zh-2',
      type: 'picture',
      titleUz: 'Rasmga mos ieroglif',
      targetText: 'Suv',
      emoji: '💧',
      options: ['水 (Shuǐ)', '火 (Huǒ)', '木 (Mù)', '土 (Tǔ)'],
      correctAnswer: '水 (Shuǐ)',
      explanationUz: '水 (Shuǐ) — xitoycha suv.'
    },
    {
      id: 'dc-zh-3',
      type: 'match',
      titleUz: 'Minnatdorchilik',
      targetText: '谢谢 (Xièxie)',
      options: ['Rahmat', 'Iltimos', 'Xayr', 'Salom'],
      correctAnswer: 'Rahmat',
      explanationUz: 'Xièxie — Rahmat.'
    },
    {
      id: 'dc-zh-4',
      type: 'listen',
      titleUz: 'Eshitilgan so\'z',
      targetText: 'Zàijiàn',
      audioPrompt: '再见',
      options: ['再见 (Xayr)', '你好 (Salom)', '谢谢 (Rahmat)', '对不起 (Uzr)'],
      correctAnswer: '再见 (Xayr)',
      explanationUz: 'Zàijiàn — ko\'rishguncha / xayr.'
    },
    {
      id: 'dc-zh-5',
      type: 'match',
      titleUz: 'Sonlar',
      targetText: '一, 二, 三 (Yī, Èr, Sān)',
      options: ['1, 2, 3', '4, 5, 6', '7, 8, 9', '10, 20, 30'],
      correctAnswer: '1, 2, 3',
      explanationUz: 'Yī = 1, Èr = 2, Sān = 3.'
    }
  ]
};

export const DailyChallengeModal: React.FC<DailyChallengeModalProps> = ({
  isOpen,
  onClose,
  langCode,
  speechCode
}) => {
  const { triggerCelebration } = useProgress();
  const items = DEFAULT_DAILY_ITEMS[langCode] || DEFAULT_DAILY_ITEMS.en;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [streakResult, setStreakResult] = useState(1);

  if (!isOpen) return null;

  const currentItem = items[currentIndex];

  const playSpeech = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = speechCode;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const handleSelectOption = (opt: string) => {
    if (isAnswered) return;
    setSelectedOption(opt);
    setIsAnswered(true);

    const match = opt.trim().toLowerCase() === currentItem.correctAnswer.trim().toLowerCase();
    setIsCorrect(match);

    if (match) {
      setCorrectCount(c => c + 1);
      if (currentItem.audioPrompt) {
        playSpeech(currentItem.audioPrompt);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsCorrect(false);
    } else {
      // Complete daily challenge
      const res = MyLangProgressService.completeDailyChallenge(50);
      setStreakResult(res.streak);
      setIsFinished(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (_) {}
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setCorrectCount(0);
    setIsFinished(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-lg bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-border flex items-center justify-between bg-muted/40">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center font-bold">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <span>Kunlik Kichik Topshiriq (Daily Challenge)</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-mono font-bold">
                  +50 XP
                </span>
              </h3>
              <p className="text-[11px] text-muted-foreground font-mono">
                {isFinished ? 'Tugallandi' : `Savol: ${currentIndex + 1} / ${items.length}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        {!isFinished ? (
          <div className="p-6 space-y-6 overflow-y-auto">
            {/* Progress line */}
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-500 rounded-full transition-all duration-300" 
                style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
              />
            </div>

            <div className="text-center space-y-3">
              <span className="text-xs font-mono font-bold text-muted-foreground uppercase">
                {currentItem.titleUz}
              </span>

              {currentItem.emoji && (
                <div className="text-5xl py-1">{currentItem.emoji}</div>
              )}

              <h4 className="text-xl sm:text-2xl font-black text-foreground">
                {currentItem.targetText}
              </h4>

              {currentItem.audioPrompt && (
                <button
                  onClick={() => playSpeech(currentItem.audioPrompt!)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-bold text-xs transition"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Qayta eshitish</span>
                </button>
              )}
            </div>

            {/* Options */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {currentItem.options.map((opt, idx) => {
                const isSelected = selectedOption === opt;
                const isThisCorrect = opt.trim().toLowerCase() === currentItem.correctAnswer.trim().toLowerCase();

                let style = 'bg-card hover:bg-muted text-foreground border-border';
                if (isAnswered) {
                  if (isThisCorrect) {
                    style = 'bg-emerald-500 text-white border-emerald-400 font-bold';
                  } else if (isSelected && !isCorrect) {
                    style = 'bg-rose-500 text-white border-rose-400 font-bold';
                  } else {
                    style = 'opacity-40 bg-muted border-transparent';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(opt)}
                    className={`p-3.5 rounded-2xl text-xs font-semibold border transition-all ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Explanation */}
            {isAnswered && (
              <div className={`p-4 rounded-2xl border text-xs space-y-1.5 animate-in fade-in ${
                isCorrect 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' 
                  : 'bg-rose-500/10 border-rose-500/20 text-rose-500'
              }`}>
                <div className="flex items-center gap-1.5 font-bold">
                  {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  <span>{isCorrect ? 'To\'g\'ri javob! (+10 XP)' : 'Noto\'g\'ri javob'}</span>
                </div>
                <p className="leading-relaxed">{currentItem.explanationUz}</p>
                <div className="pt-2">
                  <button
                    onClick={handleNext}
                    className="w-full py-2 rounded-xl bg-foreground text-background font-bold text-xs hover:opacity-90 transition flex items-center justify-center gap-1.5"
                  >
                    <span>{currentIndex < items.length - 1 ? 'Keyingi savol' : 'Natijani ko\'rish'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Finished State */
          <div className="p-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto border border-amber-500/20 animate-bounce">
              <Flame className="w-10 h-10 fill-current" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-foreground">
                Kunlik Topshiriq Bajarildi! 🚀
              </h3>
              <p className="text-xs text-muted-foreground">
                Siz bugungi o'quv intizomini saqladingiz va ketma-ketlikni oshirdingiz.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto font-mono text-center">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                <span className="text-[10px] text-muted-foreground uppercase font-bold block">Ketma-ketlik</span>
                <span className="text-2xl font-black text-amber-500">🔥 {streakResult} kun</span>
              </div>
              <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                <span className="text-[10px] text-muted-foreground uppercase font-bold block">Mukofot</span>
                <span className="text-2xl font-black text-primary">+50 XP</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                onClick={handleRestart}
                className="px-4 py-2 rounded-xl border border-border text-xs font-bold text-foreground hover:bg-muted transition flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Qayta topshirish</span>
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition shadow-sm"
              >
                Yopish
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
