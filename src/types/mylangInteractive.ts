// ==========================================
// MYTECH ACADEMY — MYLANG INTERACTIVE SYSTEM TYPES
// Phased learning: Teach -> Examples -> Games -> Review -> Summary
// ==========================================

import { LanguageCode, CEFRLevel } from './mylang';

export type LessonStage = 
  | 'learn'              // 1. Yangi so'z yoki mavzuni tushuntirish (Audio, rasm, misollar)
  | 'word_match'         // 2. O'yin 1: Word Matching — so'zlarni ma'nosi bilan moslashtirish
  | 'picture_challenge'  // 3. O'yin 2: Picture Challenge — rasmga mos so'zni topish
  | 'word_memory'        // 4. O'yin 3: Word Memory — so'zlarni eslab qolish o'yini
  | 'missing_letter'     // 5. O'yin 4: Missing Letters — tushib qolgan harflarni to'ldirish
  | 'listen_type'        // 6. O'yin 5: Listen & Type — talaffuzni eshitib, so'zni yozish
  | 'sentence_builder'   // 7. O'yin 6: Sentence Builder — so'zlardan gap tuzish
  | 'pronunciation'      // 8. O'yin 7: Pronunciation Practice — talaffuzni mashq qilish
  | 'summary';           // 9. Yakuniy natija va xatolar tahlili

export interface MistakeRecord {
  id: string;
  stageName: string;
  questionPrompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanationUz: string;
}

export interface ListenTypeChallenge {
  id: string;
  targetWord: string;
  uzbekTranslation: string;
  hintUz: string;
  emoji?: string;
}

export interface PronunciationChallenge {
  id: string;
  targetPhrase: string;
  phonetic: string;
  uzbekTranslation: string;
  tipUz: string;
}

export interface DailyChallengeItem {
  id: string;
  type: 'match' | 'picture' | 'listen' | 'letter' | 'sentence';
  titleUz: string;
  targetText: string;
  options: string[];
  correctAnswer: string;
  explanationUz: string;
  audioPrompt?: string;
  emoji?: string;
}

export interface InteractiveVocabItem {
  id: string;
  targetWord: string;
  uzbekTranslation: string;
  phonetic: string;
  emoji: string;
  exampleSentenceTarget: string;
  exampleSentenceUzbek: string;
}

export interface WordBuilderChallenge {
  id: string;
  targetWord: string;
  uzbekTranslation: string;
  emoji: string;
  scrambledLetters: string[];
}

export interface PictureMatchPair {
  id: string;
  targetWord: string;
  uzbekTranslation: string;
  emoji: string;
}

export interface MemoryCardTile {
  uid: string;
  pairId: string;
  text: string;
  subtext?: string;
  type: 'target' | 'uzbek';
  isFlipped: boolean;
  isMatched: boolean;
}

export interface MissingLetterChallenge {
  id: string;
  fullWord: string;
  displayWord: string; // e.g. "A _ P L E"
  missingLetter: string;
  options: string[];
  uzbekTranslation: string;
  emoji: string;
}

export interface SentenceBuilderChallenge {
  id: string;
  targetSentence: string;
  scrambledWords: string[];
  uzbekTranslation: string;
}

export interface InteractiveLessonPlan {
  id: string;
  langCode: LanguageCode;
  cefrLevel: CEFRLevel;
  topicTitleUz: string;
  topicTitleTarget: string;
  topicIcon: string;
  vocabulary: InteractiveVocabItem[];
  wordBuilderChallenges: WordBuilderChallenge[];
  pictureMatchPairs: PictureMatchPair[];
  missingLetterChallenges: MissingLetterChallenge[];
  sentenceBuilderChallenges: SentenceBuilderChallenge[];
  listenTypeChallenges?: ListenTypeChallenge[];
  pronunciationChallenges?: PronunciationChallenge[];
}

export type FeedbackType = 'bug' | 'translation' | 'audio' | 'suggestion';
export type FeedbackStatus = 'new' | 'investigating' | 'resolved';

export interface StudentFeedbackRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  langCode: LanguageCode;
  lessonId: string;
  lessonTitle: string;
  feedbackType: FeedbackType;
  message: string;
  status: FeedbackStatus;
  createdAt: string;
  adminNotes?: string;
}
