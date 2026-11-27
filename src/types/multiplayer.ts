// ============================================================================
// MYTECH ACADEMY — MULTIPLAYER LEARNING TYPE DEFINITIONS
// Collaborative Rooms, Live Synchronization, Shared Challenges & Moderation
// ============================================================================

export interface RoomParticipant {
  id: string;
  name: string;
  role: 'host' | 'member';
  isReady: boolean;
  progress: number; // 0 - 100%
  score: number;
  lastActive: string;
}

export interface MultiplayerChallenge {
  id: string;
  titleUz: string;
  descriptionUz: string;
  language: string;
  starterCode: string;
  testCases: { label: string; validate: (code: string) => boolean }[];
  xpReward: number;
}

export interface MultiplayerRoom {
  id: string;
  code: string;
  title: string;
  topic: string;
  hostUserId: string;
  hostName: string;
  maxParticipants: number;
  participants: RoomParticipant[];
  status: 'waiting' | 'active' | 'completed';
  sharedCode: string;
  language: string;
  activeChallenge: MultiplayerChallenge;
  createdAt: string;
  moderationReportCount: number;
}
