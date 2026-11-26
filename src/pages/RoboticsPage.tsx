import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bot, 
  Cpu, 
  BookOpen, 
  ExternalLink, 
  Terminal, 
  CheckCircle2, 
  Circle, 
  Clock, 
  Award, 
  Search, 
  Layers, 
  FolderGit2, 
  Sparkles, 
  Play, 
  ShieldCheck, 
  HelpCircle,
  ChevronRight,
  Boxes,
  Zap,
  Info,
  Sliders,
  Activity,
  Code2,
  FileText
} from 'lucide-react';
import { ROBOTICS_CURRICULUM } from '../data/robotics/roboticsCurriculum';
import { ROBOTICS_GLOSSARY, GlossaryTerm } from '../data/robotics/roboticsGlossary';
import { 
  RobotBuilder3D, 
  RoboticsSimulationArena, 
  RoboticsProgrammingStation, 
  RoboticsMissionsManager, 
  ExternalSimulatorResearchModal,
  RoboticsProjectManager,
  RoboticsSimulatorBridge,
  WokwiWorkspace,
  RobotConfig,
  DEFAULT_ROBOT_CONFIG
} from '../components/robotics';
import { SimulationCommand } from '../components/robotics/RoboticsSimulationArena';
import { TechCanvas } from '../components/3d/TechCanvas';
import { Robotics3DScene } from '../components/3d/Robotics3D';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/ThemeContext';
import { PageHeader, Card, Badge, Button, SearchInput, ProgressBar } from '../components/ui';

