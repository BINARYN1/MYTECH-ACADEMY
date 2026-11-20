import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Key, 
  Sparkles, 
  Check, 
  HelpCircle, 
  Code2, 
  Trash2, 
  ShieldAlert,
  Cpu,
  Info,
  Lightbulb,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AIMessage } from '../../types';
import { AIMentorService } from '../../services/aiMentorService';
import { MentorLearningMode, InteractiveCodeAnalysis } from '../../types/mentor';
import { CodeAnalysisView } from '../mentor/CodeAnalysisView';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLessonContext?: {
    title: string;
    topic: string;
    level: string;
  };
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  currentLessonContext
}) => {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('mytech_gemini_key') || '');
  const [showKeySettings, setShowKeySettings] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentMode, setCurrentMode] = useState<MentorLearningMode>('beginner');
  const [isSocratic, setIsSocratic] = useState<boolean>(true);
  const [messages, setMessages] = useState<(AIMessage & { codeAnalysis?: InteractiveCodeAnalysis })[]>(() => {
    return [
      {
        id: 'msg-welcome',
        sender: 'assistant',
        content: `Assalomu alaykum! Men **TechBot AI** — MYTECH ACADEMY dagi shaxsiy texnologik mentoringizman.

Sizga quyidagi masalalarda haqiqiy ustoz kabi yordam bera olaman:
- Darsdagi tushunarsiz mavzularni oddiy hayotiy misollar bilan tushuntirish
- Kod xatolarini (SyntaxError, TypeError, Bug) topish va tuzatish
- Algoritmlarni bosqichma-bosqich tahlil qilish
- Har bir qator va operatorning asl vazifasini izohlash

Qanday savolingiz bor?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const mentorStatus = AIMentorService.getStatus();

  const saveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('mytech_gemini_key', key);
    setShowKeySettings(false);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isTyping) return;

    const userMsg: AIMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    try {
      // Check for code analysis request
      let analysisData: InteractiveCodeAnalysis | undefined = undefined;
      if (text.includes('const ') || text.includes('def ') || text.includes('function ') || text.includes('```')) {
        const cleanCode = text.includes('```') ? text.split('```')[1]?.replace(/^[a-z]+\n/, '') || text : text;
        analysisData = await AIMentorService.analyzeCodeDeeply(cleanCode, 'javascript');
      }

      const reply = await AIMentorService.askMentor(
        text,
        currentMode,
        isSocratic,
        messages.map(m => ({ sender: m.sender === 'user' ? 'user' : 'mentor', content: m.content }))
      );

      setMessages(prev => [
        ...prev,
        {
          id: 'msg-' + Date.now(),
          sender: 'assistant',
          content: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          codeAnalysis: analysisData
        }
      ]);
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-card border border-border rounded-3xl shadow-2xl flex flex-col h-[640px] overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-500 border border-cyan-500/30">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-foreground">TechBot AI Shaxsiy Ustoz</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 font-bold">
                  {mentorStatus.isConfigured ? 'Gemini 3.8 Flash' : 'Offline Intellect'}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground font-mono">
                {currentLessonContext ? `${currentLessonContext.topic} • ${currentLessonContext.title}` : 'MYTECH Katta AI Mentori'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/mentor"
              onClick={onClose}
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted border border-border flex items-center gap-1 text-xs"
              title="Katta ekranda to'liq AI Mentor sahifasini ochish"
            >
              <ExternalLink className="w-4 h-4 text-cyan-500" />
              <span className="hidden sm:inline text-[11px] font-mono">Katta Ekran</span>
            </Link>

            <button
              onClick={() => setShowKeySettings(prev => !prev)}
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted border border-border"
              title="API Kalitini sozlash"
            >
              <Key className="w-4 h-4 text-amber-500" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* API Key Drawer */}
        {showKeySettings && (
          <div className="p-4 bg-muted/60 border-b border-border space-y-2 text-xs animate-in slide-in-from-top-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-foreground">Google Gemini API Kaliti:</span>
              <span className="text-[10px] font-mono text-muted-foreground">Status: {mentorStatus.modelName}</span>
            </div>
            <div className="flex gap-2">
              <input
                type="password"
                defaultValue={apiKey}
                id="gemini-modal-key-input"
                placeholder="AIzaSy... kalitni kiriting"
                className="flex-1 bg-background border border-border rounded-xl px-3 py-2 text-xs text-foreground font-mono focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={() => {
                  const input = document.getElementById('gemini-modal-key-input') as HTMLInputElement;
                  if (input) saveApiKey(input.value.trim());
                }}
                className="px-4 py-2 bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs"
              >
                Saqlash
              </button>
            </div>
          </div>
        )}

        {/* Mode Selector & Socratic Pill */}
        <div className="px-4 py-2 border-b border-border bg-muted/20 flex items-center justify-between gap-2 overflow-x-auto text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-muted-foreground">Rejim:</span>
            {(['beginner', 'deep', 'code_review', 'debug'] as MentorLearningMode[]).map(mode => (
              <button
                key={mode}
                onClick={() => setCurrentMode(mode)}
                className={`px-2 py-0.5 rounded-lg text-[11px] font-mono transition-colors ${
                  currentMode === mode ? 'bg-card text-foreground font-bold border border-border' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {mode === 'beginner' ? 'Boshlovchi' : mode === 'deep' ? 'Chuqur' : mode === 'code_review' ? 'Review' : 'Debug'}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsSocratic(prev => !prev)}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] font-mono border ${
              isSocratic ? 'bg-amber-500/10 text-amber-500 border-amber-500/30' : 'bg-muted text-muted-foreground border-border'
            }`}
          >
            <Lightbulb className="w-3 h-3" />
            <span>Sokratik: {isSocratic ? 'Faol' : 'O\'chiq'}</span>
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] p-4 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                  msg.sender === 'user'
                    ? 'bg-cyan-500 text-slate-950 font-medium rounded-tr-none'
                    : 'bg-muted/60 text-foreground border border-border rounded-tl-none space-y-3'
                }`}
              >
                <div>{msg.content}</div>

                {/* If code analysis */}
                {msg.codeAnalysis && (
                  <CodeAnalysisView analysis={msg.codeAnalysis} />
                )}
              </div>
              <span className="text-[10px] text-muted-foreground font-mono mt-1 px-1">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono p-2">
              <div className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
              <span>TechBot AI tahlil qilmoqda...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Quick prompt chips */}
        <div className="px-4 py-2 border-t border-border bg-muted/20 flex items-center gap-1.5 overflow-x-auto text-[11px] scrollbar-none">
          <button
            onClick={() => handleSendMessage('Ushbu mavzuni oddiyroq misol bilan tushuntirib bering')}
            className="px-2.5 py-1 rounded-lg bg-card border border-border text-foreground hover:border-cyan-500 whitespace-nowrap"
          >
            💡 Oddiy misol bilan tushuntir
          </button>
          <button
            onClick={() => handleSendMessage('Boshlovchilar bu mavzuda qanday xatolar qiladi?')}
            className="px-2.5 py-1 rounded-lg bg-card border border-border text-foreground hover:border-cyan-500 whitespace-nowrap"
          >
            🐛 Ko'p uchraydigan xatolar
          </button>
          <button
            onClick={() => handleSendMessage('Kodni qatorma-qator qismlarga ajratib izohlab ber')}
            className="px-2.5 py-1 rounded-lg bg-card border border-border text-foreground hover:border-cyan-500 whitespace-nowrap"
          >
            🔍 Qatorma-qator tahlil
          </button>
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-border bg-card flex items-center gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={e => setInputMessage(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            placeholder="Ustozga savol bering yoki kod yozing..."
            className="flex-1 bg-muted/50 border border-border rounded-xl px-4 py-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-cyan-500"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputMessage.trim() || isTyping}
            className="p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold disabled:opacity-40 shadow-md shadow-cyan-500/20 transition-all shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
