import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  Search, 
  Flame, 
  Award, 
  Target, 
  Sun, 
  Moon, 
  Bot, 
  User, 
  ChevronDown, 
  Download, 
  RotateCcw,
  ShieldCheck,
  Settings,
  Sparkles,
  BookOpenCheck,
  FolderGit2,
  LogIn,
  LogOut,
  ShieldAlert
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useConfirm, useToast } from '../../context/ModalContext';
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
  const navigate = useNavigate();
  const { progress, dailyGoal, resetAllProgress } = useProgress();
  const { theme, toggleTheme } = useTheme();
  const { user, session, isAdmin, signOut, backendStatus } = useAuth();
  const confirm = useConfirm();
  const showToast = useToast();

  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const getBreadcrumb = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path === '/courses') return 'Barcha Kurslar';
    if (path === '/my-learning') return 'Mening Ta\'limim';
    if (path === '/tracks') return 'Yo\'nalishlar';
    if (path.startsWith('/tracks/')) return 'Yo\'nalish Dasturi';
    if (path.startsWith('/lesson/')) return 'Dars Studiyasi';
    if (path === '/playground') return 'Amaliy Laboratoriya (IDE)';
    if (path === '/lab') return '3D Laboratoriya';
    if (path === '/mentor') return 'AI Shaxsiy Ustoz';
    if (path === '/portfolio') return 'Loyihalar & Portfolio';
    if (path === '/progress') return 'Mening Progressim';
    if (path === '/settings') return 'Tizim Sozlamalari';
    if (path === '/companions') return '3D Hamrohlar Xonasi';
    if (path === '/my-room') return 'Shaxsiy 3D Xona';
    if (path === '/quests') return 'RPG Missiyalar';
    if (path === '/skill-tree') return 'Bilimlar Daraxti';
    if (path === '/ai-coach') return 'AI Murabbiy';
    return 'Sahifa';
  };

  const goalPercent = Math.min(100, Math.round((dailyGoal.completedMinutesToday / dailyGoal.targetMinutes) * 100));

  const handleExportBackup = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `mytech_academy_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setProfileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-20 h-16 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 flex items-center justify-between px-4 sm:px-6 transition-colors">
        {/* Left: Brand Identity & Active Section */}
        <div className="flex items-center gap-3.5">
          <button
            onClick={onOpenMobileSidebar}
            className="md:hidden p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Menyuni ochish"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-black text-base shadow-sm group-hover:scale-105 transition-transform shrink-0">
              M
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm tracking-tight text-foreground flex items-center gap-1">
                MYTECH <span className="text-primary font-bold hidden min-[360px]:inline">ACADEMY</span>
              </span>
              <span className="text-[10px] text-muted-foreground font-mono hidden sm:inline leading-none">
                Shaxsiy IT Universiteti
              </span>
            </div>
          </Link>

          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-border text-xs">
            <span className="font-semibold text-foreground/90">
              {getBreadcrumb()}
            </span>
          </div>
        </div>

        {/* Center: Search Trigger */}
        <div className="hidden md:flex items-center max-w-sm w-full mx-4">
          <button
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-muted/50 hover:bg-muted text-xs text-muted-foreground border border-border/80 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-muted-foreground" />
              <span>Darslar, mavzular va buyruqlar...</span>
            </div>
            <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono bg-background border border-border rounded text-muted-foreground">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Search icon button on mobile */}
          <button
            onClick={onOpenSearch}
            className="md:hidden p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            title="Qidiruv"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Super Admin Direct Link if user is Admin */}
          {(isAdmin || user.role === 'admin') && (
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border border-amber-500/30 font-bold text-xs transition"
              title="Super Admin Dashboard"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          )}

          {/* Streak Badge */}
          <div
            className="hidden min-[420px]:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-muted/60 border border-border text-xs font-mono font-medium text-foreground shrink-0"
            title={`${progress.dailyStreak} kunlik ketma-ketlik (Streak)`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-500 fill-current" />
            <span>{progress.dailyStreak} <span className="hidden sm:inline">kun</span></span>
          </div>

          {/* AI Mentor Trigger */}
          <button
            onClick={onOpenAIModal}
            className="hidden min-[480px]:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-semibold text-xs transition-colors shrink-0"
            title="AI Shaxsiy Ustoz"
          >
            <Bot className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">AI Ustoz</span>
          </button>

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground border border-border transition-colors"
            title="Mavzuni almashtirish"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Auth Button or User Menu */}
          {!session && user.isGuest ? (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:opacity-90 transition shadow-sm"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Kirish</span>
            </button>
          ) : (
            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(prev => !prev)}
                className="flex items-center gap-1.5 p-1 sm:px-2 sm:py-1 rounded-xl hover:bg-muted border border-transparent hover:border-border transition-colors"
                title="Talaba Profili & Sozlamalar"
              >
                <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs shadow-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground hidden sm:inline" />
              </button>

              {profileMenuOpen && (
                <div 
                  className="absolute right-0 mt-2 w-72 bg-card border border-border rounded-2xl shadow-xl p-2.5 z-50 text-xs animate-in fade-in duration-150 space-y-2"
                  onMouseLeave={() => setProfileMenuOpen(false)}
                >
                  <div className="p-3 rounded-xl bg-muted/40 border border-border space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-foreground truncate">{user.name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold">
                        Lvl {user.level || 1}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground font-mono truncate">{user.email}</p>

                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-muted-foreground">Kunlik Maqsad:</span>
                        <span className="font-bold text-foreground">
                          {dailyGoal.completedMinutesToday}/{dailyGoal.targetMinutes} m ({goalPercent}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                          style={{ width: `${goalPercent}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground pt-0.5">
                        <span>To'plangan XP:</span>
                        <span className="font-bold text-primary">{(user.totalXp || progress.xp).toLocaleString()} XP</span>
                      </div>
                    </div>
                  </div>

                  {/* Navigation Links */}
                  <div className="py-1 space-y-0.5">
                    {(isAdmin || user.role === 'admin') && (
                      <Link
                        to="/admin"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-amber-500 hover:bg-amber-500/10 font-bold transition-colors"
                      >
                        <ShieldAlert className="w-4 h-4" />
                        <span>Super Admin Paneli</span>
                      </Link>
                    )}

                    <Link
                      to="/my-learning"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                      <BookOpenCheck className="w-4 h-4 text-primary" />
                      <span>Mening Ta'limim ({progress.completedLessons.length} dars)</span>
                    </Link>

                    <Link
                      to="/portfolio"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                      <FolderGit2 className="w-4 h-4 text-cyan-500" />
                      <span>Mening Loyihalarim ({progress.savedProjects.length})</span>
                    </Link>

                    <Link
                      to="/progress"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                      <Award className="w-4 h-4 text-amber-500" />
                      <span>Progress & Yutuqlar</span>
                    </Link>

                    <button
                      onClick={handleExportBackup}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-left"
                    >
                      <Download className="w-4 h-4 text-emerald-500" />
                      <span>Zaxira Nusxani Yuklash (.json)</span>
                    </button>

                    <Link
                      to="/settings"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                      <Settings className="w-4 h-4 text-muted-foreground" />
                      <span>Tizim Sozlamalari</span>
                    </Link>
                  </div>

                  {/* Sign Out Button */}
                  <div className="pt-1 border-t border-border">
                    <button
                      onClick={async () => {
                        await signOut();
                        setProfileMenuOpen(false);
                        showToast('Tizimdan muvaffaqiyatli chiqildi', 'info');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-colors text-left text-xs font-semibold"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Tizimdan chiqish</span>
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
