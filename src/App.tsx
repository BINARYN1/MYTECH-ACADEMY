import React from 'react';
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

// Student Pages
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { MyLearningPage } from './pages/MyLearningPage';
import { TracksPage } from './pages/TracksPage';
import { TrackDetailPage } from './pages/TrackDetailPage';
import { LessonPage } from './pages/LessonPage';
import { ThreeDLabPage } from './pages/ThreeDLabPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProgressPage } from './pages/ProgressPage';
import { SettingsPage } from './pages/SettingsPage';
import { MentorPage } from './pages/MentorPage';
import { CompanionsPage } from './pages/CompanionsPage';
import { MyLangPage } from './pages/MyLangPage';
import { QuestsPage } from './pages/QuestsPage';
import { PersonalRoomPage } from './pages/PersonalRoomPage';
import { SkillTreePage } from './pages/SkillTreePage';
import { AICoachPage } from './pages/AICoachPage';
import { BossBattlePage } from './pages/BossBattlePage';
import { CharacterEvolutionPage } from './pages/CharacterEvolutionPage';
import { IntelligenceStatsPage } from './pages/IntelligenceStatsPage';
import { ProjectLabPage } from './pages/ProjectLabPage';
import { CodeArenaPage } from './pages/CodeArenaPage';
import { VirtualLabPage } from './pages/VirtualLabPage';
import { CodeVisualizerPage } from './pages/CodeVisualizerPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { PersonalWorkspacePage } from './pages/PersonalWorkspacePage';
import { UserAIWorkspacePage } from './pages/UserAIWorkspacePage';
import { ResourcesPage } from './pages/ResourcesPage';
import { CareerRoadmapPage } from './pages/CareerRoadmapPage';
import { RoboticsPage } from './pages/RoboticsPage';
import { RoboticsLessonViewerPage } from './pages/RoboticsLessonViewerPage';
import { WorldMapPage } from './pages/WorldMapPage';
import { CodeCityPage } from './pages/CodeCityPage';
import { CodeCityMissionPage } from './pages/CodeCityMissionPage';
import { CodeCityNeonMissionPage } from './pages/CodeCityNeonMissionPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Super Admin Pages & Guard
import { AdminGuard } from './pages/admin/AdminGuard';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminUserDetailsPage } from './pages/admin/AdminUserDetailsPage';
import { AdminAIManagementPage } from './pages/admin/AdminAIManagementPage';
import { AdminAIAnalyticsPage } from './pages/admin/AdminAIAnalyticsPage';
import { AdminAIShowcasePage } from './pages/admin/AdminAIShowcasePage';
import { AdminAIModelsPage } from './pages/admin/AdminAIModelsPage';
import { AdminUserActivityPage } from './pages/admin/AdminUserActivityPage';
import { AdminCoursesPage } from './pages/admin/AdminCoursesPage';
import { AdminProjectsPage } from './pages/admin/AdminProjectsPage';
import { AdminSystemHealthPage } from './pages/admin/AdminSystemHealthPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { AdminMyLangFeedbackPage } from './pages/admin/AdminMyLangFeedbackPage';
import { AdminVoicePage } from './pages/admin/AdminVoicePage';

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

                      {/* 2. Main Student App Layout containing Collapsible Sidebar & Header */}
                      <Route element={<AppLayout />}>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/world" element={<WorldMapPage />} />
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
                        <Route path="/virtual-lab" element={<VirtualLabPage />} />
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
