import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useToast } from './ModalContext';

export type FontSizeLevel = 'small' | 'normal' | 'large' | 'extraLarge' | 'maximum';
export type LineHeightLevel = 'normal' | 'relaxed' | 'loose';
export type ContentWidthLevel = 'compact' | 'standard' | 'wide' | 'full';
export type ContrastMode = 'default' | 'highContrast' | 'sepia' | 'oledDark';
export type FontFamilyMode = 'sans' | 'serif' | 'mono' | 'dyslexic';
export type ParagraphSpacing = 'compact' | 'normal' | 'spacious';
export type CodeFontSize = 14 | 16 | 18 | 20 | 24;
export type AutoScrollSpeed = 'off' | 'slow' | 'medium' | 'fast';

export interface ComfortSettings {
  fontSize: FontSizeLevel;
  lineHeight: LineHeightLevel;
  contentWidth: ContentWidthLevel;
  contrastMode: ContrastMode;
  fontFamily: FontFamilyMode;
  paragraphSpacing: ParagraphSpacing;
  codeFontSize: CodeFontSize;
  focusMode: boolean;
  readingPointer: boolean;
  autoScrollSpeed: AutoScrollSpeed;
  voiceSpeed: number;
}

const DEFAULT_SETTINGS: ComfortSettings = {
  fontSize: 'normal',
  lineHeight: 'normal',
  contentWidth: 'standard',
  contrastMode: 'default',
  fontFamily: 'sans',
  paragraphSpacing: 'normal',
  codeFontSize: 16,
  focusMode: false,
  readingPointer: false,
  autoScrollSpeed: 'off',
  voiceSpeed: 1.0,
};

const STORAGE_KEY = 'mytech_comfort_settings_v2';

interface ComfortLearningContextType extends ComfortSettings {
  isFullscreen: boolean;
  isSpeaking: boolean;
  isSpeechPaused: boolean;
  activeSpeechSentence: string | null;
  setFontSize: (size: FontSizeLevel) => void;
  setLineHeight: (lh: LineHeightLevel) => void;
  setContentWidth: (cw: ContentWidthLevel) => void;
  setContrastMode: (mode: ContrastMode) => void;
  setFontFamily: (family: FontFamilyMode) => void;
  setParagraphSpacing: (spacing: ParagraphSpacing) => void;
  setCodeFontSize: (size: CodeFontSize) => void;
  setFocusMode: (active: boolean) => void;
  toggleFocusMode: () => void;
  toggleFullscreen: () => void;
  toggleReadingPointer: () => void;
  setAutoScrollSpeed: (speed: AutoScrollSpeed) => void;
  setVoiceSpeed: (speed: number) => void;
  speakText: (text: string, onSentenceChange?: (sentence: string) => void) => void;
  pauseSpeech: () => void;
  resumeSpeech: () => void;
  stopSpeech: () => void;
  resetSettings: () => void;
  getTypographyStyles: () => React.CSSProperties;
}

const ComfortLearningContext = createContext<ComfortLearningContextType | undefined>(undefined);

