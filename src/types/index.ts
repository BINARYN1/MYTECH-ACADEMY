export type TrackId =
  | 'python'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'mobile'
  | 'ai-ml'
  | 'cybersecurity'
  | 'devops'
  | 'robotics'
  | 'three-d'
  | 'design'
  | 'game-dev'
  | 'computer-science';

export type Level = 'Beginner' | 'Elementary' | 'Intermediate' | 'Advanced' | 'Professional';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PracticalExercise {
  id: string;
  title: string;
  instruction: string;
  type: 'html-css-js' | 'python' | 'terminal';
  initialCode: string;
  solutionCode: string;
  hint: string;
  testCases?: {
    description: string;
    expectedPattern: string | RegExp;
  }[];
}

export interface OfficialResource {
  title: string;
  url: string;
  type: 'doc' | 'tutorial' | 'github' | 'spec';
  description: string;
}

// === DEEP TEACHING UPGRADE TYPES ===

export interface CodeBreakdownToken {
  token: string;
  meaning: string;
  role: string;
  ruleOrBestPractice: string;
  name?: string;
  comparison?: string;
  namingConvention?: string;
}

export interface CodeBreakdownLine {
  lineNumber: number;
  code: string;
  explanation: string;
  tokens?: CodeBreakdownToken[];
  connectionToOtherLines?: string;
  whyThisApproach?: string;
  executionOrder?: string;
  whatIfModified?: {
    modification: string;
    consequence: string;
  };
}

export interface CodeAnalysisSection {
  language: string;
  code: string;
  title?: string;
  overview: string;
  lines: CodeBreakdownLine[];
  executionResult: {
    consoleOutput?: string;
    browserOutput?: string;
    whatHappensInternally: string;
    whatIfModified?: {
      modification: string;
      consequence: string;
    }[];
  };
}

export interface CommonMistake {
  title: string;
  wrongCode: string;
  errorName?: string;
  whyWrong: string;
  fixedCode: string;
  howToDebug: string;
}

export interface GraduatedExercise {
  id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  difficultyLabel: 'Oson' | "O'rtacha" | 'Murakkab';
  title: string;
  instruction: string;
  initialCode: string;
  hint: string;
  solutionCode: string;
  solutionExplanation: string;
  testValidation?: {
    requiredSnippet: string;
    message: string;
  };
}

// === SINF ISHI (CLASSWORK) ===
export interface ClassworkTask {
  id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  difficultyLabel: 'Oson' | "O'rtacha" | 'Murakkab';
  title: string;
  instruction: string;
  initialCode: string;
  hint: string;
  solutionCode: string;
  solutionExplanation: string;
  testValidation: {
    requiredSnippet?: string;
    forbiddenSnippet?: string;
    expectedConsolePattern?: string;
    message: string;
  };
  xpReward: number;
}

// === UYGA VAZIFA (HOMEWORK) ===
export type HomeworkTaskType = 'practice' | 'real_world' | 'mini_project';

export interface HomeworkTask {
  id: string;
  type: HomeworkTaskType;
  typeLabel: 'Mustaqil Amaliyot' | 'Real Hayot Vazifasi' | 'Kichik Loyiha';
  title: string;
  description: string;
  requirements: string[];
  starterCode?: string;
  rubric: string[];
  evaluationCriteria: {
    requiredKeywords: string[];
    minCharacters?: number;
    guidance: string;
  };
  xpReward: number;
}

export type HomeworkStatus = 'completed' | 'under_review' | 'needs_revision';

export interface HomeworkSubmission {
  taskId: string;
  lessonId: string;
  submittedCode: string;
  submittedAt: string;
  status: HomeworkStatus;
  score: number; // 0 - 100
  feedback: string;
  reviewedBy: 'ai' | 'automated';
}

export interface ConceptExplanation {
  whatIsIt: string;
  whyNeeded: string;
  whereUsed: string;
  problemSolved: string;
  realWorldAnalogy?: string;
  keyTerminology?: {
    english: string;
    uzbek: string;
    definition: string;
  }[];
}

