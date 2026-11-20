import React, { useState } from 'react';
import { 
  Type, 
  Eye, 
  Volume2, 
  VolumeX, 
  Pause, 
  Play, 
  Square, 
  Maximize, 
  Minimize, 
  Sliders, 
  Presentation, 
  Compass, 
  ArrowDownCircle, 
  RotateCcw,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { 
  useComfortLearning, 
  FontSizeLevel, 
  LineHeightLevel, 
  ContentWidthLevel, 
  ContrastMode, 
  FontFamilyMode, 
  ParagraphSpacing, 
  AutoScrollSpeed 
} from '../../context/ComfortLearningContext';

interface ComfortLearningToolbarProps {
  onOpenPresentation?: () => void;
  textToRead?: string;
}

export const ComfortLearningToolbar: React.FC<ComfortLearningToolbarProps> = ({
  onOpenPresentation,
  textToRead = ''
}) => {
  const {
    fontSize,
    lineHeight,
    contentWidth,
    contrastMode,
    fontFamily,
    paragraphSpacing,
    focusMode,
    isFullscreen,
    readingPointer,
    autoScrollSpeed,
    voiceSpeed,
    isSpeaking,
    isSpeechPaused,
    activeSpeechSentence,
    setFontSize,
    setLineHeight,
    setContentWidth,
    setContrastMode,
    setFontFamily,
    setParagraphSpacing,
    toggleFocusMode,
    toggleFullscreen,
    toggleReadingPointer,
    setAutoScrollSpeed,
    setVoiceSpeed,
    speakText,
    pauseSpeech,
    resumeSpeech,
    stopSpeech,
    resetSettings
  } = useComfortLearning();

  const [settingsOpen, setSettingsOpen] = useState(false);

  const fontOptions: { id: FontSizeLevel; label: string; px: string }[] = [
    { id: 'small', label: 'A-', px: '16px' },
    { id: 'normal', label: 'Standart', px: '18px' },
    { id: 'large', label: 'Katta', px: '22px' },
    { id: 'extraLarge', label: 'A+', px: '26px' },
    { id: 'maximum', label: 'Maks (32px)', px: '32px' },
  ];

  const handleSpeechToggle = () => {
    if (isSpeaking) {
      if (isSpeechPaused) {
        resumeSpeech();
      } else {
        pauseSpeech();
      }
    } else {
      if (textToRead) {
        speakText(textToRead);
      }
    }
  };

  return (
    <aside aria-label="Qulay o'qish va moslashuvchanlik paneli" className="rounded-2xl border border-border bg-card/90 backdrop-blur-md p-3 sm:p-4 shadow-sm space-y-3">
      {/* Top Row: Quick Accessible Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Font Size Switcher (Small, Normal, Large, Extra, Max) */}
        <div className="flex items-center gap-1.5 bg-muted/60 p-1 rounded-xl">
          <span className="text-[11px] font-mono font-bold text-muted-foreground pl-2 pr-1 flex items-center gap-1">
            <Type className="w-3.5 h-3.5 text-primary" />
            <span className="hidden sm:inline">Shrift:</span>
          </span>
          {fontOptions.map(opt => (
            <button
              key={opt.id}
              onClick={() => setFontSize(opt.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                fontSize === opt.id
                  ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-card/60'
              }`}
              title={`${opt.label} — ${opt.px}`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Right: Action Buttons (Focus Mode, Voice TTS, Slides, Reading Pointer, More Settings) */}
        <div className="flex items-center gap-2">
          {/* Focus Mode Button */}
          <button
            onClick={toggleFocusMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all ${
              focusMode
                ? 'bg-amber-500 text-black border-amber-500 shadow-md animate-pulse'
                : 'border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground'
            }`}
            title="Focus Mode (Sidebar yashiriladi, dars markazlashadi)"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{focusMode ? 'Fokus Faol' : 'Focus Mode'}</span>
          </button>

          {/* Fullscreen Mode */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            title={isFullscreen ? "To'liq ekrandan chiqish" : "To'liq ekran (Fullscreen)"}
          >
            {isFullscreen ? <Minimize className="w-3.5 h-3.5 text-primary" /> : <Maximize className="w-3.5 h-3.5" />}
          </button>

          {/* Reading Pointer (Guide Ruler) */}
          <button
            onClick={toggleReadingPointer}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-mono transition-colors ${
              readingPointer
                ? 'bg-cyan-500/15 border-cyan-500 text-cyan-500 font-bold'
                : 'border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground'
            }`}
            title="O'qish Chizg'ichi (Sichqoncha bilan yuruvchi yo'naltiruvchi chiziq)"
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Chizg'ich</span>
          </button>

          {/* Smart Presentation Mode */}
          {onOpenPresentation && (
            <button
              onClick={onOpenPresentation}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary font-mono text-xs font-bold transition-colors"
              title="Darsni Slayd Rejimida O'rganish"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>Slayd Rejimi</span>
            </button>
          )}

          {/* Advanced Reading Comfort Toggle */}
          <button
            onClick={() => setSettingsOpen(prev => !prev)}
            className={`p-2 rounded-xl border text-xs font-mono transition-colors flex items-center gap-1 ${
              settingsOpen
                ? 'bg-muted border-primary text-primary'
                : 'border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground'
            }`}
            title="Qulay O'qish Sozlamalari (Masofa, kontrast, shrift turi)"
          >
            <Sliders className="w-3.5 h-3.5" />
            <ChevronDown className={`w-3 h-3 transition-transform ${settingsOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Voice Learning & Auto Scroll Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/60 text-xs">
        {/* Voice Learning (TTS) Engine */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-muted-foreground font-semibold flex items-center gap-1">
            <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ovozli O'qish:</span>
          </span>

          <button
            onClick={handleSpeechToggle}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono font-bold transition-all ${
              isSpeaking && !isSpeechPaused
                ? 'bg-amber-500 text-black shadow-sm'
                : isSpeaking && isSpeechPaused
                ? 'bg-cyan-500 text-black shadow-sm'
                : 'bg-primary text-primary-foreground hover:bg-primary/90'
            }`}
          >
            {isSpeaking && !isSpeechPaused ? (
              <>
                <Pause className="w-3 h-3" />
                <span>Pauza</span>
              </>
            ) : isSpeaking && isSpeechPaused ? (
              <>
                <Play className="w-3 h-3" />
                <span>Davom ettirish</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                <span>Darsni Eshitish</span>
              </>
            )}
          </button>

          {isSpeaking && (
            <button
              onClick={stopSpeech}
              className="p-1.5 rounded-lg border border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
              title="To'xtatish"
            >
              <Square className="w-3 h-3" />
            </button>
          )}

          {/* Voice Speed */}
          <div className="flex items-center gap-1 bg-muted/60 p-0.5 rounded-lg font-mono text-[11px]">
            {[0.8, 1.0, 1.2, 1.5].map(spd => (
              <button
                key={spd}
                onClick={() => setVoiceSpeed(spd)}
                className={`px-1.5 py-0.5 rounded ${
                  voiceSpeed === spd ? 'bg-card text-foreground font-bold shadow-xs' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* Auto Scroll Controls */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-muted-foreground font-semibold flex items-center gap-1">
            <ArrowDownCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Auto Scroll:</span>
          </span>

          <div className="flex items-center gap-1 bg-muted/60 p-0.5 rounded-lg font-mono text-[11px]">
            {(['off', 'slow', 'medium', 'fast'] as AutoScrollSpeed[]).map(spd => (
              <button
                key={spd}
                onClick={() => setAutoScrollSpeed(spd)}
                className={`px-2 py-0.5 rounded uppercase ${
                  autoScrollSpeed === spd
                    ? 'bg-emerald-500 text-black font-bold shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {spd === 'off' ? "O'chiq" : spd === 'slow' ? 'Sekin' : spd === 'medium' ? "O'rta" : 'Tez'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Sentence Being Read Aloud */}
      {isSpeaking && activeSpeechSentence && (
        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-foreground flex items-center gap-2 animate-pulse">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <p className="italic truncate font-medium">"{activeSpeechSentence}"</p>
        </div>
      )}

      {/* Expandable Advanced Reading Comfort Settings Panel */}
      {settingsOpen && (
        <div className="pt-3 border-t border-border grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in duration-200 text-xs">
          {/* 1. Line Height */}
          <div className="space-y-1.5">
            <span className="font-mono text-muted-foreground font-bold block">Qator Oralig'i:</span>
            <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-xl">
              {(['normal', 'relaxed', 'loose'] as LineHeightLevel[]).map(lh => (
                <button
                  key={lh}
                  onClick={() => setLineHeight(lh)}
                  className={`flex-1 py-1 rounded-lg text-center font-mono ${
                    lineHeight === lh ? 'bg-primary text-primary-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {lh === 'normal' ? '1.6x' : lh === 'relaxed' ? '1.85x' : '2.2x'}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Text Width */}
          <div className="space-y-1.5">
            <span className="font-mono text-muted-foreground font-bold block">Matn Kengligi:</span>
            <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-xl">
              {(['compact', 'standard', 'wide', 'full'] as ContentWidthLevel[]).map(cw => (
                <button
                  key={cw}
                  onClick={() => setContentWidth(cw)}
                  className={`flex-1 py-1 rounded-lg text-center font-mono ${
                    contentWidth === cw ? 'bg-primary text-primary-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cw === 'compact' ? '740' : cw === 'standard' ? '920' : cw === 'wide' ? '1200' : '100%'}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Font Family */}
          <div className="space-y-1.5">
            <span className="font-mono text-muted-foreground font-bold block">Shrift Turi:</span>
            <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-xl">
              {(['sans', 'serif', 'mono', 'dyslexic'] as FontFamilyMode[]).map(ff => (
                <button
                  key={ff}
                  onClick={() => setFontFamily(ff)}
                  className={`flex-1 py-1 rounded-lg text-center font-mono ${
                    fontFamily === ff ? 'bg-primary text-primary-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {ff === 'sans' ? 'Sans' : ff === 'serif' ? 'Serif' : ff === 'mono' ? 'Mono' : 'Dyslexic'}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Contrast & Reset */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-muted-foreground font-bold block">Kontrast:</span>
              <button
                onClick={resetSettings}
                className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1 font-mono hover:underline"
              >
                <RotateCcw className="w-2.5 h-2.5" />
                <span>Tiklash</span>
              </button>
            </div>
            <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-xl">
              {(['default', 'highContrast', 'sepia', 'oledDark'] as ContrastMode[]).map(cm => (
                <button
                  key={cm}
                  onClick={() => setContrastMode(cm)}
                  className={`flex-1 py-1 rounded-lg text-center font-mono ${
                    contrastMode === cm ? 'bg-primary text-primary-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cm === 'default' ? 'Oddiy' : cm === 'highContrast' ? 'Yuqori' : cm === 'sepia' ? 'Sepia' : 'OLED'}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
