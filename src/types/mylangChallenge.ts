// ==========================================
// MYLANG — VOCABULARY & LISTENING CHALLENGE TYPES
// 3 Stages: Learn -> Image Challenge -> Listen & Type
// ==========================================

export type ChallengeStage = 'learn' | 'image_challenge' | 'listen_and_type' | 'result';

export interface ChallengeWordItem {
  id: string;
  wordEn: string;
  wordUz: string;
  phonetic: string;
  partOfSpeech: string;
  iconVisual: string; // Emoji or SVG visual
  imageUrl?: string;
  hintEn: string;
}

export interface SentenceChallenge {
  id: string;
  sentenceEn: string;
  sentenceUz: string;
  keyWordsUsed: string[];
  grammarNotesUz: string;
  audioVoiceLang: string; // e.g. 'en-US', 'en-GB'
}

export interface ChallengeTopic {
  id: string;
  titleUz: string;
  titleEn: string;
  descriptionUz: string;
  level: 'Beginner' | 'Elementary' | 'Intermediate';
  icon: string;
  words: ChallengeWordItem[];
  sentences: SentenceChallenge[];
}

export interface WordDiffResult {
  expected: string;
  actual: string;
  isCorrect: boolean;
  type: 'correct' | 'typo' | 'missing' | 'extra';
}

export interface ListeningAttemptResult {
  targetSentence: string;
  userInput: string;
  accuracyScore: number; // 0 - 100
  diffTokens: WordDiffResult[];
  grammarExplanationUz: string;
  translationUz: string;
  earnedXp: number;
}
