// ==========================================
// MYTECH ACADEMY — COMPANION STATE & XP CONTEXT
// ==========================================

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  CompanionId,
  EvolutionTier,
  EmotionState,
  EnvironmentTheme,
  CompanionProfile,
  CompanionChatMessage,
  UserCompanionProgress
} from '../types/companion';
import { COMPANIONS_ROSTER, COMPANION_EVOLUTION_LEVELS } from '../data/companionsData';
import { CompanionAIService } from '../services/companionAIService';

interface CompanionContextType {
  activeCompanionId: CompanionId;
  setActiveCompanionId: (id: CompanionId) => void;
  activeCompanion: CompanionProfile;
  activeTier: EvolutionTier;
  activeXp: number;
  addCompanionXp: (amount: number, reason?: string) => void;
  emotion: EmotionState;
  setEmotion: (emotion: EmotionState) => void;
  isSpeaking: boolean;
  speak: (text: string) => void;
  askAI: (query: string, context?: { lessonTitle?: string; currentCode?: string; errorText?: string }) => Promise<string>;
  chatHistory: CompanionChatMessage[];
  clearChat: () => void;
  floatingWidgetOpen: boolean;
  setFloatingWidgetOpen: (open: boolean) => void;
  currentTheme: EnvironmentTheme;
  setCurrentTheme: (theme: EnvironmentTheme) => void;
  allProgress: Record<CompanionId, UserCompanionProgress>;
  equippedWardrobe: UserCompanionProgress['equippedWardrobe'];
  equipWardrobeItem: (slot: 'palette' | 'aura' | 'wings' | 'weapon' | 'headgear', itemId: string) => void;
}

const CompanionContext = createContext<CompanionContextType | undefined>(undefined);

const STORAGE_KEY = 'mytech_companion_state_v1';

