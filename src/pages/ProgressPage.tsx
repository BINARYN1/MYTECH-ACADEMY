import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Award, 
  Flame, 
  Clock, 
  CheckCircle2, 
  Target, 
  BookOpen, 
  Sparkles, 
  Zap,
  Shield,
  Download,
  FileText
} from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { useProgress } from '../context/ProgressContext';
import { SmartRevisionPanel } from '../components/knowledge/SmartRevisionPanel';
import { WeaknessDetectorCard } from '../components/knowledge/WeaknessDetectorCard';
import { PersonalReportModal } from '../components/analytics/PersonalReportModal';

export const ProgressPage: React.FC = () => {
  const { progress, dailyGoal } = useProgress();
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const totalLessons = TRACKS.reduce((acc, t) => acc + t.totalLessons, 0) || 60;
  const completedCount = progress.completedLessons.length;
  const progressPercent = Math.min(100, Math.round((completedCount / totalLessons) * 100));

  // Determine user rank based on XP
  const getRank = (xp: number) => {
    if (xp >= 1500) return { title: 'Senior Texnologiya Yetakchisi', level: 5, color: 'text-purple-500' };
    if (xp >= 1000) return { title: 'Ilg\'or Muhandis (Advanced)', level: 4, color: 'text-indigo-500' };
    if (xp >= 600) return { title: 'Amaliyotchi Dasturchi', level: 3, color: 'text-cyan-500' };
    if (xp >= 300) return { title: 'Boshlovchi Kodlovchi', level: 2, color: 'text-emerald-500' };
    return { title: 'Shogird (Junior Explorer)', level: 1, color: 'text-amber-500' };
  };

  const rank = getRank(progress.xp);
  const classworkCount = Object.keys(progress.classworkPassed || {}).length;
  const homeworkCount = Object.keys(progress.homeworkSubmissions || {}).length;

  const exportBackup = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `mytech_academy_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-primary">
            <TrendingUp className="w-4 h-4" />
            <span>SHAXSIY ANALITIKA VA YUTUQLAR</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Mening Progressim
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl leading-relaxed">
            Sizning to'plagan tajribangiz (XP), uzluksiz kunlar ketma-ketligi (Streak), sinf ishlari, uy vazifalari va test natijalaringiz.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setReportModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold shadow-md transition-all active:scale-95"
          >
            <FileText className="w-4 h-4" />
            <span>Shaxsiy O'quv Hisoboti</span>
          </button>

          <button
            onClick={exportBackup}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition-colors"
          >
            <Download className="w-4 h-4 text-primary" />
            <span>Zaxira Nusxa</span>
          </button>
        </div>
      </div>

      {/* Hero Rank Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
              <Shield className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[11px] font-mono text-muted-foreground uppercase">Hozirgi Darajangiz:</div>
              <h2 className={`text-xl sm:text-2xl font-black ${rank.color}`}>
                {rank.title} (Level {rank.level})
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Siz har bir yakunlangan dars, sinf ishi, tekshirilgan uy vazifasi va yuqori balli test orqali yangi tajriba ochkolari (XP) to'plab borasiz.
          </p>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-muted-foreground">Keyingi darajaga:</span>
              <span className="text-foreground font-bold">{progress.xp} / {rank.level * 400} XP</span>
            </div>
            <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, Math.round((progress.xp / (rank.level * 400)) * 100))}%` }}
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-4 p-5 rounded-2xl bg-muted/40 border border-border/80 flex flex-col items-center text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <div className="text-2xl font-black text-foreground">{progress.xp} XP</div>
            <div className="text-xs font-mono text-muted-foreground">To'plangan Tajriba Ochkosi</div>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-mono uppercase">Uzluksiz O'quv (Streak)</span>
            <Flame className="w-4 h-4 text-amber-500 fill-current" />
          </div>
          <div className="text-2xl font-black text-foreground">{progress.dailyStreak} kun</div>
          <p className="text-[11px] text-muted-foreground font-mono">Har kuni dars o'rganishni davom eting</p>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-mono uppercase">Bajarilgan Sinf Ishlari</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground">{classworkCount} ta topshiriq</div>
          <p className="text-[11px] text-muted-foreground font-mono">Avtomat testlardan o'tgan amaliyotlar</p>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-mono uppercase">Topshirilgan Uy Vazifalari</span>
            <BookOpen className="w-4 h-4 text-primary" />
          </div>
          <div className="text-2xl font-black text-foreground">{homeworkCount} ta topshiriq</div>
          <p className="text-[11px] text-muted-foreground font-mono">Rubrika bo'yicha baholangan ishlar</p>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-mono uppercase">Yakunlangan Darslar</span>
            <Award className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-foreground">{completedCount} ta</div>
          <p className="text-[11px] text-muted-foreground font-mono">{progressPercent}% ta'lim yakunlandi</p>
        </div>
      </div>

      {/* Smart Revision Spaced Repetition System */}
      <SmartRevisionPanel />

      {/* Weakness Detector Card */}
      <WeaknessDetectorCard />

      {/* Quiz Scores Table */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-foreground font-mono uppercase tracking-wider">
          Topshirilgan Testlar va Natijalar:
        </h3>

        {Object.keys(progress.quizScores).length > 0 ? (
          <div className="divide-y divide-border overflow-x-auto">
            {Object.entries(progress.quizScores).map(([quizId, score]) => (
              <div key={quizId} className="py-3 flex items-center justify-between text-xs font-mono">
                <span className="text-foreground font-semibold">{quizId}</span>
                <div className="flex items-center gap-3">
                  <span className={`font-bold ${score >= 80 ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {score}% Natija
                  </span>
                  <span className="px-2 py-0.5 rounded bg-muted text-[10px] text-muted-foreground">
                    {score >= 80 ? 'Muvaffaqiyatli' : 'Qayta ishlash tavsiya'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Hozircha testlar topshirilmagan. Darslar oxiridagi testlarni ishlab bilimingizni tekshiring!
          </p>
        )}
      </div>

      {/* Personal Learning Report Modal */}
      <PersonalReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
      />
    </div>
  );
};
