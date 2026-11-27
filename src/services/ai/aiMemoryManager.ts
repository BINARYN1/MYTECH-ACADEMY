// ============================================================================
// MYTECH ACADEMY — STRUCTURED EDUCATIONAL AI MEMORY MANAGER
// Persists learning insights, repeated mistakes, and preferences with user privacy controls
// ============================================================================

import { BrainMemoryItem } from '../../types/aiBrain';

const AI_BRAIN_MEMORY_KEY = 'mytech_ai_brain_memory_v1';

export class AIMemoryManager {
  /**
   * Get all stored educational memories
   */
  public static getMemories(): BrainMemoryItem[] {
    try {
      const raw = localStorage.getItem(AI_BRAIN_MEMORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to parse AI memories:', e);
    }
    return [];
  }

  /**
   * Save memories array to storage
   */
  private static saveMemories(memories: BrainMemoryItem[]): void {
    try {
      localStorage.setItem(AI_BRAIN_MEMORY_KEY, JSON.stringify(memories));
    } catch (e) {
      console.warn('Failed to save AI memories:', e);
    }
  }

  /**
   * Add a new memory item
   */
  public static addMemory(params: {
    category: BrainMemoryItem['category'];
    text: string;
    sourceLessonId?: string;
    confidence?: number;
  }): BrainMemoryItem {
    const memories = this.getMemories();

    // Avoid exact duplicates
    const existingIndex = memories.findIndex(
      (m) => m.category === params.category && m.text.toLowerCase() === params.text.toLowerCase()
    );

    const now = new Date().toISOString();

    if (existingIndex >= 0) {
      memories[existingIndex].updatedAt = now;
      memories[existingIndex].confidence = Math.min(1.0, memories[existingIndex].confidence + 0.1);
      this.saveMemories(memories);
      return memories[existingIndex];
    }

    const newItem: BrainMemoryItem = {
      id: `mem-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      category: params.category,
      text: params.text.trim(),
      sourceLessonId: params.sourceLessonId,
      confidence: params.confidence ?? 0.8,
      createdAt: now,
      updatedAt: now
    };

    // Keep at most 50 structured memories
    const updated = [newItem, ...memories].slice(0, 50);
    this.saveMemories(updated);
    return newItem;
  }

  /**
   * Delete a specific memory item
   */
  public static removeMemory(id: string): void {
    const memories = this.getMemories().filter((m) => m.id !== id);
    this.saveMemories(memories);
  }

  /**
   * Clear all memories (Privacy control)
   */
  public static clearAllMemories(): void {
    try {
      localStorage.removeItem(AI_BRAIN_MEMORY_KEY);
    } catch (e) {
      console.warn('Failed to clear AI memories:', e);
    }
  }

  /**
   * Automatically record an educational mistake pattern
   */
  public static recordMistake(topic: string, details: string): void {
    this.addMemory({
      category: 'mistake',
      text: `${topic}: ${details}`
    });
  }

  /**
   * Automatically record a mastered topic or preference
   */
  public static recordMastery(topic: string): void {
    this.addMemory({
      category: 'topic',
      text: `O'rganildi va o'zlashtirildi: ${topic}`
    });
  }

  /**
   * Formats top memories into a compact snippet for system prompt injection (~100 tokens)
   */
  public static getMemorySummaryForPrompt(): string {
    const memories = this.getMemories();
    if (memories.length === 0) return '';

    const recentMistakes = memories
      .filter((m) => m.category === 'mistake')
      .slice(0, 3)
      .map((m) => m.text);

    const keyTopics = memories
      .filter((m) => m.category === 'topic')
      .slice(0, 3)
      .map((m) => m.text);

    const lines: string[] = ['[AI XOTIRA VA TAJRIBA]'];
    if (recentMistakes.length > 0) {
      lines.push(`- O'quvchining o'tmishdagi xatoliklari: ${recentMistakes.join('; ')}`);
    }
    if (keyTopics.length > 0) {
      lines.push(`- Oldin o'rganilgan mavzular: ${keyTopics.join('; ')}`);
    }

    return lines.join('\n');
  }
}
