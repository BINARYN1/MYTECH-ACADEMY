// ==========================================
// MYTECH ACADEMY — RPG LEARNING SYSTEM TYPES
// Quests, Personal 3D Room, Skill Tree & AI Coach
// ==========================================

export type QuestType = 'daily' | 'weekly' | 'special';
export type QuestDifficulty = 'easy' | 'medium' | 'hard' | 'legendary';
export type QuestStatus = 'locked' | 'active' | 'completed' | 'claimed';

export type QuestActionTrigger =
  | 'complete_lesson'
  | 'pass_classwork'
  | 'learn_vocab_words'
  | 'complete_listening_challenge'
  | 'unlock_skill_node'
  | 'customize_room'
  | 'consult_ai_coach'
  | 'solve_quiz';

export interface Quest {
  id: string;
  type: QuestType;
  titleUz: string;
  descriptionUz: string;
  difficulty: QuestDifficulty;
  xpReward: number;
  triggerType: QuestActionTrigger;
  targetCount: number;
  currentCount: number;
  status: QuestStatus;
  deadlineUz?: string;
  category: 'coding' | 'language' | 'system' | 'creative';
  icon: string;
}

// ==========================================
// 2. PERSONAL 3D ROOM TYPES
// ==========================================

export type RoomItemCategory = 
  | 'desk' 
  | 'chair' 
  | 'monitor' 
  | 'shelf' 
  | 'lighting' 
  | 'wall_art' 
  | 'plant' 
  | 'gadget' 
  | 'rug';

export interface RoomItem {
  id: string;
  nameUz: string;
  category: RoomItemCategory;
  unlockLevel: number;
  unlockXpRequired: number;
  descriptionUz: string;
  iconVisual: string;
  colorOptions: string[];
  dimensions?: { width: number; height: number; depth: number };
  defaultPosition: [number, number, number];
  defaultRotation?: [number, number, number];
}

export interface PlacedRoomItem {
  itemId: string;
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  active: boolean;
}

export interface UserRoomConfig {
  theme: 'cyberpunk' | 'scandi_wood' | 'dark_minimal' | 'retro_arcade';
  wallColor: string;
  floorColor: string;
  ambientLightColor: string;
  placedItems: Record<string, PlacedRoomItem>; // key is itemId
}

// ==========================================
// 3. SKILL TREE TYPES
// ==========================================

export type SkillBranchId = 
  | 'frontend' 
  | 'backend' 
  | 'database' 
  | 'cybersecurity' 
  | 'mobile' 
  | 'ai_ml' 
  | 'devops' 
  | 'design';

export type SkillNodeStatus = 'locked' | 'available' | 'in_progress' | 'completed';

export interface SkillNode {
  id: string;
  branchId: SkillBranchId;
  titleUz: string;
  descriptionUz: string;
  tier: number; // 1, 2, 3, 4, 5
  prerequisites: string[]; // parent node IDs
  associatedLessonIds: string[];
  xpReward: number;
  masteryPercentage: number;
  status: SkillNodeStatus;
  iconName: string;
  position: { x: number; y: number }; // 2D layout coordinates for canvas/grid
  keyConcepts: string[];
}

export interface SkillBranch {
  id: SkillBranchId;
  nameUz: string;
  nameEn: string;
  icon: string;
  accentColor: string;
  descriptionUz: string;
  nodes: SkillNode[];
}

// ==========================================
// 4. AI PERSONAL COACH TYPES
// ==========================================

export interface LearningDiagnostic {
  totalXp: number;
  overallLevel: number;
  completedLessonsCount: number;
  activeTrackName: string;
  studyStreakDays: number;
  weakTopics: string[];
  strongTopics: string[];
  nextRecommendedLesson: {
    id: string;
    titleUz: string;
    reasonUz: string;
  };
  recommendedQuests: string[];
}

export interface AICoachConsultation {
  id: string;
  query: string;
  replyUz: string;
  studyPlanSuggestions: string[];
  motivationalAdvice: string;
  timestamp: number;
}
