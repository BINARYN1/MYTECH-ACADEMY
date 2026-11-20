import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Send, 
  Plus, 
  Trash2, 
  Code2, 
  Sparkles, 
  Lightbulb, 
  Copy, 
  Check, 
  RotateCcw, 
  ArrowRight, 
  ShieldCheck, 
  Layers, 
  Compass, 
  Terminal, 
  Key, 
  ChevronDown, 
  MessageSquare,
  BookOpen,
  HelpCircle,
  Bug,
  Award,
  Zap,
  Play,
  FileCode
} from 'lucide-react';
import { 
  MentorLearningMode, 
  MentorMessage, 
  MentorConversation, 
  InteractiveCodeAnalysis 
} from '../types/mentor';
import { AIMentorService } from '../services/aiMentorService';
import { CodeAnalysisView } from '../components/mentor/CodeAnalysisView';
import { useConfirm, useToast } from '../context/ModalContext';

const STORAGE_CONVERSATIONS_KEY = 'mytech_mentor_conversations';

const modeOptions: { id: MentorLearningMode; label: string; desc: string; icon: any; color: string }[] = [
  { id: 'teacher', label: '1. Teacher Mode', desc: 'Sodda tushunchalar, tushuntirish va hayotiy analogiyalar', icon: BookOpen, color: 'text-emerald-500' },
  { id: 'code_review', label: '2. Code Review', desc: 'Kodni tekshirish, Clean Code va xavfsizlik auditi', icon: ShieldCheck, color: 'text-blue-500' },
  { id: 'debug', label: '3. Debug Mode', desc: 'Xatoliklarni (bug) aniqlash va tuzatish bo\'yicha maslahatlar', icon: Bug, color: 'text-rose-500' },
  { id: 'hint', label: '4. Hint Mode', desc: 'Tayyor koddansiz, ketma-ket yo\'naltiruvchi maslahatlar', icon: Lightbulb, color: 'text-amber-500' },
  { id: 'challenge', label: '5. Challenge Mode', desc: 'Amaliy topshiriqlar, kod sinovlari va algoritmik masalalar', icon: Award, color: 'text-purple-500' },
];

