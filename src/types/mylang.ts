// ==========================================
// MYTECH ACADEMY — MYLANG SYSTEM TYPES
// 8 Languages, CEFR A1-C2, Spaced Repetition & Pronunciation
// ==========================================

export type LanguageCode = 'en' | 'de' | 'ja' | 'ko' | 'fr' | 'es' | 'ru' | 'zh';

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface LanguageMeta {
  code: LanguageCode;
  nameUz: string;
  nativeName: string;
  flag: string;
  speechCode: string; // e.g. 'en-US', 'ja-JP', 'de-DE'
  descriptionUz: string;
  accentColor: string;
  alphabetName: string;
}

export interface VocabItem {
  id: string;
  term: string;
  phonetic: string;
  uzbekTranslation: string;
  partOfSpeech: string;
  exampleTarget: string;
  exampleUzbek: string;
}

export interface GrammarRule {
  id: string;
  titleUz: string;
  ruleExplanationUz: string;
  formula: string;
  examples: {
    target: string;
    uzbek: string;
    explanation?: string;
  }[];
}

export interface PronunciationChallenge {
  id: string;
  sentenceTarget: string;
  phonetic: string;
  uzbekTranslation: string;
  targetAudioLang: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface LanguageDialogueTurn {
  speaker: 'companion' | 'user';
  textTarget: string;
  phonetic: string;
  textUzbek: string;
}

export interface MyLangLesson {
  id: string;
  langCode: LanguageCode;
  cefrLevel: CEFRLevel;
  lessonOrder: number;
  titleUz: string;
  titleTarget: string;
  overviewUz: string;
  vocabulary: VocabItem[];
  grammar: GrammarRule[];
  pronunciationChallenges: PronunciationChallenge[];
  dialogue: LanguageDialogueTurn[];
}

export interface SRSFlashcardState {
  cardId: string;
  langCode: LanguageCode;
  repetitions: number;
  easeFactor: number;
  intervalDays: number;
  nextReviewDate: number; // timestamp
  lastReviewedDate?: number;
}

export interface UserLanguageProgress {
  langCode: LanguageCode;
  completedLessons: string[];
  currentLessonId: string;
  xp: number;
  streakDays: number;
  lastPracticeDate?: string;
  srsCards: Record<string, SRSFlashcardState>;
}
