// ==========================================
// MYTECH ACADEMY — INTELLIGENCE STATISTICS & SKILL RADAR PAGE
// Personal Development Analytics, 8-Domain Radar & Weakness Diagnostics
// ==========================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Brain, 
  Target, 
  TrendingUp, 
  Clock, 
  Code2, 
  Swords, 
  AlertTriangle, 
  ArrowRight, 
  ArrowLeft,
  Award,
  Sparkles,
  Download,
  CheckCircle2
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ModalContext';
import { 
  IntelligenceAnalyticsService, 
  IntelligenceReport 
} from '../services/intelligenceAnalyticsService';

export const IntelligenceStatsPage: React.FC = () => {
  const navigate = useNavigate();
  const { progress } = useProgress();
  const { user } = useAuth();
  const showToast = useToast();

  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const report: IntelligenceReport = IntelligenceAnalyticsService.generateReport(progress);

  // SVG Radar Dimensions
  const size = 340;
  const center = size / 2;
  const radius = center - 45;
  const totalAxes = report.skills.length;

  // Compute coordinates for SVG Polygon
  const polygonPoints = report.skills.map((skill, index) => {
    const angle = (index / totalAxes) * 2 * Math.PI - Math.PI / 2;
    const r = (skill.score / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Banner Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/progress')}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition flex items-center gap-2 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Progressga</span>
          </button>

          <div className="h-5 w-[1px] bg-border hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm sm:text-base text-foreground tracking-wide flex items-center gap-2">
                Intellekt & Rivojlanish Statistikasi
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-500 border border-purple-500/20 font-mono font-bold">
                  8-Domain Radar
                </span>
              </h1>
              <p className="text-[11px] text-muted-foreground">
                Kiber intellekt indeksi, 8 ta yo'nalish bo'yicha mahorat va zaif tomonlar tahlili
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowCertificateModal(true)}
          className="px-3.5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition flex items-center gap-2 shadow-sm"
        >
          <Award className="w-4 h-4" />
          <span>Sertifikatni Ko'rish</span>
        </button>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Kiber IQ Indeksi</span>
            <Brain className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">
            {report.studentIqIndex}
          </div>
          <p className="text-[11px] text-purple-500 font-medium truncate">
            {report.masteryTitleUz}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">O'rganish Vaqti</span>
            <Clock className="w-4 h-4 text-cyan-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">
            {report.totalStudyHours} soat
          </div>
          <p className="text-[11px] text-muted-foreground font-mono">
            Tizimdagi faol amaliyot
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Yozilgan Kod Qatorlari</span>
            <Code2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">
            ~{report.codeLinesEstimated.toLocaleString()}
          </div>
          <p className="text-[11px] text-muted-foreground font-mono">
            IDE & laboratoriya mashqlari
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-1">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Yengilgan 3D Bosslar</span>
            <Swords className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">
            {report.defeatedBossesCount} / 8
          </div>
          <p className="text-[11px] text-red-400 font-mono">
            Boss janglari g'alabasi
          </p>
        </div>
      </div>

      {/* Main Grid: SVG Skill Radar & Proficiency Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (5 Cols): SVG Spider / Radar Chart */}
        <div className="p-5 rounded-2xl bg-card border border-border space-y-4 lg:col-span-5 flex flex-col items-center">
          <div className="w-full flex items-center justify-between">
            <h2 className="text-xs font-bold text-foreground flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              8-O'qli Ko'nikmalar Radari (Skill Radar)
            </h2>
            <span className="text-[10px] font-mono text-muted-foreground">
              0 - 100%
            </span>
          </div>

          {/* SVG Radar Chart */}
          <div className="relative w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] flex items-center justify-center select-none">
            <svg width={size} height={size} className="overflow-visible">
              {/* Concentric Guide Webs (25%, 50%, 75%, 100%) */}
              {[0.25, 0.5, 0.75, 1.0].map((level, lIdx) => (
                <circle
                  key={lIdx}
                  cx={center}
                  cy={center}
                  r={radius * level}
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray={level < 1 ? '3 3' : 'none'}
                  className="text-border"
                  strokeWidth="1"
                />
              ))}

              {/* Axis spokes from center to perimeter */}
              {report.skills.map((_, index) => {
                const angle = (index / totalAxes) * 2 * Math.PI - Math.PI / 2;
                const x = center + radius * Math.cos(angle);
                const y = center + radius * Math.sin(angle);
                return (
                  <line
                    key={index}
                    x1={center}
                    y1={center}
                    x2={x}
                    y2={y}
                    stroke="currentColor"
                    className="text-border/60"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Data Polygon */}
              <polygon
                points={polygonPoints}
                className="fill-primary/25 stroke-primary transition-all duration-700"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Data Points on vertices */}
              {report.skills.map((skill, index) => {
                const angle = (index / totalAxes) * 2 * Math.PI - Math.PI / 2;
                const r = (skill.score / 100) * radius;
                const x = center + r * Math.cos(angle);
                const y = center + r * Math.sin(angle);
                return (
                  <circle
                    key={index}
                    cx={x}
                    cy={y}
                    r="4"
                    fill={skill.color}
                    className="stroke-background"
                    strokeWidth="2"
                  />
                );
              })}

              {/* Perimeter Labels */}
              {report.skills.map((skill, index) => {
                const angle = (index / totalAxes) * 2 * Math.PI - Math.PI / 2;
                const labelR = radius + 22;
                const x = center + labelR * Math.cos(angle);
                const y = center + labelR * Math.sin(angle);
                return (
                  <text
                    key={index}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-foreground text-[10px] font-mono font-bold"
                  >
                    {skill.domain.split(' ')[0]} ({skill.score}%)
                  </text>
                );
              })}
            </svg>
          </div>

          <div className="w-full pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
            <span>Eng kuchli tomon:</span>
            <span className="font-bold text-foreground">
              {report.strengths[0] || 'Dasturlash Asoslari'}
            </span>
          </div>
        </div>

        {/* Right Column (7 Cols): Proficiency Bars & Weakness Diagnostics */}
        <div className="space-y-4 lg:col-span-7">
          
          {/* Tech Proficiency Bars */}
          <div className="p-5 rounded-2xl bg-card border border-border space-y-3.5">
            <h2 className="text-xs font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-500" />
              Texnologiyalar Bo'yicha O'zlashtirish Darajasi
            </h2>

            <div className="space-y-3">
              {report.skills.map((skill) => (
                <div key={skill.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: skill.color }} />
                      {skill.domain}
                    </span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-[10px] text-muted-foreground">
                        {skill.levelTitle}
                      </span>
                      <span className="font-bold text-foreground">
                        {skill.score}%
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-muted overflow-hidden border border-border/60">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: `${skill.score}%`,
                        backgroundColor: skill.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weakness Detector Diagnostics Cards */}
          <div className="p-5 rounded-2xl bg-card border border-border space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Aniqlangan Bo'shliqlar & AI Tavsiyalari
              </h2>
              <span className="text-[10px] font-mono text-muted-foreground">
                Diagnostika
              </span>
            </div>

            {report.weaknesses.length > 0 ? (
              <div className="space-y-2.5">
                {report.weaknesses.map((w, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="font-bold text-foreground flex items-center gap-2">
                        <span>{w.topicUz}</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-500 font-mono uppercase">
                          {w.severity} priority
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {w.descriptionUz}
                      </p>
                      <p className="text-[11px] text-amber-400 font-medium pt-0.5">
                        Tavsiya: {w.actionableStepUz}
                      </p>
                    </div>

                    <button
                      onClick={() => navigate(w.recommendedRoute)}
                      className="px-3 py-1.5 rounded-lg bg-card hover:bg-muted text-foreground border border-border text-xs font-semibold flex items-center gap-1.5 transition shrink-0 self-end sm:self-center"
                    >
                      <span>Mashqni Boshlash</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center text-xs text-emerald-400 space-y-1">
                <CheckCircle2 className="w-6 h-6 mx-auto text-emerald-500" />
                <p className="font-bold">Hech qanday kritik zaif tomon aniqlanmadi!</p>
                <p className="text-[11px] text-muted-foreground">Barcha 8 yo'nalish bo'yicha mustahkam bilimga egasiz.</p>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Certificate Modal */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative">
            <div className="text-center space-y-2 border-b border-border pb-4">
              <div className="w-12 h-12 rounded-2xl bg-primary mx-auto flex items-center justify-center text-primary-foreground font-black text-xl shadow-md">
                M
              </div>
              <h2 className="text-lg font-bold text-foreground">
                MYTECH ACADEMY — TALABA DIPLOMI
              </h2>
              <p className="text-xs text-muted-foreground font-mono">
                Rasmiy Intellekt va Ko'nikmalar Sertifikati
              </p>
            </div>

            <div className="space-y-3 bg-muted/30 p-4 rounded-2xl border border-border text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Talaba:</span>
                <span className="font-bold text-foreground">{user?.name || 'MYTECH Izlanuvchisi'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Kiber IQ Darajasi:</span>
                <span className="font-bold text-purple-400 font-mono">{report.studentIqIndex} IQ ({report.masteryTitleUz})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">O'rganish Soatlari:</span>
                <span className="font-mono text-foreground">{report.totalStudyHours} soat</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">3D Boss Janglari:</span>
                <span className="font-mono text-red-400">{report.defeatedBossesCount} ta yengilgan</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sana:</span>
                <span className="font-mono text-foreground">{new Date().toLocaleDateString('uz-UZ')}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  window.print();
                }}
                className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Chop etish / PDF Saqlash</span>
              </button>
              <button
                onClick={() => setShowCertificateModal(false)}
                className="px-4 py-2.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold transition"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
