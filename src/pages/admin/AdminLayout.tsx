// ============================================================================
// MYTECH ACADEMY — SUPER ADMIN PANEL LAYOUT
// Responsive Sidebar, Header, Breadcrumbs & Real-time Database Health Banner
// ============================================================================

import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Brain,
  Cpu,
  Activity,
  BookOpen,
  FolderGit2,
  HeartPulse,
  Settings,
  ShieldCheck,
  Sparkles,
  Layers,
  Sun,
  Moon,
  LogOut,
  Menu,
  X,
  ExternalLink,
  AlertTriangle,
  Copy,
  Check,
  ArrowLeft,
  MessageSquare,
  Volume2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { AdminService } from '../../services/adminService';

export const AdminLayout: React.FC = () => {
  const { user, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [schemaReady, setSchemaReady] = useState<boolean>(true);
  const [sqlCopied, setSqlCopied] = useState(false);

  useEffect(() => {
    // Check if schema is created in Supabase
    AdminService.checkSystemHealth().then((health) => {
      setSchemaReady(health.databaseSchemaReady);
    });
  }, []);

  const navItems = [
    { to: '/admin', label: '1. Overview', icon: LayoutDashboard, exact: true },
    { to: '/admin/users', label: '2. Users Management', icon: Users },
    { to: '/admin/ai-management', label: '3. AI 5-Tier Management', icon: Cpu },
    { to: '/admin/ai-showcase', label: '4. AI Models Gallery', icon: Sparkles },
    { to: '/admin/ai-analytics', label: '5. AI Analytics', icon: Brain },
    { to: '/admin/ai-models', label: '6. AI Models Catalog', icon: Layers },
    { to: '/admin/user-activity', label: '7. User Activity', icon: Activity },
    { to: '/admin/courses', label: '8. Courses & Lessons', icon: BookOpen },
    { to: '/admin/projects', label: '9. Projects Monitor', icon: FolderGit2 },
    { to: '/admin/system-health', label: '10. System Health', icon: HeartPulse },
    { to: '/admin/settings', label: '11. Settings & Audit', icon: Settings },
    { to: '/admin/mylang-feedback', label: '12. MYLANG Taklif va Xabarlar', icon: MessageSquare },
    { to: '/admin/voice', label: '13. Ovoz & Akustika (Voice)', icon: Volume2 },
  ];

  const handleCopySqlInstruction = () => {
    navigator.clipboard.writeText('supabase/migrations/001_initial_schema.sql');
    setSqlCopied(true);
    setTimeout(() => setSqlCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col antialiased">
      
      {/* Schema Warning Banner if tables not yet created in Supabase */}
      {!schemaReady && (
        <div className="bg-amber-500/10 border-b border-amber-500/30 px-4 py-2.5 text-xs text-amber-500 flex flex-wrap items-center justify-between gap-2 z-50">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              <strong>Eslatma:</strong> Supabase bazasida jadvallar hali yaratilmagan (yoki Schema Cache da yo'q). 
              Iltimos, <code className="font-mono bg-amber-500/20 px-1 py-0.5 rounded">001_initial_schema.sql</code> faylini Supabase SQL Editorga kiritib bajaring.
            </span>
          </div>
          <button
            onClick={handleCopySqlInstruction}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500 text-slate-950 font-bold hover:opacity-90 transition text-[11px]"
          >
            {sqlCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{sqlCopied ? 'Nusxa olindi!' : 'SQL fayl yo\'li'}</span>
          </button>
        </div>
      )}

      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-64 flex-col border-r border-border bg-card select-none">
          {/* Logo & Super Admin Badge */}
          <div className="h-16 border-b border-border px-5 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-black text-sm shadow-sm group-hover:scale-105 transition-transform">
                M
              </div>
              <div>
                <span className="font-extrabold text-sm tracking-tight text-foreground">
                  MYTECH <span className="text-primary">ADMIN</span>
                </span>
                <span className="block text-[9px] font-mono text-muted-foreground uppercase tracking-widest">
                  Control Center
                </span>
              </div>
            </Link>
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-mono font-bold">
              v2.0
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1">
            <p className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">
              Boshqaruv Bo'limlari
            </p>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.exact}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>

          {/* Admin User Footer Bar */}
          <div className="p-3 border-t border-border bg-muted/30">
            <div className="flex items-center justify-between mb-2 px-1">
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="w-7 h-7 rounded-lg bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-foreground truncate">{user.name}</p>
                  <p className="text-[10px] text-muted-foreground font-mono truncate">{user.email}</p>
                </div>
              </div>
              <button
                onClick={signOut}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-muted transition"
                title="Tizimdan chiqish"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
            <Link
              to="/"
              className="w-full py-1.5 rounded-lg bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground text-[11px] font-medium flex items-center justify-center gap-1.5 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>O'quv platformasiga qaytish</span>
            </Link>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div 
              className="w-64 h-full bg-card border-r border-border p-4 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-black text-sm text-foreground">MYTECH ADMIN</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.exact}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold ${
                          isActive
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top Admin Header Bar */}
          <header className="h-16 border-b border-border bg-card/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                <h1 className="font-bold text-sm text-foreground">
                  Super Admin Boshqaruv Paneli
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground border border-border transition"
                title="Mavzuni almashtirish"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* View Main Site */}
              <Link
                to="/"
                target="_blank"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition"
                title="Saytni yangi tabda ochish"
              >
                <span>Platforma</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
              </Link>
            </div>
          </header>

          {/* Page View Body */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-background">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
