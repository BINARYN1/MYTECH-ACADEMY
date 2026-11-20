// ==========================================
// MYTECH ACADEMY — RPG CHARACTER EVOLUTION & INVENTORY TYPES
// Level 1-50 Evolution Stages, 3D Equipment Slots & Stats
// ==========================================

export type EquipmentSlot = 'helmet' | 'armor' | 'aura' | 'accessory' | 'weapon';

export type ItemRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface EquipmentItem {
  id: string;
  nameUz: string;
  descriptionUz: string;
  slot: EquipmentSlot;
  unlockLevel: number;
  rarity: ItemRarity;
  icon: string;
  visual: {
    color: string;
    secondaryColor?: string;
    glowColor?: string;
    meshType: string;
    particleIntensity?: number;
  };
  bonusStats: {
    bossDamageBonusPercent: number; // e.g. +10% Boss damage
    xpBonusPercent: number;        // e.g. +5% XP boost
    shieldBonus: number;           // e.g. +20 HP Shield
  };
}

export interface EvolutionStage {
  stage: number;
  titleUz: string;
  minLevel: number;
  maxLevel: number;
  descriptionUz: string;
  auraEffect: string;
  baseColor: string;
}

export interface UserCharacterState {
  evolutionStage: number;
  titleUz: string;
  equipped: Record<EquipmentSlot, string | null>;
  inventoryItemIds: string[];
  customColors: {
    suitColor: string;
    visorColor: string;
    auraColor: string;
  };
}
