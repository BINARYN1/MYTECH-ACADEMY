// ============================================================================
// MYTECH ACADEMY — UNIVERSE PROGRESSION SERVICE
// Manages completed sectors, unlocks, XP rewards, and world progress
// ============================================================================

import { LEARNING_WORLDS } from '../data/universeData';
import { LearningWorldId, WorldSectorNode, UniverseProgressionState } from '../types/universe';
import { XPTransactionService } from './xpTransactionService';

const UNIVERSE_PROGRESSION_KEY = 'mytech_universe_progression_state';

export interface WorldProgressSummary {
  worldId: LearningWorldId;
  totalSectors: number;
  completedSectors: number;
  percent: number;
  isUnlocked: boolean;
  unlockedLevel: number;
}

export class UniverseProgressionService {
  /**
   * Load progression state from local storage with safe fallback
   */
  static getProgressionState(): UniverseProgressionState {
    try {
      const raw = localStorage.getItem(UNIVERSE_PROGRESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          completedNodeIds: Array.isArray(parsed.completedNodeIds) ? parsed.completedNodeIds : [],
          activeWorldId: parsed.activeWorldId || 'html',
          activeNodeId: parsed.activeNodeId,
          totalUniverseXP: typeof parsed.totalUniverseXP === 'number' ? parsed.totalUniverseXP : 0
        };
      }
    } catch (e) {
      console.error('Failed to load universe progression state:', e);
    }

    return {
      completedNodeIds: [],
      activeWorldId: 'html',
      totalUniverseXP: 0
    };
  }

  /**
   * Save progression state
   */
  static saveProgressionState(state: UniverseProgressionState): void {
    try {
      localStorage.setItem(UNIVERSE_PROGRESSION_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save universe progression state:', e);
    }
  }

  /**
   * Check if a specific sector node is completed
   */
  static isNodeCompleted(nodeId: string): boolean {
    const state = this.getProgressionState();
    return state.completedNodeIds.includes(nodeId);
  }

  /**
   * Check if a sector node is unlocked
   * The first node in a world is always unlocked; subsequent nodes require prerequisite
   */
  static isNodeUnlocked(worldId: LearningWorldId, nodeId: string): boolean {
    const world = LEARNING_WORLDS[worldId];
    if (!world || !world.sectors || world.sectors.length === 0) return false;

    const sectorIndex = world.sectors.findIndex(s => s.id === nodeId);
    if (sectorIndex === -1) return false;

    // First node is unlocked by default
    if (sectorIndex === 0) return true;

    const sector = world.sectors[sectorIndex];
    if (sector.requiredNodeId) {
      return this.isNodeCompleted(sector.requiredNodeId);
    }

    // If no explicit prerequisite, check if previous sector in list is completed
    const prevSector = world.sectors[sectorIndex - 1];
    return this.isNodeCompleted(prevSector.id);
  }

  /**
   * Complete a sector node, awarding XP idempotently and saving progress
   */
  static async completeSectorNode(
    worldId: LearningWorldId,
    sector: WorldSectorNode,
    userId?: string
  ): Promise<{
    success: boolean;
    alreadyCompleted: boolean;
    awardedXP: number;
    nextSector?: WorldSectorNode;
  }> {
    const state = this.getProgressionState();
    const alreadyCompleted = state.completedNodeIds.includes(sector.id);

    let awardedXP = 0;
    if (!alreadyCompleted) {
      // Award XP via idempotent transaction service
      const txId = `universe_sector_${sector.id}`;
      const txResult = await XPTransactionService.claimIdempotentXP(
        txId,
        'lesson_complete',
        sector.id,
        sector.xpReward,
        userId
      );

      awardedXP = txResult.awardedAmount;
      state.completedNodeIds.push(sector.id);
      state.totalUniverseXP += awardedXP;
      state.activeNodeId = sector.id;
      state.activeWorldId = worldId;
      this.saveProgressionState(state);
    }

    // Determine the next sector in this world
    const world = LEARNING_WORLDS[worldId];
    let nextSector: WorldSectorNode | undefined;
    if (world) {
      const idx = world.sectors.findIndex(s => s.id === sector.id);
      if (idx !== -1 && idx + 1 < world.sectors.length) {
        nextSector = world.sectors[idx + 1];
      }
    }

    return {
      success: true,
      alreadyCompleted,
      awardedXP,
      nextSector
    };
  }

  /**
   * Get progress summary for all worlds
   */
  static getWorldSummaries(userLevel: number = 1): Record<LearningWorldId, WorldProgressSummary> {
    const state = this.getProgressionState();
    const result = {} as Record<LearningWorldId, WorldProgressSummary>;

    (Object.keys(LEARNING_WORLDS) as LearningWorldId[]).forEach((worldId) => {
      const world = LEARNING_WORLDS[worldId];
      const totalSectors = world.sectors.length;
      const completedSectors = world.sectors.filter(s => state.completedNodeIds.includes(s.id)).length;
      const percent = totalSectors > 0 ? Math.round((completedSectors / totalSectors) * 100) : 0;
      const isUnlocked = userLevel >= world.unlockedLevel;

      result[worldId] = {
        worldId,
        totalSectors,
        completedSectors,
        percent,
        isUnlocked,
        unlockedLevel: world.unlockedLevel
      };
    });

    return result;
  }
}
