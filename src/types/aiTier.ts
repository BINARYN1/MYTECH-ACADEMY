// ============================================================================
// MYTECH ACADEMY — 5 AI DARAJASI (AI LEVELS & 3D CHARACTERS)
// Types for Basic, Standard, Advanced, Expert, Premium AI Levels
// ============================================================================

export type AITierLevel = 'Basic' | 'Standard' | 'Advanced' | 'Expert' | 'Premium';

export type AICharacterState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'celebrating';

export interface AIVoiceProfile {
  voiceName: string;
  pitch: number;          // Web Speech API pitch (0.1 to 2)
  rate: number;           // Web Speech API rate (0.1 to 2)
  toneUz: string;         // Uzbek description of the vocal tone
  accent: string;         // Locale accent code (e.g. uz-UZ, en-US)
  welcomePhrase: string;  // First audio speech when loaded
}

export interface AICharacterVisual {
  silhouetteType: 'aero_scout' | 'nexus_guardian' | 'quantum_archon' | 'solaris_apex' | 'singularity_sovereign';
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  glowColor: string;
  ambientLightColor: string;
  particleColor: string;
  badgeGradient: string;
  hologramColor: string;
  meshScale: number;
}

export interface AICapabilities {
  codeGeneration: boolean;
  deepReasoning: boolean;
  multimodalVision: boolean;
  voiceSpeech: boolean;
  securityAudit: boolean;
  autonomousPlanning: boolean;
  contextWindow: string;
  maxOutputTokens: number;
  dailyRequestLimit: number;
  avgLatencyMs: number;
  benchmarkScore: number; // 0 to 100
}

export interface AITierDefinition {
  tier: AITierLevel;
  code: string;
  name: string;
  titleUz: string;
  characterName: string;
  codename: string;
  taglineUz: string;
  loreUz: string;
  personalityUz: string;
  provider: 'Google Gemini' | 'Anthropic Claude' | 'OpenAI GPT' | 'DeepSeek';
  modelIdentifier: string;
  status: 'optimal' | 'operational' | 'high_load' | 'maintenance';
  visual: AICharacterVisual;
  voice: AIVoiceProfile;
  capabilities: AICapabilities;
  tasks: string[];
  samplePrompts: string[];
  systemPrompt: string;
  interactionPhrases: {
    greeting: string[];
    listening: string[];
    thinking: string[];
    success: string[];
    errorHelp: string[];
  };
}
