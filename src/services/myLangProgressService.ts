// ==========================================
// MYTECH ACADEMY — MYLANG PROGRESS SERVICE
// Supabase Cloud + LocalStorage Offline Sync
// Tracks CEFR A1-C2, Mastered Words, Repeated Exercises & Error Analysis
// ==========================================

import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { LanguageCode, CEFRLevel } from '../types/mylang';
import { MistakeRecord } from '../types/mylangInteractive';

export interface MyLangUserProgress {
  userId: string;
  langCode: LanguageCode;
  cefrLevel: CEFRLevel;
  lessonId: string;
  score: number;
  xpEarned: number;
  masteredWords: string[];
  mistakesCount: number;
  completedAt: string;
}

export interface MyLangStoredState {
  completedLessons: string[]; // lesson ids
  masteredWordsByLang: Record<string, string[]>;
  totalLangXp: number;
  lastDailyChallengeDate?: string;
  dailyChallengeStreak: number;
  recentMistakes: MistakeRecord[];
}

const STORAGE_KEY = 'mytech_mylang_progress_v2';

export class MyLangProgressService {
  private static loadLocalState(): MyLangStoredState {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('MyLang storage read error:', e);
    }
    return {
      completedLessons: [],
      masteredWordsByLang: {},
      totalLangXp: 0,
      dailyChallengeStreak: 1,
      recentMistakes: []
    };
  }

  private static saveLocalState(state: MyLangStoredState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('MyLang storage write error:', e);
    }
  }

  // Save lesson results to Supabase and LocalStorage
  public static async saveLessonProgress(params: {
    userId?: string;
    langCode: LanguageCode;
    cefrLevel: CEFRLevel;
    lessonId: string;
    lessonTitle: string;
    score: number;
    xpEarned: number;
    words: string[];
    mistakes: MistakeRecord[];
  }): Promise<{ success: boolean; cloudSynced: boolean }> {
    const state = this.loadLocalState();

    // Update completed lessons
    if (!state.completedLessons.includes(params.lessonId)) {
      state.completedLessons.push(params.lessonId);
    }

    // Update mastered words
    const existingWords = state.masteredWordsByLang[params.langCode] || [];
    const mergedWords = Array.from(new Set([...existingWords, ...params.words]));
    state.masteredWordsByLang[params.langCode] = mergedWords;

    // Update XP
    state.totalLangXp = (state.totalLangXp || 0) + params.xpEarned;

    // Update recent mistakes (keep last 50)
    if (params.mistakes && params.mistakes.length > 0) {
      state.recentMistakes = [...params.mistakes, ...state.recentMistakes].slice(0, 50);
    }

    this.saveLocalState(state);

    // Sync to Supabase if configured
    let cloudSynced = false;
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('mylang_progress').upsert({
          user_id: params.userId || 'guest_user',
          lang_code: params.langCode,
          cefr_level: params.cefrLevel,
          lesson_id: params.lessonId,
          score: params.score,
          xp_earned: params.xpEarned,
          mastered_words: params.words,
          mistakes_count: params.mistakes.length,
          completed_at: new Date().toISOString()
        });
        if (!error) cloudSynced = true;
      } catch (err) {
        console.warn('Supabase mylang sync warning:', err);
      }
    }

    return { success: true, cloudSynced };
  }

  // Get mastered words count for a language
  public static getMasteredWords(langCode: LanguageCode): string[] {
    const state = this.loadLocalState();
    return state.masteredWordsByLang[langCode] || [];
  }

  // Check if a specific lesson is completed
  public static isLessonCompleted(lessonId: string): boolean {
    const state = this.loadLocalState();
    return state.completedLessons.includes(lessonId);
  }

  // Get total completed lessons count for a language
  public static getCompletedCountForLang(langCode: LanguageCode): number {
    const state = this.loadLocalState();
    return state.completedLessons.filter(id => id.startsWith(langCode + '-')).length;
  }

  // Check Daily Challenge status
  public static isDailyChallengeDoneToday(): boolean {
    const state = this.loadLocalState();
    const today = new Date().toISOString().split('T')[0];
    return state.lastDailyChallengeDate === today;
  }

  // Complete Daily Challenge
  public static completeDailyChallenge(xpReward: number = 50): { streak: number } {
    const state = this.loadLocalState();
    const today = new Date().toISOString().split('T')[0];
    const lastDate = state.lastDailyChallengeDate;

    if (lastDate) {
      const diffTime = Math.abs(new Date(today).getTime() - new Date(lastDate).getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        state.dailyChallengeStreak = (state.dailyChallengeStreak || 1) + 1;
      } else if (diffDays > 1) {
        state.dailyChallengeStreak = 1;
      }
    } else {
      state.dailyChallengeStreak = 1;
    }

    state.lastDailyChallengeDate = today;
    state.totalLangXp = (state.totalLangXp || 0) + xpReward;
    this.saveLocalState(state);

    return { streak: state.dailyChallengeStreak };
  }

  // Get recent mistakes for error analysis review
  public static getRecentMistakes(): MistakeRecord[] {
    const state = this.loadLocalState();
    return state.recentMistakes || [];
  }
}
