import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpenCheck, 
  Search, 
  Filter, 
  Clock, 
  Award, 
  ChevronRight, 
  CheckCircle2, 
  Layers,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { useProgress } from '../context/ProgressContext';
import { Level } from '../types';
import { CodexCurriculumNavigator } from '../components/curriculum/CodexCurriculumNavigator';
import { htmlModules } from '../data/lessons/htmlCurriculum';

export const CoursesPage: React.FC = () => {
  const { isLessonCompleted, progress } = useProgress();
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
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-primary">
            <BookOpenCheck className="w-4 h-4" />
            <span>KURS KATALOGI & AKADEMIK O'QUV DASTURI</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Barcha Ta'lim Kurslari va Darslar
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
            12 ta IT yo'nalishi va 9 modulli atomik o'quv dasturi. Har bir dars chuqur nazariya, qatorma-qator kod tahlili, 6 ta sinf ishi va 5 ta uy vazifasini o'z ichiga oladi.
          </p>
        </div>

        {/* View Switcher: Codex Syllabus vs Grid */}
        <div className="flex items-center gap-1 bg-muted p-1 rounded-2xl border border-border text-xs font-mono shrink-0 self-start md:self-auto">
          <button
            onClick={() => setViewType('syllabus')}
            className={`px-3.5 py-2 rounded-xl transition-all ${
              viewType === 'syllabus' ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Syllabus Xaritasi (Codex)
          </button>
          <button
            onClick={() => setViewType('grid')}
            className={`px-3.5 py-2 rounded-xl transition-all ${
              viewType === 'grid' ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Darslar Ro'yxati ({allCourses.length})
          </button>
        </div>
      </div>

      {viewType === 'syllabus' ? (
        <CodexCurriculumNavigator
          modules={htmlModules}
          trackTitle="Frontend Dasturlash (9 Modul, 78 Atomik Dars)"
          badge="CODEX ACADEMIC SYLLABUS"
        />
      ) : (
        <>
          {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-card border border-border space-y-3 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Kurs nomi yoki mavzuni qidiring..."
              className="w-full bg-muted/50 border border-border rounded-xl pl-9 pr-4 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
          </div>

          {/* Track Filter */}
          <div className="md:col-span-4">
            <select
              value={selectedTrack}
              onChange={e => setSelectedTrack(e.target.value)}
              className="w-full bg-muted/50 border border-border rounded-xl px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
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
              className="w-full bg-muted/50 border border-border rounded-xl px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
            >
              <option value="all">Barcha darajalar</option>
              {levels.map(lvl => (
                <option key={lvl} value={lvl}>{lvl}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Level Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-1">
          <span className="text-[11px] font-mono text-muted-foreground shrink-0 mr-1">Daraja:</span>
          <button
            onClick={() => setSelectedLevel('all')}
            className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-all ${
              selectedLevel === 'all'
                ? 'bg-primary text-primary-foreground font-bold'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Hammasi
          </button>
          {levels.map(lvl => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-all whitespace-nowrap ${
                selectedLevel === lvl
                  ? 'bg-primary text-primary-foreground font-bold'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-muted-foreground px-1">
          <span>Topilgan darslar: {filteredCourses.length} ta</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCourses.map(course => {
            const completed = isLessonCompleted(course.id);
            return (
              <div
                key={course.id}
                className="p-5 rounded-2xl bg-card border border-border/80 hover:border-primary/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span 
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold border"
                      style={{
                        color: course.trackAccent,
                        backgroundColor: `${course.trackAccent}15`,
                        borderColor: `${course.trackAccent}30`
                      }}
                    >
                      {course.trackBadge}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground">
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
                      <span className="flex items-center gap-1 text-emerald-500 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Yakunlangan
                      </span>
                    ) : (
                      <span className="text-primary font-semibold">+50 XP</span>
                    )}
                  </div>

                  <Link
                    to={`/lesson/${course.id}`}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm ${
                      completed
                        ? 'bg-muted hover:bg-muted/80 text-foreground border border-border'
                        : 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm active:scale-95'
                    }`}
                  >
                    <span>{completed ? "Qayta ko'rish" : "Darsni boshlash"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {filteredCourses.length === 0 && (
          <div className="p-12 text-center rounded-2xl bg-muted/30 border border-border space-y-2">
            <p className="text-sm font-medium text-foreground">Hech qanday dars topilmadi.</p>
            <p className="text-xs text-muted-foreground">Qidiruv so'zini yoki filtrlarni o'zgartirib ko'ring.</p>
          </div>
        )}
      </div>
        </>
      )}
    </div>
  );
};
