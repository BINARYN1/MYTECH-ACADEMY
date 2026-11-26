import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpenCheck, 
  Compass, 
  GraduationCap,
  PlayCircle,
  Bot, 
  Brain, 
  Sparkles, 
  Box, 
  Layers,
  Code2, 
  FolderGit2, 
  Terminal, 
  Swords, 
  Eye, 
  Briefcase, 
  TrendingUp,
  GitBranch, 
  Trophy, 
  Award, 
  Globe, 
  Radar, 
  Settings, 
  ChevronDown, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  Flame, 
  ShieldAlert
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
  icon: React.ComponentType<{ className?: string }>;
  exact?: boolean;
  badge?: string;
  badgeColor?: 'primary' | 'ai' | 'success';
  count?: number;
}

interface NavGroup {
  id: string;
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
  const location = useLocation();
  const { progress } = useProgress();
  const { user, isAdmin } = useAuth();
  const userTier = AITierService.normalizeTier(user?.selectedAiModel);

  // Collapsible groups state (remember in localStorage)
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('mytech_nav_collapsed_groups_v3');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleGroup = (groupId: string) => {
    setCollapsedGroups(prev => {
      const updated = { ...prev, [groupId]: !prev[groupId] };
      localStorage.setItem('mytech_nav_collapsed_groups_v3', JSON.stringify(updated));
      return updated;
    });
  };

  // 4 Primary Universe Groups per specification, plus Universe Labs to maintain all routes
  const navGroups: NavGroup[] = [
    {
      id: 'learning',
      title: 'LEARNING',
      items: [
        { to: '/world', label: '3D World Map', icon: Globe, badge: '3D', badgeColor: 'primary' },
        { to: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true },
        { to: '/courses', label: 'Courses', icon: BookOpenCheck },
        { to: '/my-learning', label: 'My Learning', icon: GraduationCap, count: progress.completedLessons.length },
        { to: '/tracks', label: 'Tracks', icon: Compass, badge: '13', badgeColor: 'primary' },
        { to: '/robotics', label: 'Robotics Academy', icon: Bot, badge: '10 Labs', badgeColor: 'primary' }
      ]
    },
    {
      id: 'ai-universe',
      title: 'AI UNIVERSE',
      items: [
        { to: '/mentor', label: 'AI Mentor', icon: Brain, badge: '5 Modes', badgeColor: 'ai' },
        { to: '/ai-coach', label: 'AI Coach', icon: Sparkles, badge: 'RPG', badgeColor: 'ai' },
        { to: '/companions', label: 'AI Companions', icon: Bot, badge: userTier, badgeColor: 'ai' },
        { to: '/ai-assistant', label: 'MYTECH Brain', icon: Radar, badge: 'Voice', badgeColor: 'ai' }
      ]
    },
    {
      id: 'create',
      title: 'CREATE',
      items: [
        { to: '/playground', label: 'Playground', icon: Code2, badge: 'IDE' },
        { to: '/arena', label: 'Code Arena', icon: Swords },
        { to: '/project-lab', label: 'Project Lab', icon: FolderGit2, badge: 'Studio' },
        { to: '/portfolio', label: 'Portfolio', icon: Briefcase, count: progress.savedProjects.length },
        { to: '/lab', label: '3D Lab', icon: Box, badge: 'WebGL', badgeColor: 'primary' }
      ]
    },
    {
      id: 'growth',
      title: 'GROWTH',
      items: [
        { to: '/progress', label: 'Progress', icon: TrendingUp },
        { to: '/skill-tree', label: 'Skill Tree', icon: GitBranch },
        { to: '/achievements', label: 'Achievements', icon: Trophy },
        { to: '/quests', label: 'Quests', icon: Award, badge: 'XP', badgeColor: 'success' },
        { to: '/career-roadmap', label: 'Career Roadmap', icon: Compass, badge: 'New', badgeColor: 'primary' }
      ]
    },
    {
      id: 'labs',
      title: 'UNIVERSE LABS',
      items: [
        { to: '/my-room', label: 'Personal 3D Room', icon: Layers },
        { to: '/character-evolution', label: 'Character Evolution', icon: Sparkles },
        { to: '/boss-battle', label: 'Boss Battles', icon: Swords, badge: 'Combat' },
        { to: '/virtual-lab', label: 'Virtual IT Lab', icon: Terminal, badge: 'OS' },
        { to: '/code-visualizer', label: 'Code Visualizer', icon: Eye },
        { to: '/workspace', label: 'Personal Workspace', icon: Box },
        { to: '/mylang', label: 'MYLANG', icon: Globe, badge: '8 Lang' },
        { to: '/intelligence-stats', label: 'Intelligence Radar', icon: Radar }
      ]
    }
  ];

