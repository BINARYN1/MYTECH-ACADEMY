import { UserProgress, RevisionItem, Lesson } from '../types';

/**
 * SuperMemo SM-2 & Spaced Repetition Engine for MYTECH ACADEMY
 * Intervals:
 * Repetition 1: 1 day
 * Repetition 2: 3 days
 * Repetition 3: 7 days
 * Repetition 4: 14 days
 * Repetition 5: 30 days
 * Repetition 6+: Mastered (interval * 2)
 */

export const getNextReviewDate = (intervalDays: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + intervalDays);
  return date.toISOString().split('T')[0];
};

export const isDue = (reviewDateStr: string): boolean => {
  const today = new Date().toISOString().split('T')[0];
  return reviewDateStr <= today;
};

export const getDueRevisions = (progress: UserProgress): RevisionItem[] => {
  const items = progress.revisionItems || [];
  return items.filter(item => isDue(item.nextReviewDate) && item.status !== 'mastered');
};

export const getUpcomingRevisions = (progress: UserProgress): RevisionItem[] => {
  const items = progress.revisionItems || [];
  return items.filter(item => !isDue(item.nextReviewDate) && item.status !== 'mastered');
};

export const getMasteredRevisions = (progress: UserProgress): RevisionItem[] => {
  const items = progress.revisionItems || [];
  return items.filter(item => item.status === 'mastered');
};

/**
 * Registers or updates a lesson in the Spaced Repetition queue
 */
export const registerLessonForRevision = (
  progress: UserProgress,
  lesson: Lesson,
  trackId: string = 'frontend',
  struggled: boolean = false
): UserProgress => {
  const currentItems = [...(progress.revisionItems || [])];
  const existingIndex = currentItems.findIndex(i => i.lessonId === lesson.id);

  const initialInterval = struggled ? 1 : 1; // 1 day first review
  const nextDate = getNextReviewDate(initialInterval);

  const question = lesson.todayWeLearn?.goal || `${lesson.title}ning asosiy maqsadi va sintaksisi nima?`;
  const answer = lesson.summary || `${lesson.title} qoidalariga rioya qilgan holda toza kod yozish.`;

  if (existingIndex >= 0) {
    const existing = currentItems[existingIndex];
    currentItems[existingIndex] = {
      ...existing,
      lastReviewedDate: new Date().toISOString().split('T')[0],
      nextReviewDate: nextDate,
      intervalDays: initialInterval,
      mistakeCount: struggled ? existing.mistakeCount + 1 : existing.mistakeCount,
      status: 'due'
    };
  } else {
    currentItems.push({
      id: `rev-${lesson.id}-${Date.now()}`,
      lessonId: lesson.id,
      title: lesson.title,
      trackId,
      lastReviewedDate: new Date().toISOString().split('T')[0],
      nextReviewDate: nextDate,
      intervalDays: initialInterval,
      repetitionCount: 0,
      easeFactor: 2.5,
      mistakeCount: struggled ? 1 : 0,
      status: 'due',
      keyQuestion: question,
      keyAnswer: answer
    });
  }

  return {
    ...progress,
    revisionItems: currentItems
  };
};

/**
 * Process a spaced repetition drill result (SuperMemo-2 calculation)
 */
