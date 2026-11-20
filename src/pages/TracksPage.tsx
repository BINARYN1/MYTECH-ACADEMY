import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Compass, Layers, Zap, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { TRACKS } from '../data/tracksData';
import { useProgress } from '../context/ProgressContext';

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
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-primary text-xs font-mono font-semibold">
            <Compass className="w-4 h-4" />
            <span>IT TA'LIM YO'NALISHLARI VA KURSLAR</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            IT Mutaxassisliklari va Yo'l Xaritalari
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Har bir yo'nalish noldan (Beginner) professionalgacha bo'lgan 5 ta bosqichga ajratilgan. Haqiqiy 3D WebGL laboratoriyalari va chuqur amaliy darslar bilan boyitilgan.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80 shrink-0">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Texnologiya (Python, React, SQL, 3D...)"
            className="w-full bg-muted/50 border border-border rounded-xl pl-9 pr-4 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: `Barcha Kurslar (${TRACKS.length} ta)` },
          { id: 'data', label: 'Python & AI / Data' },
          { id: 'web', label: 'Web, UI & 3D' },
          { id: 'systems', label: 'Tizimlar & Dasturiy Ta\'minot' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setSelectedFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedFilter === tab.id
                ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                : 'bg-card border border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tracks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTracks.map((track) => (
          <Link
            key={track.id}
            to={`/tracks/${track.id}`}
            className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all duration-300 flex flex-col justify-between shadow-sm relative overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 opacity-70 group-hover:opacity-100"
              style={{ backgroundColor: track.accentColor }}
            />

            <div className="space-y-3">
              <div className="flex items-center justify-between pt-1">
                <span
                  className="text-[10px] font-mono px-2.5 py-0.5 rounded-full font-bold border"
                  style={{
                    color: track.accentColor,
                    backgroundColor: `${track.accentColor}15`,
                    borderColor: `${track.accentColor}30`
                  }}
                >
                  {track.badge}
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">
                  5 Bosqich • Bepul
                </span>
              </div>

              <h2 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                {track.uzName}
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {track.description}
              </p>

              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-1 pt-1">
                {track.techStack.slice(0, 5).map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-muted border border-border/80 text-foreground font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border mt-4 flex items-center justify-between text-xs">
              <span className="text-muted-foreground font-mono text-[11px]">
                {track.totalLessons} ta dars
              </span>
              <span className="text-cyan-500 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Batafsil ko'rish</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
