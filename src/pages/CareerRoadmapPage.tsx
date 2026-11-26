import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  CheckCircle2, 
  Circle, 
  ChevronRight, 
  Award, 
  Briefcase, 
  TrendingUp, 
  ArrowRight,
  ShieldCheck,
  Brain,
  Code2,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useRPG } from '../context/RPGContext';
import { PageHeader, Card, Badge, Button, ProgressBar } from '../components/ui';

interface CareerTrack {
  id: string;
  title: string;
  role: string;
  icon: any;
  accent: 'primary' | 'ai' | 'success';
  salaryRange: string;
  description: string;
  levels: {
    level: string;
    title: string;
    experience: string;
    skills: string[];
    milestones: { id: string; title: string; completed?: boolean }[];
  }[];
}

const CAREER_TRACKS: CareerTrack[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack & Web Architect',
    role: 'Frontend / Full-Stack Engineer',
    icon: Code2,
    accent: 'primary',
    salaryRange: '$800 - $3,500+ / oy',
    description: 'Zamonaviy veb-ilovalarni arxitekturasi, React, Next.js, TypeScript, REST API va yuqori yuklamali tizimlar muhandisligi.',
    levels: [
      {
        level: 'Junior',
        title: 'Boshlang\'ich Dasturchi',
        experience: '0 - 1.5 yil',
        skills: ['HTML5 & Semantika', 'CSS3 & Flexbox/Grid', 'JavaScript ES6+', 'Git & GitHub', 'React Asoslari'],
        milestones: [
          { id: 'fs-1', title: 'HTML va CSS bo\'yicha 10+ semantik sahifalar yaratish' },
          { id: 'fs-2', title: 'JavaScript DOM va Async/Await bilan loyihalar' },
          { id: 'fs-3', title: 'React va Tailwind CSS asosida birinchi SPA loyihasi' }
        ]
      },
      {
        level: 'Middle',
        title: 'Mustaqil Muhandis',
        experience: '1.5 - 3.5 yil',
        skills: ['TypeScript', 'State Management (Zustand/Redux)', 'Next.js & SSR', 'Node.js & Express', 'SQL & PostgreSQL'],
        milestones: [
          { id: 'fs-4', title: 'Katta hajmli TypeScript loyiha arxitekturasini qurish' },
          { id: 'fs-5', title: 'Autentifikatsiya, JWT va xavfsiz API integratsiyasi' },
          { id: 'fs-6', title: 'Birlamchi va integratsion testlar (Vitest/Jest)' }
        ]
      },
      {
        level: 'Senior / Lead',
        title: 'Yetakchi Arxitektor',
        experience: '3.5+ yil',
        skills: ['Micro-frontends', 'CI/CD Pipelines', 'Performance Profiling & Web Vitals', 'System Design', 'Cloud Deployment'],
        milestones: [
          { id: 'fs-7', title: 'Yuqori yuklamali tizimlarning ma\'lumotlar oqimini optimallashtirish' },
          { id: 'fs-8', title: 'Jamoa kodini audit qilish va texnik standartlarni joriy etish' }
        ]
      }
    ]
  },
  {
    id: 'backend',
    title: 'Backend & Cloud Systems',
    role: 'Backend & DevOps Engineer',
    icon: Terminal,
    accent: 'primary',
    salaryRange: '$900 - $4,000+ / oy',
    description: 'Serverlar, mikroxizmatlar, ma\'lumotlar bazalari, kesh tizimlari va avtomatlashtirilgan bulutli infratuzilma.',
    levels: [
      {
        level: 'Junior',
        title: 'Backend Junior',
        experience: '0 - 1.5 yil',
        skills: ['Python yoki Node.js', 'RESTful API tamoyillari', 'SQL & RDBMS', 'Linux Terminal', 'Git'],
        milestones: [
          { id: 'be-1', title: 'Ma\'lumotlar bazasi bilan ishlaydigan CRUD API yaratish' },
          { id: 'be-2', title: 'Linux serverda dasturni joylashtirish (deploy)' }
        ]
      },
      {
        level: 'Middle',
        title: 'Backend Specialist',
        experience: '1.5 - 3.5 yil',
        skills: ['FastAPI / NestJS', 'Redis Caching', 'Docker & Docker Compose', 'PostgreSQL Optimization', 'Message Queues'],
        milestones: [
          { id: 'be-3', title: 'Kesh va navbatlar (RabbitMQ/Redis) yordamida tezkor API qurish' },
          { id: 'be-4', title: 'Docker containerlarida mikroxizmatlar ajratish' }
        ]
      },
      {
        level: 'Senior / Lead',
        title: 'Cloud Architect',
        experience: '3.5+ yil',
        skills: ['Kubernetes (K8s)', 'Distributed Transactions', 'AWS / Cloud Architecture', 'Zero-Downtime Deployments'],
        milestones: [
          { id: 'be-5', title: 'Katta masshtabli nosozlikka chidamli klaster loyihalash' }
        ]
      }
    ]
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    role: 'AI Engineer / Data Scientist',
    icon: Brain,
    accent: 'ai',
    salaryRange: '$1,000 - $4,500+ / oy',
    description: 'Sun\'iy intellekt, katta ma\'lumotlar tahlili, neyron tarmoqlar, LLM modellarini sozlash va RAG tizimlari.',
    levels: [
      {
        level: 'Junior',
        title: 'AI Explorer',
        experience: '0 - 1.5 yil',
        skills: ['Python & OOP', 'NumPy & Pandas', 'Matplotlib / Seaborn', 'Chiziqli algebra asoslari', 'Scikit-learn'],
        milestones: [
          { id: 'ai-1', title: 'Haqiqiy ma\'lumotlar to\'plamini tozalash va vizuallashtirish' },
          { id: 'ai-2', title: 'Klassik ML algoritmlari orqali prognoz modeli qurish' }
        ]
      },
      {
        level: 'Middle',
        title: 'ML Engineer',
        experience: '1.5 - 3.5 yil',
        skills: ['PyTorch / TensorFlow', 'Deep Learning & CNN/RNN', 'Vector DBs (Chroma/Pinecone)', 'LangChain & RAG', 'FastAPI'],
        milestones: [
          { id: 'ai-3', title: 'Shaxsiy hujjatlar bo\'yicha javob beruvchi RAG AI yaratish' },
          { id: 'ai-4', title: 'Computer Vision yoki NLP modelini o\'qitish va optimallashtirish' }
        ]
      },
      {
        level: 'Senior / Lead',
        title: 'AI Architect',
        experience: '3.5+ yil',
        skills: ['LLM Fine-Tuning (LoRA/QLoRA)', 'MLOps & Triton Server', 'Distributed Training', 'Edge AI'],
        milestones: [
          { id: 'ai-5', title: 'Katta tilli modelni maxsus korporativ domen uchun moslashtirish' }
        ]
      }
    ]
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Defense',
    role: 'Security Engineer / Pentester',
    icon: ShieldCheck,
    accent: 'success',
    salaryRange: '$900 - $3,800+ / oy',
    description: 'Axborot xavfsizligi, zaifliklarni aniqlash, tarmoq xavfsizligi, kriptografiya va xavfsiz dasturiy arxitektura.',
    levels: [
      {
        level: 'Junior',
        title: 'Security Junior',
        experience: '0 - 1.5 yil',
        skills: ['Tarmoq protokollari (TCP/IP, DNS)', 'Linux Security', 'Bash & Python Scripting', 'OWASP Top 10 Asoslari'],
        milestones: [
          { id: 'sec-1', title: 'Tarmoq trafigini tahlil qilish (Wireshark)' },
          { id: 'sec-2', title: 'Veb-ilovaning asosiy xavfsizlik zaifliklarini audit qilish' }
        ]
      },
      {
        level: 'Middle / Senior',
        title: 'Security Specialist',
        experience: '2+ yil',
        skills: ['Penetration Testing', 'SIEM & SOC Tahlili', 'Kriptografiya amaliyoti', 'DevSecOps & SAST/DAST'],
        milestones: [
          { id: 'sec-3', title: 'CI/CD jarayoniga avtomatik xavfsizlik skanerlarini o\'rnatish' },
          { id: 'sec-4', title: 'Haqiqiy CTF va penetration test amaliyotlarini yakunlash' }
        ]
      }
    ]
  }
];

