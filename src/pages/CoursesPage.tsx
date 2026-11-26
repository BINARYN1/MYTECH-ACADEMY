import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpenCheck, 
  Search, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { useProgress } from '../context/ProgressContext';
import { Level } from '../types';
import { CodexCurriculumNavigator } from '../components/curriculum/CodexCurriculumNavigator';
import { htmlModules } from '../data/lessons/htmlCurriculum';
import { 
  Button, 
  Card, 
  Badge, 
  SearchInput, 
  PageHeader, 
  EmptyState 
} from '../components/ui';

export const CoursesPage: React.FC = () => {
  const { isLessonCompleted } = useProgress();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const [viewType, setViewType] = useState<'syllabus' | 'grid'>('syllabus');

  // Collect all lessons across all tracks and modules
  const allCourses: any[] = [];
  TRACKS.forEach(track => {
    Object.keys(track.levels).forEach(lvl => {
      track.levels[lvl as keyof typeof track.levels]?.forEach(mod => {
        mod.lessons.forEach(lesson => {
          allCourses.push({
            ...lesson,
            trackId: track.id,
            trackName: track.uzName,
            trackAccent: track.accentColor,
            trackBadge: track.badge
          });
        });
      });
    });
  });

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.trackName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchesTrack = selectedTrack === 'all' || course.trackId === selectedTrack;
    return matchesSearch && matchesLevel && matchesTrack;
  });

  const levels: Level[] = ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Professional'];

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <PageHeader
        badge="KURS KATALOGI & AKADEMIK O'QUV DASTURI"
        badgeVariant="cyan"
        title="Barcha Ta'lim Kurslari va Darslar"
        description="13 ta IT yo'nalishi va chuqur atomik o'quv dasturi. Har bir dars qatorma-qator kod tahlillari, sinf ishlari va amaliy uy vazifalarini o'z ichiga oladi."
        actions={
          <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border text-xs font-mono">
            <button
              onClick={() => setViewType('syllabus')}
              className={`px-3 py-1.5 rounded-md transition-all font-medium ${
                viewType === 'syllabus' ? 'bg-background text-foreground shadow-sm font-semibold' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Syllabus Codex
            </button>
            <button
              onClick={() => setViewType('grid')}
              className={`px-3 py-1.5 rounded-md transition-all font-medium ${
                viewType === 'grid' ? 'bg-background text-foreground shadow-sm font-semibold' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Katalog ({allCourses.length})
            </button>
          </div>
        }
      />

      {viewType === 'syllabus' ? (
        <CodexCurriculumNavigator
          modules={htmlModules}
          trackTitle="Frontend Dasturlash (9 Modul, 78 Atomik Dars)"
          badge="CODEX ACADEMIC SYLLABUS"
        />
      ) : (
        <>
          {/* Filter and Search Bar */}
          <Card className="p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* Search Input */}
              <div className="md:col-span-5">
                <SearchInput
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onClear={() => setSearchQuery('')}
                  placeholder="Kurs nomi yoki mavzuni qidiring..."
                />
              </div>

              {/* Track Filter */}
              <div className="md:col-span-4">
                <select
                  value={selectedTrack}
                  onChange={e => setSelectedTrack(e.target.value)}
                  className="w-full h-9 bg-muted/40 border border-input rounded-lg px-3 text-xs text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="all">Barcha yo'nalishlar ({TRACKS.length} ta)</option>
                  {TRACKS.map(t => (
                    <option key={t.id} value={t.id}>{t.uzName}</option>
                  ))}
                </select>
              </div>

              {/* Level Filter */}
              <div className="md:col-span-3">
                <select
                  value={selectedLevel}
                  onChange={e => setSelectedLevel(e.target.value)}
                  className="w-full h-9 bg-muted/40 border border-input rounded-lg px-3 text-xs text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="all">Barcha darajalar</option>
                  {levels.map(lvl => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Level Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-1">
              <span className="text-[11px] font-mono text-muted-foreground shrink-0 mr-1">Daraja:</span>
              <button
                onClick={() => setSelectedLevel('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                  selectedLevel === 'all'
                    ? 'bg-primary text-primary-foreground font-semibold'
                    : 'bg-muted/40 text-muted-foreground hover:text-foreground'
                }`}
              >
                Hammasi
              </button>
              {levels.map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all whitespace-nowrap ${
                    selectedLevel === lvl
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'bg-muted/40 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </Card>

          {/* Course Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-muted-foreground px-1">
              <span>Topilgan darslar: {filteredCourses.length} ta</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCourses.map(course => {
                const completed = isLessonCompleted(course.id);
                return (
                  <Card
                    key={course.id}
                    hover
                    className="p-5 flex flex-col justify-between space-y-4 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge variant="cyan" size="sm">
                          {course.trackBadge}
                        </Badge>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-muted text-muted-foreground">
                          {course.level}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {course.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {course.summary}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-border">
                      <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {course.durationMinutes} daqiqa
                        </span>
                        {completed ? (
                          <span className="flex items-center gap-1 text-success font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Yakunlangan
                          </span>
                        ) : (
                          <span className="text-primary font-medium">+50 XP</span>
                        )}
                      </div>

                      <Link to={`/lesson/${course.id}`} className="block w-full">
                        <Button
                          variant={completed ? 'secondary' : 'primary'}
                          size="sm"
                          className="w-full text-xs"
                          icon={<ArrowRight className="w-3.5 h-3.5" />}
                        >
                          {completed ? "Qayta ko'rish" : "Darsni boshlash"}
                        </Button>
                      </Link>
                    </div>
                  </Card>
                );
              })}
            </div>

            {filteredCourses.length === 0 && (
              <EmptyState
                icon={BookOpenCheck}
                title="Hech qanday dars topilmadi"
                description="Qidiruv so'zini yoki filtrlarni o'zgartirib ko'ring."
                actionLabel="Filtrlarni tozalash"
                onAction={() => {
                  setSearchQuery('');
                  setSelectedLevel('all');
                  setSelectedTrack('all');
                }}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
};