export const MentorPage: React.FC = () => {
  const confirm = useConfirm();
  const showToast = useToast();
  const [conversations, setConversations] = useState<MentorConversation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CONVERSATIONS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 'conv-default',
        title: 'Boshlang\'ich Suhbat',
        topic: 'Dasturlash Asoslari',
        mode: 'beginner',
        isSocratic: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: [
          {
            id: 'msg-init',
            sender: 'mentor',
            content: `Assalomu alaykum! Men **MYTECH ACADEMY — Katta Shaxsiy IT Ustozi (AI Mentor)**man.

Men sizga shunchaki tayyor kod berib ketadigan bot emas, balki kodning har bir qatorini tushuntiradigan, xatolarni tahlil qiladigan va mustaqil fikrlashingizga yordam beradigan haqiqiy ustozman.

Siz bilan qaysi yo'nalishda ishlaymiz?
- 🌐 **Frontend** (HTML, CSS, JavaScript, React, Next.js)
- 🖥 **Backend** (Node.js, Express, Python FastAPI, REST API)
- 🐍 **Python & AI/ML** (Ma'lumotlar tahlili, Neyron tarmoqlar)
- 🤖 **Robototexnika & C++** (Arduino, ESP32, Mikrokontrollerlar)
- 🛡 **Kiberxavfsizlik & Tarmoqlar**
- 🗄 **Ma'lumotlar Bazasi** (SQL, PostgreSQL, Redis)

Savolingizni yozing yoki tahlil qilish uchun kodingizni yuboring!`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            mode: 'beginner',
            isSocratic: true
          }
        ]
      }
    ];
  });

  const [activeConversationId, setActiveConversationId] = useState<string>(() => {
    return conversations[0]?.id || 'conv-default';
  });

  const [currentMode, setCurrentMode] = useState<MentorLearningMode>('teacher');
  const [isSocratic, setIsSocratic] = useState<boolean>(true);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showCodeAnalyzerInput, setShowCodeAnalyzerInput] = useState(false);
  const [codeToAnalyze, setCodeToAnalyze] = useState('');
  const [codeLanguage, setCodeLanguage] = useState('javascript');
  const [showSettings, setShowSettings] = useState(false);
  const [userApiKey, setUserApiKey] = useState(() => localStorage.getItem('mytech_gemini_key') || '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Sync conversations to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_CONVERSATIONS_KEY, JSON.stringify(conversations));
  }, [conversations]);

  // Scroll to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversations, isTyping]);

  const activeConversation = conversations.find(c => c.id === activeConversationId) || conversations[0];
  const mentorStatus = AIMentorService.getStatus();

  const handleCreateNewConversation = () => {
    const newConv: MentorConversation = {
      id: 'conv-' + Date.now(),
      title: 'Yangi Suhbat',
      topic: 'Umumiy IT',
      mode: currentMode,
      isSocratic,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [
        {
          id: 'msg-' + Date.now(),
          sender: 'mentor',
          content: `Assalomu alaykum! Yangi suhbat ochildi. Hozirgi rejim: **${modeOptions.find(m => m.id === currentMode)?.label}**.

${isSocratic ? '💡 *Sokratik metod faol:* Masalalarni avval yo\'naltiruvchi savollar va maslahatlar bilan hal qilamiz.' : '🎯 *To\'g\'ridan-to\'g\'ri rejim faol:* Batafsil yechim va tahlillar taqdim etiladi.'}

Qanday IT masalasi ustida ishlaymiz?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          mode: currentMode,
          isSocratic
        }
      ]
    };
    setConversations(prev => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
  };

  const handleDeleteConversation = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (conversations.length <= 1) {
      showToast('Kamida bitta suhbat tarixi qolishi kerak.', 'warning');
      return;
    }
    const confirmed = await confirm({
      title: 'Suhbatni o\'chirish',
      description: 'Ushbu suhbat tarixini o\'chirishni xohlaysizmi?',
      confirmText: 'Ha, o\'chirish',
      cancelText: 'Bekor qilish',
      variant: 'danger'
    });
    if (confirmed) {
      const filtered = conversations.filter(c => c.id !== id);
      setConversations(filtered);
      if (activeConversationId === id) {
        setActiveConversationId(filtered[0].id);
      }
      showToast('Suhbat o\'chirildi', 'info');
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim() || isTyping) return;

    const userMessage: MentorMessage = {
      id: 'msg-u-' + Date.now(),
      sender: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: currentMode,
      isSocratic
    };

    // Update active conversation title if first user message
    const isFirstUserMessage = activeConversation.messages.filter(m => m.sender === 'user').length === 0;
    const newTitle = isFirstUserMessage ? query.slice(0, 28) + (query.length > 28 ? '...' : '') : activeConversation.title;

    setConversations(prev =>
      prev.map(c =>
        c.id === activeConversationId
          ? {
              ...c,
              title: newTitle,
              updatedAt: new Date().toISOString(),
              messages: [...c.messages, userMessage]
            }
          : c
      )
    );

    setInputQuery('');
    setIsTyping(true);

    try {
      // Check if user is asking for code analysis
      let codeAnalysisData: InteractiveCodeAnalysis | undefined = undefined;
      if (query.includes('```') || query.includes('const ') || query.includes('def ') || query.includes('function ')) {
        const extractedCode = query.includes('```')
          ? query.split('```')[1]?.replace(/^[a-z]+\n/, '') || query
          : query;
        codeAnalysisData = await AIMentorService.analyzeCodeDeeply(extractedCode, 'javascript');
      }

      const replyText = await AIMentorService.askMentor(
        query,
        currentMode,
        isSocratic,
        activeConversation.messages.map(m => ({ sender: m.sender, content: m.content }))
      );

      const mentorMessage: MentorMessage = {
        id: 'msg-m-' + Date.now(),
        sender: 'mentor',
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: currentMode,
        codeAnalysis: codeAnalysisData,
        isSocratic
      };

      setConversations(prev =>
        prev.map(c =>
          c.id === activeConversationId
            ? {
                ...c,
                messages: [...c.messages, mentorMessage]
              }
            : c
        )
      );
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  const handleRunCodeAnalyzer = async () => {
    if (!codeToAnalyze.trim()) return;

    setIsTyping(true);
    setShowCodeAnalyzerInput(false);

    const userMessage: MentorMessage = {
      id: 'msg-u-' + Date.now(),
      sender: 'user',
      content: `Iltimos, quyidagi ${codeLanguage} kodini qatorma-qator va har bir elementini chuqur tahlil qilib ber:\n\n\`\`\`${codeLanguage}\n${codeToAnalyze}\n\`\`\``,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: 'deep',
      isSocratic: false
    };

    const analysisResult = await AIMentorService.analyzeCodeDeeply(codeToAnalyze, codeLanguage);

    const mentorMessage: MentorMessage = {
      id: 'msg-m-' + Date.now(),
      sender: 'mentor',
      content: `Kodingiz to'liq tahlil qilindi! Quyidagi interaktiv oynalarda kodning har bir qatori, operatorlari, bajarilishi va optimallashtirilgan varianti bilan tanishishingiz mumkin:`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: 'deep',
      codeAnalysis: analysisResult,
      isSocratic: false
    };

    setConversations(prev =>
      prev.map(c =>
        c.id === activeConversationId
          ? {
              ...c,
              title: `Tahlil: ${codeToAnalyze.slice(0, 20)}...`,
              messages: [...c.messages, userMessage, mentorMessage]
            }
          : c
      )
    );

    setCodeToAnalyze('');
    setIsTyping(false);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveApiKey = () => {
    localStorage.setItem('mytech_gemini_key', userApiKey.trim());
    setShowSettings(false);
  };

  return (
    <div className="h-[calc(100vh-8.5rem)] flex flex-col md:flex-row gap-4 pb-4">
      {/* LEFT: Conversation History Sidebar */}
      <div className="w-full md:w-64 bg-card border border-border rounded-3xl p-3 flex flex-col justify-between shrink-0 shadow-sm">
        <div className="space-y-3">
          {/* New Chat Button */}
          <button
            onClick={handleCreateNewConversation}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi Suhbat Ochish</span>
          </button>

          {/* Chat History List */}
          <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-22rem)] pr-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground px-2 block pt-1">
              Suhbatlar Tarixi ({conversations.length})
            </span>
            {conversations.map(conv => {
              const isActive = conv.id === activeConversationId;
              return (
                <div
                  key={conv.id}
                  onClick={() => setActiveConversationId(conv.id)}
                  className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer text-xs transition-all group ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-500 font-bold border border-cyan-500/30 shadow-sm'
                      : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{conv.title}</span>
                  </div>
                  <button
                    onClick={e => handleDeleteConversation(conv.id, e)}
                    className="opacity-0 group-hover:opacity-100 hover:text-rose-500 p-1 rounded transition-opacity"
                    title="O'chirish"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Connection Status & Config */}
        <div className="pt-3 border-t border-border space-y-2">
          <div className="p-2.5 rounded-xl bg-muted/50 border border-border/80 flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <span className={`w-2 h-2 rounded-full shrink-0 ${mentorStatus.isConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
              <div className="truncate">
                <div className="text-[11px] font-bold text-foreground truncate">{mentorStatus.modelName}</div>
                <div className="text-[10px] font-mono text-muted-foreground">{mentorStatus.source === 'env' ? 'Tizim API kaliti' : mentorStatus.source === 'user' ? 'Shaxsiy kalit' : 'Offline Intellect'}</div>
              </div>
            </div>
            <button
              onClick={() => setShowSettings(prev => !prev)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              title="Sozlamalar"
            >
              <Key className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* CENTER: Main Chat View */}
      <div className="flex-1 bg-card border border-border rounded-3xl flex flex-col justify-between overflow-hidden shadow-sm relative">
        {/* Settings Overlay Drawer */}
        {showSettings && (
          <div className="absolute top-0 left-0 right-0 z-30 p-4 bg-card/95 backdrop-blur-md border-b border-border space-y-3 animate-in slide-in-from-top-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground flex items-center gap-2">
                <Key className="w-4 h-4 text-cyan-500" />
                <span>Google Gemini API Kaliti Sozlamalari</span>
              </span>
              <button
                onClick={() => setShowSettings(false)}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Yopish ✕
              </button>
            </div>
            <div className="flex gap-2">
              <input
                type="password"
                value={userApiKey}
                onChange={e => setUserApiKey(e.target.value)}
                placeholder="AIzaSy... yoki shaxsiy kalitingizni kiriting"
                className="flex-1 bg-muted/60 border border-border rounded-xl px-3 py-2 text-xs font-mono text-foreground focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={handleSaveApiKey}
                className="px-4 py-2 bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs"
              >
                Saqlash
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">
              * Kalitingiz xavfsiz tarzda saqlanadi. Agar kalit kiritilmasa, tizim avtomatik ravishda .env dagi kalitdan yoki offline intellektual bazadan foydalanadi.
            </p>
          </div>
        )}

        {/* Code Analyzer Input Drawer */}
        {showCodeAnalyzerInput && (
          <div className="absolute top-0 left-0 right-0 z-20 p-5 bg-card/95 backdrop-blur-md border-b border-border space-y-3 animate-in slide-in-from-top-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground flex items-center gap-2">
                <Code2 className="w-4 h-4 text-cyan-500" />
                <span>Kodni Qatorma-Qator Tahlil Qilish Oynasi</span>
              </span>
              <button
                onClick={() => setShowCodeAnalyzerInput(false)}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Bekor qilish ✕
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-muted-foreground">Til:</span>
              <select
                value={codeLanguage}
                onChange={e => setCodeLanguage(e.target.value)}
                className="bg-muted border border-border rounded-lg px-2.5 py-1 text-xs text-foreground focus:outline-none"
              >
                <option value="javascript">JavaScript / TypeScript</option>
                <option value="python">Python 3</option>
                <option value="html">HTML5</option>
                <option value="css">CSS3</option>
                <option value="cpp">C++</option>
              </select>
            </div>

            <textarea
              value={codeToAnalyze}
              onChange={e => setCodeToAnalyze(e.target.value)}
              rows={6}
              placeholder="Tahlil qilinishi kerak bo'lgan kodni shu yerga tashlang..."
              className="w-full p-3 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs border border-slate-800 focus:outline-none focus:border-cyan-500 resize-none"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={handleRunCodeAnalyzer}
                disabled={!codeToAnalyze.trim()}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20 disabled:opacity-40"
              >
                Qatorma-Qator Tahlil Qilish &rarr;
              </button>
            </div>
          </div>
        )}

        {/* Chat Top Controls Bar */}
        <div className="p-3.5 px-4 border-b border-border bg-muted/20 flex flex-wrap items-center justify-between gap-3">
          {/* Mode Selector */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-muted-foreground hidden sm:inline">Rejim:</span>
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-0.5">
              {modeOptions.map(m => {
                const isSelected = currentMode === m.id;
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => setCurrentMode(m.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                      isSelected
                        ? 'bg-card text-foreground font-bold shadow-sm border border-border'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                    title={m.desc}
                  >
                    <Icon className={`w-3.5 h-3.5 ${m.color}`} />
                    <span>{m.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Socratic Toggle & Code Analyzer Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSocratic(prev => !prev)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all border ${
                isSocratic
                  ? 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                  : 'bg-muted text-muted-foreground border-border'
              }`}
              title="Sokratik metod: tayyor javob emas, fikrlash uchun savol va maslahat beradi"
            >
              <Lightbulb className={`w-3.5 h-3.5 ${isSocratic ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">Sokratik Rejim: {isSocratic ? 'Faol' : 'O\'chiq'}</span>
              <span className="sm:hidden">{isSocratic ? 'Sokratik' : 'To\'g\'ridan'}</span>
            </button>

            <button
              onClick={() => setShowCodeAnalyzerInput(true)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-500 text-xs font-mono font-bold border border-cyan-500/30 transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Kod Tahlili</span>
            </button>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-5">
          {activeConversation.messages.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-center gap-2 mb-1 px-1">
                <span className="text-[10px] font-mono text-muted-foreground">
                  {msg.sender === 'user' ? 'Siz' : 'TechBot AI Ustoz'}
                </span>
                <span className="text-[10px] text-muted-foreground font-mono">
                  {msg.timestamp}
                </span>
              </div>

              <div
                className={`max-w-[92%] sm:max-w-[85%] rounded-3xl p-4 sm:p-5 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-cyan-500 text-slate-950 font-medium rounded-tr-none shadow-sm'
                    : 'bg-muted/40 text-foreground border border-border/80 rounded-tl-none shadow-sm space-y-4'
                }`}
              >
                {/* Text Content */}
                <div className="whitespace-pre-wrap leading-relaxed">
                  {msg.content}
                </div>

                {/* If message has Code Analysis View */}
                {msg.codeAnalysis && (
                  <CodeAnalysisView analysis={msg.codeAnalysis} />
                )}

                {/* Mentor Action Bar (Copy, Regenerate, Continue) */}
                {msg.sender === 'mentor' && (
                  <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => copyToClipboard(msg.content, msg.id)}
                        className="hover:text-foreground flex items-center gap-1"
                      >
                        {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === msg.id ? 'Nusxalandi' : 'Nusxalash'}</span>
                      </button>

                      <button
                        onClick={() => handleSendMessage('Ushbu javobni davom ettir va qo\'shimcha amaliy misol ber.')}
                        className="hover:text-cyan-500 flex items-center gap-1"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                        <span>Davom ettirish</span>
                      </button>
                    </div>

                    <span className="text-[10px] opacity-70">MYTECH AI Mentor</span>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Animation */}
          {isTyping && (
            <div className="flex items-center gap-2 p-3 rounded-2xl bg-muted/40 border border-border w-fit text-xs text-muted-foreground font-mono">
              <div className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
              <span>TechBot AI javob tayyorlamoqda va tahlil qilmoqda...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Suggestions based on Current Mode */}
        <div className="px-4 py-2 border-t border-border bg-muted/20 flex items-center gap-2 overflow-x-auto text-[11px] scrollbar-none">
          <span className="text-muted-foreground shrink-0 font-mono text-[10px]">Tavsiya:</span>
          {currentMode === 'beginner' && (
            <>
              <button
                onClick={() => handleSendMessage('const va let farqini oddiy hayotiy misol bilan tushuntir')}
                className="px-2.5 py-1 rounded-lg bg-card border border-border text-foreground hover:border-cyan-500 whitespace-nowrap"
              >
                const va let farqi nima?
              </button>
              <button
                onClick={() => handleSendMessage('Dasturlashda o\'zgaruvchi xotirada qanday saqlanadi?')}
                className="px-2.5 py-1 rounded-lg bg-card border border-border text-foreground hover:border-cyan-500 whitespace-nowrap"
              >
                O'zgaruvchi xotirada qanday saqlanadi?
              </button>
            </>
          )}
          {currentMode === 'interview' && (
            <>
              <button
                onClick={() => handleSendMessage('Mendan Junior Frontend bo\'yicha 1 ta texnik savol so\'ra')}
                className="px-2.5 py-1 rounded-lg bg-card border border-border text-foreground hover:border-cyan-500 whitespace-nowrap"
              >
                Junior Frontend suhbat savoli
              </button>
              <button
                onClick={() => handleSendMessage('JavaScript Event Loop nima deb so\'rasang, qanday javob berishim kerak?')}
                className="px-2.5 py-1 rounded-lg bg-card border border-border text-foreground hover:border-cyan-500 whitespace-nowrap"
              >
                Event Loop haqida suhbat
              </button>
            </>
          )}
          {currentMode === 'practice' && (
            <>
              <button
                onClick={() => handleSendMessage('Menga massivlar bo\'yicha 3 ta amaliy mashq ber')}
                className="px-2.5 py-1 rounded-lg bg-card border border-border text-foreground hover:border-cyan-500 whitespace-nowrap"
              >
                Massivlar bo'yicha mashq ber
              </button>
            </>
          )}
          {currentMode === 'debug' && (
            <>
              <button
                onClick={() => setShowCodeAnalyzerInput(true)}
                className="px-2.5 py-1 rounded-lg bg-card border border-border text-foreground hover:border-cyan-500 whitespace-nowrap"
              >
                Xatoli kodimni tekshirib ber
              </button>
            </>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-border bg-card flex items-center gap-2">
          <input
            type="text"
            value={inputQuery}
            onChange={e => setInputQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            placeholder="Ustozga savol bering yoki kod yozing (masalan: React Hook nima va nega kerak?)..."
            className="flex-1 bg-muted/50 border border-border rounded-2xl px-4 py-3 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-cyan-500"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!inputQuery.trim() || isTyping}
            className="p-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold disabled:opacity-40 shadow-md shadow-cyan-500/20 active:scale-95 transition-all shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
