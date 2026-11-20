// ==========================================
// MYTECH ACADEMY — AI MENTOR TYPES
// 5 Specialized Teaching Modes & Deep Code Diagnostics
// ==========================================

export type MentorLearningMode = 
  | 'teacher'        // 1. Teacher Mode: Tushuntirish rejimi, tushunchalar va analogiyalar
  | 'code_review'    // 2. Code Review: Kod strukturasini tekshirish, Clean Code, xavfsizlik
  | 'debug'          // 3. Debug Mode: Xatolarni aniqlash, ildiz sababi va tuzatish
  | 'hint'           // 4. Hint Mode: To'g'ridan-to'g'ri yechim bermasdan, bosqichma-bosqich yordam
  | 'challenge'      // 5. Challenge Mode: Amaliy masalalar, intervyu va sinovlar
  | 'beginner'       // Backwards-compatible alias for teacher
  | 'deep'           // Backwards-compatible alias
  | 'practice'       // Backwards-compatible alias
  | 'project'        // Backwards-compatible alias
  | 'interview';     // Backwards-compatible alias

export type TeachingMethod = 'socratic' | 'direct';

export interface CodeLineAnalysis {
  lineNumber: number;
  code: string;
  explanation: string;
  tokens?: {
    token: string;
    meaning: string;
    role: string;
    rule?: string;
  }[];
}

export interface InteractiveCodeAnalysis {
  originalCode: string;
  language: string;
  purpose: string;
  howItWorksStepByStep: string[];
  lines: CodeLineAnalysis[];
  expectedOutput: string;
  detectedErrors: {
    title: string;
    description: string;
    severity: 'error' | 'warning' | 'info';
    suggestedFix: string;
    lineNumber?: number;
  }[];
  improvedCode: string;
  improvementsExplanation: string[];
  pedagogicalHints: string[];
}

export interface MentorMessage {
  id: string;
  sender: 'user' | 'mentor';
  content: string;
  timestamp: string;
  mode: MentorLearningMode;
  codeAnalysis?: InteractiveCodeAnalysis;
  isSocratic?: boolean;
  hints?: string[];
  currentHintIndex?: number;
  tokensCount?: number;
}

export interface MentorConversation {
  id: string;
  title: string;
  topic: string;
  mode: MentorLearningMode;
  isSocratic: boolean;
  createdAt: string;
  updatedAt: string;
  messages: MentorMessage[];
}

export interface MentorStatus {
  isConfigured: boolean;
  source: 'env' | 'user' | 'offline';
  modelName: string;
  message: string;
}
