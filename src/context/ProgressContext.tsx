import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  UserProgress, 
  SavedProject, 
  DailyGoal, 
  TrackId, 
  HomeworkSubmission,
  ModuleExamSubmission,
  CodeReviewResult
} from '../types';
import { loadProgress, saveProgress, loadDailyGoal, saveDailyGoal } from '../lib/storage';
import { recordRevisionResult, ensureRevisionDefaults } from '../services/spacedRepetitionService';
import { detectAndRecordWeakness, resolveWeakness, ensureWeaknessDefaults } from '../services/weaknessDetectorService';

interface ProgressContextType {
  progress: UserProgress;
  dailyGoal: DailyGoal;
  markLessonComplete: (lessonId: string, earnedXp?: number) => void;
  isLessonCompleted: (lessonId: string) => boolean;
  saveQuizScore: (quizId: string, score: number, earnedXp?: number) => void;
  saveUserProject: (project: Omit<SavedProject, 'id' | 'createdAt'>) => void;
  updateUserProject: (projectId: string, updates: Partial<SavedProject>) => void;
  deleteUserProject: (projectId: string) => void;
  saveNote: (lessonId: string, note: string) => void;
  addStudyMinutes: (minutes: number) => void;
  setDailyGoalMinutes: (minutes: number) => void;
  triggerCelebration: () => void;
  toggleBookmark: (lessonId: string) => void;
  isBookmarked: (lessonId: string) => boolean;
  enrollTrack: (trackId: TrackId) => void;
  isEnrolled: (trackId: TrackId) => boolean;
  resetAllProgress: () => void;

  // Deep Teaching System additions
  passClassworkTask: (lessonId: string, taskId: string, code: string, earnedXp?: number) => void;
  isClassworkTaskPassed: (lessonId: string, taskId: string) => boolean;
  getClassworkPassedCount: (lessonId: string) => number;
  saveClassworkDraft: (taskId: string, code: string) => void;
  submitHomework: (submission: Omit<HomeworkSubmission, 'submittedAt'>) => void;
  getHomeworkSubmission: (taskId: string) => HomeworkSubmission | undefined;
  setLessonStep: (lessonId: string, step: number) => void;
  getLessonStep: (lessonId: string) => number;

