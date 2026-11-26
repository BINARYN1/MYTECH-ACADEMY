import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  CheckCircle2, 
  Bookmark, 
  FileText,
  Play,
  ArrowRight
} from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { useProgress } from '../context/ProgressContext';
import { BentoLearningDashboard } from '../components/dashboard/BentoLearningDashboard';
import { Button, Card, Badge, PageHeader, EmptyState } from '../components/ui';

export const MyLearningPage: React.FC = () => {
  const { progress, toggleBookmark } = useProgress();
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
    <div className="space-y-6 pb-12">
      {/* Header */}
      <PageHeader
        badge="SHAXSIY TA'LIM HUJRANGIZ"
        badgeVariant="cyan"
        title="Mening Ta'limim"
        description="Siz o'zlashtirgan mavzular, saqlab qo'ygan darslaringiz, eslatmalar va davom ettirish uchun navbatdagi qadamlar."
      />

      {/* Bento Learning Analytics & Quick Launch Cockpit */}
      <BentoLearningDashboard />

      {/* Tabs */}
      <div className="flex items-center gap-1.5 border-b border-border pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('ongoing')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
            activeTab === 'ongoing'
              ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Play className="w-3.5 h-3.5" />
          <span>Davom ettirish ({ongoingLessons.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('completed')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
            activeTab === 'completed'
              ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Yakunlanganlar ({completedLessons.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
            activeTab === 'bookmarks'
              ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>Saqlanganlar ({bookmarkedLessons.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('notes')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
            activeTab === 'notes'
              ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Eslatmalarim ({notesKeys.length})</span>
        </button>
      </div>

      {/* Content based on Active Tab */}
      <div>
        {/* Ongoing */}
        {activeTab === 'ongoing' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ongoingLessons.map(lesson => (
              <Card
                key={lesson.id}
                hover
                className="p-5 flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-primary font-semibold">{lesson.trackName}</span>
                    <span className="text-muted-foreground">{lesson.level}</span>
                  </div>
                  <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">{lesson.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{lesson.summary}</p>
                </div>

                <Link to={`/lesson/${lesson.id}`} className="block w-full">
                  <Button variant="primary" size="sm" className="w-full text-xs" icon={<ArrowRight className="w-3.5 h-3.5" />}>
                    Darsni boshlash
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        )}

        {/* Completed */}
        {activeTab === 'completed' && (
          <div>
            {completedLessons.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {completedLessons.map(lesson => (
                  <Card
                    key={lesson.id}
                    className="p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-success font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Muvaffaqiyatli topshirildi
                        </span>
                        <span className="text-muted-foreground">{lesson.level}</span>
                      </div>
                      <h3 className="text-sm font-bold text-foreground line-clamp-2">{lesson.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{lesson.summary}</p>
                    </div>

                    <Link to={`/lesson/${lesson.id}`} className="block w-full">
                      <Button variant="secondary" size="sm" className="w-full text-xs" icon={<ArrowRight className="w-3.5 h-3.5" />}>
                        Qayta ko'rish
                      </Button>
                    </Link>
                  </Card>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={CheckCircle2}
                title="Hozircha yakunlangan darslar yo'q"
                description="O'zingizga qulay yo'nalishni tanlab, birinchi darsingizni yakunlang."
                actionLabel="Kurslarni ko'rish"
                onAction={() => { window.location.href = '/courses'; }}
              />
            )}
          </div>
        )}

        {/* Bookmarks */}
        {activeTab === 'bookmarks' && (
          <div>
            {bookmarkedLessons.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bookmarkedLessons.map(lesson => (
                  <Card
                    key={lesson.id}
                    className="p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-primary font-semibold">{lesson.trackName}</span>
                        <button
                          onClick={() => toggleBookmark(lesson.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors"
                          title="Saqlanganlardan o'chirish"
                        >
                          <Bookmark className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        </button>
                      </div>
                      <h3 className="text-sm font-bold text-foreground line-clamp-2">{lesson.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{lesson.summary}</p>
                    </div>

                    <Link to={`/lesson/${lesson.id}`} className="block w-full">
                      <Button variant="secondary" size="sm" className="w-full text-xs" icon={<ArrowRight className="w-3.5 h-3.5" />}>
                        Darsga o'tish
                      </Button>
                    </Link>
                  </Card>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Bookmark}
                title="Saqlangan darslar yo'q"
                description="Dars sahifasida yulduzcha yoki eslatma belgisini bosib, kerakli mavzularni saqlab qo'yishingiz mumkin."
              />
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
                    <Card key={lessonId} className="p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-foreground truncate">
                          {lesson?.title || lessonId}
                        </span>
                        <Link
                          to={`/lesson/${lessonId}`}
                          className="text-[11px] text-primary hover:underline font-mono shrink-0 ml-2"
                        >
                          Darsni ochish &rarr;
                        </Link>
                      </div>
                      <div className="p-2.5 rounded-lg bg-muted/40 border border-border text-xs text-muted-foreground leading-relaxed italic">
                        "{progress.notes[lessonId]}"
                      </div>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                icon={FileText}
                title="Hozircha saqlangan eslatmalar yo'q"
                description="Dars davomida muhim qoidalarni dars ichidagi eslatma bo'limiga yozib borishingiz mumkin."
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
