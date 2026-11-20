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
import { AITierService } from '../../services/aiTierService';
import { AI_TIERS_ROSTER, AI_TIER_ORDER } from '../../data/aiTierData';
import { AITierLevel } from '../../types/aiTier';
import { AITierCanvas } from '../3d/ai-levels/AITierCanvas';
import { CompanionVoiceDialog } from './CompanionVoiceDialog';

export const FloatingCompanionWidget: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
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
          className="p-2 sm:p-2.5 rounded-full bg-card/90 hover:bg-card border border-border shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group backdrop-blur-md"
          title={`3D AI Hamroh (${tierDef.characterName}) ochish`}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm"
            style={{
              backgroundColor: tierDef.visual.primaryColor,
              boxShadow: `0 0 10px ${tierDef.visual.glowColor}`
            }}
          >
            <Bot className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-foreground pr-1 hidden group-hover:inline">
            {tierDef.characterName}
          </span>
          <span
            onClick={isAdmin ? handleAdminCycleTier : undefined}
            className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold uppercase hidden group-hover:inline ${
              isAdmin ? 'cursor-pointer hover:scale-105 active:scale-95' : ''
            }`}
            style={{
              backgroundColor: `${tierDef.visual.primaryColor}20`,
              color: tierDef.visual.accentColor
            }}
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
        
        {/* Floating Capsule Bar */}
        <div
          className="relative flex items-center gap-3 p-1.5 pr-3 sm:pr-4 rounded-full bg-card/95 border backdrop-blur-md shadow-xl transition-all duration-300"
          style={{
            borderColor: `${tierDef.visual.primaryColor}60`,
            boxShadow: `0 8px 30px ${tierDef.visual.glowColor}`
          }}
        >
          {/* Real 3D Mini-Model Avatar Container */}
          <button
            onClick={() => navigate('/ai-assistant')}
            className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 transition group shrink-0 bg-slate-950/80 cursor-pointer"
            style={{
              borderColor: tierDef.visual.accentColor
            }}
            title="3D AI Studiyasiga o'tish (/ai-assistant)"
          >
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

            {/* Speaking / Live Pulse Indicator */}
            <span
              className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full border-2 border-slate-950"
              style={{
                backgroundColor: isSpeaking ? '#22c55e' : tierDef.visual.accentColor
              }}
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
                className={`text-[9px] sm:text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold uppercase border shrink-0 transition-transform ${
                  isAdmin ? 'hover:scale-110 active:scale-95 cursor-pointer ring-1 ring-primary/40' : ''
                }`}
                style={{
                  backgroundColor: `${tierDef.visual.primaryColor}20`,
                  borderColor: `${tierDef.visual.primaryColor}50`,
                  color: tierDef.visual.accentColor
                }}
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
