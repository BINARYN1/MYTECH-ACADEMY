// ============================================================================
// MYTECH ACADEMY — MULTIPLAYER ROOMS & REALTIME COLLABORATION SERVICE
// ============================================================================

import { MultiplayerRoom, RoomParticipant, MultiplayerChallenge } from '../types/multiplayer';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { XPTransactionService } from './xpTransactionService';

const MULTIPLAYER_ROOMS_KEY = 'mytech_multiplayer_rooms_v1';

const DEFAULT_CHALLENGE: MultiplayerChallenge = {
  id: 'multi-chal-1',
  titleUz: 'Jamoaviy Kiber-Matn Saralash',
  descriptionUz: 'Berilgan sonlar massividan faqat musbat sonlarni o\'sish tartibida saralab qaytaruvchi `sortPositives(arr)` funksiyasini birgalikda yozing.',
  language: 'javascript',
  starterCode: `function sortPositives(arr) {
  // Jamoaviy yechimni yozing:
  return arr.filter(n => n > 0).sort((a, b) => a - b);
}`,
  testCases: [
    {
      label: 'Musbat sonlar saralanishi',
      validate: (code) => {
        try {
          const fn = new Function(`${code}; return sortPositives;`)();
          const res = fn([-5, 10, 2, -1, 4]);
          return JSON.stringify(res) === JSON.stringify([2, 4, 10]);
        } catch {
          return false;
        }
      }
    }
  ],
  xpReward: 150
};

export class MultiplayerService {
  public static getRooms(): MultiplayerRoom[] {
    try {
      const raw = localStorage.getItem(MULTIPLAYER_ROOMS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (_) {}

    // Initial default room
    const defaultRoom: MultiplayerRoom = {
      id: 'room-alpha-1',
      code: 'ALPHA-99',
      title: 'Kiber-Dasturlash Guruhi',
      topic: 'JavaScript Algoritmlar',
      hostUserId: 'host-1',
      hostName: 'Sardor_Dev',
      maxParticipants: 4,
      participants: [
        { id: 'host-1', name: 'Sardor_Dev', role: 'host', isReady: true, progress: 60, score: 100, lastActive: 'hozir' },
        { id: 'mem-2', name: 'Malika_IT', role: 'member', isReady: true, progress: 40, score: 80, lastActive: '1m oldin' }
      ],
      status: 'active',
      sharedCode: DEFAULT_CHALLENGE.starterCode,
      language: 'javascript',
      activeChallenge: DEFAULT_CHALLENGE,
      createdAt: new Date().toISOString(),
      moderationReportCount: 0
    };

    this.saveRooms([defaultRoom]);
    return [defaultRoom];
  }

  private static saveRooms(rooms: MultiplayerRoom[]): void {
    try {
      localStorage.setItem(MULTIPLAYER_ROOMS_KEY, JSON.stringify(rooms));
    } catch (_) {}
  }

  public static createRoom(params: {
    title: string;
    topic: string;
    hostUserId: string;
    hostName: string;
    maxParticipants?: number;
  }): MultiplayerRoom {
    const code = Math.random().toString(36).substring(2, 7).toUpperCase();
    const newRoom: MultiplayerRoom = {
      id: `room-${Date.now()}`,
      code: `ROOM-${code}`,
      title: params.title,
      topic: params.topic,
      hostUserId: params.hostUserId,
      hostName: params.hostName,
      maxParticipants: params.maxParticipants || 4,
      participants: [
        {
          id: params.hostUserId,
          name: params.hostName,
          role: 'host',
          isReady: true,
          progress: 0,
          score: 0,
          lastActive: 'hozir'
        }
      ],
      status: 'waiting',
      sharedCode: DEFAULT_CHALLENGE.starterCode,
      language: 'javascript',
      activeChallenge: DEFAULT_CHALLENGE,
      createdAt: new Date().toISOString(),
      moderationReportCount: 0
    };

    const rooms = this.getRooms();
    this.saveRooms([newRoom, ...rooms]);
    return newRoom;
  }

  public static joinRoom(code: string, participant: { id: string; name: string }): { success: boolean; room?: MultiplayerRoom; error?: string } {
    const rooms = this.getRooms();
    const cleanCode = code.trim().toUpperCase();
    const room = rooms.find((r) => r.code === cleanCode || r.code.includes(cleanCode));

    if (!room) {
      return { success: false, error: 'Xona topilmadi. Kodni qayta tekshiring.' };
    }

    if (room.participants.length >= room.maxParticipants && !room.participants.some((p) => p.id === participant.id)) {
      return { success: false, error: 'Xona to\'lgan (Maksimal ishtirokchilar soniga yetildi).' };
    }

    if (!room.participants.some((p) => p.id === participant.id)) {
      room.participants.push({
        id: participant.id,
        name: participant.name,
        role: 'member',
        isReady: false,
        progress: 0,
        score: 0,
        lastActive: 'hozir'
      });
      this.saveRooms(rooms);
    }

    return { success: true, room };
  }

  public static updateSharedCode(roomId: string, newCode: string): void {
    const rooms = this.getRooms();
    const room = rooms.find((r) => r.id === roomId);
    if (room) {
      room.sharedCode = newCode;
      this.saveRooms(rooms);
    }
  }

  public static reportRoom(roomId: string): void {
    const rooms = this.getRooms();
    const room = rooms.find((r) => r.id === roomId);
    if (room) {
      room.moderationReportCount += 1;
      this.saveRooms(rooms);
    }
  }
}
