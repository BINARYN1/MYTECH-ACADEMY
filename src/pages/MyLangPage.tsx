// ============================================================================
// MYTECH ACADEMY — MYLANG AI XORICHIY TILLAR MARKAZI (REDESIGNED)
// Duolingo & Modern EdTech inspired, unified Design System, Light/Dark mode
// ============================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Globe,
  BookOpen,
  Mic,
  MessageSquare,
  Award,
  Zap,
  ArrowLeft,
  CheckCircle,
  Sparkles,
  Volume2,
  ChevronRight,
  Flame,
  Brain,
  Headphones,
  Check,
  ChevronDown
} from 'lucide-react';
import { SUPPORTED_LANGUAGES, MYLANG_LESSONS } from '../data/languages/myLangCurriculum';
import { LanguageCode, CEFRLevel } from '../types/mylang';
import { VocabFlashcards } from '../components/mylang/VocabFlashcards';
import { PronunciationTrainer } from '../components/mylang/PronunciationTrainer';
import { AICompanionLanguageChat } from '../components/mylang/AICompanionLanguageChat';
import { VocabularyListeningChallenge } from '../components/mylang/VocabularyListeningChallenge';
import { InteractiveLessonEngine } from '../components/mylang/InteractiveLessonEngine';
import { MyLangFeedbackModal } from '../components/mylang/MyLangFeedbackModal';
import { DailyChallengeModal } from '../components/mylang/DailyChallengeModal';
import { INTERACTIVE_LESSONS } from '../data/languages/interactiveLessonData';
import { useCompanion } from '../context/CompanionContext';

