// ============================================================================
// MYTECH ACADEMY — CENTRAL AI BRAIN TYPE DEFINITIONS
// Unified intelligent educational orchestration, routing, memory & intelligence
// ============================================================================

import { AITierLevel } from './aiTier';
import { EmotionState, CompanionId } from './companion';
import { LearningWorldId } from './universe';

export type AIDomain = 
  | 'coding' 
  | 'pedagogy' 
  | 'project' 
  | 'robotics' 
  | 'career' 
  | 'companion';

export type AIIntent =
  | 'explain_code'
  | 'debug_error'
  | 'lesson_concept'
  | 'project_advice'
  | 'robotics_hardware'
  | 'career_guidance'
  | 'review_revision'
  | 'general_chat';

export interface BrainMemoryItem {
  id: string;
  category: 'topic' | 'mistake' | 'preference' | 'project';
  text: string;
  sourceLessonId?: string;
  confidence: number; // 0.0 - 1.0
  createdAt: string;
  updatedAt: string;
}

export interface LearningContextSnapshot {
  userLevel: number;
  xp: number;
  enrolledTracks: string[];
  completedLessonsCount: number;
  completedUniverseSectorsCount: number;
  activeWorldId?: LearningWorldId;
  activeLessonTitle?: string;
  weakTopics: string[];
  dueRevisions: { id: string; title: string; intervalDays: number }[];
  recentMistakes: string[];
  learningGoals: string[];
}

export interface BrainQueryContext {
  code?: string;
  language?: string;
  error?: string;
  lessonId?: string;
  lessonTitle?: string;
  worldId?: LearningWorldId;
  sectorId?: string;
  companionId?: CompanionId;
  customInstructions?: string;
}

export interface BrainQueryRequest {
  query: string;
  domain?: AIDomain;
  intent?: AIIntent;
  context?: BrainQueryContext;
  requestedTier?: AITierLevel;
  abortSignal?: AbortSignal;
}

export interface BrainSuggestedAction {
  id: string;
  label: string;
  actionType: 'navigate_lesson' | 'start_drill' | 'open_editor' | 'review_topic' | 'custom';
  targetRoute?: string;
  payload?: any;
}

export interface BrainQueryResponse {
  text: string;
  routedDomain: AIDomain;
  modelUsed: string;
  companionEmotion: EmotionState;
  suggestedActions: BrainSuggestedAction[];
  latencyMs: number;
  tokenEstimate: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  source: 'edge_proxy' | 'user_key' | 'offline_fallback';
}

export interface ProactiveRecommendation {
  id: string;
  type: 'next_lesson' | 'spaced_revision' | 'weakness_drill' | 'universe_sector' | 'project_challenge';
  title: string;
  description: string;
  reason: string;
  targetRoute: string;
  priority: 'high' | 'medium' | 'low';
  xpReward: number;
}
