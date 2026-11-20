// ==========================================
// MYTECH ACADEMY — 3D BOSS CHALLENGES TYPES
// 8-Tier Boss Arena with Automated Test Runner
// ==========================================

export type BossTier = 
  | 'html' 
  | 'css' 
  | 'javascript' 
  | 'react' 
  | 'python' 
  | 'backend' 
  | 'database' 
  | 'ai';

export type BossChallengeType = 
  | 'bug_fixing' 
  | 'code_writing' 
  | 'build_component' 
  | 'build_website' 
  | 'logic_challenge' 
  | 'real_project';

export interface BossTestCase {
  id: string;
  description: string;
  testFn: string; // Evaluated in isolated sandbox
  damage: number; // Damage dealt to Boss when this test passes
  hint?: string;
}

export interface BossAttack {
  name: string;
  description: string;
  damage: number;
  effect: 'shake' | 'glitch' | 'fire' | 'freeze' | 'pulse';
}

export interface BossChallenge {
  id: string;
  tier: BossTier;
  challengeType?: BossChallengeType;
  order: number;
  name: string;
  titleUz: string;
  subtitleUz: string;
  descriptionUz: string;
  loreUz: string;
  maxHp: number;
  requiredLevel: number;
  starterCode: string;
  language: 'html' | 'css' | 'javascript' | 'python';
  solutionTemplate: string;
  testCases: BossTestCase[];
  attacks: BossAttack[];
  xpReward: number;
  badgeReward: {
    id: string;
    nameUz: string;
    icon: string;
    color: string;
  };
  unlockItem?: {
    id: string;
    nameUz: string;
    slot: 'helmet' | 'armor' | 'aura' | 'accessory' | 'weapon';
  };
  visualTheme: {
    primaryColor: string;
    secondaryColor: string;
    glowColor: string;
    particleCount: number;
    arenaBackground: string;
  };
}

export interface BossBattleState {
  bossHp: number;
  playerHp: number;
  maxPlayerHp: number;
  isAttacking: boolean;
  bossState: 'idle' | 'attack' | 'damage' | 'defeated';
  passedCount: number;
  totalTests: number;
  testResults: {
    testId: string;
    passed: boolean;
    error?: string;
  }[];
  isComplete: boolean;
  isDefeated: boolean;
  timeRemaining?: number;
}
