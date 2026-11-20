// ============================================================================
// MYTECH ACADEMY — VOICE CONTEXT & REACT HOOK
// Reactive Voice State, Voice Controls & Multi-Language Orchestration
// ============================================================================

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { voiceManager } from '../services/voice/voiceManager';
import { VoiceSettings, VoiceDefinition, VoiceProviderStatus } from '../types/voice';
import { AITierLevel } from '../types/aiTier';

interface VoiceContextType {
  isSpeaking: boolean;
  isPaused: boolean;
  currentPlayingText: string;
  settings: VoiceSettings;
  updateSettings: (updates: Partial<VoiceSettings>) => void;
  speakCompanion: (text: string, tier?: AITierLevel, langCode?: string) => Promise<void>;
  speakText: (text: string, langCode?: string) => Promise<void>;
  stop: () => void;
  pause: () => void;
  resume: () => void;
  testVoice: (voiceId: string, sampleText: string, langCode?: string, tier?: AITierLevel) => Promise<void>;
  providerStatus: VoiceProviderStatus;
  getVoicesForLanguage: (langCode: string) => Promise<VoiceDefinition[]>;
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

export const VoiceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<VoiceSettings>(() => voiceManager.getSettings());
  const [isSpeaking, setIsSpeaking] = useState<boolean>(() => voiceManager.isSpeaking());
  const [isPaused, setIsPaused] = useState<boolean>(() => voiceManager.isPaused());
  const [currentPlayingText, setCurrentPlayingText] = useState<string>(() => voiceManager.getCurrentPlayingText());
  const [providerStatus, setProviderStatus] = useState<VoiceProviderStatus>(() => voiceManager.getProviderStatus());

  useEffect(() => {
    const unsubscribe = voiceManager.subscribe(() => {
      setSettings(voiceManager.getSettings());
      setIsSpeaking(voiceManager.isSpeaking());
      setIsPaused(voiceManager.isPaused());
      setCurrentPlayingText(voiceManager.getCurrentPlayingText());
      setProviderStatus(voiceManager.getProviderStatus());
    });
    return unsubscribe;
  }, []);

  const updateSettings = useCallback((updates: Partial<VoiceSettings>) => {
    voiceManager.saveSettings(updates);
  }, []);

  const speakCompanion = useCallback(async (text: string, tier: AITierLevel = 'Basic', langCode: string = 'uz') => {
    await voiceManager.speakCompanion(text, tier, langCode);
  }, []);

  const speakText = useCallback(async (text: string, langCode: string = 'uz') => {
    await voiceManager.speakCompanion(text, 'Basic', langCode);
  }, []);

  const stop = useCallback(() => {
    voiceManager.stop();
  }, []);

  const pause = useCallback(() => {
    voiceManager.pause();
  }, []);

  const resume = useCallback(() => {
    voiceManager.resume();
  }, []);

  const testVoice = useCallback(async (voiceId: string, sampleText: string, langCode: string = 'uz', tier: AITierLevel = 'Basic') => {
    await voiceManager.testVoice(voiceId, sampleText, langCode, tier);
  }, []);

  const getVoicesForLanguage = useCallback(async (langCode: string) => {
    return voiceManager.getVoices(langCode);
  }, []);

  return (
    <VoiceContext.Provider
      value={{
        isSpeaking,
        isPaused,
        currentPlayingText,
        settings,
        updateSettings,
        speakCompanion,
        speakText,
        stop,
        pause,
        resume,
        testVoice,
        providerStatus,
        getVoicesForLanguage
      }}
    >
      {children}
    </VoiceContext.Provider>
  );
};

export const useVoice = (): VoiceContextType => {
  const context = useContext(VoiceContext);
  if (!context) {
    throw new Error('useVoice must be used within a VoiceProvider');
  }
  return context;
};
