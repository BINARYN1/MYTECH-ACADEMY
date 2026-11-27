// ============================================================================
// MYTECH ACADEMY — 3D LEARNING UNIVERSE TYPE DEFINITIONS
// Persistent Interactive Technology Worlds, Sectors, Waypoints & Progression
// ============================================================================

export type LearningWorldId =
  | 'html'
  | 'css'
  | 'javascript'
  | 'react'
  | 'python'
  | 'backend'
  | 'ai'
  | 'robotics'
  | 'cyber'
  | 'gamedev';

export type WorldSectorType = 'lesson' | 'checkpoint' | 'challenge' | 'project' | 'boss';

export interface SectorValidationRule {
  id: string;
  label: string;
  check: (code: string) => boolean;
  errorMessage: string;
  hint?: string;
}

export interface WorldSectorNode {
  id: string;
  title: string;
  titleUz: string;
  subtitle: string;
  type: WorldSectorType;
  coordinates: [number, number, number]; // 3D local position in world
  description: string;
  xpReward: number;
  requiredNodeId?: string; // Prerequisite node
  lessonId?: string;       // Linked core curriculum lesson
  language: 'html' | 'css' | 'javascript' | 'python' | 'cpp';
  starterCode: string;
  solutionCode?: string;
  objective: string;
  theorySummary: string;
  hints: string[];
  validationRules: SectorValidationRule[];
}

export interface LearningWorld {
  id: LearningWorldId;
  name: string;
  titleUz: string;
  tagline: string;
  category: string;
  description: string;
  accentColor: string;
  emissiveColor: string;
  galaxyCoords: [number, number, number]; // Position in 3D Universe Map
  unlockedLevel: number;
  shape: 'citadel' | 'sphere' | 'torus' | 'octahedron' | 'icosahedron' | 'dodecahedron' | 'ring';
  sectors: WorldSectorNode[];
}

export interface UniverseProgressionState {
  completedNodeIds: string[];
  activeWorldId: LearningWorldId;
  activeNodeId?: string;
  totalUniverseXP: number;
}
