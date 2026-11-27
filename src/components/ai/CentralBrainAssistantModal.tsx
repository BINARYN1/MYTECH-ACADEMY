import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Code2, 
  Trash2, 
  Cpu, 
  Terminal, 
  Layers, 
  Compass, 
  BookOpen, 
  Lightbulb, 
  ShieldCheck, 
  Zap, 
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Play
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CentralAIBrain } from '../../services/ai/centralAIBrain';
import { AIMemoryManager } from '../../services/ai/aiMemoryManager';
import { ProactiveAdvisorService } from '../../services/ai/proactiveAdvisorService';
import { CodeIntelligenceService, CodeDiagnosisResult } from '../../services/ai/codeIntelligenceService';
import { BrainQueryResponse, BrainMemoryItem, ProactiveRecommendation } from '../../types/aiBrain';
import { Card, Badge, Button } from '../ui';

interface CentralBrainAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialContext?: {
    lessonTitle?: string;
    code?: string;
    language?: string;
    error?: string;
    worldId?: any;
  };
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'brain';
  text: string;
  domain?: string;
  latencyMs?: number;
  tokens?: number;
  suggestedActions?: { id: string; label: string; actionType: string; targetRoute?: string }[];
  timestamp: string;
}

export const CentralBrainAssistantModal: React.FC<CentralBrainAssistantModalProps> = ({
  isOpen,
  onClose,
  initialContext
}) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'chat' | 'proactive' | 'memory' | 'code_audit'>('chat');
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'brain',
      text: `Salom! Men **MYTECH Markaziy AI Miya (Central AI Brain)**man.\n\nBarcha 10 ta o'quv dunyosi, darslar, robototexnika laboratoriyasi va kod muharrirlarini bitta intellektual tizimda birlashtiraman.\n\nMenga dasturlash, arxitektura, xatolarni tuzatish yoki keyingi o'quv qadami bo'yicha istalgan savolingizni berishingiz mumkin.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Proactive recommendations
  const [recommendations, setRecommendations] = useState<ProactiveRecommendation[]>([]);

  // Memory items
  const [memories, setMemories] = useState<BrainMemoryItem[]>([]);

  // Code diagnostic inputs
  const [codeToAnalyze, setCodeToAnalyze] = useState(initialContext?.code || '');
  const [codeLanguage, setCodeLanguage] = useState(initialContext?.language || 'javascript');
  const [codeDiagnosis, setCodeDiagnosis] = useState<CodeDiagnosisResult | null>(null);
  const [isDiagnosing, setIsDiagnosing] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setRecommendations(ProactiveAdvisorService.getRecommendations());
      setMemories(AIMemoryManager.getMemories());
      if (initialContext?.code) {
        setCodeToAnalyze(initialContext.code);
      }
    }
  }, [isOpen, initialContext]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const response: BrainQueryResponse = await CentralAIBrain.queryBrain({
        query,
        context: {
          code: initialContext?.code,
          language: initialContext?.language,
          error: initialContext?.error,
          lessonTitle: initialContext?.lessonTitle,
          worldId: initialContext?.worldId
        }
      });

      const brainMsg: ChatMessage = {
        id: `brain-${Date.now()}`,
        sender: 'brain',
        text: response.text,
        domain: response.routedDomain,
        latencyMs: response.latencyMs,
        tokens: response.tokenEstimate.totalTokens,
        suggestedActions: response.suggestedActions,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, brainMsg]);
      // Refresh memories
      setMemories(AIMemoryManager.getMemories());
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'brain',
        text: 'Kechirasiz, so\'rovni qayta ishlashda xatolik yuz berdi. Iltimos qaytadan urinib ko\'ring.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionClick = (action: { actionType: string; targetRoute?: string }) => {
    if (action.targetRoute) {
      onClose();
      navigate(action.targetRoute);
    }
  };

  const handleDeleteMemory = (id: string) => {
    AIMemoryManager.removeMemory(id);
    setMemories(AIMemoryManager.getMemories());
  };

  const handleClearAllMemory = () => {
    AIMemoryManager.clearAllMemories();
    setMemories([]);
  };

  const handleDiagnoseCode = async () => {
    if (!codeToAnalyze.trim()) return;
    setIsDiagnosing(true);
    try {
      const result = await CodeIntelligenceService.diagnoseBug(
        codeToAnalyze,
        initialContext?.error || 'Kodni chuqur tahlil qilish',
        codeLanguage
      );
      setCodeDiagnosis(result);
    } catch (e) {
      console.warn('Diagnosis error:', e);
    } finally {
      setIsDiagnosing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md">
      <div className="w-full max-w-5xl h-[88vh] flex flex-col bg-[#080B12] rounded-2xl border border-[#253148] shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#111A29] border-b border-[#253148]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#151E2C] border border-[#8AB4FF]/50 flex items-center justify-center text-[#8AB4FF]">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold font-mono text-[#F3F6FC]">
                  MYTECH CENTRAL AI BRAIN
                </h2>
                <Badge variant="cyan" size="sm">ORCHESTRATOR</Badge>
              </div>
              <p className="text-[10px] font-mono text-[#9AA8BD]">
                Yagona Intellektual Ta'lim Muxiti • 10 ta Dunyo & Barcha Modullar
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center px-5 gap-2 bg-[#0D131F] border-b border-[#253148] overflow-x-auto">
          <button
            onClick={() => setActiveTab('chat')}
            className={`py-3 px-3.5 text-xs font-mono border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'chat'
                ? 'border-[#8AB4FF] text-[#8AB4FF] font-bold'
                : 'border-transparent text-[#9AA8BD] hover:text-[#F3F6FC]'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Markaziy Suhbat</span>
          </button>

          <button
            onClick={() => setActiveTab('proactive')}
            className={`py-3 px-3.5 text-xs font-mono border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'proactive'
                ? 'border-[#8AB4FF] text-[#8AB4FF] font-bold'
                : 'border-transparent text-[#9AA8BD] hover:text-[#F3F6FC]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Proaktiv Yo'riqnoma ({recommendations.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('memory')}
            className={`py-3 px-3.5 text-xs font-mono border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'memory'
                ? 'border-[#8AB4FF] text-[#8AB4FF] font-bold'
                : 'border-transparent text-[#9AA8BD] hover:text-[#F3F6FC]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Xotira & Maxfiylik ({memories.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('code_audit')}
            className={`py-3 px-3.5 text-xs font-mono border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'code_audit'
                ? 'border-[#8AB4FF] text-[#8AB4FF] font-bold'
                : 'border-transparent text-[#9AA8BD] hover:text-[#F3F6FC]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Kod Diagnostikasi</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          {/* TAB 1: Chat */}
          {activeTab === 'chat' && (
            <div className="flex flex-col h-full">
              {/* Messages Area */}
              <div className="flex-1 p-5 space-y-4 overflow-y-auto">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] p-4 rounded-xl border text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#151E2C] border-[#8AB4FF]/50 text-[#F3F6FC]'
                          : 'bg-[#111A29] border-[#253148] text-[#F3F6FC]'
                      }`}
                    >
                      {/* Meta badges for Brain responses */}
                      {msg.sender === 'brain' && (
                        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-[#253148] text-[10px] font-mono text-[#9AA8BD]">
                          <span className="text-[#8AB4FF] font-bold">CENTRAL BRAIN</span>
                          {msg.domain && (
                            <span className="px-1.5 py-0.5 rounded bg-[#080B12] border border-[#253148] uppercase text-[#38BDF8]">
                              {msg.domain}
                            </span>
                          )}
                          {msg.latencyMs && (
                            <span>{msg.latencyMs}ms</span>
                          )}
                          {msg.tokens && (
                            <span>~{msg.tokens} tokens</span>
                          )}
                        </div>
                      )}

                      <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

                      {/* Suggested Action Chips */}
                      {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-[#253148]">
                          {msg.suggestedActions.map((act) => (
                            <button
                              key={act.id}
                              onClick={() => handleActionClick(act)}
                              className="px-2.5 py-1 rounded bg-[#080B12] hover:bg-[#151E2C] border border-[#8AB4FF]/40 text-[#8AB4FF] text-[11px] font-mono transition-colors"
                            >
                              → {act.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-[#9AA8BD] mt-1 px-1">{msg.timestamp}</span>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-center gap-2 text-xs font-mono text-[#8AB4FF] p-3 bg-[#111A29] rounded-xl border border-[#253148] w-fit">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Markaziy AI Miya tahlil qilmoqda...</span>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input Bar */}
              <div className="p-3.5 bg-[#111A29] border-t border-[#253148] flex items-center gap-2">
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Dasturlash, darslar, xatolar yoki maslahat bo'yicha savolingizni yozing..."
                  className="flex-1 bg-[#080B12] border border-[#253148] rounded-xl px-4 py-2.5 text-xs font-mono text-[#F3F6FC] placeholder-[#9AA8BD] focus:outline-none focus:border-[#8AB4FF]"
                />
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => handleSendMessage()}
                  loading={isLoading}
                  icon={<Send className="w-3.5 h-3.5" />}
                  className="font-mono text-xs"
                >
                  Yuborish
                </Button>
              </div>
            </div>
          )}

          {/* TAB 2: Proactive Recommendations */}
          {activeTab === 'proactive' && (
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-mono font-bold text-[#F3F6FC]">
                  Real Ma'lumotlarga Asoslangan Proaktiv Tavsiyalar
                </h3>
                <p className="text-xs text-[#9AA8BD]">
                  AI sizning hozirgi darajangiz, darslardagi xatolaringiz va takrorlash ehtiyojingizni tahlil qilib, eng mos qadamlarni taqdim etadi.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-4 rounded-xl bg-[#111A29] border border-[#253148] flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Badge
                          variant={rec.priority === 'high' ? 'destructive' : 'cyan'}
                          size="sm"
                        >
                          {rec.priority.toUpperCase()} PRIORITY
                        </Badge>
                        <span className="text-xs font-mono text-[#F59E0B]">+{rec.xpReward} XP</span>
                      </div>
                      <h4 className="text-xs font-mono font-bold text-[#F3F6FC]">{rec.title}</h4>
                      <p className="text-xs text-[#9AA8BD]">{rec.description}</p>
                    </div>

                    <div className="pt-2 border-t border-[#253148] flex items-center justify-between">
                      <span className="text-[10px] font-mono text-[#38BDF8] italic truncate max-w-[200px]">
                        Sabab: {rec.reason}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          onClose();
                          navigate(rec.targetRoute);
                        }}
                        className="text-xs font-mono"
                      >
                        O'tish →
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Structured Memory & Privacy */}
          {activeTab === 'memory' && (
            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-mono font-bold text-[#F3F6FC]">
                    Tuzilmaviy Ta'lim Xotirasi (Memory Bank)
                  </h3>
                  <p className="text-xs text-[#9AA8BD]">
                    AI sizning qaysi mavzularda qiynalganingiz va nimalarni o'zlashtirganingizni eslab qoladi.
                  </p>
                </div>
                {memories.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleClearAllMemory}
                    icon={<Trash2 className="w-3.5 h-3.5 text-[#EF4444]" />}
                    className="text-xs font-mono text-[#EF4444] border-[#EF4444]/40"
                  >
                    Barcha Xotirani Tozalash
                  </Button>
                )}
              </div>

              {memories.length === 0 ? (
                <div className="p-8 text-center text-xs font-mono text-[#9AA8BD] bg-[#111A29] rounded-xl border border-[#253148]">
                  Hozircha saqlangan xotira yo'q. AI bilan suhbatlashganda va darslarni bajarganda xotira shakllanadi.
                </div>
              ) : (
                <div className="space-y-2">
                  {memories.map((mem) => (
                    <div
                      key={mem.id}
                      className="p-3 bg-[#111A29] rounded-lg border border-[#253148] flex items-center justify-between text-xs font-mono"
                    >
                      <div className="flex items-center gap-2.5">
                        <Badge
                          variant={mem.category === 'mistake' ? 'destructive' : 'success'}
                          size="sm"
                        >
                          {mem.category.toUpperCase()}
                        </Badge>
                        <span className="text-[#F3F6FC]">{mem.text}</span>
                      </div>
                      <button
                        onClick={() => handleDeleteMemory(mem.id)}
                        className="text-[#9AA8BD] hover:text-[#EF4444] p-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: Code Intelligence & Bug Diagnostic */}
          {activeTab === 'code_audit' && (
            <div className="p-6 space-y-5">
              <div className="space-y-1">
                <h3 className="text-sm font-mono font-bold text-[#F3F6FC]">
                  Chuqur Kod Diagnostikasi va Xatolar Audit
                </h3>
                <p className="text-xs text-[#9AA8BD]">
                  Dasturlash kodingizni kiriting. AI uning xatolarini, kelib chiqish sababini va to'g'rilash usulini tahlil qiladi.
                </p>
              </div>

              <div className="space-y-3">
                <textarea
                  value={codeToAnalyze}
                  onChange={(e) => setCodeToAnalyze(e.target.value)}
                  placeholder="// Tahlil qilinishi kerak bo'lgan kodni shu yerga yozing..."
                  rows={7}
                  className="w-full bg-[#080B12] border border-[#253148] rounded-xl p-4 font-mono text-xs text-[#F3F6FC] placeholder-[#9AA8BD] focus:outline-none focus:border-[#8AB4FF]"
                />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#9AA8BD]">Til:</span>
                    <select
                      value={codeLanguage}
                      onChange={(e) => setCodeLanguage(e.target.value)}
                      className="bg-[#111A29] border border-[#253148] rounded-lg px-2.5 py-1 text-xs font-mono text-[#F3F6FC]"
                    >
                      <option value="javascript">JavaScript</option>
                      <option value="typescript">TypeScript</option>
                      <option value="python">Python</option>
                      <option value="html">HTML</option>
                      <option value="css">CSS</option>
                      <option value="cpp">Arduino C++</option>
                    </select>
                  </div>

                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleDiagnoseCode}
                    loading={isDiagnosing}
                    icon={<Play className="w-3 h-3 fill-current" />}
                    className="font-mono text-xs"
                  >
                    Diagnostikani Boshlash
                  </Button>
                </div>
              </div>

              {codeDiagnosis && (
                <Card className="p-4 bg-[#111A29] border-[#253148] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#EF4444]">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Muammo Tahlili</span>
                  </div>
                  <p className="text-xs text-[#F3F6FC]">{codeDiagnosis.problemSummary}</p>

                  <div className="text-xs font-mono text-[#9AA8BD] space-y-1 pt-2 border-t border-[#253148]">
                    <span className="text-[#38BDF8] font-bold">Kelib chiqish sababi:</span>
                    <p className="font-sans text-[#F3F6FC]">{codeDiagnosis.rootCause}</p>
                  </div>

                  <div className="text-xs font-mono text-[#9AA8BD] space-y-1 pt-2 border-t border-[#253148]">
                    <span className="text-[#10B981] font-bold">Tavsiya etilgan yechim:</span>
                    <p className="font-sans text-[#F3F6FC]">{codeDiagnosis.recommendedFix}</p>
                  </div>

                  {codeDiagnosis.fixedCodeSnippet && (
                    <div className="pt-2 border-t border-[#253148] space-y-1">
                      <span className="text-[10px] font-mono text-[#8AB4FF] font-bold">To'g'rilangan Kod Namunasi:</span>
                      <pre className="p-3 bg-[#080B12] rounded-lg border border-[#253148] text-xs font-mono text-[#38BDF8] overflow-x-auto">
                        {codeDiagnosis.fixedCodeSnippet}
                      </pre>
                    </div>
                  )}
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
