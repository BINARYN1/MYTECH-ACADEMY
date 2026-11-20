// ============================================================================
// MYTECH ACADEMY — COMPACT VOICE CONTROL BAR
// Audio waveform animation, Speak, Stop, Pause/Resume, Speed & Auto-Speak
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Square,
  Pause,
  RotateCcw,
  Sparkles,
  Settings2,
  ChevronDown
} from 'lucide-react';
import { useVoice } from '../../context/VoiceContext';
import { VoiceDefinition } from '../../types/voice';
import { AITierLevel } from '../../types/aiTier';

interface VoiceControlBarProps {
  currentText?: string;
  tier?: AITierLevel;
  langCode?: string;
  compact?: boolean;
}

export const VoiceControlBar: React.FC<VoiceControlBarProps> = ({
  currentText = '',
  tier = 'Basic',
  langCode = 'uz',
  compact = false
}) => {
  const {
    isSpeaking,
    isPaused,
    settings,
    updateSettings,
    speakCompanion,
    stop,
    pause,
    resume,
    getVoicesForLanguage
  } = useVoice();

  const [availableVoices, setAvailableVoices] = useState<VoiceDefinition[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    getVoicesForLanguage(langCode).then(voices => {
      if (mounted) setAvailableVoices(voices);
    });
    return () => {
      mounted = false;
    };
  }, [langCode, getVoicesForLanguage]);

  const handlePlayOrReplay = () => {
    if (isSpeaking && !isPaused) {
      pause();
    } else if (isPaused) {
      resume();
    } else if (currentText) {
      speakCompanion(currentText, tier, langCode);
    }
  };

  const currentVoiceId = settings.preferredVoiceIdByLang[langCode] || '';
  const currentVoice = availableVoices.find(v => v.id === currentVoiceId) || availableVoices[0];

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-300 backdrop-blur-md ${compact ? 'py-1' : ''}`}>
      
      {/* Audio Waveform Indicator */}
      <div className="flex items-center gap-0.5 h-4 px-1" title={isSpeaking ? (isPaused ? 'Ovoz to‘xtatib turilibdi' : 'AI Ovozli gapirmoqda') : 'Ovoz tayyor'}>
        <span className={`w-1 rounded-full bg-cyan-400 transition-all duration-150 ${isSpeaking && !isPaused ? 'h-3.5 animate-pulse' : 'h-1.5 opacity-40'}`} />
        <span className={`w-1 rounded-full bg-cyan-400 transition-all duration-200 ${isSpeaking && !isPaused ? 'h-4 animate-bounce' : 'h-2 opacity-40'}`} />
        <span className={`w-1 rounded-full bg-cyan-400 transition-all duration-100 ${isSpeaking && !isPaused ? 'h-2.5 animate-pulse' : 'h-1 opacity-40'}`} />
      </div>

      {/* Main Play / Pause Button */}
      <button
        onClick={handlePlayOrReplay}
        disabled={!currentText && !isSpeaking}
        className="p-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 disabled:opacity-30 disabled:cursor-not-allowed transition flex items-center justify-center"
        title={isSpeaking && !isPaused ? 'Pauza' : isPaused ? 'Davom ettirish' : 'Ovozli o‘qish'}
      >
        {isSpeaking && !isPaused ? (
          <Pause className="w-3.5 h-3.5" />
        ) : (
          <Play className="w-3.5 h-3.5 fill-current" />
        )}
      </button>

      {/* Stop Button */}
      {isSpeaking && (
        <button
          onClick={stop}
          className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 transition flex items-center justify-center animate-fade-in"
          title="To‘xtatish"
        >
          <Square className="w-3.5 h-3.5 fill-current" />
        </button>
      )}

      {/* Speed Selector (0.75x, 1x, 1.25x, 1.5x) */}
      <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg px-1.5 py-0.5 text-[11px] font-mono">
        <button
          onClick={() => {
            const speeds = [0.8, 1.0, 1.2, 1.4];
            const nextIdx = (speeds.indexOf(settings.rate) + 1) % speeds.length;
            updateSettings({ rate: speeds[nextIdx] });
          }}
          className="text-slate-300 hover:text-cyan-400 transition"
          title="Nutq tezligini o‘zgartirish"
        >
          {settings.rate}x
        </button>
      </div>

      {/* Auto Speak Toggle */}
      <button
        onClick={() => updateSettings({ autoSpeak: !settings.autoSpeak })}
        className={`px-2 py-0.5 rounded-lg border text-[11px] font-medium transition flex items-center gap-1 ${
          settings.autoSpeak
            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
            : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-400'
        }`}
        title="AI javob berganda avtomatik ovoz chiqarish"
      >
        {settings.autoSpeak ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
        <span className="hidden sm:inline">Auto</span>
      </button>

      {/* Voice Selection Dropdown if multiple voices exist for this language */}
      {availableVoices.length > 1 && (
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-[11px] truncate max-w-[120px]"
            title="Ovozni o‘zgartirish"
          >
            <span className="truncate">{currentVoice?.displayName || 'Ovoz'}</span>
            <ChevronDown className="w-3 h-3 shrink-0 opacity-60" />
          </button>

          {menuOpen && (
            <div className="absolute bottom-full mb-1 right-0 w-52 max-h-48 overflow-y-auto rounded-xl bg-slate-900 border border-slate-700 p-1.5 shadow-2xl z-50 text-xs space-y-1">
              <div className="px-2 py-1 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-800">
                {langCode.toUpperCase()} uchun mavjud ovozlar:
              </div>
              {availableVoices.map((v) => (
                <button
                  key={v.id}
                  onClick={() => {
                    updateSettings({
                      preferredVoiceIdByLang: {
                        ...settings.preferredVoiceIdByLang,
                        [langCode]: v.id
                      }
                    });
                    setMenuOpen(false);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded-lg transition text-[11px] flex items-center justify-between ${
                    v.id === currentVoice?.id
                      ? 'bg-cyan-500/20 text-cyan-300 font-bold'
                      : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <span className="truncate">{v.displayName}</span>
                  {v.isNatural && (
                    <span className="text-[9px] px-1 py-0.2 rounded bg-cyan-900/60 text-cyan-400 border border-cyan-700/50">
                      Natural
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