export const RoboticsPage: React.FC = () => {
  const { progress, isLessonCompleted } = useProgress();
  const { performanceMode } = useTheme();

  const [activeTab, setActiveTab] = useState<
    'missions' | 'workshop' | 'arena' | 'programming' | 'wokwi' | 'curriculum' | 'simulator' | 'projects' | 'glossary'
  >('missions');

  const [selectedTier, setSelectedTier] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('all');
  const [glossarySearch, setGlossarySearch] = useState('');
  
  // Cross-station robot configuration and commands
  const [robotConfig, setRobotConfig] = useState<RobotConfig>(DEFAULT_ROBOT_CONFIG);
  const [customCommands, setCustomCommands] = useState<SimulationCommand[] | undefined>(undefined);

  // Modals state
  const [researchModalOpen, setResearchModalOpen] = useState(false);
  const [activeSimulatorBridge, setActiveSimulatorBridge] = useState<{
    url: string;
    platform: 'wokwi' | 'spyral';
    title: string;
    code?: string;
  } | null>(null);

  // Filter lessons
  const filteredLessons = ROBOTICS_CURRICULUM.filter(l => {
    if (selectedTier === 'all') return true;
    return l.tier === selectedTier;
  });

  const totalLessons = ROBOTICS_CURRICULUM.length;
  const completedCount = ROBOTICS_CURRICULUM.filter(l => isLessonCompleted(l.id)).length;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);

  // Filter glossary
  const filteredGlossary = ROBOTICS_GLOSSARY.filter(item => {
    const q = glossarySearch.toLowerCase();
    const matchesSearch = item.term.toLowerCase().includes(q) ||
      item.definitionUz.toLowerCase().includes(q) ||
      item.explanation.toLowerCase().includes(q);
    const matchesCat = glossaryCategory === 'all' || item.category === glossaryCategory;
    return matchesSearch && matchesCat;
  });

  // Handle launch from Workshop to Arena
  const handleLaunchToArena = (cfg: RobotConfig) => {
    setRobotConfig(cfg);
    setActiveTab('arena');
  };

  // Handle deploy from Programming to Arena
  const handleDeployToArena = (cmds: SimulationCommand[]) => {
    setCustomCommands(cmds);
    setActiveTab('arena');
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Page Header */}
      <PageHeader
        badge="MYTECH ROBOTICS UNIVERSE"
        badgeVariant="cyan"
        title="Robototexnika va Mikrokontrollerlar Laboratoriyasi"
        description="3D Robot Qurish Ustaxonasi, Fizik Simulyatsiya Arenasi, Dasturlash Stansiyasi va 4 ta O'quv Missiyasi. Nazariyadan to avtonom robotlargacha."
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setResearchModalOpen(true)}
              icon={<FileText className="w-3.5 h-3.5 text-[#8AB4FF]" />}
            >
              Simulyatorlar Auditi
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setActiveSimulatorBridge({
                url: 'https://tryspyral.com/robotics-lab',
                platform: 'spyral',
                title: 'SPYRAL 3D Robotics Lab'
              })}
              icon={<ExternalLink className="w-3.5 h-3.5" />}
            >
              SPYRAL Lab
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveSimulatorBridge({
                url: 'https://wokwi.com/projects/new/arduino-uno',
                platform: 'wokwi',
                title: 'Wokwi Simulator'
              })}
              icon={<Cpu className="w-3.5 h-3.5 text-[#8AB4FF]" />}
            >
              Wokwi Sandbox
            </Button>
          </div>
        }
      />

      {/* Hero 3D Showroom & Progress Matrix */}
      <Card className="p-6 bg-[#111A29] border-[#253148] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C7F36B]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F3F6FC]">
              Interaktiv 3D Robototexnika Oroldoshi
            </span>
            <Badge variant="cyan" size="sm">
              PHASE 3 LAB
            </Badge>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-[#F3F6FC] tracking-tight">
            Mexatronika, Sensorlar va Sun'iy Idrok Birlashuvi
          </h2>

          <p className="text-xs sm:text-sm text-[#9AA8BD] leading-relaxed">
            Haqiqiy 3D modulli konstruktor, ultratovush sonar nurlanishi, kinematik differensial harakat simulyatori va Arduino C++ dasturlash orqali to'laqonli muhandislik tajribasini o'rganing.
          </p>

          <div className="space-y-2 pt-1 max-w-md">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#9AA8BD]">Akademik o'zlashtirish:</span>
              <span className="font-bold text-[#F3F6FC]">{completedCount} / {totalLessons} dars ({progressPercent}%)</span>
            </div>
            <ProgressBar value={completedCount} max={totalLessons} color="primary" size="md" />
          </div>
        </div>

        {/* 3D WebGL Canvas */}
        <div className="lg:col-span-5 h-[230px] sm:h-[250px] bg-[#080B12] rounded-xl border border-[#253148] overflow-hidden relative">
          <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded bg-[#111A29]/90 border border-[#253148] text-[10px] font-mono text-[#8AB4FF]">
            Sonar & Servo Visualizer
          </div>
          <TechCanvas cameraPosition={[0, 0, 4]} autoRotate={performanceMode !== 'eco'}>
            <Robotics3DScene />
          </TechCanvas>
        </div>
      </Card>

      {/* Primary 8 Section Tabs */}
      <div className="flex items-center gap-2 border-b border-[#253148] pb-2 overflow-x-auto text-xs font-mono">
        <button
          onClick={() => setActiveTab('missions')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap font-medium ${
            activeTab === 'missions'
              ? 'bg-[#8AB4FF] text-[#080B12] font-bold shadow-sm'
              : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>4 Ta O'quv Missiyasi</span>
        </button>

        <button
          onClick={() => setActiveTab('workshop')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap font-medium ${
            activeTab === 'workshop'
              ? 'bg-[#8AB4FF] text-[#080B12] font-bold shadow-sm'
              : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
          }`}
        >
          <Bot className="w-4 h-4" />
          <span>Robot Qurish (3D Builder)</span>
        </button>

        <button
          onClick={() => setActiveTab('arena')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap font-medium ${
            activeTab === 'arena'
              ? 'bg-[#8AB4FF] text-[#080B12] font-bold shadow-sm'
              : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Simulyatsiya Arenasi</span>
        </button>

        <button
          onClick={() => setActiveTab('programming')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap font-medium ${
            activeTab === 'programming'
              ? 'bg-[#8AB4FF] text-[#080B12] font-bold shadow-sm'
              : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
          }`}
        >
          <Code2 className="w-4 h-4" />
          <span>Dasturlash Stansiyasi</span>
        </button>

        <button
          onClick={() => setActiveTab('wokwi')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap font-medium ${
            activeTab === 'wokwi'
              ? 'bg-[#8AB4FF] text-[#080B12] font-bold shadow-sm'
              : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
          }`}
        >
          <Cpu className="w-4 h-4 text-[#8AB4FF]" />
          <span>Wokwi Ish Maydoni</span>
        </button>

        <button
          onClick={() => setActiveTab('curriculum')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap font-medium ${
            activeTab === 'curriculum'
              ? 'bg-[#8AB4FF] text-[#080B12] font-bold shadow-sm'
              : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>O'quv Dasturi (10 Dars)</span>
        </button>

        <button
          onClick={() => setActiveTab('simulator')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap font-medium ${
            activeTab === 'simulator'
              ? 'bg-[#8AB4FF] text-[#080B12] font-bold shadow-sm'
              : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Tashqi Simulyatorlar</span>
        </button>

        <button
          onClick={() => setActiveTab('projects')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap font-medium ${
            activeTab === 'projects'
              ? 'bg-[#8AB4FF] text-[#080B12] font-bold shadow-sm'
              : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
          }`}
        >
          <FolderGit2 className="w-4 h-4" />
          <span>Loyihalar Boshqaruvi</span>
        </button>

        <button
          onClick={() => setActiveTab('glossary')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap font-medium ${
            activeTab === 'glossary'
              ? 'bg-[#8AB4FF] text-[#080B12] font-bold shadow-sm'
              : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
          }`}
        >
          <Boxes className="w-4 h-4" />
          <span>Robototexnika Lug'ati</span>
        </button>
      </div>

      {/* ========================================== */}
      {/* TAB 1: ROBOTICS MISSIONS MANAGER */}
      {/* ========================================== */}
      {activeTab === 'missions' && (
        <RoboticsMissionsManager />
      )}

      {/* ========================================== */}
      {/* TAB 2: 3D MODULAR ROBOT BUILDER */}
      {/* ========================================== */}
      {activeTab === 'workshop' && (
        <RobotBuilder3D onLaunchSimulation={handleLaunchToArena} />
      )}

      {/* ========================================== */}
      {/* TAB 3: SIMULATION ARENA & PHYSICS */}
      {/* ========================================== */}
      {activeTab === 'arena' && (
        <RoboticsSimulationArena
          robotConfig={robotConfig}
          customCommands={customCommands}
          autonomousAvoidance={!customCommands || customCommands.length === 0}
        />
      )}

      {/* ========================================== */}
      {/* TAB 4: DUAL PROGRAMMING STATION */}
      {/* ========================================== */}
      {activeTab === 'programming' && (
        <RoboticsProgrammingStation onDeployToSimulation={handleDeployToArena} />
      )}

      {/* ========================================== */}
      {/* TAB 5: DEDICATED WOKWI WORKSPACE */}
      {/* ========================================== */}
      {activeTab === 'wokwi' && (
        <WokwiWorkspace />
      )}

      {/* ========================================== */}
      {/* TAB 6: CURRICULUM & LESSONS */}
      {/* ========================================== */}
      {activeTab === 'curriculum' && (
        <div className="space-y-5">
          {/* Tier Selector */}
          <div className="flex items-center gap-2 text-xs font-mono">
            {[
              { id: 'all', label: `Barcha Bosqichlar (${totalLessons})` },
              { id: 'beginner', label: '1. Boshlang\'ich (1-4)' },
              { id: 'intermediate', label: '2. O\'rta (5-7)' },
              { id: 'advanced', label: '3. Murakkab (8-10)' }
            ].map(tier => (
              <button
                key={tier.id}
                onClick={() => setSelectedTier(tier.id as any)}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  selectedTier === tier.id
                    ? 'bg-[#151E2C] text-[#8AB4FF] border-[#8AB4FF] font-semibold'
                    : 'bg-[#111A29] text-[#9AA8BD] border-[#253148] hover:text-[#F3F6FC]'
                }`}
              >
                {tier.label}
              </button>
            ))}
          </div>

          {/* Lessons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLessons.map(lesson => {
              const done = isLessonCompleted(lesson.id);
              return (
                <Card
                  key={lesson.id}
                  className="p-5 flex flex-col justify-between space-y-4 bg-[#111A29] border-[#253148] hover:border-[#8AB4FF]/40 transition-all group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant={lesson.tier === 'beginner' ? 'primary' : lesson.tier === 'intermediate' ? 'cyan' : 'ai'} size="sm">
                        {lesson.tier.toUpperCase()} TIER
                      </Badge>
                      <span className="text-xs font-mono text-[#9AA8BD] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{lesson.durationMinutes}m</span>
                        <span>•</span>
                        <span className="text-[#C7F36B] font-semibold">+{lesson.xpReward} XP</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-[#F3F6FC] group-hover:text-[#8AB4FF] transition-colors">
                        {lesson.titleUz}
                      </h3>
                      <p className="text-xs text-[#9AA8BD] mt-1.5 line-clamp-2 leading-relaxed">
                        {lesson.objective}
                      </p>
                    </div>

                    {/* Components Preview */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {lesson.visualIllustration.componentsList.slice(0, 3).map((comp, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-[#080B12] text-[#9AA8BD] text-[10px] font-mono border border-[#253148]">
                          {comp.split('(')[0]}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#253148] flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-mono">
                      {done ? (
                        <span className="text-[#C7F36B] flex items-center gap-1 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Yakunlangan</span>
                        </span>
                      ) : (
                        <span className="text-[#9AA8BD] flex items-center gap-1">
                          <Circle className="w-3.5 h-3.5" />
                          <span>O'rganilmagan</span>
                        </span>
                      )}
                    </div>

                    <Link to={`/robotics/lesson/${lesson.id}`}>
                      <Button variant="primary" size="sm" icon={<Play className="w-3 h-3 fill-current" />}>
                        Darsga Kirish
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* TAB 6: EXTERNAL SIMULATORS & 3D LAB */}
      {/* ========================================== */}
      {activeTab === 'simulator' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* SPYRAL Card */}
            <Card className="p-6 bg-[#111A29] border-[#253148] space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="ai" size="sm">
                    PRIMARY CANDIDATE
                  </Badge>
                  <span className="text-xs font-mono text-[#9AA8BD]">Cloud 3D Robotics</span>
                </div>

                <h3 className="text-lg font-bold text-[#F3F6FC]">
                  SPYRAL Robotics Lab
                </h3>

                <p className="text-xs text-[#9AA8BD] leading-relaxed">
                  Real-time fazoviy 3D simulyatsiya muhiti. Robot harakat kinematikasi, sensorlar to'qnashuvi va atrof-muhit fizikasi sinovlari.
                </p>

                <div className="p-3 rounded-lg bg-[#080B12] border border-[#253148] text-[11px] text-[#9AA8BD] space-y-1">
                  <div className="font-semibold text-[#8AB4FF] font-mono">INTEGRATSIYA SIYOSATI:</div>
                  <p>
                    X-Frame-Options: SAMEORIGIN cheklovi mavjud. MYTECH Bridge orqali starter kodni tayyorlab, tashqi simulyatorga 1-klik bilan xavfsiz o'tasiz.
                  </p>
                </div>
              </div>

              <Button
                variant="primary"
                size="md"
                onClick={() => setActiveSimulatorBridge({
                  url: 'https://tryspyral.com/robotics-lab',
                  platform: 'spyral',
                  title: 'SPYRAL Robotics Lab'
                })}
                icon={<ExternalLink className="w-3.5 h-3.5" />}
              >
                SPYRAL Lab Ishga Tushirish
              </Button>
            </Card>

            {/* Wokwi Card */}
            <Card className="p-6 bg-[#111A29] border-[#253148] space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="cyan" size="sm">
                    SECONDARY ELECTRONICS
                  </Badge>
                  <span className="text-xs font-mono text-[#9AA8BD]">Arduino / ESP32 Simulator</span>
                </div>

                <h3 className="text-lg font-bold text-[#F3F6FC]">
                  Wokwi Hardware Simulator
                </h3>

                <p className="text-xs text-[#9AA8BD] leading-relaxed">
                  Dunyodagi eng aniq elektronika va mikrokontroller simulyatori. Haqiqiy C++ kodi, virtual breadboard, HC-SR04, servo motorlar va OLED displeylar.
                </p>

                <div className="p-3 rounded-lg bg-[#080B12] border border-[#253148] text-[11px] text-[#9AA8BD] space-y-1">
                  <div className="font-semibold text-[#8AB4FF] font-mono">INTEGRATSIYA SIYOSATI:</div>
                  <p>
                    Wokwi loyihalari bepul va hisobsiz ishlaydi. MYTECH platformasi bilan to'liq mos starter C++ kodlari tayyorlangan.
                  </p>
                </div>
              </div>

              <Button
                variant="primary"
                size="md"
                onClick={() => setActiveSimulatorBridge({
                  url: 'https://wokwi.com/projects/new/arduino-uno',
                  platform: 'wokwi',
                  title: 'Wokwi Electronics Sandbox'
                })}
                icon={<ExternalLink className="w-3.5 h-3.5" />}
              >
                Wokwi Sandbox Ishga Tushirish
              </Button>
            </Card>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* TAB 7: PROJECTS MANAGER */}
      {/* ========================================== */}
      {activeTab === 'projects' && (
        <RoboticsProjectManager />
      )}

      {/* ========================================== */}
      {/* TAB 8: GLOSSARY */}
      {/* ========================================== */}
      {activeTab === 'glossary' && (
        <div className="space-y-5">
          {/* Search & Categories */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="w-full sm:w-80">
              <SearchInput
                value={glossarySearch}
                onChange={(e) => setGlossarySearch(e.target.value)}
                onClear={() => setGlossarySearch('')}
                placeholder="Atama qidirish (PWM, Servo, I2C...)"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-mono">
              {[
                { id: 'all', label: `Barchasi (${ROBOTICS_GLOSSARY.length})` },
                { id: 'electronics', label: 'Elektronika' },
                { id: 'microcontrollers', label: 'Platalar' },
                { id: 'sensors', label: 'Sensorlar' },
                { id: 'actuators', label: 'Motorlar' },
                { id: 'communication', label: 'Protokollar' },
                { id: 'algorithms', label: 'Algoritmlar' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setGlossaryCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                    glossaryCategory === cat.id
                      ? 'bg-[#8AB4FF] text-[#080B12] font-semibold'
                      : 'bg-[#111A29] text-[#9AA8BD] border border-[#253148] hover:text-[#F3F6FC]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Glossary Terms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGlossary.map(item => (
              <Card key={item.id} className="p-5 bg-[#111A29] border-[#253148] space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge variant="cyan" size="sm">
                      {item.category.toUpperCase()}
                    </Badge>
                    <h4 className="text-sm sm:text-base font-bold text-[#F3F6FC] mt-1">
                      {item.term}
                    </h4>
                  </div>

                  {item.pinoutOrSpec && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#080B12] border border-[#253148] text-[#8AB4FF]">
                      {item.pinoutOrSpec}
                    </span>
                  )}
                </div>

                <p className="text-xs font-semibold text-[#8AB4FF] leading-relaxed">
                  {item.definitionUz}
                </p>

                <p className="text-xs text-[#9AA8BD] leading-relaxed">
                  {item.explanation}
                </p>

                <div className="p-2.5 rounded-lg bg-[#080B12] border border-[#253148] text-[11px] text-[#F3F6FC]">
                  <strong className="text-[#C7F36B] font-mono">Misol: </strong>
                  <span>{item.example}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Global Simulator Bridge Modal */}
      {activeSimulatorBridge && (
        <RoboticsSimulatorBridge
          isOpen={true}
          onClose={() => setActiveSimulatorBridge(null)}
          projectTitle={activeSimulatorBridge.title}
          simulatorUrl={activeSimulatorBridge.url}
          platform={activeSimulatorBridge.platform}
          starterCode={activeSimulatorBridge.code}
        />
      )}

      {/* External Simulator Research Modal */}
      <ExternalSimulatorResearchModal
        isOpen={researchModalOpen}
        onClose={() => setResearchModalOpen(false)}
      />
    </div>
  );
};