export const CareerRoadmapPage: React.FC = () => {
  const { progress } = useProgress();
  const { userLevel } = useRPG();
  const [selectedTrackId, setSelectedTrackId] = useState<string>('fullstack');

  const selectedTrack = CAREER_TRACKS.find(t => t.id === selectedTrackId) || CAREER_TRACKS[0];

  const completedCount = progress.completedLessons.length;
  const computedExperienceStage = useMemo(() => {
    if (completedCount >= 50) return { stage: 'Senior / Lead Architect', percent: 90 };
    if (completedCount >= 20) return { stage: 'Middle Engineer', percent: 55 };
    if (completedCount >= 5) return { stage: 'Junior Developer', percent: 25 };
    return { stage: 'Boshlovchi Muhandis', percent: 10 };
  }, [completedCount]);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <PageHeader
        badge="KARYERA VA TEXNOLOGIK RIVOJLANISH XARITASI"
        badgeVariant="cyan"
        title="IT Karyera Yo'l Xaritasi"
        description="Noldan (Junior) yetakchi arxitektorgacha bo'lgan bosqichma-bosqich yo'nalishlar, talab qilinadigan ko'nikmalar, maosh ko'rsatkichlari va amaliy marralar."
        actions={
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground hidden sm:inline">Hozirgi bosqich:</span>
            <Badge variant="cyan" size="md">
              Daraja {userLevel || 1} • {computedExperienceStage.stage}
            </Badge>
          </div>
        }
      />

      {/* Career Progress Cockpit Card */}
      <Card className="p-6 border-primary/25 bg-card">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success" />
              <span className="text-xs font-mono font-bold uppercase text-foreground">
                Sizning Karyera Diagnostikangiz
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              {computedExperienceStage.stage}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Platformadagi real o'zlashtirilgan {completedCount} ta dars, {progress.savedProjects?.length || 0} ta saqlangan loyiha va {progress.xp} XP yig'ilgan amaliyot asosida hisoblandi.
            </p>
          </div>

          <div className="w-full lg:w-72 space-y-2 shrink-0">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-muted-foreground">Karyera tayyorgarligi:</span>
              <span className="font-bold text-foreground">{computedExperienceStage.percent}%</span>
            </div>
            <ProgressBar value={computedExperienceStage.percent} max={100} color="primary" size="md" />
            <span className="text-[11px] font-mono text-muted-foreground block text-right">
              Keyingi darajagacha darslarni davom ettiring
            </span>
          </div>
        </div>
      </Card>

      {/* Track Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {CAREER_TRACKS.map(track => {
          const Icon = track.icon;
          const isSelected = track.id === selectedTrackId;
          return (
            <button
              key={track.id}
              onClick={() => setSelectedTrackId(track.id)}
              className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
                isSelected
                  ? 'bg-card border-primary text-foreground shadow-sm'
                  : 'bg-card/60 border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
              }`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                isSelected ? 'bg-primary text-primary-foreground font-bold' : 'bg-muted text-muted-foreground'
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-mono font-bold text-foreground truncate">{track.title}</div>
                <div className="text-[11px] text-muted-foreground truncate mt-0.5">{track.role}</div>
                <div className="text-[10px] font-mono text-success font-semibold mt-1">{track.salaryRange}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Career Track Detail Breakdown */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-foreground">
              {selectedTrack.title} — Bosqichma-bosqich O'sish Yo'li
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {selectedTrack.description}
            </p>
          </div>
          <Link to="/tracks">
            <Button variant="outline" size="sm" icon={<Compass className="w-3.5 h-3.5 text-primary" />}>
              Barcha O'quv Dasturlari
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          {selectedTrack.levels.map((lvl, idx) => (
            <Card key={lvl.level} className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary border border-primary/20 flex items-center justify-center text-xs font-mono font-bold">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-foreground">
                      {lvl.level}: {lvl.title}
                    </h4>
                    <span className="text-xs font-mono text-muted-foreground">
                      O'rtacha tajriba: {lvl.experience}
                    </span>
                  </div>
                </div>

                <Badge variant={idx === 0 ? 'success' : idx === 1 ? 'primary' : 'ai'} size="sm">
                  {lvl.level.toUpperCase()} LEVEL
                </Badge>
              </div>

              {/* Required Technical Competencies */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Talab Qilinadigan Texnologiyalar & Bilimlar:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {lvl.skills.map(skill => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-muted text-foreground border border-border text-xs font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Milestones & Outcomes */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Amaliy Marralar & Portfolioga Qo'shilishi Kerak Bo'lgan Ishlar:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {lvl.milestones.map(ms => (
                    <div
                      key={ms.id}
                      className="p-3 rounded-lg bg-muted/40 border border-border flex items-start gap-2.5 text-xs text-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{ms.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
