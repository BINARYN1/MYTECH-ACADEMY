// ==========================================
// MYTECH ACADEMY — COMPANION VOICE & AI CHAT MODAL
// Real-time Speech-to-Text & Gemini AI Dialog
// ==========================================

import React, { useState, useRef, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  X,
  Sparkles,
  Bot,
  User,
  RefreshCw,
  Terminal,
  VolumeX
} from 'lucide-react';
import { useCompanion } from '../../context/CompanionContext';
import { useVoice } from '../../context/VoiceContext';
import { AITierLevel } from '../../types/aiTier';
import { CompanionAIService } from '../../services/companionAIService';
import { Companion3DScene } from './Companion3DScene';
import { VoiceControlBar } from '../voice/VoiceControlBar';

interface CompanionVoiceDialogProps {
  isOpen: boolean;
  onClose: () => void;
  contextInfo?: {
    lessonTitle?: string;
    currentCode?: string;
    errorText?: string;
  };
}

export const CompanionVoiceDialog: React.FC<CompanionVoiceDialogProps> = ({
  isOpen,
  onClose,
  contextInfo
}) => {
  const {
    activeCompanion,
    activeCompanionId,
    activeTier,
    emotion,
    chatHistory,
    askAI,
    speak,
    isSpeaking
  } = useCompanion();

  const { settings, speakCompanion, isSpeaking: isVoiceSpeaking, stop } = useVoice();
  const tierMap: Record<number, AITierLevel> = { 1: 'Basic', 2: 'Standard', 3: 'Advanced', 4: 'Expert', 5: 'Premium' };
  const companionAITier: AITierLevel = tierMap[activeTier] || 'Basic';
  const lastCompanionMsg = [...chatHistory].reverse().find(m => m.sender === 'companion');
  const lastCompanionText = lastCompanionMsg?.text || '';

  const [inputMessage, setInputMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [listeningStatus, setListeningStatus] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isProcessing]);

  if (!isOpen) return null;

  // Handle Speech-to-Text toggle
  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      setListeningStatus('');
      return;
    }

    setIsListening(true);
    setListeningStatus('Eshitilmoqda... Savolingizni ayting');

    recognitionRef.current = CompanionAIService.startListening(
      (transcript) => {
        setIsListening(false);
        setListeningStatus('');
        if (transcript.trim()) {
          handleSend(transcript);
        }
      },
      (err) => {
        setIsListening(false);
        setListeningStatus('Xato: ' + err);
        setTimeout(() => setListeningStatus(''), 3000);
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isProcessing) return;

    setInputMessage('');
    setIsProcessing(true);

    try {
      const reply = await askAI(text, contextInfo);
      if (settings.autoSpeak && reply) {
        speakCompanion(reply, companionAITier, 'uz');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  // Quick suggestion chips
  const quickQuestions = [
    'HTML nima uchun kerak?',
    'Menga bugun motivatsiya ber!',
    'Kodni qanday toza yozish kerak?',
    'Xatolardan qo\'rqmaslik siri nima?'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl h-[650px] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center border shadow-lg"
              style={{
                backgroundColor: activeCompanion.colors.secondary,
                borderColor: activeCompanion.colors.glow
              }}
            >
              <Bot className="w-5 h-5" style={{ color: activeCompanion.colors.glow }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-base">
                  {activeCompanion.name}
                </h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono">
                  {activeCompanion.japaneseTitle}
                </span>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-bold"
                  style={{
                    backgroundColor: `${activeCompanion.colors.primary}40`,
                    color: activeCompanion.colors.glow
                  }}
                >
                  Tier {activeTier}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {activeCompanion.taglineUz}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <VoiceControlBar currentText={lastCompanionText} tier={companionAITier} langCode="uz" compact />
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body: Split View (3D Companion on Left, Chat on Right) */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Left: 3D Companion Live Feed */}
          <div className="w-80 border-r border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900 relative hidden md:flex flex-col">
            <div className="flex-1 w-full relative">
              <Companion3DScene
                companionId={activeCompanionId}
                tier={activeTier}
                emotion={emotion}
                scale={1.1}
                enableControls={true}
              />
            </div>

            {/* Speaking / Audio Status Overlay */}
            <div className="p-3 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    isSpeaking ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'
                  }`}
                />
                <span className="text-slate-400">
                  {isSpeaking ? 'Ovozli javob berilmoqda...' : 'Tinglashga tayyor'}
                </span>
              </div>
              {isSpeaking && (
                <div className="flex items-center gap-1 h-3">
                  <span className="w-0.5 h-full bg-cyan-400 animate-pulse" />
                  <span className="w-0.5 h-2 bg-cyan-400 animate-pulse delay-75" />
                  <span className="w-0.5 h-3 bg-cyan-400 animate-pulse delay-150" />
                  <span className="w-0.5 h-1.5 bg-cyan-400 animate-pulse" />
                </div>
              )}
            </div>
          </div>

          {/* Right: Interactive Chat Stream */}
          <div className="flex-1 flex flex-col bg-slate-900/50">
            {/* Messages Scroll Area */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4">
              {chatHistory.map((msg) => {
                const isCompanion = msg.sender === 'companion';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${
                      isCompanion ? 'justify-start' : 'justify-end'
                    }`}
                  >
                    {isCompanion && (
                      <div
                        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border text-xs font-bold"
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
                      className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-md ${
                        isCompanion
                          ? 'bg-slate-800 text-slate-100 border border-slate-700/70 rounded-tl-sm'
                          : 'bg-indigo-600 text-white rounded-tr-sm'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                      
                      {isCompanion && (
                        <div className="mt-2 pt-2 border-t border-slate-700/50 flex items-center justify-between text-xs text-slate-400">
                          <span className="capitalize text-[11px] text-slate-500">
                            Holat: {msg.emotion || 'normal'}
                          </span>
                          <button
                            onClick={() => speakCompanion(msg.text, companionAITier, 'uz')}
                            className="flex items-center gap-1 hover:text-cyan-400 transition"
                            title="Ovozda qayta eshitish"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Tinglash</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {!isCompanion && (
                      <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-indigo-500 text-white text-xs font-bold">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Processing Loader */}
              {isProcessing && (
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center border"
                    style={{
                      backgroundColor: activeCompanion.colors.secondary,
                      borderColor: activeCompanion.colors.glow,
                      color: activeCompanion.colors.glow
                    }}
                  >
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="bg-slate-800 px-4 py-2.5 rounded-2xl border border-slate-700 text-xs text-slate-400 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    <span>{activeCompanion.name} javob tayyorlamoqda...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-5 py-2 bg-slate-950/40 border-t border-slate-800 flex items-center gap-2 overflow-x-auto text-xs">
              <span className="text-slate-500 flex items-center gap-1 flex-shrink-0">
                <Sparkles className="w-3 h-3 text-amber-400" /> Maslahat:
              </span>
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  disabled={isProcessing}
                  className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 whitespace-nowrap transition"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-4 bg-slate-950 border-t border-slate-800">
              {listeningStatus && (
                <div className="mb-2 text-xs text-amber-400 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  {listeningStatus}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                {/* Voice Input Mic Button */}
                <button
                  type="button"
                  onClick={toggleListening}
                  className={`p-3 rounded-xl transition border shadow-lg ${
                    isListening
                      ? 'bg-rose-600 text-white border-rose-500 animate-pulse'
                      : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border-slate-700'
                  }`}
                  title={isListening ? 'Eshitishni to\'xtatish' : 'Ovoz bilan savol berish (Mikrofon)'}
                >
                  {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>

                {/* Text Input */}
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={`${activeCompanion.name}dan xohlagan savolingizni so'rang...`}
                  disabled={isProcessing}
                  className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={!inputMessage.trim() || isProcessing}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg transition"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Yuborish</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
