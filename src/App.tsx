import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ModalProvider } from './context/ModalContext';
import { ProgressProvider } from './context/ProgressContext';
import { ComfortLearningProvider } from './context/ComfortLearningContext';
import { CompanionProvider } from './context/CompanionContext';
import { VoiceProvider } from './context/VoiceContext';
import { RPGProvider } from './context/RPGContext';
import { FloatingCompanionWidget } from './components/companion/FloatingCompanionWidget';
import { AppLayout } from './components/layout/AppLayout';

// Structural Guards & Layouts
import { AdminGuard } from './pages/admin/AdminGuard';
import { AdminLayout } from './pages/admin/AdminLayout';

// Lightweight Fallback for Route Suspense
const RouteLoadingFallback: React.FC = () => (
  <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 space-y-3">
    <div className="w-9 h-9 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
    <p className="text-xs font-mono text-slate-400">Modul yuklanmoqda...</p>
  </div>
);

// Lazy Loaded Student Pages (Code Splitting)
const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const CoursesPage = lazy(() => import('./pages/CoursesPage').then(m => ({ default: m.CoursesPage })));
const MyLearningPage = lazy(() => import('./pages/MyLearningPage').then(m => ({ default: m.MyLearningPage })));
const TracksPage = lazy(() => import('./pages/TracksPage').then(m => ({ default: m.TracksPage })));
const TrackDetailPage = lazy(() => import('./pages/TrackDetailPage').then(m => ({ default: m.TrackDetailPage })));
const LessonPage = lazy(() => import('./pages/LessonPage').then(m => ({ default: m.LessonPage })));
const ThreeDLabPage = lazy(() => import('./pages/ThreeDLabPage').then(m => ({ default: m.ThreeDLabPage })));
const PlaygroundPage = lazy(() => import('./pages/PlaygroundPage').then(m => ({ default: m.PlaygroundPage })));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then(m => ({ default: m.PortfolioPage })));
const ProgressPage = lazy(() => import('./pages/ProgressPage').then(m => ({ default: m.ProgressPage })));
const SettingsPage = lazy(() => import('./pages/SettingsPage').then(m => ({ default: m.SettingsPage })));
const MentorPage = lazy(() => import('./pages/MentorPage').then(m => ({ default: m.MentorPage })));
const CompanionsPage = lazy(() => import('./pages/CompanionsPage').then(m => ({ default: m.CompanionsPage })));
const MyLangPage = lazy(() => import('./pages/MyLangPage').then(m => ({ default: m.MyLangPage })));
const QuestsPage = lazy(() => import('./pages/QuestsPage').then(m => ({ default: m.QuestsPage })));
const PersonalRoomPage = lazy(() => import('./pages/PersonalRoomPage').then(m => ({ default: m.PersonalRoomPage })));
const SkillTreePage = lazy(() => import('./pages/SkillTreePage').then(m => ({ default: m.SkillTreePage })));
const AICoachPage = lazy(() => import('./pages/AICoachPage').then(m => ({ default: m.AICoachPage })));
const BossBattlePage = lazy(() => import('./pages/BossBattlePage').then(m => ({ default: m.BossBattlePage })));
const CharacterEvolutionPage = lazy(() => import('./pages/CharacterEvolutionPage').then(m => ({ default: m.CharacterEvolutionPage })));
const IntelligenceStatsPage = lazy(() => import('./pages/IntelligenceStatsPage').then(m => ({ default: m.IntelligenceStatsPage })));
const ProjectLabPage = lazy(() => import('./pages/ProjectLabPage').then(m => ({ default: m.ProjectLabPage })));
const CodeArenaPage = lazy(() => import('./pages/CodeArenaPage').then(m => ({ default: m.CodeArenaPage })));
const BugHunterArenaPage = lazy(() => import('./pages/BugHunterArenaPage').then(m => ({ default: m.BugHunterArenaPage })));
const TechEventsPage = lazy(() => import('./pages/TechEventsPage').then(m => ({ default: m.TechEventsPage })));
const MultiplayerPage = lazy(() => import('./pages/MultiplayerPage').then(m => ({ default: m.MultiplayerPage })));
const VirtualLabPage = lazy(() => import('./pages/VirtualLabPage').then(m => ({ default: m.VirtualLabPage })));
const RealWorldSimulatorPage = lazy(() => import('./pages/RealWorldSimulatorPage').then(m => ({ default: m.RealWorldSimulatorPage })));
const CodeVisualizerPage = lazy(() => import('./pages/CodeVisualizerPage').then(m => ({ default: m.CodeVisualizerPage })));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage').then(m => ({ default: m.AchievementsPage })));
const PersonalWorkspacePage = lazy(() => import('./pages/PersonalWorkspacePage').then(m => ({ default: m.PersonalWorkspacePage })));
const UserAIWorkspacePage = lazy(() => import('./pages/UserAIWorkspacePage').then(m => ({ default: m.UserAIWorkspacePage })));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage').then(m => ({ default: m.ResourcesPage })));
const CareerRoadmapPage = lazy(() => import('./pages/CareerRoadmapPage').then(m => ({ default: m.CareerRoadmapPage })));
const RoboticsPage = lazy(() => import('./pages/RoboticsPage').then(m => ({ default: m.RoboticsPage })));
const RoboticsLessonViewerPage = lazy(() => import('./pages/RoboticsLessonViewerPage').then(m => ({ default: m.RoboticsLessonViewerPage })));
const WorldMapPage = lazy(() => import('./pages/WorldMapPage').then(m => ({ default: m.WorldMapPage })));
const WorldDetailPage = lazy(() => import('./pages/WorldDetailPage').then(m => ({ default: m.WorldDetailPage })));
const CodeCityPage = lazy(() => import('./pages/CodeCityPage').then(m => ({ default: m.CodeCityPage })));
const CodeCityMissionPage = lazy(() => import('./pages/CodeCityMissionPage').then(m => ({ default: m.CodeCityMissionPage })));
const CodeCityNeonMissionPage = lazy(() => import('./pages/CodeCityNeonMissionPage').then(m => ({ default: m.CodeCityNeonMissionPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/RegisterPage').then(m => ({ default: m.RegisterPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

// Lazy Loaded Super Admin Pages
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage').then(m => ({ default: m.AdminLoginPage })));
const AdminOverviewPage = lazy(() => import('./pages/admin/AdminOverviewPage').then(m => ({ default: m.AdminOverviewPage })));
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage').then(m => ({ default: m.AdminUsersPage })));
const AdminUserDetailsPage = lazy(() => import('./pages/admin/AdminUserDetailsPage').then(m => ({ default: m.AdminUserDetailsPage })));
const AdminAIManagementPage = lazy(() => import('./pages/admin/AdminAIManagementPage').then(m => ({ default: m.AdminAIManagementPage })));
const AdminAIAnalyticsPage = lazy(() => import('./pages/admin/AdminAIAnalyticsPage').then(m => ({ default: m.AdminAIAnalyticsPage })));
const AdminAIShowcasePage = lazy(() => import('./pages/admin/AdminAIShowcasePage').then(m => ({ default: m.AdminAIShowcasePage })));
const AdminAIModelsPage = lazy(() => import('./pages/admin/AdminAIModelsPage').then(m => ({ default: m.AdminAIModelsPage })));
const AdminUserActivityPage = lazy(() => import('./pages/admin/AdminUserActivityPage').then(m => ({ default: m.AdminUserActivityPage })));
const AdminCoursesPage = lazy(() => import('./pages/admin/AdminCoursesPage').then(m => ({ default: m.AdminCoursesPage })));
const AdminProjectsPage = lazy(() => import('./pages/admin/AdminProjectsPage').then(m => ({ default: m.AdminProjectsPage })));
const AdminSystemHealthPage = lazy(() => import('./pages/admin/AdminSystemHealthPage').then(m => ({ default: m.AdminSystemHealthPage })));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage').then(m => ({ default: m.AdminSettingsPage })));
const AdminMyLangFeedbackPage = lazy(() => import('./pages/admin/AdminMyLangFeedbackPage').then(m => ({ default: m.AdminMyLangFeedbackPage })));
const AdminVoicePage = lazy(() => import('./pages/admin/AdminVoicePage').then(m => ({ default: m.AdminVoicePage })));

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ModalProvider>
          <ProgressProvider>
            <ComfortLearningProvider>
              <VoiceProvider>
                <CompanionProvider>
                  <RPGProvider>
                    <BrowserRouter>
                      <FloatingCompanionWidget />
                      <Suspense fallback={<RouteLoadingFallback />}>
                        <Routes>
                          {/* Auth Routes */}
                          <Route path="/login" element={<LoginPage />} />
                          <Route path="/register" element={<RegisterPage />} />
                          <Route path="/signup" element={<Navigate to="/register" replace />} />

                          {/* Admin Dedicated Login Portal */}
                          <Route path="/admin/login" element={<AdminLoginPage />} />

                          {/* 1. Super Admin Protected Routes */}
                          <Route path="/admin" element={<AdminGuard />}>
                            <Route element={<AdminLayout />}>
                              <Route index element={<AdminOverviewPage />} />
                              <Route path="users" element={<AdminUsersPage />} />
                              <Route path="users/:userId" element={<AdminUserDetailsPage />} />
                              <Route path="ai-management" element={<AdminAIManagementPage />} />
                              <Route path="ai-showcase" element={<AdminAIShowcasePage />} />
                              <Route path="ai-analytics" element={<AdminAIAnalyticsPage />} />
                              <Route path="ai-models" element={<AdminAIModelsPage />} />
                              <Route path="user-activity" element={<AdminUserActivityPage />} />
                              <Route path="courses" element={<AdminCoursesPage />} />
                              <Route path="projects" element={<AdminProjectsPage />} />
                              <Route path="system-health" element={<AdminSystemHealthPage />} />
                              <Route path="settings" element={<AdminSettingsPage />} />
                              <Route path="mylang-feedback" element={<AdminMyLangFeedbackPage />} />
                              <Route path="voice" element={<AdminVoicePage />} />
                            </Route>
                          </Route>

                          {/* 2. Main Student App Layout */}
                          <Route element={<AppLayout />}>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/world" element={<WorldMapPage />} />
                            <Route path="/world-map" element={<WorldMapPage />} />
                            <Route path="/world/:worldId" element={<WorldDetailPage />} />
                            <Route path="/world/code-city" element={<CodeCityPage />} />
                            <Route path="/world/code-city/mission/terminal" element={<CodeCityMissionPage />} />
                            <Route path="/world/code-city/mission/neon-grid" element={<CodeCityNeonMissionPage />} />
                            <Route path="/courses" element={<CoursesPage />} />
                            <Route path="/learn" element={<Navigate to="/courses" replace />} />
                            <Route path="/my-learning" element={<MyLearningPage />} />
                            <Route path="/tracks" element={<TracksPage />} />
                            <Route path="/tracks/:trackId" element={<TrackDetailPage />} />
                            <Route path="/lesson/:lessonId" element={<LessonPage />} />
                            <Route path="/lab" element={<ThreeDLabPage />} />
                            <Route path="/playground" element={<PlaygroundPage />} />
                            <Route path="/portfolio" element={<PortfolioPage />} />
                            <Route path="/mentor" element={<MentorPage />} />
                            <Route path="/progress" element={<ProgressPage />} />
                            <Route path="/settings" element={<SettingsPage />} />
                            <Route path="/companions" element={<CompanionsPage />} />
                            <Route path="/ai-assistant" element={<UserAIWorkspacePage />} />
                            <Route path="/mylang" element={<MyLangPage />} />
                            <Route path="/quests" element={<QuestsPage />} />
                            <Route path="/my-room" element={<PersonalRoomPage />} />
                            <Route path="/skill-tree" element={<SkillTreePage />} />
                            <Route path="/ai-coach" element={<AICoachPage />} />
                            <Route path="/boss-battle" element={<BossBattlePage />} />
                            <Route path="/boss-battle/:bossId" element={<BossBattlePage />} />
                            <Route path="/character-evolution" element={<CharacterEvolutionPage />} />
                            <Route path="/intelligence-stats" element={<IntelligenceStatsPage />} />
                            <Route path="/project-lab" element={<ProjectLabPage />} />
                            <Route path="/arena" element={<CodeArenaPage />} />
                            <Route path="/bug-hunter" element={<BugHunterArenaPage />} />
                            <Route path="/events" element={<TechEventsPage />} />
                            <Route path="/multiplayer" element={<MultiplayerPage />} />
                            <Route path="/virtual-lab" element={<VirtualLabPage />} />
                            <Route path="/simulator" element={<RealWorldSimulatorPage />} />
                            <Route path="/code-visualizer" element={<CodeVisualizerPage />} />
                            <Route path="/achievements" element={<AchievementsPage />} />
                            <Route path="/career-roadmap" element={<CareerRoadmapPage />} />
                            <Route path="/robotics" element={<RoboticsPage />} />
                            <Route path="/robotics/lesson/:lessonId" element={<RoboticsLessonViewerPage />} />
                            <Route path="/workspace" element={<PersonalWorkspacePage />} />
                            <Route path="/personal-workspace" element={<PersonalWorkspacePage />} />
                            <Route path="/resources" element={<ResourcesPage />} />
                            <Route path="*" element={<NotFoundPage />} />
                          </Route>
                        </Routes>
                      </Suspense>
                    </BrowserRouter>
                  </RPGProvider>
                </CompanionProvider>
              </VoiceProvider>
            </ComfortLearningProvider>
          </ProgressProvider>
        </ModalProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
