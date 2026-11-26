// ============================================================================
// MYTECH ACADEMY — STUDENT DEDICATED AI WORKSPACE (SECURE TIER ACCESS)
// Students ONLY see and interact with their assigned AI level (Basic, Standard, etc.)
// ============================================================================

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Bot,
  ShieldCheck,
  Zap,
  Cpu,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Clock,
  Layers,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AITierService, AITierChatResponse } from '../services/aiTierService';
import { AITierLevel, AICharacterState } from '../types/aiTier';
import { AI_TIERS_ROSTER } from '../data/aiTierData';
import { AITierCanvas } from '../components/3d/ai-levels/AITierCanvas';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  state?: AICharacterState;
}

export const UserAIWorkspacePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  // Strict User Tier Locking: Student CANNOT see or access any other tier!
  const userTier: AITierLevel = AITierService.normalizeTier(user.selectedAiModel);
  const definition = AI_TIERS_ROSTER[userTier] || AI_TIERS_ROSTER.Basic;
  const visual = definition.visual;

  // Interaction State
  const [characterState, setCharacterState] = useState<AICharacterState>('idle');
  const [inputQuery, setInputQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [listeningStatus, setListeningStatus] = useState('');
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);

  // Chat conversation
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-msg',
      sender: 'ai',
      text: definition.voice.welcomePhrase,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      state: 'speaking'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing]);

  // Handle Speech-to-Text
  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setListeningStatus('');
      setCharacterState('idle');
      return;
    }

    setIsListening(true);
    setCharacterState('listening');
    setListeningStatus('Eshitilmoqda... Savolingizni ayting');

    recognitionRef.current = AITierService.startListening(
      (transcript) => {
        setIsListening(false);
        setListeningStatus('');
        if (transcript.trim()) {
          handleSendMessage(transcript);
        } else {
          setCharacterState('idle');
        }
      },
      (err) => {
        setIsListening(false);
        setListeningStatus('Xato: ' + err);
        setCharacterState('idle');
        setTimeout(() => setListeningStatus(''), 3000);
      },
      () => {
        setIsListening(false);
        if (characterState === 'listening') {
          setCharacterState('idle');
        }
      }
    );
  };

  // Send message to authorized AI
  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputQuery).trim();
    if (!text || isProcessing) return;

    setInputQuery('');
    setCharacterState('thinking');
    setIsProcessing(true);

    const userMsg: ChatMessage = {
      id: 'usr_' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);

    try {
      const response: AITierChatResponse = await AITierService.askAITier(
        userTier,
        text,
        user.id,
        isAdmin
      );

      const aiMsg: ChatMessage = {
        id: 'ai_' + Date.now(),
        sender: 'ai',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        state: 'speaking'
      };

      setMessages((prev) => [...prev, aiMsg]);
      setCharacterState('speaking');

      if (ttsEnabled) {
        AITierService.speak(
          response.text,
          userTier,
          () => setCharacterState('speaking'),
          () => setCharacterState('idle')
        );
      } else {
        setTimeout(() => setCharacterState('idle'), 3500);
      }
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: 'err_' + Date.now(),
        sender: 'ai',
        text: `Xatolik: ${err.message || 'AI javob bermadi'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
      setCharacterState('idle');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Banner Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/courses')}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition flex items-center gap-2 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Kurslarga qaytish</span>
          </button>

          <div className="h-5 w-[1px] bg-border hidden sm:block" />

          {/* AI Character Pill */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md shrink-0"
              style={{
                backgroundColor: visual.primaryColor,
                boxShadow: `0 0 15px ${visual.glowColor}`
              }}
            >
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-sm sm:text-base text-foreground tracking-wide">
                  {definition.characterName}
                </h1>
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold uppercase border"
                  style={{
                    backgroundColor: `${visual.primaryColor}20`,
                    borderColor: `${visual.primaryColor}60`,
                    color: visual.accentColor
                  }}
                >
                  {definition.tier} AI
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground font-mono">
                {definition.titleUz} • {definition.codename}
              </p>
            </div>
          </div>
        </div>

        {/* Security & Access Lock Badge */}
        <div className="flex items-center gap-2 sm:gap-3 self-end sm:self-auto">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/60 border border-border text-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[11px] text-muted-foreground">Daraja:</span>
            <span className="font-bold text-foreground">{definition.tier}</span>
          </div>

          {/* TTS Sound Toggle */}
          <button
            onClick={() => {
              if (ttsEnabled) AITierService.stopSpeaking();
              setTtsEnabled(!ttsEnabled);
            }}
            className={`p-2 rounded-xl border transition ${
              ttsEnabled
                ? 'bg-primary/20 border-primary text-primary'
                : 'bg-muted border-border text-muted-foreground'
            }`}
            title={ttsEnabled ? "AI ovozi yoqilgan" : "AI ovozi o'chirilgan"}
          >
            {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: 3D Holographic Character Stage & Specs (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          
          {/* 3D Model Card */}
          <div className="relative rounded-xl bg-card border border-border p-4 shadow-sm overflow-hidden flex flex-col">
            
            {/* Holographic Header Bar */}
            <div className="flex items-center justify-between z-10 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full animate-ping" style={{ backgroundColor: visual.accentColor }} />
                <span className="text-xs font-mono font-bold tracking-wider text-muted-foreground">
                  {characterState.toUpperCase()} REJIMI
                </span>
              </div>
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`text-[11px] px-2.5 py-1 rounded-lg border font-mono transition ${
                  autoRotate
                    ? 'bg-muted text-primary border-primary/40 font-semibold'
                    : 'bg-muted/40 text-muted-foreground border-border'
                }`}
              >
                {autoRotate ? 'Auto-Rotate ON' : 'Manual Orbit'}
              </button>
            </div>

            {/* Three.js 3D Canvas */}
            <div className="w-full relative rounded-xl bg-background border border-border overflow-hidden">
              <AITierCanvas
                tier={userTier}
                state={characterState}
                autoRotate={autoRotate}
                heightClassName="h-[320px] sm:h-[380px]"
                showPedestal={true}
              />

              {/* State pill overlay */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-1.5 rounded-lg bg-card/90 backdrop-blur-md border border-border text-[11px]">
                <span className="text-muted-foreground">Ovoz profili:</span>
                <span className="font-mono text-ai font-semibold truncate max-w-[200px]">
                  {definition.voice.voiceName} ({definition.voice.toneUz.slice(0, 24)}...)
                </span>
              </div>
            </div>
          </div>

          {/* AI Character Lore & Specs Card */}
          <div className="p-5 rounded-xl bg-card border border-border shadow-sm space-y-3">
            <div>
              <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Qahramon Xarakteri & Missiyasi
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {definition.loreUz}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border">
              <div className="p-2.5 rounded-xl bg-muted/50 border border-border text-xs">
                <span className="text-muted-foreground text-[10px] block">Kunlik Limit:</span>
                <span className="font-bold text-foreground">{definition.capabilities.dailyRequestLimit} ta so‘rov</span>
              </div>
              <div className="p-2.5 rounded-xl bg-muted/50 border border-border text-xs">
                <span className="text-muted-foreground text-[10px] block">Kontekst Xotirasi:</span>
                <span className="font-bold text-primary">{definition.capabilities.contextWindow}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Chat & Live AI Dialogue (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col h-[600px] lg:h-[680px] rounded-xl bg-card border border-border shadow-sm overflow-hidden">
          
          {/* Chat Header */}
          <div className="px-5 py-3.5 border-b border-border bg-muted/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-foreground tracking-wide">
                Interaktiv Muloqot & Kod Tahlili
              </span>
            </div>
            <button
              onClick={() => {
                setMessages([
                  {
                    id: 'init-msg',
                    sender: 'ai',
                    text: definition.voice.welcomePhrase,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    state: 'speaking'
                  }
                ]);
              }}
              className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1 transition"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Tozalash</span>
            </button>
          </div>

          {/* Quick Starter Prompts */}
          <div className="px-4 py-2 border-b border-border bg-muted/20 overflow-x-auto flex items-center gap-2 no-scrollbar">
            <span className="text-[10px] font-mono text-muted-foreground shrink-0">Savollar:</span>
            {definition.samplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                disabled={isProcessing}
                className="px-2.5 py-1 rounded-lg bg-card hover:bg-muted border border-border text-[11px] text-muted-foreground hover:text-foreground shrink-0 transition"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Chat Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-white'
                  }`}
                  style={
                    msg.sender === 'ai'
                      ? { backgroundColor: visual.primaryColor }
                      : undefined
                  }
                >
                  {msg.sender === 'user' ? 'Siz' : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-tr-none'
                      : 'bg-muted/70 text-foreground border border-border rounded-tl-none shadow-xs'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="text-[9px] opacity-60 block mt-1 text-right font-mono">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isProcessing && (
              <div className="flex gap-3 max-w-[85%]">
                <div
                  className="w-7 h-7 rounded-xl shrink-0 flex items-center justify-center text-white"
                  style={{ backgroundColor: visual.primaryColor }}
                >
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="p-3 rounded-2xl bg-muted/60 border border-border text-xs text-muted-foreground rounded-tl-none flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: visual.accentColor }} />
                  <span>{definition.characterName} tahlil qilmoqda...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Listening status banner */}
          {listeningStatus && (
            <div className="px-4 py-1.5 bg-primary/10 border-t border-primary/20 text-primary text-xs flex items-center gap-2 animate-pulse">
              <Mic className="w-3.5 h-3.5" />
              <span>{listeningStatus}</span>
            </div>
          )}

          {/* Input & Voice Controls Bar */}
          <div className="p-3 border-t border-border bg-card flex items-center gap-2">
            {/* Microphone STT Button */}
            <button
              onClick={toggleListening}
              className={`p-2.5 sm:p-3 rounded-xl border transition ${
                isListening
                  ? 'bg-rose-500 border-rose-500 text-white animate-pulse'
                  : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border-border'
              }`}
              title="Ovozli gapirish (STT)"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Text Input Field */}
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder={`${definition.characterName} ga savol bering yoki kod kiriting...`}
              disabled={isProcessing}
              className="flex-1 bg-muted/50 border border-border rounded-xl px-4 py-2.5 text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition"
            />

            {/* Send Button */}
            <button
              onClick={() => handleSendMessage()}
              disabled={isProcessing || !inputQuery.trim()}
              className="px-4 py-2.5 rounded-xl font-semibold text-xs text-white flex items-center gap-1.5 transition disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
              style={{
                backgroundColor: visual.primaryColor,
                boxShadow: `0 0 15px ${visual.glowColor}`
              }}
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Yuborish</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
