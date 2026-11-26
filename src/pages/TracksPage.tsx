import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, Layers, BookOpen } from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { useProgress } from '../context/ProgressContext';
import { 
  Button, 
  Card, 
  Badge, 
  SearchInput, 
  PageHeader, 
  EmptyState 
} from '../components/ui';

export const TracksPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const { progress } = useProgress();

  const filteredTracks = TRACKS.filter((track) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      track.name.toLowerCase().includes(q) ||
      track.uzName.toLowerCase().includes(q) ||
      track.shortDesc.toLowerCase().includes(q) ||
      track.techStack.some((tech) => tech.toLowerCase().includes(q));

    if (selectedFilter === 'web') return matchesSearch && ['frontend', 'backend', 'design', 'three-d'].includes(track.id);
    if (selectedFilter === 'data') return matchesSearch && ['python', 'database', 'ai-ml'].includes(track.id);
    if (selectedFilter === 'systems') return matchesSearch && ['robotics', 'devops', 'cybersecurity', 'computer-science', 'mobile', 'game-dev'].includes(track.id);
    return matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <PageHeader
        badge="IT MUTAXASSISLIKLARI VA YO'L XARITALARI"
        badgeVariant="cyan"
        title="IT Ta'lim Yo'nalishlari"
        description="Har bir yo'nalish noldan (Beginner) professionalgacha bo'lgan 5 ta bosqichga ajratilgan. Haqiqiy WebGL laboratoriyalari va chuqur amaliy darslar bilan boyitilgan."
        actions={
          <div className="w-full sm:w-72">
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery('')}
              placeholder="Texnologiya (Python, React, SQL...)"
            />
          </div>
        }
      />

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { id: 'all', label: `Barcha Kurslar (${TRACKS.length})` },
          { id: 'data', label: 'Python & AI / Data' },
          { id: 'web', label: 'Web, UI & 3D' },
          { id: 'systems', label: 'Tizimlar & Dasturiy Ta\'minot' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setSelectedFilter(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              selectedFilter === tab.id
                ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                : 'bg-card border border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tracks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTracks.map((track) => {
          // Calculate track progress
          const trackLessons: any[] = [];
          Object.values(track.levels).forEach(modules => {
            modules.forEach(mod => {
              mod.lessons.forEach(l => trackLessons.push(l));
            });
          });
          const totalLessons = trackLessons.length;
          const completedCount = trackLessons.filter(l => progress.completedLessons.includes(l.id)).length;
          const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

          return (
            <Card
              key={track.id}
              hover
              className="p-5 flex flex-col justify-between space-y-4 group relative"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="cyan" size="sm">
                    {track.badge}
                  </Badge>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    5 Daraja • {track.totalLessons} dars
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors tracking-tight">
                    {track.uzName}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mt-1">
                    {track.description}
                  </p>
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {track.techStack.slice(0, 5).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-border mt-3 space-y-2.5">
                {percent > 0 && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
                      <span>O'zlashtirish</span>
                      <span className="font-semibold text-foreground">{percent}%</span>
                    </div>
                    <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                )}

                <Link to={`/tracks/${track.id}`} className="block w-full">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full text-xs justify-between group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    <span>Dasturni ko'rish</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredTracks.length === 0 && (
        <EmptyState
          icon={Compass}
          title="Yo'nalish topilmadi"
          description="Kiritilgan so'z bo'yicha hech qanday yo'nalish yoki texnologiya mos kelmadi."
          actionLabel="Qidiruvni tozalash"
          onAction={() => {
            setSearchQuery('');
            setSelectedFilter('all');
          }}
        />
      )}
    </div>
  );
};
