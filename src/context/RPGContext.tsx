// ==========================================
// MYTECH ACADEMY — RPG LEARNING SYSTEM CONTEXT
// Unifies Quests, 3D Personal Room, Skill Tree & AI Coach
// ==========================================

import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Quest,
  QuestActionTrigger,
  UserRoomConfig,
  PlacedRoomItem,
  RoomItem,
  SkillBranch,
  SkillNode,
  LearningDiagnostic,
  AICoachConsultation
} from '../types/rpg';
import { RPGProgressService } from '../services/rpgProgressService';
import { ROOM_ITEMS_CATALOG } from '../data/rpg/roomItemsData';
import { useProgress } from './ProgressContext';

interface RPGContextType {
  quests: Quest[];
  claimQuestReward: (questId: string) => void;
  triggerQuestAction: (trigger: QuestActionTrigger, count?: number) => void;
  roomConfig: UserRoomConfig;
  updateRoomItem: (itemId: string, updates: Partial<PlacedRoomItem>) => void;
  toggleRoomItem: (itemId: string) => void;
  setRoomTheme: (theme: UserRoomConfig['theme']) => void;
  saveRoom: () => void;
  isItemUnlocked: (item: RoomItem) => boolean;
  userLevel: number;
  skillBranches: SkillBranch[];
  selectedSkillNode: SkillNode | null;
  setSelectedSkillNode: (node: SkillNode | null) => void;
  diagnostic: LearningDiagnostic;
  coachHistory: AICoachConsultation[];
  consultCoach: (query: string) => Promise<AICoachConsultation>;
}

const RPGContext = createContext<RPGContextType | undefined>(undefined);

export const RPGProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { progress, markLessonComplete } = useProgress();

  const [quests, setQuests] = useState<Quest[]>(() => RPGProgressService.loadQuests());
  const [roomConfig, setRoomConfig] = useState<UserRoomConfig>(() => RPGProgressService.loadRoomConfig());
  const [selectedSkillNode, setSelectedSkillNode] = useState<SkillNode | null>(null);
  const [coachHistory, setCoachHistory] = useState<AICoachConsultation[]>([
    {
      id: 'welcome_coach',
      query: 'Salom, murabbiy!',
      replyUz: 'Assalomu alaykum! Men sening shaxsiy AI murabbiyingman. O\'quv rejangni tahlil qildim, bugungi eng asosiy vazifamiz — bilimlar daraxtining yangi bosqichlarini ochish!',
      studyPlanSuggestions: [
        'Bugun Frontend HTML darsini yakunlang.',
        'Kundalik Questlarni bajarib XP to\'plang.'
      ],
      motivationalAdvice: 'O\'rganishda davomiylik eng kuchli qurolingizdir.',
      timestamp: Date.now()
    }
  ]);

  const userLevel = Math.max(1, Math.floor((progress?.xp || 0) / 250) + 1);

  // Compute Skill Tree dynamically based on real completed lessons
  const skillBranches = RPGProgressService.computeSkillBranches(progress?.completedLessons || []);

  // Compute Learning Diagnostics
  const diagnostic = RPGProgressService.generateLearningDiagnostic(progress, quests, skillBranches);

  // Claim Quest Reward
  const claimQuestReward = (questId: string) => {
    const updated = RPGProgressService.claimQuest(questId, (earnedXp) => {
      // Add XP directly to real user progress
      markLessonComplete('quest_' + questId, earnedXp);
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (_) {}
    });
    setQuests(updated);
  };

  // Trigger Action
  const triggerQuestAction = (trigger: QuestActionTrigger, count: number = 1) => {
    const { updatedQuests, newlyCompleted } = RPGProgressService.triggerQuestAction(trigger, count);
    setQuests(updatedQuests);
    if (newlyCompleted.length > 0) {
      try {
        confetti({
          particleCount: 50,
          spread: 50,
          origin: { y: 0.7 }
        });
      } catch (_) {}
    }
  };

  // Room Customization Methods
  const isItemUnlocked = (item: RoomItem): boolean => {
    return RPGProgressService.isItemUnlocked(item, userLevel, progress?.xp || 0);
  };

  const updateRoomItem = (itemId: string, updates: Partial<PlacedRoomItem>) => {
    setRoomConfig((prev) => {
      const existing = prev.placedItems[itemId] || {
        itemId,
        position: [0, 0, 0],
        rotation: [0, 0, 0],
        color: '#ffffff',
        active: true
      };
      return {
        ...prev,
        placedItems: {
          ...prev.placedItems,
          [itemId]: { ...existing, ...updates }
        }
      };
    });
  };

  const toggleRoomItem = (itemId: string) => {
    setRoomConfig((prev) => {
      const existing = prev.placedItems[itemId];
      if (!existing) {
        // Find default from catalog
        const catalogItem = ROOM_ITEMS_CATALOG.find((it) => it.id === itemId);
        return {
          ...prev,
          placedItems: {
            ...prev.placedItems,
            [itemId]: {
              itemId,
              position: catalogItem?.defaultPosition || [0, 0, 0],
              rotation: catalogItem?.defaultRotation || [0, 0, 0],
              color: catalogItem?.colorOptions[0] || '#ffffff',
              active: true
            }
          }
        };
      }
      return {
        ...prev,
        placedItems: {
          ...prev.placedItems,
          [itemId]: {
            ...existing,
            active: !existing.active
          }
        }
      };
    });
  };

  const setRoomTheme = (theme: UserRoomConfig['theme']) => {
    let wallColor = '#0b1120';
    let floorColor = '#030712';
    let ambientLightColor = '#00f0ff';

    if (theme === 'scandi_wood') {
      wallColor = '#1e293b';
      floorColor = '#451a03';
      ambientLightColor = '#fef08a';
    } else if (theme === 'dark_minimal') {
      wallColor = '#0f172a';
      floorColor = '#020617';
      ambientLightColor = '#ffffff';
    } else if (theme === 'retro_arcade') {
      wallColor = '#18072b';
      floorColor = '#0d021a';
      ambientLightColor = '#ff007f';
    }

    setRoomConfig((prev) => ({
      ...prev,
      theme,
      wallColor,
      floorColor,
      ambientLightColor
    }));
  };

  const saveRoom = () => {
    RPGProgressService.saveRoomConfig(roomConfig);
    triggerQuestAction('customize_room', 1);
  };

  // AI Coach Consultation
  const consultCoach = async (query: string): Promise<AICoachConsultation> => {
    const consultation = await RPGProgressService.consultAICoach(query, diagnostic);
    setCoachHistory((prev) => [consultation, ...prev]);
    triggerQuestAction('consult_ai_coach', 1);
    return consultation;
  };

  return (
    <RPGContext.Provider
      value={{
        quests,
        claimQuestReward,
        triggerQuestAction,
        roomConfig,
        updateRoomItem,
        toggleRoomItem,
        setRoomTheme,
        saveRoom,
        isItemUnlocked,
        userLevel,
        skillBranches,
        selectedSkillNode,
        setSelectedSkillNode,
        diagnostic,
        coachHistory,
        consultCoach
      }}
    >
      {children}
    </RPGContext.Provider>
  );
};

export const useRPG = () => {
  const context = useContext(RPGContext);
  if (!context) {
    throw new Error('useRPG must be used within an RPGProvider');
  }
  return context;
};
