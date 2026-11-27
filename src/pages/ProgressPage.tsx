import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Award, 
  Flame, 
  CheckCircle2, 
  BookOpen, 
  Download, 
  FileText,
  Shield,
  Target,
  Compass,
  Sparkles,
  Zap,
  ArrowRight
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ModalContext';
import { TRACKS } from '../data/tracksData';
import { PersonalReportModal } from '../components/analytics/PersonalReportModal';
import { SmartRevisionPanel } from '../components/knowledge/SmartRevisionPanel';
import { WeaknessDetectorCard } from '../components/knowledge/WeaknessDetectorCard';
import { PageHeader, Card, StatCard, Button, ProgressBar, Badge } from '../components/ui';
import { GamificationService, DynamicMission, SeasonalEvent } from '../services/gamificationService';
import { CareerIntelligenceService } from '../services/careerIntelligenceService';

export const ProgressPage: React.FC = () => {
  const { progress } = useProgress();
  const showToast = useToast();
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [missions, setMissions] = useState<DynamicMission[]>(() => GamificationService.getMissions());
  const [season, setSeason] = useState<SeasonalEvent>(() => GamificationService.getActiveSeason());
  const careerSummary = CareerIntelligenceService.getAllReportsSummary();

  const handleClaimMission = async (missionId: string) => {
    const res = await GamificationService.claimMissionReward(missionId);
    if (res.success) {
      showToast(res.message, 'success');
      setMissions(GamificationService.getMissions());
      setSeason(GamificationService.getActiveSeason());
    } else {
      showToast(res.message, 'warning');
    }
  };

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

      {/* Dynamic Missions & Season Battle Pass */}
      <Card className="p-5 space-y-4 bg-[#111A29] border-[#253148]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#253148] pb-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#8AB4FF]" />
              <h3 className="text-sm font-bold text-[#F3F6FC] font-mono">
                Bugungi Dinamik Missiyalar & Genesis Pass (1-Mavsum)
              </h3>
            </div>
            <p className="text-xs text-[#9AA8BD]">
              {season.tagline} • Mavsum darajasi: <strong>Lvl {season.currentLevel}</strong> ({season.currentXP} XP)
            </p>
          </div>

          <Link
            to="/quests"
            className="text-xs font-mono text-[#8AB4FF] hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Barcha Questlar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Missions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {missions.map((m) => {
            const isDone = m.currentCount >= m.targetCount;
            const percent = Math.min(100, Math.round((m.currentCount / m.targetCount) * 100));

            return (
              <div
                key={m.id}
                className="p-3.5 rounded-xl bg-[#151E2C] border border-[#253148] flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#111A29] text-[#8AB4FF] border border-[#253148] uppercase">
                        {m.type === 'daily' ? 'Kunlik' : 'Haftalik'}
                      </span>
                      <span className="text-xs font-bold text-[#F3F6FC]">{m.titleUz}</span>
                    </div>
                    <p className="text-[11px] text-[#9AA8BD]">{m.descriptionUz}</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#10B981] shrink-0">
                    +{m.xpReward} XP
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-mono text-[#9AA8BD]">
                    <span>Bajarildi: {m.currentCount} / {m.targetCount}</span>
                    <span>{percent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#080B12] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#8AB4FF] rounded-full transition-all"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <div className="flex justify-end pt-1">
                    {m.isClaimed ? (
                      <Badge variant="success" size="sm">✓ XP Qabul Qilindi</Badge>
                    ) : isDone ? (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleClaimMission(m.id)}
                        icon={<Sparkles className="w-3 h-3" />}
                        className="text-xs"
                      >
                        XP Olish (+{m.xpReward})
                      </Button>
                    ) : (
                      <span className="text-[11px] font-mono text-[#9AA8BD]">Jarayonda...</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Career Intelligence & Verified Readiness Radar */}
      <Card className="p-5 space-y-4 bg-[#111A29] border-[#253148]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#253148] pb-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#8AB4FF]" />
              <h3 className="text-sm font-bold text-[#F3F6FC] font-mono">
                IT Karyera & Ko'nikmalar Tayyorgarligi
              </h3>
            </div>
            <p className="text-xs text-[#9AA8BD]">
              Darslar, laboratoriyalar va 3D dunyo bo'yicha to'plangan real bilimingiz asosida kasbiy tayyorgarlik darajasi
            </p>
          </div>

          <Link
            to="/career-roadmap"
            className="text-xs font-mono text-[#8AB4FF] hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Batafsil Yo'l Xaritasi</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(careerSummary).slice(0, 4).map(([id, info]) => (
            <div key={id} className="p-3 rounded-xl bg-[#151E2C] border border-[#253148] space-y-2">
              <div className="text-xs font-bold text-[#F3F6FC] truncate">{info.titleUz}</div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold font-mono text-[#8AB4FF]">{info.percent}%</span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#111A29] text-[#9AA8BD] border border-[#253148] truncate">
                  {info.level}
                </span>
              </div>
              <div className="w-full h-1 bg-[#080B12] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8AB4FF] rounded-full"
                  style={{ width: `${info.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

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
