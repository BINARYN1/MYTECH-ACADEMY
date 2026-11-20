// ==========================================
// MYTECH ACADEMY — CENTRALIZED XP IDEMPOTENCY SERVICE
// Prevents duplicate XP exploitation across all systems:
// Boss Battles, Quests, Projects, Challenges & Lessons
// ==========================================

import { supabase } from '../lib/supabase';

const STORAGE_XP_TRANSACTIONS_KEY = 'mytech_xp_transactions_log';

export interface XPTransaction {
  id: string; // Unique transaction key, e.g. "boss_defeat_boss-html"
  userId?: string;
  sourceType: 'boss_defeat' | 'quest_reward' | 'project_milestone' | 'lesson_complete' | 'daily_streak' | 'arena_win' | 'achievement_claim' | 'lab_complete';
  sourceId: string;
  amount: number;
  createdAt: string;
}

export class XPTransactionService {
  /**
   * Get all local completed XP transaction IDs
   */
  static getLoggedTransactions(): Record<string, XPTransaction> {
    try {
      const data = localStorage.getItem(STORAGE_XP_TRANSACTIONS_KEY);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      console.error('Failed to load XP transactions:', e);
      return {};
    }
  }

  /**
   * Check if a specific transaction was already awarded
   */
  static isTransactionAwarded(transactionId: string): boolean {
    const transactions = this.getLoggedTransactions();
    return Boolean(transactions[transactionId]);
  }

  /**
   * Claim XP idempotently.
   * Returns true if newly awarded, false if already awarded earlier.
   */
  static async claimIdempotentXP(
    transactionId: string,
    sourceType: XPTransaction['sourceType'],
    sourceId: string,
    amount: number,
    userId?: string
  ): Promise<{ success: boolean; alreadyAwarded: boolean; awardedAmount: number }> {
    const transactions = this.getLoggedTransactions();

    if (transactions[transactionId]) {
      return {
        success: true,
        alreadyAwarded: true,
        awardedAmount: 0
      };
    }

    const newTx: XPTransaction = {
      id: transactionId,
      userId,
      sourceType,
      sourceId,
      amount,
      createdAt: new Date().toISOString()
    };

    transactions[transactionId] = newTx;
    try {
      localStorage.setItem(STORAGE_XP_TRANSACTIONS_KEY, JSON.stringify(transactions));
    } catch (e) {
      console.error('Failed to persist XP transaction locally:', e);
    }

    // Try background sync with Supabase if online
    try {
      if (supabase && userId) {
        await (supabase as any).from('xp_transactions').insert({
          id: transactionId,
          user_id: userId,
          source_type: sourceType,
          source_id: sourceId,
          amount,
          created_at: newTx.createdAt
        });
      }
    } catch (_) {
      // Offline fallback is already stored in localStorage
    }

    return {
      success: true,
      alreadyAwarded: false,
      awardedAmount: amount
    };
  }

  /**
   * Reset/clear transactions (for debug/admin testing)
   */
  static clearTransactions(): void {
    localStorage.removeItem(STORAGE_XP_TRANSACTIONS_KEY);
  }
}