export const recordRevisionResult = (
  progress: UserProgress,
  revisionId: string,
  remembered: boolean,
  quality: number // 0-5 scale
): UserProgress => {
  const currentItems = [...(progress.revisionItems || [])];
  const itemIndex = currentItems.findIndex(i => i.id === revisionId);
  if (itemIndex === -1) return progress;

  const item = currentItems[itemIndex];
  let nextInterval: number;
  let nextRepetition = item.repetitionCount;
  let newEaseFactor = item.easeFactor;
  let newMistakes = item.mistakeCount;
  let newStatus: 'due' | 'upcoming' | 'mastered' = 'upcoming';

  if (quality >= 3 && remembered) {
    // Correct recall
    if (item.repetitionCount === 0) {
      nextInterval = 1;
    } else if (item.repetitionCount === 1) {
      nextInterval = 3;
    } else if (item.repetitionCount === 2) {
      nextInterval = 7;
    } else if (item.repetitionCount === 3) {
      nextInterval = 14;
    } else if (item.repetitionCount === 4) {
      nextInterval = 30;
    } else {
      nextInterval = Math.round(item.intervalDays * item.easeFactor);
      newStatus = 'mastered';
    }
    nextRepetition += 1;
  } else {
    // Struggled or failed - reset to 1 day interval
    nextRepetition = 0;
    nextInterval = 1;
    newMistakes += 1;
    newStatus = 'due';
  }

  // Adjust ease factor based on SM-2 formula
  newEaseFactor = Math.max(1.3, newEaseFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

  currentItems[itemIndex] = {
    ...item,
    lastReviewedDate: new Date().toISOString().split('T')[0],
    nextReviewDate: getNextReviewDate(nextInterval),
    intervalDays: nextInterval,
    repetitionCount: nextRepetition,
    easeFactor: Number(newEaseFactor.toFixed(2)),
    mistakeCount: newMistakes,
    status: newStatus
  };

  return {
    ...progress,
    xp: progress.xp + (remembered ? 15 : 5),
    revisionItems: currentItems
  };
};

/**
 * Initial defaults if user has completed lessons but no revision items yet
 */
export const ensureRevisionDefaults = (progress: UserProgress): UserProgress => {
  if (progress.revisionItems && progress.revisionItems.length > 0) {
    return progress;
  }

  const sampleItems: RevisionItem[] = [
    {
      id: 'rev-sample-1',
      lessonId: 'html-01-what-is-html',
      title: 'HTML Nima va Web Sahifa Skeleti',
      trackId: 'frontend',
      lastReviewedDate: new Date().toISOString().split('T')[0],
      nextReviewDate: new Date().toISOString().split('T')[0], // Due today
      intervalDays: 1,
      repetitionCount: 1,
      easeFactor: 2.5,
      mistakeCount: 0,
      status: 'due',
      keyQuestion: 'HTML qisqartmasi nima va uning web sahifadagi vazifasi nima?',
      keyAnswer: 'HyperText Markup Language — web sahifaning vizual skeletini (tuzilishini) belgilaydi.'
    },
    {
      id: 'rev-sample-2',
      lessonId: 'html-text-h1',
      title: '<h1> Bosh Sarlavha Qoidasi',
      trackId: 'frontend',
      lastReviewedDate: new Date().toISOString().split('T')[0],
      nextReviewDate: new Date().toISOString().split('T')[0], // Due today
      intervalDays: 1,
      repetitionCount: 1,
      easeFactor: 2.3,
      mistakeCount: 1,
      status: 'due',
      keyQuestion: 'Bitta HTML sahifada nechta <h1> tegi bo\'lishi tavsiya etiladi?',
      keyAnswer: 'Har bir sahifada faqatgina 1 ta <h1> tegi bo\'lishi SEO va semantika bo\'yicha qat\'iy qoida.'
    },
    {
      id: 'rev-sample-3',
      lessonId: 'html-03-doctype',
      title: '<!DOCTYPE html> Deklaratsiyasi',
      trackId: 'frontend',
      lastReviewedDate: new Date().toISOString().split('T')[0],
      nextReviewDate: getNextReviewDate(3),
      intervalDays: 3,
      repetitionCount: 2,
      easeFactor: 2.5,
      mistakeCount: 0,
      status: 'upcoming',
      keyQuestion: '<!DOCTYPE html> tegmi yoki deklaratsiya?',
      keyAnswer: 'U teg emas, balki brauzerga HTML5 standartida ishlashni buyuruvchi ko\'rsatma deklaratsiyasidir.'
    }
  ];

  return {
    ...progress,
    revisionItems: sampleItems
  };
};
