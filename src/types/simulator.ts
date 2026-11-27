// ============================================================================
// MYTECH ACADEMY — REAL-WORLD SIMULATOR TYPES
// 8 Virtual IT Labs: Frontend, Backend, Database, Networking, Security, Robotics, AI, GameDev
// ============================================================================

export type SimulatorLabId = 
  | 'frontend' 
  | 'backend' 
  | 'database' 
  | 'networking' 
  | 'cybersecurity' 
  | 'robotics' 
  | 'ai' 
  | 'gamedev';

export interface SimulatorExperimentStep {
  id: string;
  instruction: string;
  expectedCondition: string;
  isCompleted: boolean;
}

export interface SimulatorExperiment {
  id: string;
  labId: SimulatorLabId;
  titleUz: string;
  tagline: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  objective: string;
  theorySummary: string;
  starterConfig: Record<string, any>;
  steps: SimulatorExperimentStep[];
  xpReward: number;
}

export interface SimulatorLabMeta {
  id: SimulatorLabId;
  name: string;
  nameUz: string;
  category: string;
  description: string;
  accentColor: string;
  experiments: SimulatorExperiment[];
}
