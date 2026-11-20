import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  CheckCircle2, 
  Clock, 
  Bookmark, 
  BookOpen, 
  FolderGit2, 
  ArrowRight, 
  Trash2, 
  FileText,
  Play
} from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { useProgress } from '../context/ProgressContext';
import { BentoLearningDashboard } from '../components/dashboard/BentoLearningDashboard';

export const MyLearningPage: React.FC = () => {
  const { progress, isLessonCompleted, toggleBookmark } = useProgress();
  const [activeTab, setActiveTab] = useState<'ongoing' | 'completed' | 'bookmarks' | 'notes'>('ongoing');

  // Flatten all lessons
  const allLessons: any[] = [];
  TRACKS.forEach(track => {
    Object.keys(track.levels).forEach(lvl => {
      track.levels[lvl as keyof typeof track.levels]?.forEach(mod => {
        mod.lessons.forEach(l => {
          allLessons.push({
            ...l,
            trackId: track.id,
            trackName: track.uzName,
            trackAccent: track.accentColor,
            trackBadge: track.badge
          });
        });
      });
    });
  });

  const completedLessons = allLessons.filter(l => progress.completedLessons.includes(l.id));
  const bookmarkedLessons = allLessons.filter(l => progress.bookmarkedLessons?.includes(l.id));
  const ongoingLessons = allLessons.filter(l => !progress.completedLessons.includes(l.id)).slice(0, 6);

  const notesKeys = Object.keys(progress.notes || {});

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm space-y-2">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-primary">
          <GraduationCap className="w-4 h-4" />
          <span>SHAXSIY TA'LIM HUJRANGIZ</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          Mening Ta'limim
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Siz o'zlashtirgan mavzular, saqlab qo'ygan darslaringiz, eslatmalar va davom ettirish uchun navbatdagi qadamlar.
        </p>
      </div>

      {/* Bento Learning Analytics & Quick Launch Cockpit */}
      <BentoLearningDashboard />

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-border pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('ongoing')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
            activeTab === 'ongoing'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Play className="w-3.5 h-3.5" />
          <span>Davom ettirish ({ongoingLessons.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('completed')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
            activeTab === 'completed'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Yakunlanganlar ({completedLessons.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
            activeTab === 'bookmarks'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5 text-amber-400" />
          <span>Saqlanganlar ({bookmarkedLessons.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('notes')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
            activeTab === 'notes'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <FileText className="w-3.5 h-3.5 text-purple-400" />
          <span>Mening Eslatmalarim ({notesKeys.length})</span>
        </button>
      </div>

      {/* Content based on Active Tab */}
      <div>
        {/* Ongoing */}
        {activeTab === 'ongoing' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ongoingLessons.map(lesson => (
              <div
                key={lesson.id}
                className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-4 hover:border-primary/40 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-primary font-bold">{lesson.trackName}</span>
                    <span className="text-muted-foreground">{lesson.level}</span>
                  </div>
                  <h3 className="text-sm font-bold text-foreground line-clamp-2">{lesson.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{lesson.summary}</p>
                </div>

                <Link
                  to={`/lesson/${lesson.id}`}
                  className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
                >
                  <span>Darsni boshlash</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* Completed */}
        {activeTab === 'completed' && (
          <div>
            {completedLessons.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {completedLessons.map(lesson => (
                  <div
                    key={lesson.id}
                    className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-emerald-500 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Muvaffaqiyatli topshirildi
                        </span>
                        <span className="text-muted-foreground">{lesson.level}</span>
                      </div>
                      <h3 className="text-sm font-bold text-foreground line-clamp-2">{lesson.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">{lesson.summary}</p>
                    </div>

                    <Link
                      to={`/lesson/${lesson.id}`}
                      className="w-full py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs flex items-center justify-center gap-1.5 border border-border transition-colors"
                    >
                      <span>Qayta ko'rish</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center rounded-2xl bg-card border border-border space-y-2">
                <p className="text-xs text-muted-foreground">Hozircha birorta ham dars yakunlanmagan.</p>
                <Link to="/courses" className="text-xs font-bold text-primary hover:underline">
                  Kurslarga o'tish &rarr;
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Bookmarks */}
        {activeTab === 'bookmarks' && (
          <div>
            {bookmarkedLessons.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bookmarkedLessons.map(lesson => (
                  <div
                    key={lesson.id}
                    className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-amber-500 font-bold">{lesson.trackName}</span>
                        <button
                          onClick={() => toggleBookmark(lesson.id)}
                          className="text-muted-foreground hover:text-rose-500"
                          title="Saqlanganlardan o'chirish"
                        >
                          <Bookmark className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        </button>
                      </div>
                      <h3 className="text-sm font-bold text-foreground line-clamp-2">{lesson.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">{lesson.summary}</p>
                    </div>

                    <Link
                      to={`/lesson/${lesson.id}`}
                      className="w-full py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs flex items-center justify-center gap-1.5 border border-border transition-colors"
                    >
                      <span>Darsga o'tish</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center rounded-2xl bg-card border border-border space-y-2">
                <p className="text-xs text-muted-foreground">Saqlangan darslar yo'q.</p>
                <p className="text-[11px] text-muted-foreground">Dars sahifasida yulduzcha yoki eslatma tugmasini bosib saqlab qo'yishingiz mumkin.</p>
              </div>
            )}
          </div>
        )}

        {/* Notes */}
        {activeTab === 'notes' && (
          <div className="space-y-4">
            {notesKeys.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {notesKeys.map(lessonId => {
                  const lesson = allLessons.find(l => l.id === lessonId);
                  return (
                    <div
                      key={lessonId}
                      className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-foreground">
                          {lesson?.title || lessonId}
                        </span>
                        <Link
                          to={`/lesson/${lessonId}`}
                          className="text-[11px] text-primary hover:underline font-mono"
                        >
                          Darsni ochish &rarr;
                        </Link>
                      </div>
                      <div className="p-3 rounded-xl bg-muted/50 border border-border/60 text-xs text-muted-foreground leading-relaxed italic">
                        "{progress.notes[lessonId]}"
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-12 text-center rounded-2xl bg-card border border-border space-y-2">
                <p className="text-xs text-muted-foreground">Hozircha saqlangan shaxsiy eslatmalar yo'q.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