export const MyLangPage: React.FC = () => {
  const navigate = useNavigate();
  const { addCompanionXp } = useCompanion();

  const [selectedLang, setSelectedLang] = useState<LanguageCode>('en');
  const [selectedCefr, setSelectedCefr] = useState<CEFRLevel>('A1');
  const [activeTab, setActiveTab] = useState<'interactive' | 'flashcards' | 'pronunciation' | 'grammar' | 'challenge' | 'chat'>('interactive');
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [dailyChallengeOpen, setDailyChallengeOpen] = useState(false);

  const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang) || SUPPORTED_LANGUAGES[0];
  const lessons = MYLANG_LESSONS[selectedLang] || [];
  const currentLesson = lessons[0];

  const interactiveLessonList = INTERACTIVE_LESSONS[selectedLang] || INTERACTIVE_LESSONS.en;
  const currentInteractiveLesson = interactiveLessonList[0];

  const cefrLevels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Banner Card: Clean header within the page flow */}
      <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <button
            onClick={() => navigate('/courses')}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition flex items-center gap-2 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Kurslarga qaytish</span>
          </button>

          <div className="h-6 w-[1px] bg-border hidden sm:block" />

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-sm text-lg">
              {langMeta.flag}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black text-foreground tracking-tight">
                  MYLANG — AI Xorijiy Tillar Markazi
                </h1>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono font-bold uppercase">
                  {selectedCefr} Daraja
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                {langMeta.nameUz} tili • CEFR xalqaro standartlari asosidagi AI darslari
              </p>
            </div>
          </div>
        </div>

        {/* User streak & XP indicators */}
        <div className="flex items-center gap-2.5 self-end md:self-auto text-xs font-mono">
          <button
            onClick={() => setDailyChallengeOpen(true)}
            className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black flex items-center gap-1.5 shadow-sm transition active:scale-95"
            title="Kunlik kichik topshiriqni boshlash"
          >
            <Flame className="w-4 h-4 fill-current text-slate-950" />
            <span>Daily Challenge (+50 XP)</span>
          </button>

          <div className="px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 flex items-center gap-1.5 text-primary font-bold">
            <Zap className="w-4 h-4 fill-primary" />
            <span>+350 XP</span>
          </div>

          <button
            onClick={() => setFeedbackModalOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border flex items-center gap-1.5 text-xs font-semibold transition cursor-pointer"
            title="Dars yuzasidan taklif yoki xatolik bildirish"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Taklif / Xabar</span>
          </button>
        </div>
      </div>

      {/* Language Selection Bar: Modern, sleek, responsive without horizontal scrollbar */}
      <div className="p-2 rounded-2xl bg-card border border-border shadow-xs">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-1">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = lang.code === selectedLang;
            return (
              <button
                key={lang.code}
                onClick={() => setSelectedLang(lang.code)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shrink-0 border ${
                  isSelected
                    ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                    : 'bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted border-border'
                }`}
              >
                <span className="text-base">{lang.flag}</span>
                <span>{lang.nameUz}</span>
                <span className="text-[10px] opacity-75 font-normal hidden sm:inline font-mono">
                  ({lang.code.toUpperCase()})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Active Language Info & CEFR Syllabus (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Active Language Overview Card */}
          <div className="p-5 rounded-3xl bg-card border border-border shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{langMeta.flag}</span>
                <div>
                  <h2 className="text-base font-extrabold text-foreground">
                    {langMeta.nameUz} ({langMeta.nativeName})
                  </h2>
                  <p className="text-xs text-muted-foreground font-mono">
                    {langMeta.alphabetName} • CEFR {selectedCefr}
                  </p>
                </div>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold font-mono">
                {selectedCefr}
              </span>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {langMeta.descriptionUz}
            </p>

            <div className="pt-2 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <span>Talaffuz Dvigateli:</span>
              <span className="font-mono text-primary font-semibold">{langMeta.speechCode}</span>
            </div>
          </div>

          {/* CEFR Level Selector Buttons (A1 to C2) */}
          <div className="p-4 rounded-3xl bg-card border border-border shadow-sm space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-mono">
                CEFR O‘quv Darajalari
              </span>
              <span className="text-[10px] text-primary font-bold font-mono">Xalqaro Standart</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {cefrLevels.map((lvl) => {
                const isSelected = lvl === selectedCefr;
                const isA1 = lvl === 'A1';
                return (
                  <button
                    key={lvl}
                    onClick={() => setSelectedCefr(lvl)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                      isSelected
                        ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                        : isA1
                        ? 'bg-muted/70 text-foreground border-border hover:bg-muted'
                        : 'bg-muted/30 text-muted-foreground border-border/80 hover:text-foreground'
                    }`}
                  >
                    <span>{lvl}</span> {isA1 ? <span className="text-[10px]">✦</span> : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Lesson in Active Level */}
          <div className="p-5 rounded-3xl bg-card border border-border shadow-sm space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-mono block">
              {selectedCefr} Dars Rejasi:
            </span>

            {currentLesson ? (
              <div className="p-4 rounded-2xl bg-muted/40 border border-primary/30 shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-primary font-bold">
                    {currentLesson.titleTarget}
                  </span>
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                </div>
                <h3 className="font-bold text-sm text-foreground">
                  {currentLesson.titleUz}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {currentLesson.overviewUz}
                </p>
                <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground font-mono">
                  <span>{currentLesson.vocabulary.length} ta lug'at</span>
                  <span>{currentLesson.pronunciationChallenges.length} ta talaffuz</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                Ushbu daraja darslari tayyorlanmoqda.
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Interactive Modality Workshop (8 Cols) */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Modality Tabs */}
          <div className="p-1.5 rounded-2xl bg-card border border-border shadow-xs flex items-center gap-1 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('interactive')}
              className={`flex-1 min-w-[145px] py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                activeTab === 'interactive'
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>1. Interaktiv Dars</span>
            </button>

            <button
              onClick={() => setActiveTab('flashcards')}
              className={`flex-1 min-w-[110px] py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                activeTab === 'flashcards'
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>2. SRS Lug'at</span>
            </button>

            <button
              onClick={() => setActiveTab('grammar')}
              className={`flex-1 min-w-[110px] py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                activeTab === 'grammar'
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Brain className="w-4 h-4" />
              <span>3. Grammatika</span>
            </button>

            <button
              onClick={() => setActiveTab('pronunciation')}
              className={`flex-1 min-w-[110px] py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                activeTab === 'pronunciation'
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>4. Talaffuz Lab</span>
            </button>

            <button
              onClick={() => setActiveTab('challenge')}
              className={`flex-1 min-w-[130px] py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                activeTab === 'challenge'
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Headphones className="w-4 h-4" />
              <span>5. 3-Bosqichli Sinov</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 min-w-[110px] py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                activeTab === 'chat'
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>6. AI Muloqot</span>
            </button>
          </div>

          {/* Active Tab: 1. Interactive 6-Stage Pedagogy */}
          {activeTab === 'interactive' && currentInteractiveLesson && (
            <InteractiveLessonEngine
              lesson={currentInteractiveLesson}
              speechCode={langMeta.speechCode}
              onLessonComplete={(earnedXp) => addCompanionXp(earnedXp, `${langMeta.nameUz} darsi muvaffaqiyatli yakunlandi`)}
            />
          )}

          {/* Active Tab: 5. 3-Stage Challenge */}
          {activeTab === 'challenge' && (
            <div className="rounded-3xl bg-card border border-border shadow-sm overflow-hidden">
              <VocabularyListeningChallenge
                onChallengeCompleted={(earnedXp) => addCompanionXp(earnedXp, 'Listening Challenge yutug\'i')}
              />
            </div>
          )}

          {/* Active Tab: 2. SRS Flashcards */}
          {activeTab === 'flashcards' && currentLesson && (
            <div className="p-6 rounded-3xl bg-card border border-border shadow-sm">
              <VocabFlashcards
                items={currentLesson.vocabulary}
                langCode={selectedLang}
                onCardReviewed={() => addCompanionXp(15, 'Yangi so\'z o\'rganildi')}
              />
            </div>
          )}

          {/* Active Tab: 3. Grammar */}
          {activeTab === 'grammar' && currentLesson && (
            <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary font-mono">
                  Grammatik Qoidalar
                </span>
                <h3 className="text-xl font-bold text-foreground mt-1">
                  {currentLesson.grammar[0]?.titleUz}
                </h3>
              </div>

              {/* Explanation in Uzbek */}
              <div className="p-4 rounded-2xl bg-muted/50 border border-border text-sm leading-relaxed text-muted-foreground">
                <p>{currentLesson.grammar[0]?.ruleExplanationUz}</p>
              </div>

              {/* Formula */}
              {currentLesson.grammar[0]?.formula && (
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-between">
                  <span className="text-xs text-primary font-semibold">Qoida Formulalari:</span>
                  <code className="text-sm font-mono text-foreground font-bold bg-card px-3 py-1 rounded-xl border border-border">
                    {currentLesson.grammar[0].formula}
                  </code>
                </div>
              )}

              {/* Examples */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-mono">
                  Jonli Misollar:
                </h4>
                {currentLesson.grammar[0]?.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-muted/40 border border-border flex items-center justify-between text-sm"
                  >
                    <span className="font-bold text-foreground tracking-wide">
                      {ex.target}
                    </span>
                    <span className="text-primary text-xs font-medium">
                      "{ex.uzbek}"
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Active Tab: 4. Pronunciation Lab */}
          {activeTab === 'pronunciation' && currentLesson && (
            <div className="space-y-4">
              {currentLesson.pronunciationChallenges.map((challenge) => (
                <PronunciationTrainer
                  key={challenge.id}
                  challenge={challenge}
                  langCode={selectedLang}
                  onSuccess={(score) => addCompanionXp(score > 85 ? 50 : 25, 'Talaffuz mashqi')}
                />
              ))}
            </div>
          )}

          {/* Active Tab: 5. AI Conversation */}
          {activeTab === 'chat' && currentLesson && (
            <div className="rounded-3xl bg-card border border-border shadow-sm overflow-hidden">
              <AICompanionLanguageChat
                langCode={selectedLang}
                lessonTopic={currentLesson.titleTarget}
              />
            </div>
          )}
        </div>
      </div>

      {/* Student Feedback Dialog */}
      <MyLangFeedbackModal
        isOpen={feedbackModalOpen}
        onClose={() => setFeedbackModalOpen(false)}
        langCode={selectedLang}
        lessonId={currentInteractiveLesson?.id || 'mylang-lesson'}
        lessonTitle={`${currentInteractiveLesson?.topicTitleUz || 'MYLANG Darsi'} (${langMeta.nameUz})`}
      />

      {/* 8th Game Mode: Daily Challenge Modal */}
      <DailyChallengeModal
        isOpen={dailyChallengeOpen}
        onClose={() => setDailyChallengeOpen(false)}
        langCode={selectedLang}
        speechCode={langMeta.speechCode}
      />
    </div>
  );
};
