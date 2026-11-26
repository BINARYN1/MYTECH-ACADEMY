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

  // Global Ctrl+K / Cmd+K listener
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
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 bg-amber-500 text-slate-950 px-4 py-1.5 rounded-full font-mono text-xs font-bold shadow-md flex items-center gap-2 animate-bounce">
          <EyeOff className="w-3.5 h-3.5" />
          <span>Fokus Rejimi Faol (Chiqish uchun [Escape] yoki bosing)</span>
          <button
            onClick={toggleFocusMode}
            className="ml-1 p-0.5 rounded-full bg-black/10 hover:bg-black/20 text-slate-950 transition-colors"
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
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ease-in-out ${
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

        {/* Global Futuristic Universe Footer */}
        {!focusMode && (
          <footer className="border-t border-[#253148] bg-[#0E1420]/60 py-4 px-4 sm:px-6 text-xs text-[#9AA8BD]">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8AB4FF]" />
                <span className="font-bold text-[#F3F6FC] tracking-wider font-mono text-[11px]">MYTECH UNIVERSE</span>
                <span className="text-[#9AA8BD] text-[11px]">— Futuristic Learning Ecosystem</span>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#9AA8BD]">
                <span>13 Technology Tracks</span>
                <span>•</span>
                <span>WebGL 3D Core</span>
                <span>•</span>
                <span className="text-[#8AB4FF]">v3.0 Universe</span>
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
