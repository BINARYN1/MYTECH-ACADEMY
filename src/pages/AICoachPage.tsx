// ==========================================
// MYTECH ACADEMY — AI PERSONAL COACH PAGE
// Pedagogical Learning Diagnostics & Gemini Mentorship
// ==========================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Brain,
  Sparkles,
  Send,
  Zap,
  Target,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Calendar,
  MessageSquare,
  RefreshCw,
  Award
} from 'lucide-react';
import { useRPG } from '../context/RPGContext';

export const AICoachPage: React.FC = () => {
  const navigate = useNavigate();
  const { diagnostic, coachHistory, consultCoach, userLevel } = useRPG();

  const [inputQuery, setInputQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const quickPrompts = [
    'Bugun qaysi darsni o\'rganishim kerak?',
    'Zaif mavzularimni qanday mustahkamlayman?',
    'Menga yangi haftalik o\'quv rejasini tuzib ber!',
    'Frontend yo\'nalishida qaysi ko\'nikma eng muhim?'
  ];

  const handleConsult = async (queryToSend?: string) => {
    const q = (queryToSend || inputQuery).trim();
    if (!q || isProcessing) return;

    setInputQuery('');
    setIsProcessing(true);

    try {
      await consultCoach(q);
    } catch (err) {
      console.error(err);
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

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm sm:text-base text-foreground tracking-wide flex items-center gap-2">
                AI Personal Coach — Shaxsiy Murabbiy
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-500 border border-purple-500/20 font-mono font-bold">
                  Gemini AI Powered
                </span>
              </h1>
              <p className="text-[11px] text-muted-foreground">
                Pedagogik tahlil, kuchli va zaif tomonlar diagnostikasi hamda tavsiyalar
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-muted/60 border border-border">
          <span className="text-muted-foreground">O'quvchi darajasi:</span>
          <span className="font-mono font-bold text-amber-500">Level {userLevel}</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="w-full space-y-6">
        
        {/* Learning Diagnostics Dashboard (Top 3 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card 1: Next Recommended Lesson */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs text-primary font-bold mb-1">
                <span className="flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> Tavsiya Etilgan Dars
                </span>
                <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full border border-primary/20">
                  Priority
                </span>
              </div>
              <h3 className="font-extrabold text-base text-foreground mt-1">
                {diagnostic.nextRecommendedLesson.titleUz}
              </h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {diagnostic.nextRecommendedLesson.reasonUz}
              </p>
            </div>

            <button
              onClick={() => navigate(`/lesson/${diagnostic.nextRecommendedLesson.id}`)}
              className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <span>Darsga O'tish</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Weak & Strong Topics Radar */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-3">
            <div className="flex items-center gap-1.5 text-xs text-amber-500 font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>Diqqat Qaratish Kerak Bo'lgan Mavzular:</span>
            </div>

            <div className="space-y-2">
              {diagnostic.weakTopics.map((topic, i) => (
                <div
                  key={i}
                  className="px-3 py-1.5 rounded-xl bg-muted/50 border border-border text-xs flex items-center justify-between text-foreground"
                >
                  <span>{topic}</span>
                  <span className="text-[10px] text-rose-500 font-mono font-semibold">Takrorlash</span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-border flex items-center gap-1.5 text-xs text-emerald-500">
              <CheckCircle className="w-4 h-4" />
              <span className="truncate">Kuchli: {diagnostic.strongTopics.join(', ')}</span>
            </div>
          </div>

          {/* Card 3: Recommended Quests */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-purple-500 font-bold mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Bugungi Tavsiya Missiyalar:</span>
              </div>
              <div className="space-y-2 mt-2">
                {diagnostic.recommendedQuests.map((q, i) => (
                  <div
                    key={i}
                    className="p-2 rounded-xl bg-muted/50 border border-border text-xs text-foreground flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                    <span className="truncate">{q}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => navigate('/quests')}
              className="w-full py-2.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-bold text-xs flex items-center justify-center gap-2 transition border border-border"
            >
              <span>Questlarni Ko'rish</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* AI Coach Live Consultation Terminal */}
        <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col space-y-5">
          
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-foreground">
                  Shaxsiy Murabbiy bilan Jonli Maslahatlashuv
                </h3>
                <p className="text-xs text-muted-foreground">
                  O'quv jarayoningiz bo'yicha savollaringizni bering va shaxsiy reja oling.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-emerald-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Gemini AI Faol</span>
            </div>
          </div>

          {/* Quick Prompts Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <span className="text-muted-foreground flex-shrink-0">Tezkor savollar:</span>
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleConsult(p)}
                disabled={isProcessing}
                className="px-3 py-1.5 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border whitespace-nowrap transition"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleConsult();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Masalan: Bugun darsda nimalarga ko'proq e'tibor berishim kerak?.."
              disabled={isProcessing}
              className="flex-1 px-4 py-3 bg-muted/40 border border-border rounded-xl text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary shadow-sm placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isProcessing}
              className="px-5 py-3 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm flex items-center gap-2 shadow-sm transition disabled:opacity-40"
            >
              {isProcessing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span className="hidden sm:inline">Maslahat olish</span>
            </button>
          </form>

          {/* Consultation History Stream */}
          <div className="space-y-4 pt-2">
            {coachHistory.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl bg-muted/30 border border-border space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-purple-500 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" /> Sizning savolingiz: "{item.query}"
                  </span>
                  <span className="text-muted-foreground font-mono text-[10px]">
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </span>
                </div>

                <p className="text-sm text-foreground leading-relaxed">
                  {item.replyUz}
                </p>

                {/* Plan Recommendations */}
                {item.studyPlanSuggestions.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-card border border-border space-y-1.5 text-xs">
                    <span className="font-bold text-primary flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> Tavsiya etilgan amaliy reja:
                    </span>
                    <ul className="space-y-1 text-muted-foreground list-disc list-inside">
                      {item.studyPlanSuggestions.map((plan, i) => (
                        <li key={i}>{plan}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Motivational Advice */}
                {item.motivationalAdvice && (
                  <p className="text-xs text-amber-600 dark:text-amber-400 italic pt-1 border-t border-border">
                    ✨ {item.motivationalAdvice}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
