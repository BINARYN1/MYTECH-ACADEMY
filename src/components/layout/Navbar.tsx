import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Zap, 
  Flame, 
  Award, 
  Bot, 
  Moon, 
  Sun, 
  Cpu, 
  Layers, 
  Code, 
  BookOpen, 
  FolderGit2, 
  ShieldCheck, 
  Menu, 
  X,
  Target
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { AIAssistantModal } from '../ai/AIAssistantModal';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { progress, dailyGoal } = useProgress();
  const { theme, toggleTheme, performanceMode, togglePerformanceMode } = useTheme();
  const { backendStatus, user } = useAuth();

  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Bosh Sahifa', icon: Layers },
    { to: '/tracks', label: 'Yo‘nalishlar', icon: BookOpen },
    { to: '/lab', label: '3D Laboratoriya', icon: Zap },
    { to: '/playground', label: 'Qumdon (IDE)', icon: Code },
    { to: '/portfolio', label: 'Portfolio', icon: FolderGit2 },
    { to: '/resources', label: 'Resurslar', icon: Award },
  ];

  const goalPercent = Math.min(100, Math.round((dailyGoal.completedMinutesToday / dailyGoal.targetMinutes) * 100));

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-black text-lg shadow-sm">
              M
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm sm:text-base tracking-wider text-foreground flex items-center gap-1.5">
                MYTECH <span className="text-primary font-bold">ACADEMY</span>
              </span>
              <span className="text-[10px] text-muted-foreground tracking-tight font-mono">
                Shaxsiy Texnologiya Universiteti
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/60">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-slate-800 text-cyan-400 font-semibold shadow-sm border border-slate-700/60'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Stats, Toggles & AI Launcher */}
          <div className="flex items-center gap-2">
            {/* Streak Counter */}
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-bold"
              title={`${progress.dailyStreak} kunlik o'quv ketma-ketligi (Streak)`}
            >
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>{progress.dailyStreak} kun</span>
            </div>

            {/* Daily Goal Pill */}
            <div
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium"
              title={`Kunlik maqsad: ${dailyGoal.completedMinutesToday}/${dailyGoal.targetMinutes} daqiqa (${goalPercent}%)`}
            >
              <Target className="w-3.5 h-3.5 text-emerald-400" />
              <span>{dailyGoal.completedMinutesToday}/{dailyGoal.targetMinutes}m</span>
              <div className="w-10 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all duration-500"
                  style={{ width: `${goalPercent}%` }}
                />
              </div>
            </div>

            {/* XP Badge */}
            <div
              className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono font-bold"
              title="To'plangan Tajriba Ochkolari (XP)"
            >
              <Award className="w-3.5 h-3.5" />
              <span>{progress.xp} XP</span>
            </div>

            {/* 3D Performance Mode Switcher */}
            <button
              onClick={togglePerformanceMode}
              className={`p-2 rounded-lg text-xs font-mono transition-colors border ${
                performanceMode === 'eco'
                  ? 'bg-amber-950/40 text-amber-400 border-amber-800/60'
                  : 'bg-slate-900 text-cyan-400 border-slate-800'
              }`}
              title={
                performanceMode === 'eco'
                  ? 'Eco rejim faol (Past quvvatli kompyuterlar uchun optimallashtirilgan). HD ga o\'tish uchun bosing'
                  : 'HD 3D rejim faol. Past quvvatli kompyuterlar uchun Eco ga o\'tish mumkin'
              }
            >
              <Cpu className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              title="Mavzuni almashtirish"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* AI Assistant Button */}
            <button
              onClick={() => setAiModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs shadow-sm transition-all"
            >
              <Bot className="w-4 h-4" />
              <span className="hidden sm:inline">AI Yordamchi</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="p-2 rounded-lg md:hidden bg-slate-900 text-slate-300 border border-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Backend & Offline Status Mini Bar */}
        <div className="bg-slate-950 px-4 py-1 border-t border-slate-900/60 text-[10px] font-mono flex items-center justify-between text-slate-400">
          <div className="flex items-center gap-2">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                backendStatus.connected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span>{backendStatus.message}</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span>MYTECH ACADEMY v1.0 • 100% Bepul Shaxsiy Universitet</span>
            <span className="text-cyan-400">Tizim: Barqaror</span>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden p-4 bg-slate-950 border-b border-slate-800 space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                    isActive ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' : 'text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* AI Assistant Modal */}
      <AIAssistantModal isOpen={aiModalOpen} onClose={() => setAiModalOpen(false)} />
    </>
  );
};
