// ============================================================================
// MYTECH ACADEMY — 404 NOT FOUND PAGE
// Responsive, accessible, and user-friendly error landing with quick navigation
// ============================================================================

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Home, 
  ArrowLeft, 
  Search, 
  BookOpen, 
  Compass, 
  Terminal,
  HelpCircle
} from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 sm:p-6 antialiased">
      <div className="max-w-xl w-full text-center space-y-6">
        {/* Visual 404 Badge */}
        <div className="relative inline-block">
          <div className="text-8xl sm:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-600 tracking-tighter select-none font-mono">
            404
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-destructive/10 border border-destructive/20 text-destructive text-xs font-semibold whitespace-nowrap">
            Sahifa topilmadi
          </div>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Fazoda adashib qoldingizmi?
          </h1>
          <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            Siz qidirayotgan sahifa ko'chirilgan, o'chirilgan yoki manzili noto'g'ri kiritilgan bo'lishi mumkin.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Orqaga qaytish</span>
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold shadow-md transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Bosh sahifa</span>
          </Link>

          <Link
            to="/courses"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-card hover:bg-muted text-foreground text-xs font-semibold border border-border transition-all"
          >
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span>Kurslar</span>
          </Link>
        </div>

        {/* Helpful links grid */}
        <div className="pt-6 border-t border-border/60">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Foydali yo'nalishlar
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-left">
            <Link
              to="/tracks"
              className="p-3 rounded-xl bg-card border border-border hover:border-primary/50 transition-all flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="font-medium text-foreground truncate">Yo'nalishlar</span>
            </Link>
            <Link
              to="/playground"
              className="p-3 rounded-xl bg-card border border-border hover:border-primary/50 transition-all flex items-center gap-2"
            >
              <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-medium text-foreground truncate">Laboratoriya</span>
            </Link>
            <Link
              to="/mentor"
              className="p-3 rounded-xl bg-card border border-border hover:border-primary/50 transition-all flex items-center gap-2 col-span-2 sm:col-span-1"
            >
              <HelpCircle className="w-4 h-4 text-purple-400 shrink-0" />
              <span className="font-medium text-foreground truncate">AI Ustoz</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