  // Auto-expand group if current route is within it
  useEffect(() => {
    const currentPath = location.pathname;
    navGroups.forEach(group => {
      const hasActive = group.items.some(item => 
        item.exact ? currentPath === item.to : currentPath.startsWith(item.to)
      );
      if (hasActive && collapsedGroups[group.id]) {
        setCollapsedGroups(prev => {
          const next = { ...prev, [group.id]: false };
          localStorage.setItem('mytech_nav_collapsed_groups_v3', JSON.stringify(next));
          return next;
        });
      }
    });
  }, [location.pathname]);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0E1420] text-[#F3F6FC] select-none border-r border-[#253148]">
      {/* Brand Header */}
      <div className={`h-16 flex items-center border-b border-[#253148] px-4 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        <NavLink 
          to="/" 
          onClick={onCloseMobile}
          className="flex items-center gap-3 group overflow-hidden"
          title="MYTECH — Futuristic Learning Universe"
        >
          <div className="w-8 h-8 rounded-lg bg-[#8AB4FF]/10 text-[#8AB4FF] border border-[#8AB4FF]/30 flex items-center justify-center font-bold text-sm tracking-wider shrink-0 transition-colors group-hover:bg-[#8AB4FF]/20">
            M
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="font-extrabold text-xs tracking-wider text-[#F3F6FC] truncate flex items-center gap-1.5">
                MYTECH <span className="text-[#8AB4FF] text-[10px] font-mono font-normal">UNIVERSE</span>
              </span>
              <span className="text-[9px] text-[#9AA8BD] tracking-wider uppercase font-mono truncate">
                Futuristic Learning
              </span>
            </div>
          )}
        </NavLink>

        {/* Mobile Close Button */}
        <button
          onClick={onCloseMobile}
          className="md:hidden p-1.5 rounded-lg text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] transition-colors"
          aria-label="Close Sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto py-3 px-2.5 space-y-4">
        {/* Admin Portal Shortcut if Admin */}
        {(isAdmin || user?.role === 'admin') && !collapsed && (
          <div className="px-1">
            <NavLink
              to="/admin"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/25 hover:bg-amber-500/20 transition-colors"
            >
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span className="flex-1 truncate">Admin Control Hub</span>
              <span className="text-[10px] font-mono px-1 rounded bg-amber-500/20">ROOT</span>
            </NavLink>
          </div>
        )}

        {navGroups.map((group) => {
          const isGroupCollapsed = !collapsed && collapsedGroups[group.id];
          return (
            <div key={group.id} className="space-y-0.5">
              {!collapsed && (
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  className="w-full flex items-center justify-between px-2.5 py-1 text-[10px] font-mono font-semibold tracking-wider text-[#9AA8BD] hover:text-[#F3F6FC] transition-colors group"
                >
                  <span className="uppercase">{group.title}</span>
                  <ChevronDown
                    className={`w-3 h-3 text-[#9AA8BD] transition-transform duration-200 ${
                      isGroupCollapsed ? '-rotate-90' : 'rotate-0'
                    }`}
                  />
                </button>
              )}

              {(!isGroupCollapsed || collapsed) && (
                <div className="space-y-0.5 pt-0.5">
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
                          `flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors relative ${
                            isActive
                              ? 'bg-[#8AB4FF]/10 text-[#8AB4FF] font-semibold border border-[#8AB4FF]/25'
                              : 'text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C]'
                          } ${collapsed ? 'justify-center px-2' : ''}`
                        }
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        {!collapsed && (
                          <span className="flex-1 truncate">{item.label}</span>
                        )}
                        {!collapsed && item.badge && (
                          <span className={`px-1.5 py-0.2 text-[9px] font-mono rounded border ${
                            item.badgeColor === 'ai'
                              ? 'bg-[#B9A2FF]/10 text-[#B9A2FF] border-[#B9A2FF]/20'
                              : item.badgeColor === 'success'
                              ? 'bg-[#C7F36B]/10 text-[#C7F36B] border-[#C7F36B]/20'
                              : 'bg-[#151E2C] text-[#9AA8BD] border-[#253148]'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                        {!collapsed && item.count !== undefined && item.count > 0 && (
                          <span className="px-1.5 py-0.2 text-[9px] font-mono rounded bg-[#151E2C] text-[#9AA8BD] border border-[#253148]">
                            {item.count}
                          </span>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* AI Quick Mentor Launcher */}
        <div className="pt-2 px-0.5">
          <button
            onClick={() => {
              onCloseMobile();
              onOpenAIModal();
            }}
            title={collapsed ? 'AI Quick Mentor' : undefined}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#080B12] bg-[#B9A2FF] hover:bg-[#B9A2FF]/90 transition-all ${
              collapsed ? 'justify-center px-2' : ''
            }`}
          >
            <Brain className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="flex-1 text-left truncate">Ask AI Mentor</span>}
            {!collapsed && (
              <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-black/20 text-[#080B12]">
                GPT
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Sidebar Footer with Real Streak, XP & Settings Link */}
      <div className="p-3 border-t border-[#253148] bg-[#0E1420] space-y-2">
        {!collapsed && (
          <div className="p-2.5 rounded-lg bg-[#111A29] border border-[#253148] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
                <Flame className="w-3.5 h-3.5 fill-current" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-[#F3F6FC]">{progress.dailyStreak} d</span>
                <span className="text-[9px] text-[#9AA8BD] font-mono leading-none">Streak</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex flex-col text-right">
                <span className="text-xs font-semibold text-[#C7F36B]">{progress.xp}</span>
                <span className="text-[9px] text-[#9AA8BD] font-mono leading-none">XP</span>
              </div>
            </div>
          </div>
        )}

        {/* Settings Shortcut */}
        <NavLink
          to="/settings"
          onClick={onCloseMobile}
          title={collapsed ? 'Settings' : undefined}
          className={({ isActive }) =>
            `flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
              isActive
                ? 'bg-[#8AB4FF]/10 text-[#8AB4FF] font-semibold border border-[#8AB4FF]/25'
                : 'text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C]'
            } ${collapsed ? 'justify-center px-2' : ''}`
          }
        >
          <Settings className="w-4 h-4 shrink-0" />
          {!collapsed && <span className="flex-1 truncate">Platform Settings</span>}
        </NavLink>

        {/* Desktop Collapse / Expand Toggle */}
        <button
          onClick={onToggleCollapse}
          className={`hidden md:flex items-center gap-2 w-full p-1.5 rounded-lg text-xs text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] transition-colors ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {!collapsed && <span className="text-[10px] font-mono text-[#9AA8BD]">Collapse Panel</span>}
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside
        className={`hidden md:flex flex-col fixed top-0 left-0 bottom-0 z-30 transition-all duration-200 ease-in-out ${
          collapsed ? 'w-[68px]' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Slide-over Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 md:hidden animate-in fade-in duration-150"
          onClick={onCloseMobile}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 md:hidden transform transition-transform duration-200 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
};
