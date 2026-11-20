// ==========================================
// MYTECH ACADEMY — MYLANG AI COMPANION LANGUAGE CHAT
// Interactive target-language conversational practice with 3D Companion
// ==========================================

import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Mic,
  MicOff,
  Volume2,
  Sparkles,
  Bot,
  User,
  RefreshCw,
  Globe
} from 'lucide-react';
import { useCompanion } from '../../context/CompanionContext';
import { useToast } from '../../context/ModalContext';
import { LanguageCode } from '../../types/mylang';
import { SUPPORTED_LANGUAGES } from '../../data/languages/myLangCurriculum';

interface AICompanionLanguageChatProps {
  langCode: LanguageCode;
  lessonTopic: string;
}

export const AICompanionLanguageChat: React.FC<AICompanionLanguageChatProps> = ({
  langCode,
  lessonTopic
}) => {
  const { activeCompanion } = useCompanion();
  const showToast = useToast();
  const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === langCode);

  const [messages, setMessages] = useState<Array<{
    sender: 'companion' | 'user';
    text: string;
    uzbekTranslation?: string;
  }>>([
    {
      sender: 'companion',
      text: langCode === 'ja'
        ? 'こんにちは！一緒に日本語を練習しましょう。(Konnichiwa! Issho ni nihongo o renshuu shimashou.)'
        : langCode === 'de'
        ? 'Hallo! Lass uns zusammen Deutsch üben.'
        : langCode === 'ko'
        ? '안녕하세요! 함께 한국어를 연습해봐요.'
        : langCode === 'ru'
        ? 'Привет! Давай попрактикуем русский язык.'
        : langCode === 'zh'
        ? '你好！我们一起练习中文吧。(Nǐ hǎo! Wǒmen yīqǐ liànxí zhōngwén ba.)'
        : 'Hello! I am your native language tutor. Let\'s practice speaking!',
      uzbekTranslation: 'Salom! Keling, birgalikda ushbu tilni amalda mashq qilamiz.'
    }
  ]);

  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing]);

  // Play audio in native target language
  const speakTarget = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langMeta?.speechCode || 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  // Send message to Gemini tutor
  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isProcessing) return;

    setInput('');
    const newMessages = [...messages, { sender: 'user' as const, text }];
    setMessages(newMessages);
    setIsProcessing(true);

    const apiKey = localStorage.getItem('mytech_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
    const systemPrompt = `
You are ${activeCompanion.name}, a warm and patient language tutor teaching ${langMeta?.nameUz} (${langMeta?.nativeName}).
Current topic: ${lessonTopic}.
Rules:
1. Reply primarily in the target language (${langMeta?.nativeName}) in simple, natural sentences appropriate for a beginner/intermediate learner.
2. Underneath your response, provide an Uzbek explanation and correction if the learner made any grammar or vocabulary mistakes, formatted as:
[UZBEK: o'zbekcha tarjimasi va agar xato bo'lsa yo'l-yo'riq]
3. Keep it encouraging and under 3 sentences.
`.trim();

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
      const payload = {
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemPrompt}\n\nLearner said: "${text}"` }]
          }
        ],
        generationConfig: { temperature: 0.7, maxOutputTokens: 250 }
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Gemini API Error');
      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

      let targetText = rawText;
      let uzbekNotes = '';

      const match = rawText.match(/\[UZBEK:\s*(.*?)\]/is);
      if (match) {
        uzbekNotes = match[1].trim();
        targetText = rawText.replace(/\[UZBEK:.*?\]/gis, '').trim();
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'companion',
          text: targetText || 'Very good! Keep going!',
          uzbekTranslation: uzbekNotes || 'Ajoyib! Davom etamiz!'
        }
      ]);

      speakTarget(targetText);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'companion',
          text: 'Great effort! Let\'s continue practicing!',
          uzbekTranslation: 'Juda yaxshi! Amaliyotni davom ettiramiz.'
        }
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  // Mic speech recognition
  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      showToast('Brauzeringiz ovoz tanishni qo\'llab-quvvatlamaydi.', 'warning');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = langMeta?.speechCode || 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      setIsListening(false);
      if (transcript.trim()) {
        handleSend(transcript);
      }
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    setIsListening(true);
    recognition.start();
  };

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 flex flex-col h-[520px] overflow-hidden shadow-xl">
      {/* Header */}
      <div className="px-5 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-white">
            {langMeta?.flag} {langMeta?.nameUz} — {activeCompanion.name} bilan Jonli Muloqot
          </span>
        </div>
        <span className="text-slate-400 font-mono">
          AI Native Tutor
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4">
        {messages.map((m, idx) => {
          const isComp = m.sender === 'companion';
          return (
            <div
              key={idx}
              className={`flex items-start gap-3 ${isComp ? 'justify-start' : 'justify-end'}`}
            >
              {isComp && (
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border"
                  style={{
                    backgroundColor: activeCompanion.colors.secondary,
                    borderColor: activeCompanion.colors.glow,
                    color: activeCompanion.colors.glow
                  }}
                >
                  {activeCompanion.name[0]}
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-md ${
                  isComp
                    ? 'bg-slate-800 text-slate-100 border border-slate-700/80 rounded-tl-sm'
                    : 'bg-indigo-600 text-white rounded-tr-sm'
                }`}
              >
                <p className="font-semibold text-base leading-relaxed">{m.text}</p>

                {m.uzbekTranslation && (
                  <p className="text-xs text-cyan-300/80 mt-1.5 pt-1.5 border-t border-slate-700/60">
                    💡 {m.uzbekTranslation}
                  </p>
                )}

                {isComp && (
                  <div className="mt-2 flex justify-end">
                    <button
                      onClick={() => speakTarget(m.text)}
                      className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Eshitish</span>
                    </button>
                  </div>
                )}
              </div>

              {!isComp && (
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-indigo-500 text-white text-xs font-bold">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isProcessing && (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
            <span>{activeCompanion.name} javob tayyorlamoqda...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
        <button
          onClick={toggleListening}
          className={`p-2.5 rounded-xl transition border ${
            isListening
              ? 'bg-rose-600 text-white border-rose-500 animate-pulse'
              : 'bg-slate-800 text-slate-400 hover:text-white border-slate-700'
          }`}
          title="Ovoz bilan gapirish"
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={`${langMeta?.nativeName} tilida yozing yoki mikrofondan gapiring...`}
          className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-500"
        />

        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || isProcessing}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center gap-1.5 disabled:opacity-40 transition"
        >
          <Send className="w-4 h-4" />
          <span>Yuborish</span>
        </button>
      </div>
    </div>
  );
};
