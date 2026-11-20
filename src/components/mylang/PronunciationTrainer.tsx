// ==========================================
// MYTECH ACADEMY — MYLANG PRONUNCIATION TRAINER
// Real-time Speech-to-Text & Phonetic Accuracy Engine
// ==========================================

import React, { useState, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Sparkles,
  Award,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PronunciationChallenge, LanguageCode } from '../../types/mylang';

interface PronunciationTrainerProps {
  challenge: PronunciationChallenge;
  langCode: LanguageCode;
  onSuccess?: (score: number) => void;
}

export const PronunciationTrainer: React.FC<PronunciationTrainerProps> = ({
  challenge,
  langCode,
  onSuccess
}) => {
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState<string>('');
  const [accuracyScore, setAccuracyScore] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  // Play target native TTS audio
  const playNativeAudio = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(challenge.sentenceTarget);
    utterance.lang = challenge.targetAudioLang;
    utterance.rate = 0.9; // clear, comfortable pace
    window.speechSynthesis.speak(utterance);
  };

  // Levenshtein distance similarity algorithm
  const calculateSimilarity = (s1: string, s2: string): number => {
    const clean1 = s1.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?!]/g, '').trim();
    const clean2 = s2.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?!]/g, '').trim();

    if (clean1 === clean2) return 100;
    if (clean1.length === 0 || clean2.length === 0) return 0;

    const matrix: number[][] = [];
    for (let i = 0; i <= clean2.length; i++) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= clean1.length; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= clean2.length; i++) {
      for (let j = 1; j <= clean1.length; j++) {
        if (clean2.charAt(i - 1) === clean1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }

    const distance = matrix[clean2.length][clean1.length];
    const maxLen = Math.max(clean1.length, clean2.length);
    const score = Math.max(0, Math.round(((maxLen - distance) / maxLen) * 100));
    return score;
  };

  // Start Voice Recording
  const startRecording = () => {
    setErrorMessage(null);
    setSpokenText('');
    setAccuracyScore(null);

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setErrorMessage('Brauzeringiz ovoz tanishni qo\'llab-quvvatlamaydi (Chrome tavsiya etiladi).');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = challenge.targetAudioLang;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      setSpokenText(transcript);
      setIsListening(false);

      const score = calculateSimilarity(transcript, challenge.sentenceTarget);
      setAccuracyScore(score);

      if (score >= 80) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
        if (onSuccess) onSuccess(score);
      }
    };

    recognition.onerror = (e: any) => {
      setIsListening(false);
      setErrorMessage(`Ovoz eshitilmadi: ${e.error || 'Qayta urinib ko\'ring'}`);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (err) {
      setIsListening(false);
      setErrorMessage('Mikrofonni yoqishda xatolik yuz berdi.');
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
    }
    setIsListening(false);
  };

  return (
    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-5">
      {/* Target Sentence Card */}
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono">
            Talaffuz Mashqi ({challenge.difficulty})
          </span>
          <h3 className="text-xl font-bold text-white mt-1 leading-relaxed">
            {challenge.sentenceTarget}
          </h3>
          <p className="text-sm text-cyan-300/80 font-mono mt-0.5">
            {challenge.phonetic}
          </p>
          <p className="text-sm text-slate-400 mt-1">
            "{challenge.uzbekTranslation}"
          </p>
        </div>

        {/* Listen to native voice */}
        <button
          onClick={playNativeAudio}
          className="p-3 rounded-2xl bg-cyan-950/60 hover:bg-cyan-900/80 text-cyan-400 border border-cyan-800 transition shadow-lg group flex items-center gap-2"
          title="To'g'ri talaffuzni eshitish"
        >
          <Volume2 className="w-5 h-5 group-hover:scale-110 transition" />
          <span className="text-xs font-semibold hidden sm:inline">Eshitish</span>
        </button>
      </div>

      {/* Recording Area */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 flex flex-col items-center justify-center space-y-4">
        {/* Animated Wave Bars if recording */}
        {isListening ? (
          <div className="flex items-center gap-1.5 h-10">
            {[0.4, 0.8, 1.2, 0.6, 1.0, 0.5, 0.9, 0.7].map((h, i) => (
              <span
                key={i}
                className="w-1.5 bg-rose-500 rounded-full animate-pulse"
                style={{
                  height: `${h * 100}%`,
                  animationDuration: `${0.4 + i * 0.1}s`
                }}
              />
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 text-center max-w-sm">
            Tugmani bosing va jumla matnini mikrofonga aniq va baland ovozda ayting
          </p>
        )}

        {/* Mic Toggle Button */}
        <button
          onClick={isListening ? stopRecording : startRecording}
          className={`px-6 py-3.5 rounded-full font-bold text-sm flex items-center gap-3 transition shadow-xl ${
            isListening
              ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse shadow-rose-600/30'
              : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/20 hover:scale-105'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="w-5 h-5" />
              <span>To'xtatish (Eshitilmoqda...)</span>
            </>
          ) : (
            <>
              <Mic className="w-5 h-5" />
              <span>Mikrofon orqali gapirish</span>
            </>
          )}
        </button>

        {/* Error message */}
        {errorMessage && (
          <div className="flex items-center gap-2 text-rose-400 text-xs mt-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* Spoken Result & Accuracy Score */}
      {spokenText && (
        <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Siz aytgan matn:</span>
            {accuracyScore !== null && (
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-400">Aniqlik:</span>
                <span
                  className={`font-bold font-mono text-sm px-2.5 py-0.5 rounded-full ${
                    accuracyScore >= 80
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : accuracyScore >= 60
                      ? 'bg-amber-950 text-amber-400 border border-amber-800'
                      : 'bg-rose-950 text-rose-400 border border-rose-800'
                  }`}
                >
                  {accuracyScore}%
                </span>
              </div>
            )}
          </div>

          <p className="text-sm font-semibold text-white italic">
            "{spokenText}"
          </p>

          {/* Feedback message in Uzbek */}
          {accuracyScore !== null && (
            <div className="pt-2 border-t border-slate-700/60 flex items-center gap-2 text-xs">
              {accuracyScore >= 85 ? (
                <>
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="text-emerald-400 font-semibold">
                    Mukammal talaffuz! Aktsent tabiiy va to'g'ri. (+30 XP)
                  </span>
                </>
              ) : accuracyScore >= 60 ? (
                <>
                  <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span className="text-amber-400">
                    Yaxshi natija! Ayrim tovushlarni yana biroz aniqroq aytishga harakat qiling.
                  </span>
                </>
              ) : (
                <>
                  <RotateCcw className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  <span className="text-rose-400">
                    O'xshamadi. Avval "Eshitish" tugmasini bosib to'g'ri talaffuzni tinglang va qaytaring.
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