// === STRUCTURED CURRICULUM TEACHING TYPES ===

export interface TodayWeLearn {
  lessonTitle: string;
  goal: string;
  concepts: string[];
  functionsAndKeywords: string[];
  whatYouCanDoAtEnd: string[];
  prerequisitesOrConnection?: string;
  estimatedDurationMinutes: number;
}

export interface ProgressiveCodeExample {
  levelTitle: '1-Misol (Juda Oddiy)' | '2-Misol (Biroz Murakkabroq)' | '3-Misol (Integratsiyalashgan)';
  code: string;
  explanation: string;
  output: string;
}

export interface TeachingBlock {
  conceptName: string;
  whatIsIt: string;
  whyNeeded: string;
  whereUsed: string;
  syntax: string;
  codeExample: string;
  lineByLineExplanation: { line: string; explanation: string }[];
  tokenAnatomy: { token: string; explanation: string }[];
  executionOutput: string;
  progressiveExamples?: ProgressiveCodeExample[];
  commonMistakes?: {
    wrongCode: string;
    errorName: string;
    whyWrong: string;
    fixedCode: string;
  }[];
}

export interface LessonConclusion {
  whatLearnedToday: string[];
  functionsMastered: string[];
  codeSkillsAcquired: string[];
  nextLessonPreview: string;
  nextLessonId?: string;
}

export interface Lesson {
  id: string;
  title: string;
  slug: string;
  durationMinutes: number;
  level: Level;
  summary: string;
  courseName?: string;
  moduleName?: string;
  learningObjectives?: string[];
  theoryMarkdown: string;
  codeSnippet?: {
    language: string;
    code: string;
    explanation: string;
  };
  exercise?: PracticalExercise;
  quiz?: QuizQuestion[];
  miniProject?: {
    title: string;
    description: string;
    requirements: string[];
    starterCode?: string;
    stepByStepGuide?: string[];
  };
  criteriaToProceed: string[];
  resources: OfficialResource[];

  // Deep Teaching & Curriculum Additions
  todayWeLearn?: TodayWeLearn;
  teachingBlocks?: TeachingBlock[];
  conclusion?: LessonConclusion;
  conceptExplanation?: ConceptExplanation;
  deepCodeAnalysis?: CodeAnalysisSection;
  commonMistakes?: CommonMistake[];
  graduatedExercises?: GraduatedExercise[];
  classworkTasks?: ClassworkTask[];
  homeworkTasks?: HomeworkTask[];
}

// === SMART ASSESSMENT & KNOWLEDGE SYSTEM TYPES ===

export interface ExamTheoryQuestion extends QuizQuestion {}

