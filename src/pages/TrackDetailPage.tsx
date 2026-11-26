import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  Award, 
  GitBranch,
  Layers,
  Sparkles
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
import { Button, Card, Badge } from '../components/ui';

const levelsList: Level[] = ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Professional'];

export const TrackDetailPage: React.FC = () => {
  const { trackId } = useParams<{ trackId: string }>();
  const [selectedLevel, setSelectedLevel] = useState<Level>('Beginner');
  const [knowledgeTreeOpen, setKnowledgeTreeOpen] = useState(false);
  const [activeExam, setActiveExam] = useState<ModuleExam | null>(null);
  const { isLessonCompleted } = useProgress();

  const track = TRACKS.find((t) => t.id === trackId);

  if (!track) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-foreground">Yo'nalish topilmadi</h2>
        <p className="text-muted-foreground text-xs">So'ralgan IT yo'nalishi mavjud emas.</p>
        <Link to="/tracks">
          <Button variant="primary" size="md" icon={<ArrowLeft className="w-4 h-4" />}>
            Barcha yo'nalishlarga qaytish
          </Button>
        </Link>
      </div>
    );
  }

  const currentModules = track.levels[selectedLevel] || [];

  return (
    <div className="space-y-6 pb-12">
      {/* Back button */}
      <Link
        to="/tracks"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Barcha IT Yo'nalishlari</span>
      </Link>

      {/* Track Hero Card with Embedded Interactive 3D Canvas */}
      <Card className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center gap-2">
            <Badge variant="cyan" size="md">
              {track.badge}
            </Badge>
            <span className="text-xs font-mono text-success font-semibold">● 100% Bepul Ta'lim</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            {track.uzName}
          </h1>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {track.description}
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {track.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-muted text-muted-foreground text-xs font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 3D WebGL Mini-Showroom */}
        <div className="lg:col-span-5 h-[240px] sm:h-[260px] bg-card rounded-lg border border-border overflow-hidden relative">
          <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded bg-background/80 border border-border text-[10px] font-mono text-primary">
            WebGL 3D Fazosi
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
      </Card>

      {/* 5-Level Selector Tabs & Knowledge Tree Button */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-3 gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-bold text-foreground tracking-tight">O'quv Bosqichlari (5 Daraja)</h2>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setKnowledgeTreeOpen(true)}
              icon={<GitBranch className="w-3.5 h-3.5 text-primary" />}
            >
              Bilimlar Daraxti
            </Button>
            <span className="text-xs font-mono text-muted-foreground hidden sm:inline">
              Tanlangan: <strong className="text-foreground">{selectedLevel}</strong>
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
                className={`p-3 rounded-lg border text-left transition-all ${
                  isSelected
                    ? 'bg-primary text-primary-foreground font-semibold shadow-sm border-primary'
                    : 'bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
                }`}
              >
                <div className={`text-[10px] font-mono ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  BOSQICH 0{idx + 1}
                </div>
                <div className="text-xs font-semibold font-mono mt-0.5">{lvl}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modules & Lessons List */}
      <div className="space-y-4">
        {currentModules.map((module) => (
          <Card key={module.id} className="overflow-hidden">
            {/* Module Header */}
            <div className="p-4 bg-muted/30 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground font-semibold">
                  {module.level} MODULI
                </span>
                <h3 className="text-sm font-bold text-foreground mt-1">{module.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{module.description}</p>
              </div>

              {module.moduleExam && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setActiveExam(module.moduleExam || null)}
                  icon={<Award className="w-3.5 h-3.5 text-ai" />}
                  className="font-mono text-xs shrink-0"
                >
                  Modul Imtihoni ({module.moduleExam.passScore}%)
                </Button>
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
                    className="p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-muted/40 transition-colors group"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-md flex items-center justify-center font-mono text-xs font-semibold shrink-0 transition-colors ${
                          done
                            ? 'bg-success/15 text-success border border-success/30'
                            : 'bg-muted text-muted-foreground border border-border group-hover:border-primary/40 group-hover:text-primary'
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : `0${idx + 1}`}
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                          {lesson.title}
                        </h4>
                        <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                          {lesson.summary}
                        </p>
                        <div className="flex items-center gap-2.5 mt-1.5 text-[10px] font-mono text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {lesson.durationMinutes} daqiqa
                          </span>
                          <span>•</span>
                          <span>6 ta sinf ishi</span>
                          <span>•</span>
                          <span>5 ta uy vazifasi</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-semibold text-primary group-hover:translate-x-0.5 transition-transform shrink-0">
                      <span>Kirish</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </Card>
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
