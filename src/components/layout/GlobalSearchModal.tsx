import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, BookOpen, Code, Layers, Zap, ArrowRight, CornerDownLeft, Bot } from 'lucide-react';
import { TRACKS } from '../../data/tracksData';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle or open
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Flatten lessons from all tracks
  const allLessons: { trackId: string; trackName: string; lessonId: string; title: string; level: string }[] = [];
  TRACKS.forEach(track => {
    Object.keys(track.levels).forEach(lvl => {
      track.levels[lvl as keyof typeof track.levels]?.forEach(mod => {
        mod.lessons.forEach(l => {
          allLessons.push({
            trackId: track.id,
            trackName: track.uzName,
            lessonId: l.id,
            title: l.title,
            level: l.level
          });
        });
      });
    });
  });

  const filteredTracks = query.trim()
    ? TRACKS.filter(t =>
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.uzName.toLowerCase().includes(query.toLowerCase()) ||
        t.techStack.some(s => s.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 4)
    : [];

  const filteredLessons = query.trim()
    ? allLessons.filter(l =>
        l.title.toLowerCase().includes(query.toLowerCase()) ||
        l.trackName.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : [];

  const handleSelect = (url: string) => {
    navigate(url);
    onClose();
    setQuery('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="fixed inset-0" 
        onClick={onClose} 
      />
      <div className="relative w-full max-w-2xl bg-card border border-border shadow-2xl rounded-2xl overflow-hidden z-10 flex flex-col">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-border gap-3 bg-muted/30">
          <Search className="w-5 h-5 text-muted-foreground shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Darslar, yo'nalishlar yoki texnologiyalar (masalan: React, Python, HTML)..."
            className="flex-1 bg-transparent text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs p-1 text-muted-foreground hover:text-foreground rounded"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono text-muted-foreground bg-muted border border-border rounded">
            ESC
          </kbd>
        </div>

        {/* Results Container */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4">
          {/* Quick shortcuts if no query */}
          {!query.trim() && (
            <div className="py-2 space-y-2">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-2 block font-mono">
                Tezkor Sahifalar
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleSelect('/')}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-muted/70 text-left text-xs transition-colors border border-transparent hover:border-border"
                >
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <div>
                    <div className="font-semibold text-foreground">Dashboard</div>
                    <div className="text-[11px] text-muted-foreground">O'quv ko'rsatkichlari</div>
                  </div>
                </button>
                <button
                  onClick={() => handleSelect('/courses')}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-muted/70 text-left text-xs transition-colors border border-transparent hover:border-border"
                >
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <div>
                    <div className="font-semibold text-foreground">Barcha Kurslar</div>
                    <div className="text-[11px] text-muted-foreground">Katalog va darajalar</div>
                  </div>
                </button>
                <button
                  onClick={() => handleSelect('/playground')}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-muted/70 text-left text-xs transition-colors border border-transparent hover:border-border"
                >
                  <Code className="w-4 h-4 text-purple-400" />
                  <div>
                    <div className="font-semibold text-foreground">Kod Qumdoni (IDE)</div>
                    <div className="text-[11px] text-muted-foreground">Jonli web & python muharriri</div>
                  </div>
                </button>
                <button
                  onClick={() => handleSelect('/lab')}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-muted/70 text-left text-xs transition-colors border border-transparent hover:border-border"
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  <div>
                    <div className="font-semibold text-foreground">3D Laboratoriya</div>
                    <div className="text-[11px] text-muted-foreground">Haqiqiy WebGL 3D Showroom</div>
                  </div>
                </button>
                <button
                  onClick={() => handleSelect('/mentor')}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-muted/70 text-left text-xs transition-colors border border-transparent hover:border-border"
                >
                  <Bot className="w-4 h-4 text-cyan-400" />
                  <div>
                    <div className="font-semibold text-foreground">AI Shaxsiy Ustoz</div>
                    <div className="text-[11px] text-muted-foreground">7 ta rejim va qatorma-qator kod tahlili</div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Track Results */}
          {filteredTracks.length > 0 && (
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-2 block font-mono">
                Yo'nalishlar ({filteredTracks.length})
              </span>
              {filteredTracks.map(t => (
                <button
                  key={t.id}
                  onClick={() => handleSelect(`/tracks/${t.id}`)}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-muted/70 text-left transition-colors border border-transparent hover:border-border group"
                >
                  <div className="flex items-center gap-3">
                    <span 
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{ backgroundColor: `${t.accentColor}20`, color: t.accentColor }}
                    >
                      {t.badge.slice(0, 2)}
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-foreground group-hover:text-cyan-400 transition-colors">
                        {t.uzName}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        {t.techStack.slice(0, 4).join(', ')}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          )}

          {/* Lesson Results */}
          {filteredLessons.length > 0 && (
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-2 block font-mono">
                Darslar ({filteredLessons.length})
              </span>
              {filteredLessons.map(l => (
                <button
                  key={l.lessonId}
                  onClick={() => handleSelect(`/lesson/${l.lessonId}`)}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-muted/70 text-left transition-colors border border-transparent hover:border-border group"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-foreground group-hover:text-cyan-400 transition-colors">
                        {l.title}
                      </div>
                      <div className="text-[10px] text-muted-foreground font-mono">
                        {l.trackName} • {l.level}
                      </div>
                    </div>
                  </div>
                  <CornerDownLeft className="w-3.5 h-3.5 text-muted-foreground group-hover:text-cyan-400 transition-colors" />
                </button>
              ))}
            </div>
          )}

          {query.trim() && filteredTracks.length === 0 && filteredLessons.length === 0 && (
            <div className="p-8 text-center text-muted-foreground text-xs">
              "{query}" bo'yicha hech qanday natija topilmadi. Boshqa so'z bilan izlab ko'ring.
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-2.5 px-4 border-t border-border bg-muted/20 flex items-center justify-between text-[11px] text-muted-foreground font-mono">
          <span>Qidirish uchun matn yozing</span>
          <span>MYTECH ACADEMY</span>
        </div>
      </div>
    </div>
  );
};
