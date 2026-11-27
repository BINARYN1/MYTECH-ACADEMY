import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  Menu, 
  Search, 
  Flame, 
  Bot, 
  Brain,
  ChevronDown, 
  Download, 
  Settings, 
  BookOpenCheck, 
  FolderGit2, 
  LogIn, 
  LogOut, 
  ShieldAlert,
  Award,
  Zap,
  Volume2,
  VolumeX
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ModalContext';
import { useVoice } from '../../context/VoiceContext';
import { AuthModal } from '../auth/AuthModal';

interface AppHeaderProps {
  collapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileSidebar: () => void;
  onOpenSearch: () => void;
  onOpenAIModal: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  collapsed,
  onToggleSidebar,
  onOpenMobileSidebar,
  onOpenSearch,
  onOpenAIModal
}) => {
  const location = useLocation();
  const { progress, dailyGoal } = useProgress();
  const { theme, toggleTheme, performanceMode, togglePerformanceMode } = useTheme();
  const { user, session, isAdmin, signOut } = useAuth();
  const showToast = useToast();
  const { isSpeaking, settings: voiceSettings, updateSettings: updateVoiceSettings, stop: stopVoice } = useVoice();

  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const getBreadcrumb = () => {
    const path = location.pathname;
    if (path === '/') return { section: 'Learning', page: 'Command Center' };
    if (path === '/world') return { section: 'Universe', page: '3D World Map' };
    if (path === '/world/code-city') return { section: 'Code City', page: 'City Center' };
    if (path === '/world/code-city/mission/terminal') return { section: 'Code City', page: 'Mission: Restore Terminal' };
    if (path === '/courses') return { section: 'Learning', page: 'All Courses' };
    if (path === '/robotics') return { section: 'Robotics', page: 'Robotics Academy' };
    if (path.startsWith('/robotics/lesson/')) return { section: 'Robotics', page: 'Lesson Studio' };
    if (path === '/my-learning') return { section: 'Learning', page: 'My Learning' };
    if (path === '/tracks') return { section: 'Learning', page: 'Learning Tracks' };
    if (path.startsWith('/tracks/')) return { section: 'Learning', page: 'Track Curriculum' };
    if (path.startsWith('/lesson/')) return { section: 'Learning', page: 'Interactive Studio' };
    if (path === '/mentor') return { section: 'AI Universe', page: 'AI Mentor' };
    if (path === '/ai-coach') return { section: 'AI Universe', page: 'AI Coach' };
    if (path === '/ai-assistant') return { section: 'AI Universe', page: 'MYTECH Brain' };
    if (path === '/companions') return { section: 'AI Universe', page: 'AI Companions' };
    if (path === '/lab') return { section: 'Create', page: '3D Lab' };
    if (path === '/my-room') return { section: 'Universe Labs', page: 'Personal 3D Room' };
    if (path === '/character-evolution') return { section: 'Universe Labs', page: 'Character Evolution' };
    if (path === '/playground') return { section: 'Create', page: 'Playground' };
    if (path === '/project-lab') return { section: 'Create', page: 'Project Lab' };
    if (path === '/virtual-lab') return { section: 'Universe Labs', page: 'Virtual IT Lab' };
    if (path === '/arena') return { section: 'Create', page: 'Code Arena' };
    if (path === '/code-visualizer') return { section: 'Universe Labs', page: 'Code Visualizer' };
    if (path === '/workspace') return { section: 'Universe Labs', page: 'Personal Workspace' };
    if (path === '/portfolio') return { section: 'Create', page: 'Portfolio' };
    if (path === '/progress') return { section: 'Growth', page: 'Progress' };
    if (path === '/skill-tree') return { section: 'Growth', page: 'Skill Tree' };
    if (path === '/quests') return { section: 'Growth', page: 'Quests' };
    if (path === '/achievements') return { section: 'Growth', page: 'Achievements' };
    if (path === '/career-roadmap') return { section: 'Growth', page: 'Career Roadmap' };
    if (path === '/boss-battle') return { section: 'Universe Labs', page: 'Boss Battles' };
    if (path === '/mylang') return { section: 'Universe Labs', page: 'MYLANG' };
    if (path === '/intelligence-stats') return { section: 'Universe Labs', page: 'Intelligence Statistics' };
    if (path === '/settings') return { section: 'Settings', page: 'System Settings' };
    return { section: 'Universe', page: 'Workspace' };
  };

  const breadcrumb = getBreadcrumb();
  const goalPercent = Math.min(100, Math.round((dailyGoal.completedMinutesToday / (dailyGoal.targetMinutes || 30)) * 100));

  const handleExportBackup = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `mytech_universe_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setProfileMenuOpen(false);
    showToast('Telemetry & Progress Backup (.json) downloaded', 'success');
  };

  return (
    <>
      <header className="sticky top-0 z-20 h-16 border-b border-[#253148] bg-[#080B12]/95 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 transition-colors">
        {/* Left: Mobile Toggle, MYTECH Identity & Breadcrumb */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileSidebar}
            className="md:hidden p-1.5 rounded-lg text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#111A29] transition-colors"
            aria-label="Toggle Mobile Menu"
          >
            <Menu className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8AB4FF]" />
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs">
              <span className="text-[#9AA8BD] font-mono text-[11px] hidden sm:inline uppercase tracking-wider">
                {breadcrumb.section}
              </span>
              <span className="text-[#253148] hidden sm:inline font-mono">/</span>
              <span className="font-semibold text-[#F3F6FC] tracking-tight">
                {breadcrumb.page}
              </span>
            </nav>
          </div>
        </div>

        {/* Center: Global Search & Shortcut */}
        <div className="hidden md:flex items-center max-w-sm w-full mx-4">
          <button
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-lg bg-[#111A29] hover:bg-[#151E2C] text-xs text-[#9AA8BD] border border-[#253148] transition-colors group"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#9AA8BD] group-hover:text-[#8AB4FF] transition-colors" />
              <span className="group-hover:text-[#F3F6FC] transition-colors">Search universe commands & lessons...</span>
            </div>
            <kbd className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono bg-[#080B12] border border-[#253148] rounded text-[#9AA8BD]">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {/* Mobile Search Icon */}
          <button
            onClick={onOpenSearch}
            className="md:hidden p-2 rounded-lg text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#111A29] transition-colors"
            title="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Super Admin Direct Link */}
          {(isAdmin || user?.role === 'admin') && (
            <Link
              to="/admin"
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/25 text-xs font-semibold transition"
              title="Super Admin Control Hub"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          )}

          {/* XP Indicator */}
          <div
            className="hidden min-[520px]:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111A29] border border-[#253148] text-xs font-mono text-[#F3F6FC] shrink-0"
            title={`Total Accumulated Experience: ${progress.xp} XP`}
          >
            <Award className="w-3.5 h-3.5 text-[#C7F36B]" />
            <span className="font-semibold text-[#C7F36B]">{progress.xp}</span>
            <span className="text-[10px] text-[#9AA8BD]">XP</span>
          </div>

          {/* Streak Indicator */}
          <div
            className="hidden min-[420px]:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111A29] border border-[#253148] text-xs font-mono text-[#F3F6FC] shrink-0"
            title={`${progress.dailyStreak} day learning streak`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-current" />
            <span>{progress.dailyStreak} <span className="hidden sm:inline">d</span></span>
          </div>

          {/* AI Mentor Quick Launcher */}
          <button
            onClick={onOpenAIModal}
            className="hidden min-[640px]:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#B9A2FF]/10 hover:bg-[#B9A2FF]/20 text-[#B9A2FF] border border-[#B9A2FF]/25 text-xs font-semibold transition-colors shrink-0"
            title="AI Mentor Studio"
          >
            <Brain className="w-3.5 h-3.5" />
            <span>AI Mentor</span>
          </button>

          {/* Voice & Speech Accessibility Control */}
          <button
            onClick={() => {
              if (isSpeaking) {
                stopVoice();
              } else {
                const next = !voiceSettings.autoSpeak;
                updateVoiceSettings({ autoSpeak: next });
                showToast(next ? "Ovozli Hamroh (TTS): Yoqildi" : "Ovozli Hamroh (TTS): O'chirildi", 'info');
              }
            }}
            className={`p-1.5 rounded-lg transition-colors border flex items-center gap-1.5 ${
              isSpeaking
                ? 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/40 animate-pulse'
                : voiceSettings.autoSpeak
                ? 'bg-[#8AB4FF]/10 text-[#8AB4FF] border-[#8AB4FF]/30'
                : 'text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#111A29] border-[#253148]'
            }`}
            title={
              isSpeaking
                ? "Ovoz ijro etilmoqda (To'xtatish uchun bosing)"
                : voiceSettings.autoSpeak
                ? "Ovozli o'qish yoqilgan. O'chirish uchun bosing"
                : "Ovozli o'qish (TTS) ni yoqish"
            }
            aria-label="Toggle Voice Narration"
          >
            {isSpeaking ? (
              <Volume2 className="w-3.5 h-3.5 animate-bounce" />
            ) : voiceSettings.autoSpeak ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="text-[10px] font-mono font-bold hidden xl:inline">
              {isSpeaking ? 'TALKING' : voiceSettings.autoSpeak ? 'VOICE ON' : 'VOICE OFF'}
            </span>
          </button>

          {/* Performance Mode Control (Eco vs High) */}
          <button
            onClick={() => {
              togglePerformanceMode();
              showToast(performanceMode === 'eco' ? 'High Performance Mode Active (60 FPS)' : 'Eco Power Saving Mode Active', 'info');
            }}
            className={`p-1.5 rounded-lg transition-colors border flex items-center gap-1.5 ${
              performanceMode === 'eco'
                ? 'bg-[#C7F36B]/10 text-[#C7F36B] border-[#C7F36B]/30'
                : 'text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#111A29] border-[#253148]'
            }`}
            title={performanceMode === 'eco' ? 'Eco Mode Active (Low Power / 3D Optimized). Click to switch to HD 60FPS' : 'Switch to Eco Mode for laptops and weaker GPUs'}
          >
            <Zap className="w-3.5 h-3.5" />
            <span className="text-[10px] font-mono font-bold hidden lg:inline">
              {performanceMode === 'eco' ? 'ECO' : 'HIGH'}
            </span>
          </button>

          {/* User Profile / Auth */}
          {!session && user?.isGuest ? (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8AB4FF] text-[#080B12] font-semibold text-xs hover:bg-[#8AB4FF]/90 transition shadow-sm"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          ) : (
            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(prev => !prev)}
                className="flex items-center gap-2 p-1 sm:px-2 sm:py-1 rounded-lg hover:bg-[#111A29] transition-colors border border-transparent hover:border-[#253148]"
                title="Student Profile"
              >
                <div className="w-6 h-6 rounded bg-[#8AB4FF] text-[#080B12] flex items-center justify-center font-bold text-xs">
                  {(user?.name || 'M').charAt(0).toUpperCase()}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#9AA8BD] hidden sm:inline" />
              </button>

              {profileMenuOpen && (
                <div 
                  className="absolute right-0 mt-2 w-64 bg-[#0E1420] border border-[#253148] rounded-xl shadow-2xl p-2 z-50 text-xs animate-in fade-in duration-150 space-y-2"
                  onMouseLeave={() => setProfileMenuOpen(false)}
                >
                  <div className="p-2.5 rounded-lg bg-[#111A29] border border-[#253148] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#F3F6FC] truncate">{user?.name || 'Student Explorer'}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#8AB4FF]/10 text-[#8AB4FF] border border-[#8AB4FF]/25 font-bold">
                        Lvl {user?.level || 1}
                      </span>
                    </div>
                    <p className="text-[10px] text-[#9AA8BD] font-mono truncate">{user?.email || 'guest@mytech.universe'}</p>

                    <div className="pt-1.5 space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-[#9AA8BD]">
                        <span>Daily Goal Progress:</span>
                        <span className="text-[#F3F6FC] font-semibold">{dailyGoal.completedMinutesToday}/{dailyGoal.targetMinutes}m</span>
                      </div>
                      <div className="w-full h-1 bg-[#151E2C] rounded-full overflow-hidden">
                        <div className="h-full bg-[#8AB4FF] rounded-full" style={{ width: `${goalPercent}%` }} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <Link
                      to="/my-learning"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] transition-colors"
                    >
                      <BookOpenCheck className="w-3.5 h-3.5 text-[#8AB4FF]" />
                      <span>My Learning ({progress.completedLessons.length} lessons)</span>
                    </Link>

                    <Link
                      to="/portfolio"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] transition-colors"
                    >
                      <FolderGit2 className="w-3.5 h-3.5 text-[#8AB4FF]" />
                      <span>My Portfolio ({progress.savedProjects.length})</span>
                    </Link>

                    <Link
                      to="/progress"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] transition-colors"
                    >
                      <Award className="w-3.5 h-3.5 text-[#C7F36B]" />
                      <span>Progress & Badges</span>
                    </Link>

                    <button
                      onClick={handleExportBackup}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] transition-colors text-left"
                    >
                      <Download className="w-3.5 h-3.5 text-[#C7F36B]" />
                      <span>Export Telemetry Backup (.json)</span>
                    </button>

                    <Link
                      to="/settings"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] transition-colors"
                    >
                      <Settings className="w-3.5 h-3.5 text-[#9AA8BD]" />
                      <span>System Settings</span>
                    </Link>
                  </div>

                  <div className="pt-1 border-t border-[#253148]">
                    <button
                      onClick={async () => {
                        await signOut();
                        setProfileMenuOpen(false);
                        showToast('Signed out of session', 'info');
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors text-left font-medium"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultTab="login"
      />
    </>
  );
};
