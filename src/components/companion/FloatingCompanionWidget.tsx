// ==========================================
// MYTECH ACADEMY — FLOATING COMPANION WIDGET
// Real-time 3D AI Assistant Widget (R3F Procedural Mini-Model)
// ==========================================

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  MessageSquare,
  Sparkles,
  Bot,
  ChevronDown,
  Volume2,
  VolumeX,
  ExternalLink,
  ShieldCheck,
  X,
  Maximize2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCompanion } from '../../context/CompanionContext';
import { useTheme } from '../../context/ThemeContext';
import { AITierService } from '../../services/aiTierService';
import { AI_TIERS_ROSTER, AI_TIER_ORDER } from '../../data/aiTierData';
import { AITierLevel } from '../../types/aiTier';
import { AITierCanvas } from '../3d/ai-levels/AITierCanvas';
import { CompanionVoiceDialog } from './CompanionVoiceDialog';

export const FloatingCompanionWidget: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const { performanceMode } = useTheme();
  const isEco = performanceMode === 'eco';
  const {
    isSpeaking,
    floatingWidgetOpen,
    setFloatingWidgetOpen
  } = useCompanion();

  // Admin can cycle & preview all 5 tiers on floating companion; regular users strictly locked to assigned tier
  const [adminPreviewTier, setAdminPreviewTier] = useState<AITierLevel | null>(null);

  const activeTierLevel: AITierLevel = (isAdmin && adminPreviewTier)
    ? adminPreviewTier
    : AITierService.normalizeTier(user.selectedAiModel);

  const tierDef = AI_TIERS_ROSTER[activeTierLevel] || AI_TIERS_ROSTER.Basic;

  const [voiceDialogOpen, setVoiceDialogOpen] = useState(false);
  const [minimized, setMinimized] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);

  const location = useLocation();
  const isIDEPage = location.pathname.includes('playground');

  // Auto-minimize on IDE page to avoid covering code editor
  useEffect(() => {
    if (isIDEPage) {
      setMinimized(true);
    }
  }, [isIDEPage]);

  // Admin 1-click cycle tier handler
  const handleAdminCycleTier = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAdmin) return;
    const currentIndex = AI_TIER_ORDER.indexOf(activeTierLevel);
    const nextTier = AI_TIER_ORDER[(currentIndex + 1) % AI_TIER_ORDER.length];
    setAdminPreviewTier(nextTier);
  };

  // If globally disabled or minimized
  if (!floatingWidgetOpen || minimized) {
    return (
      <div className={`fixed ${isIDEPage ? 'bottom-2 right-2 sm:bottom-3 sm:right-3' : 'bottom-4 right-4 sm:bottom-6 sm:right-6'} z-30`}>
        <button
          onClick={() => {
            setFloatingWidgetOpen(true);
            setMinimized(false);
          }}
          className="p-2 sm:p-2.5 rounded-full bg-card hover:bg-card/90 border border-border shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group"
          title={`AI Hamroh (${tierDef.characterName}) ochish`}
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-primary-foreground bg-primary shrink-0 text-xs font-bold"
          >
            <Bot className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-semibold text-foreground pr-1 hidden group-hover:inline">
            {tierDef.characterName}
          </span>
          <span
            onClick={isAdmin ? handleAdminCycleTier : undefined}
            className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-semibold uppercase hidden group-hover:inline bg-muted text-muted-foreground border border-border ${
              isAdmin ? 'cursor-pointer hover:bg-primary/20 hover:text-primary' : ''
            }`}
            title={isAdmin ? "Admin: Darajani almashtirish (1-click)" : undefined}
          >
            {activeTierLevel}
          </span>
        </button>
      </div>
    );
  }

  return (
    <>
      <div className={`fixed ${isIDEPage ? 'bottom-2 right-2 sm:bottom-3 sm:right-3' : 'bottom-4 right-4 sm:bottom-6 sm:right-6'} z-30 flex flex-col items-end select-none pointer-events-auto`}>
        
        {/* Floating Capsule Bar (Linear minimalist styling, no gradients, no neon glow) */}
        <div className="relative flex items-center gap-3 p-1.5 pr-3 sm:pr-4 rounded-full bg-card border border-border shadow-lg transition-all duration-200">
          {/* Avatar Container: 2D in Eco Mode, WebGL in High Mode */}
          <button
            onClick={() => navigate('/ai-assistant')}
            className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-border transition group shrink-0 bg-muted/60 flex items-center justify-center cursor-pointer hover:border-primary/50"
            title="3D AI Studiyasiga o'tish (/ai-assistant)"
          >
            {!isEco ? (
              <div className="w-full h-full pointer-events-none scale-110">
                <AITierCanvas
                  tier={activeTierLevel}
                  state={isSpeaking ? 'speaking' : 'idle'}
                  autoRotate={true}
                  enableControls={false}
                  scale={0.7}
                  showPedestal={false}
                  dpr={1}
                  heightClassName="w-full h-full"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-primary">
                <Bot className="w-5 h-5" />
                <span className="text-[8px] font-mono font-bold leading-none mt-0.5">ECO</span>
              </div>
            )}

            {/* Speaking / Live Pulse Indicator */}
            <span
              className={`absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full border-2 border-card ${
                isSpeaking ? 'bg-emerald-500' : 'bg-primary'
              }`}
            />
          </button>

          {/* Info & Title */}
          <div
            onClick={() => navigate('/ai-assistant')}
            className="cursor-pointer text-left min-w-0"
          >
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-bold text-foreground tracking-wide truncate max-w-[120px] sm:max-w-[150px]">
                {tierDef.characterName}
              </span>
              <button
                onClick={isAdmin ? handleAdminCycleTier : undefined}
                className={`text-[9px] sm:text-[10px] px-1.5 py-0.2 rounded-md font-mono font-bold uppercase border border-primary/20 bg-primary/10 text-primary shrink-0 transition-transform ${
                  isAdmin ? 'hover:scale-105 active:scale-95 cursor-pointer ring-1 ring-primary/40' : ''
                }`}
                title={isAdmin ? "Admin: AI darajasini almashtirish (1-click)" : undefined}
              >
                {activeTierLevel}
              </button>
            </div>
            <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate max-w-[120px] sm:max-w-[150px]">
              {tierDef.titleUz}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1 border-l border-border pl-2">
            {/* Quick Voice / Chat Dialog */}
            <button
              onClick={() => setVoiceDialogOpen(true)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-muted transition"
              title="Ovozli / Matnli Maslahat"
            >
              <MessageSquare className="w-4 h-4" />
            </button>

            {/* Open Full AI Studio */}
            <button
              onClick={() => navigate('/ai-assistant')}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-muted transition"
              title="Katta 3D AI Markaziga o'tish"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* Minimize */}
            <button
              onClick={() => setMinimized(true)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition"
              title="Kichraytirish"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Voice / Quick Chat Dialog Modal */}
      <CompanionVoiceDialog
        isOpen={voiceDialogOpen}
        onClose={() => setVoiceDialogOpen(false)}
      />
    </>
  );
};
