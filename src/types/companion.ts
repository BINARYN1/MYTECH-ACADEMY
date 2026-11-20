// ==========================================
// MYTECH ACADEMY — ANIME 3D COMPANION SYSTEM TYPES
// ==========================================

export type CompanionId = 
  | 'shadow_ninja' 
  | 'cyber_samurai' 
  | 'tech_hacker' 
  | 'space_warrior' 
  | 'dark_mage';

export type EvolutionTier = 1 | 2 | 3 | 4 | 5;

export type EvolutionRank = 'Rookie' | 'Apprentice' | 'Hunter' | 'Phantom' | 'Legendary';

export type EmotionState = 
  | 'idle' 
  | 'happy' 
  | 'thinking' 
  | 'celebrating' 
  | 'comforting' 
  | 'talking';

export type EnvironmentTheme = 'cyberpunk' | 'dojo' | 'deep_space' | 'arcane' | 'clean_studio';

export interface CompanionStats {
  power: number;     // 1-100
  agility: number;   // 1-100
  intellect: number; // 1-100
  wisdom: number;    // 1-100
  charisma: number;  // 1-100
}

export interface WardrobeOption {
  id: string;
  name: string;
  category: 'palette' | 'aura' | 'wings' | 'weapon' | 'headgear';
  requiredTier: EvolutionTier;
  previewColor?: string;
  description: string;
}

export interface EvolutionTierInfo {
  tier: EvolutionTier;
  rank: EvolutionRank;
  requiredXp: number;
  titleUz: string;
  descriptionUz: string;
  visualUpgrades: string[];
  unlockedWardrobes: WardrobeOption[];
}

export interface CompanionProfile {
  id: CompanionId;
  name: string;
  japaneseTitle: string;
  roleUz: string;
  taglineUz: string;
  loreUz: string;
  voiceStyle: {
    pitch: number;
    rate: number;
    toneUz: string;
  };
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
  };
  stats: CompanionStats;
  evolutionTiers: EvolutionTierInfo[];
  favoritePhrases: {
    greeting: string[];
    success: string[];
    errorHelp: string[];
    idle: string[];
  };
}

export interface UserCompanionProgress {
  xp: number;
  tier: EvolutionTier;
  unlockedWardrobeIds: string[];
  equippedWardrobe: {
    palette: string;
    aura: string;
    wings: string;
    weapon: string;
    headgear: string;
  };
}

export interface CompanionChatMessage {
  id: string;
  sender: 'user' | 'companion';
  text: string;
  timestamp: number;
  emotion?: EmotionState;
  suggestedAction?: string;
}
