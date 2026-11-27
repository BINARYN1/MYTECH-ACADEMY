// ============================================================================
// MYTECH ACADEMY — TECH WORLD EVENTS DATA & PERSISTENCE SERVICE
// ============================================================================

import { TechEvent, TechEventSubmission } from '../types/events';

export const INITIAL_TECH_EVENTS: TechEvent[] = [
  {
    id: 'event-weekly-1',
    titleUz: 'Haftalik Dasturlash Challenge: Algoritmlar Jangi',
    tagline: '7 kunlik intensiv algoritmik poyga va toza kod yechimlari',
    category: 'coding',
    status: 'active',
    startDate: '2026-11-24',
    endDate: '2026-12-01',
    bannerColor: '#38BDF8',
    description: 'Qidiruv, saralash va xotirani tejovchi optimal algoritmlar bo\'yicha real vaqtli haftalik marafon. Eng tez va kam xotira sarflaydigan kodlar g\'olib bo\'ladi.',
    taskRequirements: [
      'Massivlar va hash xaritalar (Map/Set) orqali O(n) murakkablikda yechim taqdim etish.',
      'Sintaktik tozalik (Clean Code) va izohlar yozilgan bo\'lishi.',
      'Kamida 5 ta avtomatlashtirilgan testdan muvaffaqiyatli o\'tish.'
    ],
    judgingCriteria: [
      { id: 'crit-1', label: 'Algoritmik Murakkablik (Big-O)', maxScore: 40 },
      { id: 'crit-2', label: 'Kodning Tozaligi & O\'qiluvchanligi', maxScore: 30 },
      { id: 'crit-3', label: 'Chekka Holatlar (Edge cases) Qamrovi', maxScore: 30 }
    ],
    rewards: [
      { place: '1-O\'rin', xp: 500, badgeName: 'Algorithm Champion' },
      { place: '2-O\'rin', xp: 300, badgeName: 'Algorithm Master' },
      { place: '3-O\'rin', xp: 200, badgeName: 'Algorithm Expert' }
    ],
    participantsCount: 42
  },
  {
    id: 'event-ai-week',
    titleUz: 'AI Innovatsiyalar Haftaligi: RAG Yordamchisi',
    tagline: 'Katta tilli modellar va shaxsiy bilim bazasi integratsiyasi',
    category: 'ai',
    status: 'upcoming',
    startDate: '2026-12-05',
    endDate: '2026-12-12',
    bannerColor: '#8B5CF6',
    description: 'O\'quv materiallari bo\'yicha savollarga aniq va havolali javob beruvchi Retrieval-Augmented Generation (RAG) prototipini yaratish.',
    taskRequirements: [
      'Vektorli qidiruv (Embeddings) yoki semantik indekslashdan foydalanish.',
      'Soxta faktlar (Hallucination) oldini olish bo\'yicha prompt muhandisligi.',
      'Interaktiv web interfeys taqdim etish.'
    ],
    judgingCriteria: [
      { id: 'crit-ai1', label: 'Javoblarning Aniqligi va Manbaliligi', maxScore: 40 },
      { id: 'crit-ai2', label: 'Arxitektura va Token Samaradorligi', maxScore: 35 },
      { id: 'crit-ai3', label: 'Foydalanuvchi Tajribasi (UX)', maxScore: 25 }
    ],
    rewards: [
      { place: '1-O\'rin', xp: 750, badgeName: 'AI Pioneer' },
      { place: '2-O\'rin', xp: 450, badgeName: 'AI Innovator' },
      { place: '3-O\'rin', xp: 300, badgeName: 'AI Explorer' }
    ],
    participantsCount: 28
  },
  {
    id: 'event-hackathon-1',
    titleUz: 'Kiber-Shahar 48 Soatlik Jamoaviy Xakaton',
    tagline: 'G\'oyadan to\'liq ishlovchi MVP gacha 2 kun ichida',
    category: 'hackathon',
    status: 'upcoming',
    startDate: '2026-12-18',
    endDate: '2026-12-20',
    bannerColor: '#10B981',
    description: 'Ta\'lim va texnologiyalarni birlashtiruvchi real interaktiv platforma yoki mini-o\'yin yaratish. Jamoaviy hamkorlik va real ishlovchi demo majburiydir.',
    taskRequirements: [
      'Frontend (React/Three.js) va Backend (REST/Supabase) integratsiyasi.',
      'Ishlovchi jonli demo havola (Vercel/Netlify yoki platforma portali).',
      'GitHub ochiq kodi va batafsil README hujjati.'
    ],
    judgingCriteria: [
      { id: 'crit-h1', label: 'Mahsulotning To\'liqligi & MVP Ishlashi', maxScore: 40 },
      { id: 'crit-h2', label: 'Texnik Murakkablik & 3D WebGL', maxScore: 35 },
      { id: 'crit-h3', label: 'Dizayn & Kiberpank Identika', maxScore: 25 }
    ],
    rewards: [
      { place: '1-O\'rin (Grand Prix)', xp: 1500, badgeName: 'Hackathon Grandmaster' },
      { place: '2-O\'rin', xp: 1000, badgeName: 'Hackathon Finalist' },
      { place: '3-O\'rin', xp: 600, badgeName: 'Hackathon Runner-Up' }
    ],
    participantsCount: 86
  }
];

const EVENTS_STORAGE_KEY = 'mytech_tech_events_data_v1';
const SUBMISSIONS_STORAGE_KEY = 'mytech_event_submissions_v1';
const REGISTRATIONS_STORAGE_KEY = 'mytech_event_user_registrations_v1';

export class TechEventsService {
  public static getEvents(): TechEvent[] {
    try {
      const raw = localStorage.getItem(EVENTS_STORAGE_KEY);
      if (raw) {
        const custom = JSON.parse(raw);
        if (Array.isArray(custom)) {
          return [...INITIAL_TECH_EVENTS, ...custom];
        }
      }
    } catch (_) {}
    return INITIAL_TECH_EVENTS;
  }

  public static isUserRegistered(eventId: string): boolean {
    try {
      const raw = localStorage.getItem(REGISTRATIONS_STORAGE_KEY);
      if (raw) {
        const list = JSON.parse(raw);
        return Array.isArray(list) && list.includes(eventId);
      }
    } catch (_) {}
    return false;
  }

  public static registerForEvent(eventId: string): void {
    try {
      const raw = localStorage.getItem(REGISTRATIONS_STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (!list.includes(eventId)) {
        list.push(eventId);
        localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(list));
      }
    } catch (_) {}
  }

  public static submitProject(submission: Omit<TechEventSubmission, 'id' | 'submittedAt'>): TechEventSubmission {
    const newSub: TechEventSubmission = {
      ...submission,
      id: `sub-${Date.now()}`,
      submittedAt: new Date().toISOString()
    };

    try {
      const raw = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      list.unshift(newSub);
      localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(list));
    } catch (_) {}

    return newSub;
  }

  public static getSubmissionsForEvent(eventId: string): TechEventSubmission[] {
    try {
      const raw = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list)) {
          return list.filter((s: TechEventSubmission) => s.eventId === eventId);
        }
      }
    } catch (_) {}
    return [];
  }

  public static createAdminEvent(event: Omit<TechEvent, 'id' | 'isCustomAdmin' | 'participantsCount'>): TechEvent {
    const newEvent: TechEvent = {
      ...event,
      id: `admin-event-${Date.now()}`,
      participantsCount: 1,
      isCustomAdmin: true
    };

    try {
      const raw = localStorage.getItem(EVENTS_STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      list.unshift(newEvent);
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(list));
    } catch (_) {}

    return newEvent;
  }
}
