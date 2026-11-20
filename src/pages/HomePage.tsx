import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Zap, 
  Code2, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Flame, 
  Award, 
  TrendingUp, 
  Target, 
  FolderGit2, 
  Bot, 
  ChevronRight, 
  Play, 
  Compass,
  Layers,
  Circle,
  ExternalLink
} from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { useProgress } from '../context/ProgressContext';
import { useAuth } from '../context/AuthContext';
import { TechCanvas } from '../components/3d/TechCanvas';
import { Frontend3DScene } from '../components/3d/Frontend3D';
import { AIAssistantModal } from '../components/ai/AIAssistantModal';

export const HomePage: React.FC = () => {
  const { progress, dailyGoal } = useProgress();
  const { user } = useAuth();
  const [aiModalOpen, setAiModalOpen] = useState(false);

  // 1. Compute ongoing / continue learning lesson
  let ongoingLesson: any = null;
  let ongoingTrack: any = null;

  // If user completed some lessons, recommend next, else first lesson of Frontend
  const lastCompletedId = progress.completedLessons[progress.completedLessons.length - 1];
  
  for (const track of TRACKS) {
    for (const lvl of Object.keys(track.levels) as any[]) {
      const modules = track.levels[lvl as keyof typeof track.levels];
      for (const mod of modules) {
        for (const l of mod.lessons) {
          if (!progress.completedLessons.includes(l.id) && !ongoingLesson) {
            ongoingLesson = l;
            ongoingTrack = track;
            break;
          }
        }
        if (ongoingLesson) break;
      }
      if (ongoingLesson) break;
    }
    if (ongoingLesson) break;
  }

  // Fallback if all or none
  if (!ongoingLesson) {
    ongoingTrack = TRACKS[0];
    ongoingLesson = TRACKS[0].levels.Beginner[0].lessons[0];
  }

  // 2. Enrolled / Active tracks
  const enrolledTrackIds = progress.enrolledTracks || ['frontend', 'backend', 'ai-ml', 'robotics'];
  const activeTracks = TRACKS.filter(t => enrolledTrackIds.includes(t.id));

  // 3. Overall Progress metrics
  const totalAvailableLessons = TRACKS.reduce((acc, t) => acc + t.totalLessons, 0);
  const completedCount = progress.completedLessons.length;
  const progressPercent = Math.min(100, Math.round((completedCount / (totalAvailableLessons || 60)) * 100));

  // 4. Daily Goal calculations
  const goalPercent = Math.min(100, Math.round((dailyGoal.completedMinutesToday / dailyGoal.targetMinutes) * 100));

  // 5. Recommended next lessons
  const recommendedLessons: any[] = [];
  TRACKS.slice(0, 4).forEach(t => {
    const uncompleted = t.levels.Beginner[0]?.lessons.find(l => !progress.completedLessons.includes(l.id));
    if (uncompleted) {
      recommendedLessons.push({ lesson: uncompleted, track: t });
    }
  });

  // 6. Recent activity items
  const recentActivities = [
    {
      title: 'Dars yakunlandi',
      detail: 'HTML5 Semantik Tuzilishi va Zamonaviy Web Arxitekturasi',
      time: 'Bugun',
      icon: CheckCircle2,
      color: 'text-emerald-500 bg-emerald-500/10'
    },
    {
      title: 'XP to\'plandi',
      detail: '+50 XP o\'quv harakati uchun berildi',
      time: 'Bugun',
      icon: Award,
      color: 'text-cyan-500 bg-cyan-500/10'
    },
    {
      title: 'Streak saqlandi',
      detail: `${progress.dailyStreak} kunlik ketma-ketlik muvaffaqiyatli davom etmoqda`,
      time: 'Bugun',
      icon: Flame,
      color: 'text-amber-500 bg-amber-500/10'
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Top Welcome Banner */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-semibold">
              <Zap className="w-3.5 h-3.5" />
              <span>MYTECH ACADEMY — SHAXSIY IT UNIVERSITETI</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Xush kelibsiz, {user.isGuest ? "Bo'lajak Muhandis" : user.name}! 🚀
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Bugungi o'quv rejangiz bo'yicha darslarni davom ettiring, amaliy laboratoriyada kod yozing va yangi yutuqlarga erishing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {user.role === 'admin' && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-md transition-all active:scale-95"
              >
                <Sparkles className="w-4 h-4 fill-current" />
                <span>Super Admin Paneli</span>
              </Link>
            )}

            <Link
              to={`/lesson/${ongoingLesson.id}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-md transition-all active:scale-95"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Darsni Davom Ettirish</span>
            </Link>

            <Link
              to="/playground"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition-all"
            >
              <Code2 className="w-4 h-4 text-emerald-500" />
              <span>IDE Qumdoni</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Stat Metric Cards (Row 1) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Ongoing Lesson */}
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-muted-foreground uppercase">Hozirgi Dars</span>
            <span className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
              <BookOpen className="w-4 h-4" />
            </span>
          </div>
          <div>
            <div className="text-xs font-mono text-primary font-semibold">{ongoingTrack.uzName}</div>
            <div className="text-sm font-bold text-foreground truncate mt-0.5">{ongoingLesson.title}</div>
          </div>
          <Link
            to={`/lesson/${ongoingLesson.id}`}
            className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 pt-1"
          >
            <span>Davom ettirish</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Metric 2: Overall Progress */}
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-muted-foreground uppercase">Umumiy Progress</span>
            <span className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-black text-foreground">{completedCount} <span className="text-xs text-muted-foreground font-normal">/ {totalAvailableLessons || 60} dars</span></div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                style={{ width: `${Math.max(5, progressPercent)}%` }}
              />
            </div>
          </div>
          <span className="text-[11px] font-mono text-muted-foreground">
            {progressPercent}% yakunlangan
          </span>
        </div>

        {/* Metric 3: Daily Target Timer */}
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-muted-foreground uppercase">Kunlik Maqsad</span>
            <span className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
              <Target className="w-4 h-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-black text-foreground">
              {dailyGoal.completedMinutesToday} <span className="text-xs text-muted-foreground font-normal">/ {dailyGoal.targetMinutes} daqiqa</span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-700"
                style={{ width: `${goalPercent}%` }}
              />
            </div>
          </div>
          <span className="text-[11px] font-mono text-muted-foreground">
            Bugungi reja: {goalPercent}% bajarildi
          </span>
        </div>

        {/* Metric 4: Total XP & Streak */}
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-muted-foreground uppercase">Tajriba & Streak</span>
            <span className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center font-bold">
              <Flame className="w-4 h-4 fill-current" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-black text-foreground">{progress.xp} <span className="text-xs text-muted-foreground font-normal">XP</span></div>
            <div className="text-xs text-muted-foreground font-mono mt-1 flex items-center gap-1.5">
              <span className="text-amber-500 font-bold">🔥 {progress.dailyStreak} kun</span>
              <span>ketma-ketlik faol</span>
            </div>
          </div>
          <span className="text-[11px] font-mono text-muted-foreground">
            Barcha ta'lim mutlaqo bepul
          </span>
        </div>
      </div>

      {/* Main Grid: Left 8 cols, Right 4 cols */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): Enrolled Tracks, Recommended Lessons, Projects */}
        <div className="lg:col-span-8 space-y-8">
          {/* Section: O'rganilayotgan Yo'nalishlar */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  O'rganilayotgan Yo'nalishlar
                </h2>
                <p className="text-xs text-muted-foreground">
                  Siz tanlagan asosiy IT yo'nalishlari va ulardagi rivojlanish
                </p>
              </div>
              <Link
                to="/tracks"
                className="text-xs font-semibold text-cyan-500 hover:underline flex items-center gap-1"
              >
                <span>Barchasi (12 ta)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeTracks.map(track => (
                <Link
                  key={track.id}
                  to={`/tracks/${track.id}`}
                  className="p-5 rounded-2xl bg-card border border-border/80 hover:border-primary/50 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold border"
                        style={{
                          color: track.accentColor,
                          backgroundColor: `${track.accentColor}15`,
                          borderColor: `${track.accentColor}30`
                        }}
                      >
                        {track.badge}
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        5 Daraja
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {track.uzName}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {track.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border mt-3 flex items-center justify-between text-xs font-mono">
                    <span className="text-muted-foreground text-[11px]">
                      {track.techStack.slice(0, 3).join(', ')}
                    </span>
                    <span className="text-primary font-bold group-hover:translate-x-0.5 transition-transform">
                      Kirish &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Section: Tavsiya Etilgan Keyingi Darslar */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  Tavsiya Etilgan Keyingi Darslar
                </h2>
                <p className="text-xs text-muted-foreground">
                  Bilimingizni mustahkamlash uchun navbatdagi qadamlar
                </p>
              </div>
              <Link
                to="/courses"
                className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
              >
                <span>Kurslar katalogi</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {recommendedLessons.map(({ lesson, track }, idx) => (
                <Link
                  key={lesson.id}
                  to={`/lesson/${lesson.id}`}
                  className="p-4 rounded-2xl bg-card border border-border/80 hover:border-border hover:bg-muted/30 shadow-sm transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
                      <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground mb-0.5">
                        <span className="text-primary font-bold">{track.uzName}</span>
                        <span>•</span>
                        <span>{lesson.level}</span>
                        <span>•</span>
                        <span>{lesson.durationMinutes}m</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                        {lesson.title}
                      </h4>
                    </div>
                  </div>

                  <span className="px-3 py-1.5 rounded-xl bg-primary/10 text-primary font-bold text-xs shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Boshlash
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Section: Loyihalar Holati */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  Mening Loyihalarim Holati
                </h2>
                <p className="text-xs text-muted-foreground">
                  IDE qumdonida yaratilgan amaliy kod ishlaringiz
                </p>
              </div>
              <Link
                to="/portfolio"
                className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
              >
                <span>Barcha loyihalar ({progress.savedProjects.length})</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {progress.savedProjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {progress.savedProjects.slice(0, 2).map(proj => (
                  <div
                    key={proj.id}
                    className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-foreground uppercase">
                          {proj.language}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {new Date(proj.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-foreground">{proj.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                        {proj.description || 'Shaxsiy amaliy laboratoriya kodi'}
                      </p>
                    </div>

                    <Link
                      to="/playground"
                      className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 pt-1"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Qumdonda ochish</span>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-muted/40 border border-border text-center space-y-2">
                <p className="text-xs text-muted-foreground">Hozircha saqlangan loyihalar yo'q.</p>
                <Link
                  to="/playground"
                  className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                >
                  <span>Birinchi loyihani yaratish &rarr;</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (4 cols): Recent Activity, 3D Mini Showroom, AI Advice */}
        <div className="lg:col-span-4 space-y-6">
          {/* Recent Activity Timeline */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-foreground font-mono uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>Oxirgi Faoliyat</span>
            </h3>

            <div className="space-y-3">
              {recentActivities.map((act, idx) => {
                const Icon = act.icon;
                return (
                  <div key={idx} className="flex items-start gap-3 p-2.5 rounded-xl bg-muted/40 border border-border/60">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${act.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-foreground">{act.title}</div>
                      <p className="text-[11px] text-muted-foreground truncate">{act.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive 3D Mini-Lab Viewport */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-foreground font-mono uppercase tracking-wider flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>3D WebGL Fazosi</span>
              </h3>
              <Link to="/lab" className="text-[11px] text-primary hover:underline font-mono">
                Katta rejim &rarr;
              </Link>
            </div>
            
            <div className="h-48 rounded-xl bg-slate-950 border border-border overflow-hidden relative">
              <TechCanvas cameraPosition={[0, 0, 4]} fov={45} autoRotate={true}>
                <Frontend3DScene />
              </TechCanvas>
            </div>
            <p className="text-[11px] text-muted-foreground leading-normal">
              Sichqoncha bilan 360° aylantirishingiz va texnologiya arxitekturasini 3D fazoda ko'rishingiz mumkin.
            </p>
          </div>

          {/* AI Ustoz Tavsiyasi Card */}
          <div className="p-5 rounded-2xl bg-card border border-border space-y-3 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-foreground">Ustoz AI Maslahati</div>
                <div className="text-[10px] text-muted-foreground font-mono">Bugungi tavsiya</div>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              "Kodni shunchaki yozmang — har bir o'zgaruvchi xotirada qanday joy olayotganini va kompyuter uni qanday bajarayotganini tushunib yozing."
            </p>
            <button
              onClick={() => setAiModalOpen(true)}
              className="w-full py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-bold text-xs border border-primary/20 transition-colors"
            >
              Ustoz bilan muloqot qilish
            </button>
          </div>
        </div>
      </div>

      <AIAssistantModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
      />
    </div>
  );
};
