// ============================================================================
// MYTECH ACADEMY — TECH WORLD EVENTS TYPES
// Recurring Tech Events, Hackathons, Submissions, Judging & Rewards
// ============================================================================

export type TechEventStatus = 'upcoming' | 'active' | 'judging' | 'completed';

export type TechEventCategory = 
  | 'coding' 
  | 'ai' 
  | 'robotics' 
  | 'frontend' 
  | 'database' 
  | 'gamedev' 
  | 'hackathon';

export interface TechEventJudgingCriterion {
  id: string;
  label: string;
  maxScore: number;
}

export interface TechEventReward {
  place: string;
  xp: number;
  badgeName: string;
}

export interface TechEventSubmission {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  projectTitle: string;
  repoUrl?: string;
  demoUrl?: string;
  codeSnippet?: string;
  description: string;
  submittedAt: string;
  score?: number;
  feedback?: string;
}

export interface TechEvent {
  id: string;
  titleUz: string;
  tagline: string;
  category: TechEventCategory;
  status: TechEventStatus;
  startDate: string;
  endDate: string;
  bannerColor: string;
  description: string;
  taskRequirements: string[];
  judgingCriteria: TechEventJudgingCriterion[];
  rewards: TechEventReward[];
  participantsCount: number;
  isCustomAdmin?: boolean;
}
