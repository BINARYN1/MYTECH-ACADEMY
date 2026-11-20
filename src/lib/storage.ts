import { UserProgress, SavedProject, DailyGoal } from '../types';

const PROGRESS_STORAGE_KEY = 'mytech_academy_progress';
const DAILY_GOAL_KEY = 'mytech_academy_daily_goal';

const defaultProgress: UserProgress = {
  completedLessons: ['fe-beg-01'], // 1 lesson unlocked/completed for instant rich dashboard experience
  quizScores: { 'quiz-fe-beg-01': 100 },
  dailyStreak: 3,
  lastStudyDate: new Date().toISOString().split('T')[0],
  totalStudyMinutes: 45,
  xp: 320, // Welcome XP
  enrolledTracks: ['frontend', 'backend', 'ai-ml', 'robotics'],
  bookmarkedLessons: ['fe-beg-01'],
  savedProjects: [
    {
      id: 'demo-proj-1',
      title: 'Salom Dunyo Web Sahifa',
      trackId: 'frontend',
      language: 'html',
      code: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Mening Birinchi Loyiham</title>\n  <style>\n    body { background: #0f172a; color: #38bdf8; font-family: sans-serif; text-align: center; padding-top: 50px; }\n    h1 { font-size: 2.5rem; text-shadow: 0 0 10px #38bdf8; }\n  </style>\n</head>\n<body>\n  <h1>Assalomu alaykum, MYTECH ACADEMY!</h1>\n  <p>Bu mening shaxsiy web laboratoriyam.</p>\n</body>\n</html>',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progress: 75,
      status: 'in_progress',
      description: 'HTML & CSS orqali yaratilgan boshlang‘ich sahifa'
    }
  ],
  notes: {
    'fe-beg-01': 'Semantik teglar SEO va Accessibility (qulaylik) uchun juda muhim.'
  }
};

export const loadProgress = (): UserProgress => {
  try {
    const data = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!data) return defaultProgress;
    const parsed = JSON.parse(data);
    
    // Check streak
    const today = new Date().toISOString().split('T')[0];
    const lastDate = parsed.lastStudyDate || today;
    
    // Calculate date difference
    const diffTime = Math.abs(new Date(today).getTime() - new Date(lastDate).getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      parsed.dailyStreak = (parsed.dailyStreak || 0) + 1;
      parsed.lastStudyDate = today;
    } else if (diffDays > 1) {
      parsed.dailyStreak = 1;
      parsed.lastStudyDate = today;
    }
    
    return { ...defaultProgress, ...parsed };
  } catch (e) {
    console.error('Progress loading error:', e);
    return defaultProgress;
  }
};

export const saveProgress = (progress: UserProgress): void => {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Progress save error:', e);
  }
};



export const loadDailyGoal = (): DailyGoal => {
  const today = new Date().toISOString().split('T')[0];
  try {
    const raw = localStorage.getItem(DAILY_GOAL_KEY);
    if (!raw) return { targetMinutes: 45, completedMinutesToday: 15, lastUpdated: today };
    const parsed = JSON.parse(raw);
    if (parsed.lastUpdated !== today) {
      return { targetMinutes: parsed.targetMinutes || 45, completedMinutesToday: 0, lastUpdated: today };
    }
    return parsed;
  } catch {
    return { targetMinutes: 45, completedMinutesToday: 15, lastUpdated: today };
  }
};

export const saveDailyGoal = (goal: DailyGoal): void => {
  try {
    localStorage.setItem(DAILY_GOAL_KEY, JSON.stringify(goal));
  } catch (e) {
    console.error('Goal save error:', e);
  }
};