  // Smart Assessment Additions
  submitModuleExam: (submission: ModuleExamSubmission) => void;
  getModuleExamResult: (examId: string) => ModuleExamSubmission | undefined;
  saveRevisionResult: (revisionId: string, remembered: boolean, quality: number) => void;
  addWeakness: (weakness: { topicName: string; category: string; lessonId: string; lessonTitle: string; reason: string }) => void;
  clearWeakness: (weaknessId: string) => void;
  saveCodeReviewResult: (review: CodeReviewResult) => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [dailyGoal, setDailyGoal] = useState<DailyGoal>(loadDailyGoal);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveDailyGoal(dailyGoal);
  }, [dailyGoal]);

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f0ff', '#10b981', '#8b5cf6', '#f59e0b']
      });
    } catch {
      // fallback if canvas not available
    }
  };

  const markLessonComplete = (lessonId: string, earnedXp: number = 50) => {
    setProgress(prev => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      triggerCelebration();
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        xp: prev.xp + earnedXp,
        totalStudyMinutes: prev.totalStudyMinutes + 15
      };
    });
    setDailyGoal((prev: DailyGoal) => ({
      ...prev,
      completedMinutesToday: Math.min(prev.targetMinutes, prev.completedMinutesToday + 15)
    }));
  };

  const isLessonCompleted = (lessonId: string): boolean => {
    return progress.completedLessons.includes(lessonId);
  };

  const saveQuizScore = (quizId: string, score: number, earnedXp: number = 40) => {
    setProgress(prev => {
      const prevScore = prev.quizScores[quizId] || 0;
      const isNewHighScore = score > prevScore;
      if (score >= 80) triggerCelebration();
      return {
        ...prev,
        quizScores: { ...prev.quizScores, [quizId]: Math.max(score, prevScore) },
        xp: isNewHighScore ? prev.xp + earnedXp : prev.xp
      };
    });
  };

  const saveUserProject = (projectData: Omit<SavedProject, 'id' | 'createdAt'>) => {
    const newProject: SavedProject = {
      ...projectData,
      id: 'proj-' + Date.now(),
      progress: projectData.progress ?? 0,
      status: projectData.status ?? 'in_progress',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setProgress(prev => ({
      ...prev,
      savedProjects: [newProject, ...prev.savedProjects],
      xp: prev.xp + 100
    }));
    triggerCelebration();
  };

  const updateUserProject = (projectId: string, updates: Partial<SavedProject>) => {
    setProgress(prev => ({
      ...prev,
      savedProjects: prev.savedProjects.map(p => 
        p.id === projectId 
          ? { ...p, ...updates, updatedAt: new Date().toISOString() } 
          : p
      )
    }));
  };

  const deleteUserProject = (projectId: string) => {
    setProgress(prev => ({
      ...prev,
      savedProjects: prev.savedProjects.filter(p => p.id !== projectId)
    }));
  };

  const saveNote = (lessonId: string, note: string) => {
    setProgress(prev => ({
      ...prev,
      notes: { ...prev.notes, [lessonId]: note }
    }));
  };

  const addStudyMinutes = (minutes: number) => {
    setProgress(prev => ({
      ...prev,
      totalStudyMinutes: prev.totalStudyMinutes + minutes
    }));
    setDailyGoal((prev: DailyGoal) => ({
      ...prev,
      completedMinutesToday: prev.completedMinutesToday + minutes
    }));
  };

  const setDailyGoalMinutes = (minutes: number) => {
    setDailyGoal((prev: DailyGoal) => ({
      ...prev,
      targetMinutes: minutes
    }));
  };

  const toggleBookmark = (lessonId: string) => {
    setProgress(prev => {
      const current = prev.bookmarkedLessons || [];
      const updated = current.includes(lessonId)
        ? current.filter(id => id !== lessonId)
        : [...current, lessonId];
      return {
        ...prev,
        bookmarkedLessons: updated
      };
    });
  };

  const isBookmarked = (lessonId: string): boolean => {
    return Boolean(progress.bookmarkedLessons?.includes(lessonId));
  };

  const enrollTrack = (trackId: TrackId) => {
    setProgress(prev => {
      const current = prev.enrolledTracks || [];
      if (current.includes(trackId)) return prev;
      return {
        ...prev,
        enrolledTracks: [...current, trackId]
      };
    });
  };

  const isEnrolled = (trackId: TrackId): boolean => {
    return Boolean(progress.enrolledTracks?.includes(trackId));
  };

  const passClassworkTask = (lessonId: string, taskId: string, code: string, earnedXp: number = 25) => {
    setProgress(prev => {
      const currentPassed = prev.classworkPassed?.[lessonId] || [];
      const isAlreadyPassed = currentPassed.includes(taskId);
      const updatedPassed = isAlreadyPassed ? currentPassed : [...currentPassed, taskId];
      
      if (!isAlreadyPassed) {
        triggerCelebration();
      }

      return {
        ...prev,
        classworkPassed: {
          ...(prev.classworkPassed || {}),
          [lessonId]: updatedPassed
        },
        classworkDrafts: {
          ...(prev.classworkDrafts || {}),
          [taskId]: code
        },
        xp: isAlreadyPassed ? prev.xp : prev.xp + earnedXp,
        totalStudyMinutes: prev.totalStudyMinutes + 5
      };
    });
  };

  const isClassworkTaskPassed = (lessonId: string, taskId: string): boolean => {
    return Boolean(progress.classworkPassed?.[lessonId]?.includes(taskId));
  };

  const getClassworkPassedCount = (lessonId: string): number => {
    return progress.classworkPassed?.[lessonId]?.length || 0;
  };

  const saveClassworkDraft = (taskId: string, code: string) => {
    setProgress(prev => ({
      ...prev,
      classworkDrafts: {
        ...(prev.classworkDrafts || {}),
        [taskId]: code
      }
    }));
  };

  const submitHomework = (submission: Omit<HomeworkSubmission, 'submittedAt'>) => {
    const fullSubmission: HomeworkSubmission = {
      ...submission,
      submittedAt: new Date().toISOString()
    };

    setProgress(prev => {
      const isCompleted = submission.status === 'completed';
      if (isCompleted) {
        triggerCelebration();
      }

      return {
        ...prev,
        homeworkSubmissions: {
          ...(prev.homeworkSubmissions || {}),
          [submission.taskId]: fullSubmission
        },
        xp: isCompleted ? prev.xp + 50 : prev.xp,
        totalStudyMinutes: prev.totalStudyMinutes + 10
      };
    });
  };

  const getHomeworkSubmission = (taskId: string): HomeworkSubmission | undefined => {
    return progress.homeworkSubmissions?.[taskId];
  };

  const setLessonStep = (lessonId: string, step: number) => {
    setProgress(prev => ({
      ...prev,
      lessonStepProgress: {
        ...(prev.lessonStepProgress || {}),
        [lessonId]: Math.max(step, prev.lessonStepProgress?.[lessonId] || 1)
      }
    }));
  };

  const getLessonStep = (lessonId: string): number => {
    return progress.lessonStepProgress?.[lessonId] || 1;
  };

  const resetAllProgress = () => {
    const fresh: UserProgress = {
      completedLessons: [],
      quizScores: {},
      classworkPassed: {},
      classworkDrafts: {},
      homeworkSubmissions: {},
      lessonStepProgress: {},
      dailyStreak: 1,
      lastStudyDate: new Date().toISOString().split('T')[0],
      totalStudyMinutes: 0,
      xp: 100,
      savedProjects: [],
      notes: {},
      bookmarkedLessons: [],
      enrolledTracks: ['frontend']
    };
    setProgress(fresh);
    localStorage.removeItem('mytech_academy_progress');
  };

  const submitModuleExam = (submission: ModuleExamSubmission) => {
    setProgress(prev => {
      const existing = prev.moduleExamResults || {};
      const passed = submission.passed;
      if (passed) triggerCelebration();
      return {
        ...prev,
        xp: prev.xp + (passed ? 150 : 25),
        moduleExamResults: {
          ...existing,
          [submission.examId]: submission
        }
      };
    });
  };

  const getModuleExamResult = (examId: string): ModuleExamSubmission | undefined => {
    return progress.moduleExamResults?.[examId];
  };

  const saveRevisionResult = (revisionId: string, remembered: boolean, quality: number) => {
    setProgress(prev => recordRevisionResult(prev, revisionId, remembered, quality));
  };

  const addWeakness = (weaknessData: { topicName: string; category: string; lessonId: string; lessonTitle: string; reason: string }) => {
    setProgress(prev => detectAndRecordWeakness(prev, weaknessData));
  };

  const clearWeakness = (weaknessId: string) => {
    setProgress(prev => resolveWeakness(prev, weaknessId));
    triggerCelebration();
  };

  const saveCodeReviewResult = (review: CodeReviewResult) => {
    setProgress(prev => ({
      ...prev,
      codeReviews: [review, ...(prev.codeReviews || []).slice(0, 19)]
    }));
  };

  // Ensure defaults on initial load
  useEffect(() => {
    setProgress(prev => {
      let updated = ensureRevisionDefaults(prev);
      updated = ensureWeaknessDefaults(updated);
      return updated;
    });
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        dailyGoal,
        markLessonComplete,
        isLessonCompleted,
        saveQuizScore,
        saveUserProject,
        updateUserProject,
        deleteUserProject,
        saveNote,
        addStudyMinutes,
        setDailyGoalMinutes,
        triggerCelebration,
        toggleBookmark,
        isBookmarked,
        enrollTrack,
        isEnrolled,
        resetAllProgress,
        passClassworkTask,
        isClassworkTaskPassed,
        getClassworkPassedCount,
        saveClassworkDraft,
        submitHomework,
        getHomeworkSubmission,
        setLessonStep,
        getLessonStep,
        submitModuleExam,
        getModuleExamResult,
        saveRevisionResult,
        addWeakness,
        clearWeakness,
        saveCodeReviewResult
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
};
