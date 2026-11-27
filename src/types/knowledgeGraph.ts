// ============================================================================
// MYTECH ACADEMY — KNOWLEDGE GRAPH SYSTEM TYPES
// Conceptual Dependencies, Prerequisite Validation, Mastery Verification
// ============================================================================

export type KnowledgeDomain = 
  | 'frontend' 
  | 'javascript' 
  | 'react' 
  | 'python' 
  | 'ai' 
  | 'robotics' 
  | 'backend';

export type NodeMasteryStatus = 
  | 'mastered'          // Verified through passed tasks/quizzes
  | 'ready_to_learn'    // All prerequisites satisfied, unlocked
  | 'in_progress'       // Partially completed
  | 'locked';           // Missing prerequisite concepts

export interface KnowledgeNode {
  id: string;
  name: string;
  nameUz: string;
  domain: KnowledgeDomain;
  level: number; // 1-5
  description: string;
  prerequisites: string[]; // List of Node IDs that must be mastered first
  linkedLessonIds: string[];
  verificationCriteria: {
    minQuizScore?: number;
    requiredClassworkCount?: number;
    requireBugHunterId?: string;
  };
  coordinates: { x: number; y: number }; // 2D layout coordinates for visual graph
}

export interface NodeMasteryState {
  nodeId: string;
  status: NodeMasteryStatus;
  score: number; // 0-100%
  missingPrereqNames: string[];
  completedPrereqsCount: number;
  totalPrereqsCount: number;
}