export const CompanionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeCompanionId, setActiveCompanionIdState] = useState<CompanionId>('shadow_ninja');
  const [emotion, setEmotion] = useState<EmotionState>('idle');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [floatingWidgetOpen, setFloatingWidgetOpen] = useState<boolean>(true);
  const [currentTheme, setCurrentTheme] = useState<EnvironmentTheme>('cyberpunk');

  // Multi-companion user progress dictionary
  const [allProgress, setAllProgress] = useState<Record<CompanionId, UserCompanionProgress>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (_) {}

    const initial: Record<string, UserCompanionProgress> = {};
    (Object.keys(COMPANIONS_ROSTER) as CompanionId[]).forEach((id) => {
      initial[id] = {
        xp: 0,
        tier: 1,
        unlockedWardrobeIds: [],
        equippedWardrobe: {
          palette: 'default',
          aura: 'none',
          wings: 'none',
          weapon: 'default',
          headgear: 'none'
        }
      };
    });
    return initial as Record<CompanionId, UserCompanionProgress>;
  });

  // Chat message history
  const [chatHistory, setChatHistory] = useState<CompanionChatMessage[]>([
    {
      id: 'welcome_1',
      sender: 'companion',
      text: 'Salom! Men sening shaxsiy 3D IT hamrohingman. Birgalikda kod yozamiz va bilimlaringni oshiramiz!',
      timestamp: Date.now(),
      emotion: 'happy'
    }
  ]);

  // Save progress changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch (_) {}
  }, [allProgress]);

  const activeCompanion = COMPANIONS_ROSTER[activeCompanionId] || COMPANIONS_ROSTER.shadow_ninja;
  const currentProgress = allProgress[activeCompanionId] || {
    xp: 0,
    tier: 1,
    unlockedWardrobeIds: [],
    equippedWardrobe: {
      palette: 'default',
      aura: 'none',
      wings: 'none',
      weapon: 'default',
      headgear: 'none'
    }
  };

  const activeTier = currentProgress.tier;
  const activeXp = currentProgress.xp;

  // Change active companion
  const setActiveCompanionId = (id: CompanionId) => {
    setActiveCompanionIdState(id);
    const newCompanion = COMPANIONS_ROSTER[id];
    setEmotion('happy');

    // Add greeting to chat
    const greeting = newCompanion.favoritePhrases.greeting[0];
    setChatHistory((prev) => [
      ...prev,
      {
        id: 'greet_' + Date.now(),
        sender: 'companion',
        text: greeting,
        timestamp: Date.now(),
        emotion: 'happy'
      }
    ]);

    CompanionAIService.speak(greeting, id, () => setIsSpeaking(true), () => {
      setIsSpeaking(false);
      setEmotion('idle');
    });
  };

  // Add XP and handle tier upgrades
  const addCompanionXp = (amount: number, reason?: string) => {
    setAllProgress((prev) => {
      const prevProg = prev[activeCompanionId] || {
        xp: 0,
        tier: 1,
        unlockedWardrobeIds: [],
        equippedWardrobe: {
          palette: 'default',
          aura: 'none',
          wings: 'none',
          weapon: 'default',
          headgear: 'none'
        }
      };

      const newXp = prevProg.xp + amount;
      let newTier = prevProg.tier;

      // Check level-up
      for (let i = COMPANION_EVOLUTION_LEVELS.length - 1; i >= 0; i--) {
        if (newXp >= COMPANION_EVOLUTION_LEVELS[i].requiredXp) {
          newTier = COMPANION_EVOLUTION_LEVELS[i].tier;
          break;
        }
      }

      const leveledUp = newTier > prevProg.tier;

      if (leveledUp) {
        setEmotion('celebrating');
        const levelUpMsg = `Tabriklayman! ${activeCompanion.name} yangi bosqichga ko'tarildi: ${COMPANION_EVOLUTION_LEVELS[newTier - 1].titleUz}!`;
        CompanionAIService.speak(levelUpMsg, activeCompanionId);
      }

      return {
        ...prev,
        [activeCompanionId]: {
          ...prevProg,
          xp: newXp,
          tier: newTier
        }
      };
    });
  };

  // Speak helper
  const speak = (text: string) => {
    setIsSpeaking(true);
    setEmotion('talking');
    CompanionAIService.speak(
      text,
      activeCompanionId,
      () => {
        setIsSpeaking(true);
        setEmotion('talking');
      },
      () => {
        setIsSpeaking(false);
        setEmotion('idle');
      }
    );
  };

  // Ask AI
  const askAI = async (
    query: string,
    context?: { lessonTitle?: string; currentCode?: string; errorText?: string }
  ): Promise<string> => {
    const userMsg: CompanionChatMessage = {
      id: 'usr_' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: Date.now()
    };
    setChatHistory((prev) => [...prev, userMsg]);

    setEmotion('thinking');

    const res = await CompanionAIService.askCompanion(activeCompanionId, query, context);

    const compMsg: CompanionChatMessage = {
      id: 'comp_' + Date.now(),
      sender: 'companion',
      text: res.text,
      timestamp: Date.now(),
      emotion: res.emotion
    };
    setChatHistory((prev) => [...prev, compMsg]);

    setEmotion(res.emotion);
    speak(res.text);

    return res.text;
  };

  // Wardrobe equipping
  const equipWardrobeItem = (
    slot: 'palette' | 'aura' | 'wings' | 'weapon' | 'headgear',
    itemId: string
  ) => {
    setAllProgress((prev) => {
      const p = prev[activeCompanionId];
      if (!p) return prev;
      return {
        ...prev,
        [activeCompanionId]: {
          ...p,
          equippedWardrobe: {
            ...p.equippedWardrobe,
            [slot]: itemId
          }
        }
      };
    });
  };

  const clearChat = () => {
    setChatHistory([]);
  };

  return (
    <CompanionContext.Provider
      value={{
        activeCompanionId,
        setActiveCompanionId,
        activeCompanion,
        activeTier,
        activeXp,
        addCompanionXp,
        emotion,
        setEmotion,
        isSpeaking,
        speak,
        askAI,
        chatHistory,
        clearChat,
        floatingWidgetOpen,
        setFloatingWidgetOpen,
        currentTheme,
        setCurrentTheme,
        allProgress,
        equippedWardrobe: currentProgress.equippedWardrobe,
        equipWardrobeItem
      }}
    >
      {children}
    </CompanionContext.Provider>
  );
};

export const useCompanion = () => {
  const context = useContext(CompanionContext);
  if (!context) {
    throw new Error('useCompanion must be used within a CompanionProvider');
  }
  return context;
};
