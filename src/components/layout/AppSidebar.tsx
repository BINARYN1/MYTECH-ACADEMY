import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpenCheck, 
  GraduationCap, 
  Compass, 
  Code2, 
  FolderGit2, 
  Bot, 
  TrendingUp, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  X,
  Flame,
  Award,
  Globe,
  GitBranch,
  Box,
  Brain,
  Swords,
  Trophy,
  Terminal,
  Eye
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { useAuth } from '../../context/AuthContext';
import { AITierService } from '../../services/aiTierService';

interface AppSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenAIModal: () => void;
}

interface NavItem {
  to: string;
  label: string;
  icon: any;
  exact?: boolean;
  badge?: string;
  count?: number;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export const AppSidebar: React.FC<AppSidebarProps> = ({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onOpenAIModal
}) => {
  const { progress } = useProgress();
  const { user } = useAuth();
  const userTier = AITierService.normalizeTier(user.selectedAiModel);

  const navGroups: NavGroup[] = [
    {
      title: 'O\'quv Markazi',
      items: [
        { to: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true },
        { to: '/courses', label: 'Barcha Kurslar', icon: BookOpenCheck },
        { to: '/tracks', label: 'Yo\'nalishlar', icon: Compass, badge: '12 ta' },
        { to: '/mentor', label: 'AI Mentor (5 Rejim)', icon: Brain, badge: 'AI' },
        { to: '/mylang', label: 'MYLANG Tillar', icon: Globe, badge: '8 Til' },
      ]
    },
    {
      title: 'AI & 3D Texnologiyalar',
      items: [
        { to: '/ai-assistant', label: '3D AI Hamroh', icon: Bot, badge: `${userTier} AI` },
        { to: '/lab', label: '3D Laboratoriya', icon: Sparkles, badge: '3D' },
        { to: '/my-room', label: 'Shaxsiy 3D Xona', icon: Box, badge: 'RPG' },
        { to: '/character-evolution', label: 'Qahramon Evolyutsiyasi', icon: Sparkles, badge: 'Gear' },
      ]
    },
    {
      title: 'Amaliyot & Rivojlanish',
      items: [
        { to: '/project-lab', label: 'Loyiha Laboratoriyasi', icon: FolderGit2, badge: 'Studio' },
        { to: '/boss-battle', label: '3D Boss Arenasi', icon: Swords, badge: '8 Boss' },
        { to: '/arena', label: 'Dasturlash Arenasi', icon: Swords, badge: 'Arena' },
        { to: '/virtual-lab', label: 'Virtual IT Lab', icon: Terminal, badge: '7 Lab' },
        { to: '/code-visualizer', label: 'Kod Vizualizatori', icon: Eye, badge: 'Visual' },
        { to: '/workspace', label: 'Shaxsiy Ish Joyi', icon: Box, badge: 'Hub' },
        { to: '/achievements', label: 'Yutuqlar Kolleksiyasi', icon: Trophy, badge: 'Badges' },
        { to: '/quests', label: 'Missiyalar', icon: Award, badge: 'XP' },
        { to: '/skill-tree', label: 'Bilimlar Daraxti', icon: GitBranch, badge: 'Tree' },
        { to: '/portfolio', label: 'Loyihalar', icon: FolderGit2, count: progress.savedProjects.length },
      ]
    },
    {
      title: 'Tizim',
      items: [
        { to: '/progress', label: 'Mening Progressim', icon: TrendingUp },
        { to: '/intelligence-stats', label: 'Intellekt Radar', icon: TrendingUp, badge: 'IQ' },
        { to: '/settings', label: 'Sozlamalar', icon: Settings },
      ]
    }
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-card text-card-foreground select-none">
      {/* Brand Header */}
      <div className={`h-16 flex items-center border-b border-border px-4 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        <NavLink 
          to="/" 
          onClick={onCloseMobile}
          className="flex items-center gap-3 group overflow-hidden"
        >
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-black text-lg shadow-sm shrink-0">
            M
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="font-extrabold text-sm tracking-wider text-foreground truncate flex items-center gap-1">
                MYTECH <span className="text-primary font-bold">ACADEMY</span>
              </span>
              <span className="text-[10px] text-muted-foreground font-mono truncate">
                Shaxsiy Universitet
              </span>
            </div>
          )}
        </NavLink>

        {/* Mobile close button */}
        <button
          onClick={onCloseMobile}
          className="md:hidden p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {navGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="space-y-1">
            {!collapsed && (
              <div className="px-3 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase font-mono mb-1.5">
                {group.title}
              </div>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.exact}
                  onClick={onCloseMobile}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all group relative ${
                      isActive
                        ? 'bg-primary/10 text-primary font-semibold border border-primary/20 shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                    } ${collapsed ? 'justify-center px-2' : ''}`
                  }
                >
                  <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110`} />
                  {!collapsed && (
                    <span className="flex-1 truncate">{item.label}</span>
                  )}
                  {!collapsed && item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-primary/10 text-primary border border-primary/20">
                      {item.badge}
                    </span>
                  )}
                  {!collapsed && item.count !== undefined && item.count > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-muted text-muted-foreground">
                      {item.count}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}

        {/* AI Assistant Dedicated Trigger Button */}
        <div className="pt-2">
          {!collapsed && (
            <div className="px-3 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase font-mono mb-1.5">
              Aqlli Ustoz
            </div>
          )}
          <button
            onClick={() => {
              onCloseMobile();
              onOpenAIModal();
            }}
            title={collapsed ? 'AI yordamchi' : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-primary-foreground bg-primary hover:bg-primary/90 shadow-sm transition-all active:scale-95 ${
              collapsed ? 'justify-center px-2' : ''
            }`}
          >
            <Bot className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="flex-1 text-left truncate">AI yordamchi</span>}
            {!collapsed && (
              <span className="text-[10px] px-1 py-0.2 bg-white/20 text-white rounded font-mono">
                GPT
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Sidebar Footer with Mini Stats & Collapse Toggle */}
      <div className="p-3 border-t border-border bg-muted/20 space-y-2">
        {!collapsed && (
          <div className="p-2.5 rounded-xl bg-muted/60 border border-border/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-500 flex items-center justify-center font-bold">
                <Flame className="w-4 h-4 fill-current" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-foreground">{progress.dailyStreak} kun</span>
                <span className="text-[10px] text-muted-foreground font-mono">Streak</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-500 flex items-center justify-center font-bold">
                <Award className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-right">
                <span className="text-xs font-bold text-foreground">{progress.xp}</span>
                <span className="text-[10px] text-muted-foreground font-mono">XP</span>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Collapse / Expand Button */}
        <button
          onClick={onToggleCollapse}
          className={`hidden md:flex items-center gap-2 w-full p-2 rounded-xl text-xs text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
          title={collapsed ? 'Sidebar-ni kengaytirish' : 'Sidebar-ni yig\'ish'}
        >
          {!collapsed && <span className="text-[11px] font-mono">Yig'ish</span>}
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside
        className={`hidden md:flex flex-col fixed top-0 left-0 bottom-0 z-30 border-r border-border transition-all duration-300 ease-in-out ${
          collapsed ? 'w-[68px]' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Slide-over Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden animate-in fade-in duration-200"
          onClick={onCloseMobile}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-card border-r border-border md:hidden transform transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
};