export const ComfortLearningProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const showToast = useToast();
  const [settings, setSettings] = useState<ComfortSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved), focusMode: false }; // Never start in forced focus mode
      }
    } catch (e) {
      console.warn('Failed to parse comfort settings from storage', e);
    }
    return DEFAULT_SETTINGS;
  });

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSpeechPaused, setIsSpeechPaused] = useState(false);
  const [activeSpeechSentence, setActiveSpeechSentence] = useState<string | null>(null);

  // Persist settings to localStorage
  useEffect(() => {
    try {
      const { focusMode, autoScrollSpeed, ...persistent } = settings;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistent));
    } catch (e) {
      console.warn('Failed to save comfort settings', e);
    }
  }, [settings]);

  // Fullscreen event listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Escape key exits focus mode and auto scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (settings.focusMode) {
          setSettings(prev => ({ ...prev, focusMode: false }));
        }
        if (settings.autoScrollSpeed !== 'off') {
          setSettings(prev => ({ ...prev, autoScrollSpeed: 'off' }));
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settings.focusMode, settings.autoScrollSpeed]);

  // Auto Scroll Engine
  useEffect(() => {
    if (settings.autoScrollSpeed === 'off') return;

    let stepPixels = 1;
    let intervalMs = 30;

    if (settings.autoScrollSpeed === 'slow') {
      stepPixels = 1;
      intervalMs = 40; // ~25px/sec
    } else if (settings.autoScrollSpeed === 'medium') {
      stepPixels = 2;
      intervalMs = 35; // ~57px/sec
    } else if (settings.autoScrollSpeed === 'fast') {
      stepPixels = 3;
      intervalMs = 25; // ~120px/sec
    }

    const interval = setInterval(() => {
      // Check if user reached bottom
      const scrolledToBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 20;
      if (scrolledToBottom) {
        setSettings(prev => ({ ...prev, autoScrollSpeed: 'off' }));
      } else {
        window.scrollBy({ top: stepPixels, behavior: 'auto' });
      }
    }, intervalMs);

    return () => clearInterval(interval);
  }, [settings.autoScrollSpeed]);

  // Text-To-Speech (Voice Learning)
  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsSpeechPaused(false);
    setActiveSpeechSentence(null);
  }, []);

  const pauseSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
      setIsSpeechPaused(true);
    }
  }, []);

  const resumeSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
      setIsSpeechPaused(false);
    }
  }, []);

  const speakText = useCallback((fullText: string, onSentenceChange?: (sentence: string) => void) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast("Kechirasiz, brauzeringizda ovozli o'qish (Web Speech API) qo'llab-quvvatlanmaydi.", 'warning');
      return;
    }

    window.speechSynthesis.cancel();

    // Clean markdown and split into sentences
    const cleanText = fullText
      .replace(/```[\s\S]*?```/g, ' [kod namunasi] ')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/[#*>\-_]/g, ' ')
      .trim();

    if (!cleanText) return;

    // Split by punctuation
    const sentences = cleanText
      .split(/(?<=[.?!])\s+/)
      .map(s => s.trim())
      .filter(s => s.length > 2);

    if (sentences.length === 0) return;

    setIsSpeaking(true);
    setIsSpeechPaused(false);

    let currentIdx = 0;

    const speakNext = () => {
      if (currentIdx >= sentences.length) {
        setIsSpeaking(false);
        setIsSpeechPaused(false);
        setActiveSpeechSentence(null);
        return;
      }

      const sentence = sentences[currentIdx];
      setActiveSpeechSentence(sentence);
      if (onSentenceChange) onSentenceChange(sentence);

      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.rate = settings.voiceSpeed;
      utterance.pitch = 1.0;

      // Try finding an Uzbek or natural voice
      const voices = window.speechSynthesis.getVoices();
      const uzVoice = voices.find(v => v.lang.startsWith('uz') || v.name.toLowerCase().includes('uzbek'));
      const fallbackVoice = voices.find(v => v.lang.startsWith('tr') || v.lang.startsWith('ru') || v.lang.startsWith('en'));
      
      if (uzVoice) {
        utterance.voice = uzVoice;
      } else if (fallbackVoice) {
        utterance.voice = fallbackVoice;
      }

      utterance.onend = () => {
        currentIdx++;
        speakNext();
      };

      utterance.onerror = () => {
        currentIdx++;
        speakNext();
      };

      window.speechSynthesis.speak(utterance);
    };

    speakNext();
  }, [settings.voiceSpeed]);

  // Clean speech when unmounting
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Setters
  const setFontSize = (fontSize: FontSizeLevel) => setSettings(p => ({ ...p, fontSize }));
  const setLineHeight = (lineHeight: LineHeightLevel) => setSettings(p => ({ ...p, lineHeight }));
  const setContentWidth = (contentWidth: ContentWidthLevel) => setSettings(p => ({ ...p, contentWidth }));
  const setContrastMode = (contrastMode: ContrastMode) => setSettings(p => ({ ...p, contrastMode }));
  const setFontFamily = (fontFamily: FontFamilyMode) => setSettings(p => ({ ...p, fontFamily }));
  const setParagraphSpacing = (paragraphSpacing: ParagraphSpacing) => setSettings(p => ({ ...p, paragraphSpacing }));
  const setCodeFontSize = (codeFontSize: CodeFontSize) => setSettings(p => ({ ...p, codeFontSize }));
  const setFocusMode = (focusMode: boolean) => setSettings(p => ({ ...p, focusMode }));
  const toggleFocusMode = () => setSettings(p => ({ ...p, focusMode: !p.focusMode }));
  
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const toggleReadingPointer = () => setSettings(p => ({ ...p, readingPointer: !p.readingPointer }));
  const setAutoScrollSpeed = (autoScrollSpeed: AutoScrollSpeed) => setSettings(p => ({ ...p, autoScrollSpeed }));
  const setVoiceSpeed = (voiceSpeed: number) => setSettings(p => ({ ...p, voiceSpeed }));
  const resetSettings = () => setSettings(DEFAULT_SETTINGS);

  // Computes inline styles based on active settings
  const getTypographyStyles = (): React.CSSProperties => {
    // Font size mapping
    const fontSizes: Record<FontSizeLevel, string> = {
      small: '16px',
      normal: '18px',
      large: '22px',
      extraLarge: '26px',
      maximum: '32px',
    };

    // Line height mapping
    const lineHeights: Record<LineHeightLevel, string> = {
      normal: '1.65',
      relaxed: '1.85',
      loose: '2.2',
    };

    // Paragraph spacing
    const paragraphSpacings: Record<ParagraphSpacing, string> = {
      compact: '0.85rem',
      normal: '1.4rem',
      spacious: '2.2rem',
    };

    // Font family mapping
    const fontFamilies: Record<FontFamilyMode, string> = {
      sans: 'Inter, system-ui, -apple-system, sans-serif',
      serif: 'Georgia, Cambria, "Times New Roman", serif',
      mono: '"JetBrains Mono", Consolas, "Courier New", monospace',
      dyslexic: '"Comic Sans MS", "OpenDyslexic", sans-serif',
    };

    // Contrast styles
    const contrastStyles: Record<ContrastMode, { bg?: string; text?: string; filter?: string }> = {
      default: {},
      highContrast: {
        filter: 'contrast(125%) brightness(105%)',
      },
      sepia: {
        filter: 'sepia(30%) brightness(95%)',
      },
      oledDark: {
        filter: 'contrast(115%)',
      },
    };

    return {
      fontSize: fontSizes[settings.fontSize],
      lineHeight: lineHeights[settings.lineHeight],
      fontFamily: fontFamilies[settings.fontFamily],
      ...contrastStyles[settings.contrastMode],
      '--p-spacing': paragraphSpacings[settings.paragraphSpacing],
      '--comfort-code-size': `${settings.codeFontSize}px`,
    } as React.CSSProperties;
  };

  return (
    <ComfortLearningContext.Provider
      value={{
        ...settings,
        isFullscreen,
        isSpeaking,
        isSpeechPaused,
        activeSpeechSentence,
        setFontSize,
        setLineHeight,
        setContentWidth,
        setContrastMode,
        setFontFamily,
        setParagraphSpacing,
        setCodeFontSize,
        setFocusMode,
        toggleFocusMode,
        toggleFullscreen,
        toggleReadingPointer,
        setAutoScrollSpeed,
        setVoiceSpeed,
        speakText,
        pauseSpeech,
        resumeSpeech,
        stopSpeech,
        resetSettings,
        getTypographyStyles,
      }}
    >
      {children}
    </ComfortLearningContext.Provider>
  );
};

export const useComfortLearning = (): ComfortLearningContextType => {
  const context = useContext(ComfortLearningContext);
  if (!context) {
    throw new Error('useComfortLearning must be used within a ComfortLearningProvider');
  }
  return context;
};
