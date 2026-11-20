import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { AppSidebar } from './AppSidebar';
import { AppHeader } from './AppHeader';
import { GlobalSearchModal } from './GlobalSearchModal';
import { AIAssistantModal } from '../ai/AIAssistantModal';
import { useComfortLearning } from '../../context/ComfortLearningContext';
import { ReadingPointerGuide } from '../comfort/ReadingPointerGuide';
import { EyeOff, X } from 'lucide-react';

export const AppLayout: React.FC = () => {
  const { focusMode, toggleFocusMode } = useComfortLearning();
  const [collapsed, setCollapsed] = useState(() => {
    return localStorage.getItem('mytech_sidebar_collapsed') === 'true';
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('mytech_sidebar_collapsed', String(collapsed));
  }, [collapsed]);

  // Global Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex relative">
      {/* Global Reading Pointer Guide */}
      <ReadingPointerGuide />

      {/* Focus Mode Exit Floating Banner */}
      {focusMode && (
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 bg-amber-500 text-black px-4 py-1.5 rounded-full font-mono text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <EyeOff className="w-3.5 h-3.5" />
          <span>Fokus Rejimi Faol (Chiqish uchun [Escape] yoki bosing)</span>
          <button
            onClick={toggleFocusMode}
            className="ml-1 p-0.5 rounded-full bg-black/20 hover:bg-black/30 text-black transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Collapsible Sidebar (Hidden in Focus Mode) */}
      {!focusMode && (
        <AppSidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(prev => !prev)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          onOpenAIModal={() => setAiModalOpen(true)}
        />
      )}

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${
          focusMode ? 'ml-0' : collapsed ? 'md:ml-[68px]' : 'md:ml-64'
        }`}
      >
        {/* Compact App Header when in Focus Mode */}
        {!focusMode ? (
          <AppHeader
            collapsed={collapsed}
            onToggleSidebar={() => setCollapsed(prev => !prev)}
            onOpenMobileSidebar={() => setMobileOpen(true)}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenAIModal={() => setAiModalOpen(true)}
          />
        ) : (
          <div className="h-4" />
        )}

        {/* Page Content */}
        <main className={`flex-1 w-full mx-auto p-4 sm:p-6 lg:p-8 transition-all ${
          focusMode ? 'max-w-5xl' : 'max-w-7xl'
        }`}>
          <Outlet />
        </main>

        {/* Global Footer (Hidden in Focus Mode for zero distractions) */}
        {!focusMode && (
          <footer className="border-t border-border bg-card/40 py-6 px-4 sm:px-6 text-xs text-muted-foreground">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-foreground font-semibold">MYTECH ACADEMY</span>
                <span>— Shaxsiy Texnologiya Universiteti (100% Bepul)</span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="text-cyan-500">WebGL 3D Faol</span>
                <span>•</span>
                <span>Offline / LocalStorage</span>
                <span>•</span>
                <span>v2.0 Shadcn Edition</span>
              </div>
            </div>
          </footer>
        )}
      </div>

      {/* Global Modals */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <AIAssistantModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
      />
    </div>
  );
};