export interface ExamCodeAnalysisQuestion {
  id: string;
  question: string;
  code: string;
  language: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamBugHuntingQuestion {
  id: string;
  title: string;
  description: string;
  buggyCode: string;
  language: string;
  bugExplanation: string;
  hint: string;
  fixedCode: string;
  requiredFixSnippet: string;
}

export interface ExamIndependentCodingTask {
  id: string;
  title: string;
  instruction: string;
  starterCode: string;
  solutionCode: string;
  language: string;
  requiredKeywords: string[];
  forbiddenKeywords?: string[];
  testCases: {
    description: string;
    expectedSnippet: string;
  }[];
}

export interface ModuleExam {
  id?: string;
  moduleId?: string;
  title: string;
  description?: string;
  passScore: number;
  durationMinutes?: number;
  questions?: QuizQuestion[]; // For legacy compatibility
  part1Theory?: ExamTheoryQuestion[];
  part2CodeAnalysis?: ExamCodeAnalysisQuestion[];
  part3BugHunting?: ExamBugHuntingQuestion[];
  part4IndependentCoding?: ExamIndependentCodingTask | ExamIndependentCodingTask[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  level: Level;
  lessons: Lesson[];
  moduleExam?: ModuleExam;
}

export interface Track {
  id: TrackId;
  name: string;
  uzName: string;
  shortDesc: string;
  description: string;
  accentColor: string;
  badge: string;
  icon: string;
  threeDType: 'browser' | 'server' | 'neural' | 'robot' | 'security' | 'database' | 'network' | 'model3d';
  techStack: string[];
  totalModules: number;
  totalLessons: number;
  levels: {
    [key in Level]: Module[];
  };
}

export interface DailyGoal {
  targetMinutes: number;
  completedMinutesToday: number;
  lastUpdated: string;
}

export interface RevisionItem {
  id: string;
  lessonId: string;
  title: string;
  trackId: string;
  lastReviewedDate: string;
  nextReviewDate: string;
  intervalDays: number; // 1, 3, 7, 14, 30...
  repetitionCount: number;
  easeFactor: number;
  mistakeCount: number;
  status: 'due' | 'upcoming' | 'mastered';
  keyQuestion: string;
  keyAnswer: string;
}

export interface WeaknessTopic {
  id: string;
  topicName: string;
  category: string;
  lessonId: string;
  lessonTitle: string;
  mistakeCount: number;
  lastFailedAt: string;
  reason: string;
  recommendedLessonId: string;
  drillsCount: number;
}

export interface CodeReviewCriterion {
  score: number; // 0 - 20 (Summing to 100 across 5 criteria)
  verdict: 'A' | 'B' | 'C' | 'D';
  label: string;
  feedback: string;
  details: string[];
}

export interface CodeReviewResult {
  id: string;
  analyzedAt: string;
  overallScore: number; // 0 - 100
  rating: 'A\'lo' | 'Yaxshi' | 'Qoniqarli' | 'Qayta ishlash kerak';
  language: string;
  criteria: {
    correctness: CodeReviewCriterion; // To'g'riligi
    readability: CodeReviewCriterion; // O'qilishi
    structure: CodeReviewCriterion;   // Kod tuzilishi
    security: CodeReviewCriterion;    // Xavfsizligi
    efficiency: CodeReviewCriterion;  // Samaradorligi
  };
  summary: string;
  suggestions: string[];
  improvedCode?: string;
}

export interface KnowledgeNode {
  id: string;
  label: string;
  trackId: TrackId;
  moduleId: string;
  lessonId: string;
  level: Level;
  category: string;
  prerequisites: string[]; // Parent node IDs
  iconName?: string;
  importance: 'fundamental' | 'core' | 'specialized';
}

export interface ModuleExamSubmission {
  examId: string;
  moduleId: string;
  score: number;
  passed: boolean;
  completedAt: string;
  theoryScore: number;
  analysisScore: number;
  bugHuntScore: number;
  codingScore: number;
}

export interface UserProgress {
  completedLessons: string[]; // lesson ids
  quizScores: { [quizId: string]: number };
  classworkPassed?: { [lessonId: string]: string[] }; // array of passed classwork taskId per lesson
  classworkDrafts?: { [taskId: string]: string }; // user code drafts
  homeworkSubmissions?: { [taskId: string]: HomeworkSubmission };
  lessonStepProgress?: { [lessonId: string]: number }; // active/furthest completed step (1-8)
  moduleExamResults?: { [examId: string]: ModuleExamSubmission };
  revisionItems?: RevisionItem[];
  detectedWeaknesses?: WeaknessTopic[];
  codeReviews?: CodeReviewResult[];
  dailyStreak: number;
  lastStudyDate: string;
  totalStudyMinutes: number;
  xp: number;
  savedProjects: SavedProject[];
  notes: { [lessonId: string]: string };
  bookmarkedLessons?: string[];
  enrolledTracks?: TrackId[];
}

export interface SavedProjectFile {
  id: string;
  name: string;
  language: string;
  content: string;
}

export interface SavedProject {
  id: string;
  title: string;
  trackId: TrackId;
  language: string;
  code: string;
  files?: SavedProjectFile[];
  progress?: number; // 0 - 100%
  status?: 'in_progress' | 'completed';
  createdAt: string;
  updatedAt?: string;
  description?: string;
}

export interface AIMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  codeSnippet?: string;
}
