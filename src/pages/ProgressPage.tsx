import React, { useState } from 'react';
import { 
  TrendingUp, 
  Award, 
  Flame, 
  CheckCircle2, 
  BookOpen, 
  Download, 
  FileText,
  Shield
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { TRACKS } from '../data/tracksData';
import { PersonalReportModal } from '../components/analytics/PersonalReportModal';
import { SmartRevisionPanel } from '../components/knowledge/SmartRevisionPanel';
import { WeaknessDetectorCard } from '../components/knowledge/WeaknessDetectorCard';
import { PageHeader, Card, StatCard, Button, ProgressBar, Badge } from '../components/ui';

export const ProgressPage: React.FC = () => {
  const { progress } = useProgress();
  const [reportModalOpen, setReportModalOpen] = useState(false);

  // Total lessons in curriculum
  const totalLessons = TRACKS.reduce((acc, t) => acc + t.totalLessons, 0);
  const completedCount = progress.completedLessons.length;
  const progressPercent = Math.min(100, Math.round((completedCount / (totalLessons || 60)) * 100));

  // Count classworks and homeworks
  const classworkCount = Object.values(progress.classworkPassed || {}).reduce((acc, arr) => acc + arr.length, 0);
  const homeworkCount = Object.keys(progress.homeworkSubmissions || {}).length;

  // Compute Rank based on XP
  const getRank = (xp: number) => {
    if (xp >= 3000) return { title: 'Staff Lead Engineer', level: 5, color: 'text-purple-500' };
    if (xp >= 2000) return { title: 'Senior Software Architect', level: 4, color: 'text-primary' };
    if (xp >= 1000) return { title: 'Middle Software Engineer', level: 3, color: 'text-emerald-500' };
    if (xp >= 400) return { title: 'Junior Software Engineer', level: 2, color: 'text-amber-500' };
    return { title: 'Apprentice Student', level: 1, color: 'text-muted-foreground' };
  };

  const rank = getRank(progress.xp);

  const exportBackup = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `mytech_progress_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <PageHeader
        badge="SHAXSIY ANALITIKA VA YUTUQLAR"
        badgeVariant="cyan"
        title="Mening Progressim"
        description="Sizning to'plagan tajribangiz (XP), uzluksiz kunlar ketma-ketligi (Streak), sinf ishlari, uy vazifalari va test natijalaringiz."
        actions={
          <>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setReportModalOpen(true)}
              icon={<FileText className="w-3.5 h-3.5" />}
            >
              Shaxsiy O'quv Hisoboti
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={exportBackup}
              icon={<Download className="w-3.5 h-3.5 text-primary" />}
            >
              Zaxira Nusxa
            </Button>
          </>
        }
      />

      {/* Hero Rank Card */}
      <Card className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-mono text-muted-foreground uppercase">Hozirgi Darajangiz:</div>
              <h2 className={`text-xl sm:text-2xl font-bold tracking-tight ${rank.color}`}>
                {rank.title} (Level {rank.level})
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Siz har bir yakunlangan dars, sinf ishi, tekshirilgan uy vazifasi va test orqali yangi tajriba ochkolari (XP) to'plab borasiz.
          </p>

          <ProgressBar
            value={progress.xp}
            max={rank.level * 400}
            label={`Keyingi darajaga: ${progress.xp} / ${rank.level * 400} XP`}
            showPercent
            color="primary"
            size="md"
          />
        </div>

        <div className="md:col-span-4 p-5 rounded-xl bg-muted/40 border border-border flex flex-col items-center text-center space-y-2.5">
          <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xl font-bold text-foreground">{progress.xp} XP</div>
            <div className="text-xs font-mono text-muted-foreground">To'plangan Tajriba Ochkosi</div>
          </div>
        </div>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Uzluksiz O'quv (Streak)"
          value={`${progress.dailyStreak} kun`}
          subtitle="Har kuni dars o'rganishni davom eting"
          icon={Flame}
        />
        <StatCard
          title="Bajarilgan Sinf Ishlari"
          value={`${classworkCount} ta`}
          subtitle="Avtomat testlardan o'tgan amaliyotlar"
          icon={CheckCircle2}
        />
        <StatCard
          title="Topshirilgan Uy Vazifalari"
          value={`${homeworkCount} ta`}
          subtitle="Rubrika bo'yicha baholangan ishlar"
          icon={BookOpen}
        />
        <StatCard
          title="Yakunlangan Darslar"
          value={`${completedCount} ta`}
          subtitle={`${progressPercent}% ta'lim yakunlandi`}
          icon={Award}
        />
      </div>

      {/* Smart Revision Spaced Repetition System */}
      <SmartRevisionPanel />

      {/* Weakness Detector Card */}
      <WeaknessDetectorCard />

      {/* Quiz Scores Table */}
      <Card className="p-5 space-y-4">
        <h3 className="text-xs font-bold text-foreground font-mono uppercase tracking-wider">
          Topshirilgan Testlar va Natijalar
        </h3>

        {Object.keys(progress.quizScores).length > 0 ? (
          <div className="divide-y divide-border overflow-x-auto">
            {Object.entries(progress.quizScores).map(([quizId, score]) => (
              <div key={quizId} className="py-2.5 flex items-center justify-between text-xs font-mono">
                <span className="text-foreground font-semibold">{quizId}</span>
                <div className="flex items-center gap-3">
                  <span className={`font-semibold ${score >= 80 ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {score}% Natija
                  </span>
                  <Badge variant={score >= 80 ? 'success' : 'warning'} size="sm">
                    {score >= 80 ? 'Muvaffaqiyatli' : 'Qayta ishlash'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Hozircha testlar topshirilmagan. Darslar oxiridagi testlarni ishlab bilimingizni tekshiring!
          </p>
        )}
      </Card>

      {/* Personal Learning Report Modal */}
      <PersonalReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
      />
    </div>
  );
};
