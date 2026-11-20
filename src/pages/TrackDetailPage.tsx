import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Layers, 
  Award, 
  Zap, 
  FileCode, 
  ChevronRight, 
  ShieldCheck,
  Sparkles,
  GitBranch
} from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { Level, ModuleExam } from '../types';
import { useProgress } from '../context/ProgressContext';
import { TechCanvas } from '../components/3d/TechCanvas';
import { Frontend3DScene } from '../components/3d/Frontend3D';
import { Backend3DScene } from '../components/3d/Backend3D';
import { NeuralNetwork3DScene } from '../components/3d/NeuralNetwork3D';
import { Robotics3DScene } from '../components/3d/Robotics3D';
import { Cybersecurity3DScene } from '../components/3d/Cybersecurity3D';
import { Database3DScene } from '../components/3d/Database3D';
import { Networking3DScene } from '../components/3d/Networking3D';
import { KnowledgeTreeModal } from '../components/knowledge/KnowledgeTreeModal';
import { ModuleExamModal } from '../components/exam/ModuleExamModal';

const levelsList: Level[] = ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Professional'];

export const TrackDetailPage: React.FC = () => {
  const { trackId } = useParams<{ trackId: string }>();
  const [selectedLevel, setSelectedLevel] = useState<Level>('Beginner');
  const [knowledgeTreeOpen, setKnowledgeTreeOpen] = useState(false);
  const [activeExam, setActiveExam] = useState<ModuleExam | null>(null);
  const { isLessonCompleted, progress } = useProgress();

  const track = TRACKS.find((t) => t.id === trackId);

  if (!track) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Yo'nalish topilmadi</h2>
        <p className="text-muted-foreground text-sm">So'ralgan IT yo'nalishi mavjud emas.</p>
        <Link 
          to="/tracks" 
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Barcha yo'nalishlarga qaytish</span>
        </Link>
      </div>
    );
  }

  const currentModules = track.levels[selectedLevel] || [];

  return (
    <div className="space-y-8 pb-12">
      {/* Back button */}
      <Link
        to="/tracks"
        className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Barcha IT Yo'nalishlari</span>
      </Link>

      {/* Track Hero Card with Embedded Interactive 3D Canvas */}
      <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <span
              className="text-xs font-mono font-bold px-3 py-1 rounded-full border"
              style={{
                color: track.accentColor,
                backgroundColor: `${track.accentColor}15`,
                borderColor: `${track.accentColor}30`
              }}
            >
              {track.badge}
            </span>
            <span className="text-xs font-mono text-emerald-500 font-semibold">● 100% Bepul Ta'lim</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            {track.uzName}
          </h1>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {track.description}
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {track.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-muted border border-border/80 text-xs font-mono text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 3D WebGL Mini-Showroom */}
        <div className="lg:col-span-5 h-[260px] sm:h-[300px] bg-slate-950 rounded-2xl border border-border overflow-hidden relative shadow-lg">
          <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded bg-slate-900/90 border border-slate-800 text-[10px] font-mono text-primary">
            Haqiqiy 3D WebGL • Aylantirish mumkin
          </div>
          <TechCanvas cameraPosition={[0, 0, 4]} autoRotate={true}>
            {track.threeDType === 'browser' && <Frontend3DScene />}
            {track.threeDType === 'server' && <Backend3DScene />}
            {track.threeDType === 'neural' && <NeuralNetwork3DScene />}
            {track.threeDType === 'robot' && <Robotics3DScene />}
            {track.threeDType === 'security' && <Cybersecurity3DScene />}
            {track.threeDType === 'database' && <Database3DScene />}
            {track.threeDType === 'network' && <Networking3DScene />}
            {track.threeDType === 'model3d' && <Frontend3DScene />}
          </TechCanvas>
        </div>
      </div>

      {/* 5-Level Selector Tabs & Knowledge Tree Button */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-3 gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground">O'quv Bosqichlari (5 Daraja)</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setKnowledgeTreeOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-mono text-xs font-bold transition-all"
            >
              <GitBranch className="w-4 h-4" />
              <span>Bilimlar Daraxti (Knowledge Tree)</span>
            </button>
            <span className="text-xs font-mono text-muted-foreground hidden sm:inline">
              Tanlangan: <strong className="text-primary">{selectedLevel}</strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {levelsList.map((lvl, idx) => {
            const isSelected = selectedLevel === lvl;
            return (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? 'bg-primary text-primary-foreground font-bold shadow-sm border-primary'
                    : 'bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
                }`}
              >
                <div className={`text-[10px] font-mono ${isSelected ? 'text-primary-foreground/75' : 'text-muted-foreground'}`}>BOSQICH 0{idx + 1}</div>
                <div className="text-xs font-bold font-mono mt-0.5">{lvl}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modules & Lessons List */}
      <div className="space-y-6">
        {currentModules.map((module) => (
          <div
            key={module.id}
            className="rounded-3xl bg-card border border-border overflow-hidden shadow-sm"
          >
            {/* Module Header */}
            <div className="p-5 bg-muted/30 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground font-bold">
                  {module.level} MODULI
                </span>
                <h3 className="text-base font-bold text-foreground mt-1">{module.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{module.description}</p>
              </div>

              {module.moduleExam && (
                <button
                  onClick={() => setActiveExam(module.moduleExam || null)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 text-xs font-bold font-mono shrink-0 shadow-md transition-all active:scale-95"
                >
                  <Award className="w-4 h-4" />
                  <span>Modul Imtihonini Topshirish ({module.moduleExam.passScore}% o'tish balli)</span>
                </button>
              )}
            </div>

            {/* Lessons Inside Module */}
            <div className="divide-y divide-border">
              {module.lessons.map((lesson, idx) => {
                const done = isLessonCompleted(lesson.id);
                return (
                  <Link
                    key={lesson.id}
                    to={`/lesson/${lesson.id}`}
                    className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-muted/40 transition-colors group"
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-colors ${
                          done
                            ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                            : 'bg-muted text-muted-foreground border border-border group-hover:border-primary/40 group-hover:text-primary'
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-4 h-4" /> : `0${idx + 1}`}
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                          {lesson.title}
                        </h4>
                        <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                          {lesson.summary}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-[11px] font-mono text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {lesson.durationMinutes} daqiqa
                          </span>
                          <span>•</span>
                          <span>5 ta sinf ishi</span>
                          <span>•</span>
                          <span>5 ta uy vazifasi</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-bold text-primary group-hover:translate-x-1 transition-transform shrink-0">
                      <span>Darsga kirish</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Knowledge Tree Interactive Modal */}
      <KnowledgeTreeModal
        isOpen={knowledgeTreeOpen}
        onClose={() => setKnowledgeTreeOpen(false)}
        modules={track.levels[selectedLevel] || []}
        trackName={track.uzName}
        trackId={track.id}
      />

      {/* Module Exam Modal */}
      {activeExam && (
        <ModuleExamModal
          isOpen={!!activeExam}
          onClose={() => setActiveExam(null)}
          exam={activeExam}
        />
      )}
    </div>
  );
};
