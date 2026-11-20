// ==========================================
// MYTECH ACADEMY — MEGA UPDATE 2.0 ECOSYSTEM TYPES
// Unifies Project Lab, Code Arena, Virtual IT Lab, Code Visualizer,
// Achievements Collection & Personal Digital Workspace
// ==========================================

import { TrackId } from './index';

// ------------------------------------------
// 1. PROJECT LABORATORY TYPES
// ------------------------------------------
export interface ProjectVersion {
  id: string;
  projectId: string;
  versionNumber: number;
  title: string;
  codeHtml: string;
  codeCss: string;
  codeJs: string;
  notes?: string;
  createdAt: string;
}

export interface ProjectTemplate {
  id: string;
  titleUz: string;
  descriptionUz: string;
  category: 'frontend' | 'fullstack' | 'utility' | 'react';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  initialHtml: string;
  initialCss: string;
  initialJs: string;
  tags: string[];
}

export interface LabProject {
  id: string;
  userId?: string;
  title: string;
  description: string;
  category: string;
  html: string;
  css: string;
  js: string;
  versions: ProjectVersion[];
  inPortfolio: boolean;
  createdAt: string;
  updatedAt: string;
}

// ------------------------------------------
// 2. CODE ARENA TYPES
// ------------------------------------------
export type CompetitionMode = 
  | 'solo' 
  | '1v1' 
  | 'group' 
  | 'daily' 
  | 'tournament';

export interface ArenaTestCase {
  id: string;
  inputDescription: string;
  expectedOutput: string;
  testFn: string; // Evaluated safely
  isHidden?: boolean;
}

export interface ArenaChallenge {
  id: string;
  mode: CompetitionMode;
  titleUz: string;
  descriptionUz: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Master';
  timeLimitSeconds: number;
  starterCode: string;
  solutionCode?: string;
  testCases: ArenaTestCase[];
  xpReward: number;
  tags: string[];
}

export interface ArenaParticipant {
  id: string;
  username: string;
  avatarUrl?: string;
  level: number;
  progressPercent: number;
  status: 'coding' | 'testing' | 'submitted' | 'failed';
  timeSpentSeconds: number;
  score: number;
  isCurrentUser?: boolean;
}

export interface ArenaSubmission {
  id: string;
  challengeId: string;
  userId: string;
  code: string;
  passedCount: number;
  totalCount: number;
  timeSpentSeconds: number;
  score: number;
  status: 'passed' | 'failed';
  awardedXp: number;
  submittedAt: string;
}

// ------------------------------------------
// 3. VIRTUAL IT LAB TYPES
// ------------------------------------------
export type LabModuleType = 
  | 'linux' 
  | 'git' 
  | 'sql' 
  | 'html-css' 
  | 'javascript' 
  | 'api-testing' 
  | 'python';

export interface LabTask {
  id: string;
  titleUz: string;
  goalUz: string;
  instructionUz: string;
  hintUz?: string;
  validatorFn: (state: any) => { passed: boolean; feedback: string };
  xpReward: number;
}

export interface VirtualFile {
  name: string;
  type: 'file' | 'dir';
  content?: string;
  permissions?: string;
  children?: Record<string, VirtualFile>;
}

export interface SqlQueryResult {
  columns: string[];
  rows: (string | number | null)[][];
  rowCount: number;
  executionTimeMs: number;
  error?: string;
}

// ------------------------------------------
// 4. CODE VISUALIZER TYPES
// ------------------------------------------
export type VisualizerLanguage = 'javascript' | 'python' | 'algorithm';

export interface VisualizerVariable {
  name: string;
  value: any;
  type: string;
  changed?: boolean;
}

export interface VisualizerStep {
  stepNumber: number;
  lineNumber: number;
  codeLine: string;
  explanationUz: string;
  variables: VisualizerVariable[];
  callStack: string[];
  consoleLogs: string[];
  highlightElements?: string[];
  arrayState?: (number | string)[];
  activeIndices?: number[];
  comparingIndices?: number[];
}

export interface VisualizerAlgorithmPreset {
  id: string;
  nameUz: string;
  category: 'javascript' | 'python' | 'algorithm';
  descriptionUz: string;
  code: string;
  defaultInput?: any;
}

// ------------------------------------------
// 5. ACHIEVEMENT COLLECTION TYPES
// ------------------------------------------
export type AchievementCategory = 
  | 'learning' 
  | 'programming' 
  | 'projects' 
  | 'boss_battles' 
  | 'competitions' 
  | 'consistency' 
  | 'special';

export interface AchievementItem {
  id: string;
  titleUz: string;
  descriptionUz: string;
  category: AchievementCategory;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  icon: string;
  badge3DType: 'bronze_medal' | 'silver_medal' | 'gold_shield' | 'quantum_gem';
  unlockConditionUz: string;
  checkUnlocked: (progress: any, context?: any) => boolean;
  getProgress: (progress: any, context?: any) => { current: number; target: number; percentage: number };
  xpReward: number;
  unlockedAt?: string;
}

// ------------------------------------------
// 6. PERSONAL DIGITAL WORKSPACE TYPES
// ------------------------------------------
export interface WorkspaceSnippet {
  id: string;
  title: string;
  language: 'javascript' | 'typescript' | 'python' | 'html' | 'css' | 'sql' | 'bash';
  code: string;
  tags: string[];
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkspaceNote {
  id: string;
  title: string;
  category: string;
  content: string; // Markdown
  tags: string[];
  isPinned?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WorkspaceTask {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  relatedModule?: string;
  createdAt: string;
  completedAt?: string;
}

export interface WorkspaceBookmark {
  id: string;
  title: string;
  url: string;
  category: string;
  icon?: string;
  notes?: string;
  createdAt: string;
}
