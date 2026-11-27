import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  ExternalLink,
  AlertTriangle,
  Bot
} from 'lucide-react';
import { CAREER_PATHS, CareerPathId } from '../data/careerIntelligenceData';
import { CareerIntelligenceService } from '../services/careerIntelligenceService';
import { useProgress } from '../context/ProgressContext';
import { useRPG } from '../context/RPGContext';
import { PageHeader, Card, Badge, Button, ProgressBar } from '../components/ui';

export const CareerRoadmapPage: React.FC = () => {
  const navigate = useNavigate();
  const { progress } = useProgress();
  const { userLevel } = useRPG();

  const [selectedPathId, setSelectedPathId] = useState<CareerPathId>('frontend');
  const report = useMemo(() => {
    return CareerIntelligenceService.getReadinessReport(selectedPathId);
  }, [selectedPathId, progress]);

  const pathsList = Object.values(CAREER_PATHS);

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header */}
      <PageHeader
        badge="MYTECH ECOSYSTEM — CAREER INTELLIGENCE"
        badgeVariant="cyan"
        title="IT Karyera va Ko'nikmalar Matritsasi"
        description="8 ta rasmiy IT kasbi bo'yicha real o'quv tarixingiz asosida ko'nikmalar darajasi, bo'shliqlarni aniqlash va bozorga tayyorgarlik hisoboti."
      />

      {/* 8 Career Paths Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {pathsList.map((p) => {
          const isSelected = selectedPathId === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedPathId(p.id)}
              className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all whitespace-nowrap ${
                isSelected
                  ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC] shadow-sm'
                  : 'bg-[#111A29] border-[#253148] text-[#9AA8BD] hover:text-[#F3F6FC]'
              }`}
            >
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: p.accentColor }}
              />
              <div className="text-xs font-mono">
                <div className="font-bold">{p.titleUz}</div>
                <div className="text-[10px] text-[#9AA8BD]">{p.salaryRange}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Career Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Path Overview & Readiness Status (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#253148] pb-3">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#8AB4FF]" />
                <span className="text-xs font-mono font-bold text-[#F3F6FC]">
                  {report.path.role}
                </span>
              </div>
              <Badge variant="cyan" size="sm">{report.path.marketDemand}</Badge>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold font-mono text-[#F3F6FC]">{report.path.titleUz}</h3>
              <p className="text-xs text-[#9AA8BD] leading-relaxed">{report.path.description}</p>
            </div>

            {/* Readiness Level Banner */}
            <div className="p-4 bg-[#080B12] rounded-xl border border-[#253148] space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#9AA8BD]">Bozorga Tayyorgarlik:</span>
                <span className="text-[#10B981] font-bold">{report.readinessPercent}%</span>
              </div>
              <ProgressBar value={report.readinessPercent} color="cyan" size="md" />

              <div className="flex items-center justify-between text-[11px] font-mono pt-1">
                <span className="text-[#9AA8BD]">Joriy Holat:</span>
                <Badge
                  variant={
                    report.readinessPercent >= 70
                      ? 'success'
                      : report.readinessPercent >= 35
                      ? 'warning'
                      : 'secondary'
                  }
                  size="sm"
                >
                  {report.readinessLevel.toUpperCase()}
                </Badge>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 bg-[#080B12] rounded-lg border border-[#253148]">
                <span className="text-[10px] text-[#9AA8BD] block">O'zlashtirilgan Ko'nikmalar:</span>
                <span className="text-sm font-bold text-[#F3F6FC]">
                  {report.masteredSkillsCount} / {report.totalSkillsCount}
                </span>
              </div>
              <div className="p-3 bg-[#080B12] rounded-lg border border-[#253148]">
                <span className="text-[10px] text-[#9AA8BD] block">Bozor Daromadi:</span>
                <span className="text-sm font-bold text-[#F59E0B]">
                  {report.path.salaryRange}
                </span>
              </div>
            </div>

            {/* AI Advisor CTA */}
            <div className="p-3.5 bg-[#080B12] rounded-xl border border-[#8AB4FF]/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#8AB4FF]">
                <Bot className="w-4 h-4" />
                <span>Markaziy AI Karyera Maslahatchisi</span>
              </div>
              <p className="text-[11px] text-[#9AA8BD]">
                Ko'nikmalaringiz bo'yicha rezyumeni qanday boyitish va texnik intervyuga tayyorlanish bo'yicha maslahat oling.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/mentor')}
                icon={<ArrowRight className="w-3.5 h-3.5" />}
                className="w-full text-xs font-mono"
              >
                AI Maslahatini Boshlash
              </Button>
            </div>
          </Card>
        </div>

        {/* Right: Skill Matrix & Gap Analysis (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Skill Tree Matrix Card */}
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-4">
            <div className="flex items-center justify-between border-b border-[#253148] pb-3">
              <span className="text-xs font-mono font-bold text-[#F3F6FC] uppercase">
                Talab Qilinadigan Texnologik Ko'nikmalar
              </span>
              <span className="text-xs font-mono text-[#9AA8BD]">
                {report.masteredSkillsCount} ta tasdiqlangan
              </span>
            </div>

            <div className="space-y-2.5">
              {report.skillsProgress.map((item) => (
                <div
                  key={item.skill.id}
                  className={`p-3 rounded-lg border text-xs font-mono flex items-center justify-between transition-all ${
                    item.isMastered
                      ? 'bg-[#080B12] border-[#10B981]/50 text-[#F3F6FC]'
                      : 'bg-[#080B12] border-[#253148] text-[#9AA8BD]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {item.isMastered ? (
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#64748B] shrink-0" />
                    )}
                    <div>
                      <div className="font-bold text-[#F3F6FC]">{item.skill.name}</div>
                      <div className="text-[10px] text-[#9AA8BD] uppercase">{item.skill.category}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant={item.isMastered ? 'success' : 'secondary'} size="sm">
                      {item.isMastered ? 'TASDIQLANDI' : 'O\'RGANISH KERAK'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Skill Gap Detection & Recommended Actions Card */}
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F59E0B]">
              <AlertTriangle className="w-4 h-4" />
              <span>Aniqlangan Bo'shliqlar va Tavsiyalar</span>
            </div>

            {report.skillGaps.length === 0 ? (
              <p className="text-xs font-mono text-[#10B981]">
                Tabriklaymiz! Siz ushbu yo'nalishdagi barcha asosiy ko'nikmalarni tasdiqladingiz.
              </p>
            ) : (
              <div className="space-y-2">
                {report.recommendedNextActions.map((action, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#080B12] rounded-lg border border-[#253148] text-xs font-mono text-[#F3F6FC] flex items-center gap-2"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Recommended Projects Showcase */}
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-3">
            <span className="text-xs font-mono font-bold text-[#9AA8BD] uppercase">
              Portfolio Uchun Tavsiya Etilgan Real Loyihalar
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {report.path.recommendedProjects.map((pName, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-[#080B12] rounded-lg border border-[#253148] text-xs font-mono text-[#F3F6FC] flex flex-col justify-between space-y-2"
                >
                  <span className="font-bold">{pName}</span>
                  <Link
                    to="/portfolio"
                    className="text-[10px] text-[#8AB4FF] hover:underline flex items-center gap-1"
                  >
                    <span>Yaratish</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
