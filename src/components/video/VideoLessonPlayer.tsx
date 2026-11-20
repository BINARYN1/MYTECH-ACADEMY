import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize, 
  RotateCcw, 
  FastForward, 
  Rewind, 
  List, 
  FileText, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  Settings,
  HelpCircle,
  Bookmark,
  Video,
  PlusCircle,
  ExternalLink,
  Trash2,
  Check,
  Film
} from 'lucide-react';

export interface VideoChapter {
  id: string;
  title: string;
  timeSeconds: number;
  durationString: string;
  description?: string;
}

export interface VideoLessonPlayerProps {
  lessonTitle: string;
  moduleName?: string;
  videoUrl?: string;
  posterUrl?: string;
  chapters?: VideoChapter[];
  notes?: string[];
  onChapterComplete?: (chapterId: string) => void;
}

// Convert various YouTube links to embed format
const getYouTubeEmbedUrl = (url: string): string | null => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&rel=0` : null;
};

export const VideoLessonPlayer: React.FC<VideoLessonPlayerProps> = ({
  lessonTitle,
  moduleName = 'HTML Asoslari',
  videoUrl: initialVideoUrl,
  posterUrl,
  chapters = [
    { id: 'ch-1', title: 'Kirish va Nazariy Tushuncha', timeSeconds: 0, durationString: '00:00' },
    { id: 'ch-2', title: 'Sintaksis va Teg Anatomiyasi', timeSeconds: 90, durationString: '01:30' },
    { id: 'ch-3', title: 'Namunaviy Kod Tahlili', timeSeconds: 240, durationString: '04:00' },
    { id: 'ch-4', title: 'Brauzer Natijasi va Xatolar', timeSeconds: 420, durationString: '07:00' },
    { id: 'ch-5', title: 'Sinf Ishi Vazifasiga Yo\'riqnoma', timeSeconds: 600, durationString: '10:00' }
  ],
  notes = [
    'HTML teglari burchakli qavslar (< >) ichida yoziladi.',
    'Har bir ochilgan juft teg tegishli yopiluvchi teg bilan yakunlanishi lozim.',
    'Indentatsiya (2 probel chekinish) kod o\'qilishini yaxshilaydi.'
  ]
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Storage key for user-added or teacher-added video URLs
  const storageKey = `mytech_video_${lessonTitle.replace(/\s+/g, '_')}`;

  const [activeVideoUrl, setActiveVideoUrl] = useState<string>(() => {
    const saved = localStorage.getItem(storageKey);
    return saved || initialVideoUrl || '';
  });

  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [inputUrl, setInputUrl] = useState<string>('');
  const [urlSavedSuccess, setUrlSavedSuccess] = useState<boolean>(false);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(600);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [volume, setVolume] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'chapters' | 'notes'>('chapters');
  const [showControls, setShowControls] = useState<boolean>(true);
  const [speedMenuOpen, setSpeedMenuOpen] = useState<boolean>(false);

  // Update when prop changes
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (!saved && initialVideoUrl) {
      setActiveVideoUrl(initialVideoUrl);
    }
  }, [initialVideoUrl, storageKey]);

  const handleSaveVideoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    localStorage.setItem(storageKey, inputUrl.trim());
    setActiveVideoUrl(inputUrl.trim());
    setUrlSavedSuccess(true);
    setTimeout(() => {
      setUrlSavedSuccess(false);
      setShowAddModal(false);
    }, 1000);
  };

  const handleRemoveVideoUrl = () => {
    localStorage.removeItem(storageKey);
    setActiveVideoUrl(initialVideoUrl || '');
  };

  const youtubeEmbedUrl = getYouTubeEmbedUrl(activeVideoUrl);
  const hasRealVideo = Boolean(activeVideoUrl);

  // Keyboard Shortcuts for HTML5 video
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;
      if (!hasRealVideo || youtubeEmbedUrl) return; // YouTube handles its own shortcuts

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        seekRelative(5);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        seekRelative(-5);
      } else if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isMuted, isFullscreen, hasRealVideo, youtubeEmbedUrl]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(true));
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const seekRelative = (seconds: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(0, Math.min(videoRef.current.duration || duration, videoRef.current.currentTime + seconds));
  };

  const seekTo = (seconds: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = seconds;
    if (!isPlaying) togglePlay();
  };

  const changeSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    setSpeedMenuOpen(false);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = Math.floor(secs % 60);
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  const currentChapter = [...chapters]
    .reverse()
    .find(c => currentTime >= c.timeSeconds) || chapters[0];

  return (
    <div
      ref={containerRef}
      className="rounded-3xl bg-card border border-border overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 relative group"
      onMouseEnter={() => setShowControls(true)}
    >
      {/* Video Viewport (8 Columns on Desktop) */}
      <div className="lg:col-span-8 bg-slate-950 flex flex-col justify-between relative overflow-hidden min-h-[340px] sm:min-h-[440px]">
        
        {/* Top Overlay Bar */}
        <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 pointer-events-auto">
            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-900/90 text-cyan-400 border border-slate-800">
              {moduleName}
            </span>
            <span className="text-xs font-semibold text-slate-200 hidden sm:inline drop-shadow">
              {lessonTitle}
            </span>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={() => {
                setInputUrl(activeVideoUrl);
                setShowAddModal(true);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-[11px] font-mono font-medium transition-all"
              title="Dars uchun video havola biriktirish"
            >
              <Video className="w-3.5 h-3.5" />
              <span>{hasRealVideo ? "Videoni almashtirish" : "Video dars qo'shish"}</span>
            </button>

            {hasRealVideo && (
              <button
                onClick={handleRemoveVideoUrl}
                className="p-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/40 transition-colors"
                title="Biriktirilgan videoni tozalash"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Video Canvas Area */}
        <div className="flex-1 flex items-center justify-center relative">
          {youtubeEmbedUrl ? (
            /* YouTube Iframe Player */
            <div className="w-full h-full min-h-[340px] sm:min-h-[440px] pt-10">
              <iframe
                src={youtubeEmbedUrl}
                title={lessonTitle}
                className="w-full h-full min-h-[340px] sm:min-h-[440px] border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : activeVideoUrl ? (
            /* Native HTML5 MP4 / WebM Player */
            <div className="w-full h-full flex items-center justify-center cursor-pointer" onClick={togglePlay}>
              <video
                ref={videoRef}
                src={activeVideoUrl}
                poster={posterUrl}
                className="w-full h-full object-contain"
                onTimeUpdate={() => {
                  if (videoRef.current) {
                    setCurrentTime(videoRef.current.currentTime);
                    setDuration(videoRef.current.duration || 600);
                  }
                }}
                onEnded={() => setIsPlaying(false)}
              />
            </div>
          ) : (
            /* HONEST NOTIFICATION WHEN VIDEO IS NOT YET ATTACHED — NO FAKE PLAYBACK */
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-4 bg-gradient-to-b from-slate-900 to-slate-950 select-none">
              <div className="w-16 h-16 rounded-3xl bg-slate-900/90 border border-slate-800 text-slate-400 flex items-center justify-center shadow-inner">
                <Film className="w-8 h-8 text-cyan-400/70" />
              </div>

              <div className="space-y-1.5 max-w-md">
                <h4 className="text-base font-bold text-slate-200">
                  Ushbu dars uchun video dars tayyorlanmoqda
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Soxta video ko'rsatilmaydi. Siz hozirning o'zida YouTube yoki MP4 video dars havolasini qo'shishingiz yoki pastdagi to'liq matnli interaktiv ta'lim bo'limlaridan foydalanishingiz mumkin.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setInputUrl('');
                    setShowAddModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Video Havola Qo'shish</span>
                </button>
              </div>

              <div className="text-[11px] font-mono text-slate-500">
                YouTube (watch / embed) yoki to'g'ridan-to'g'ri .mp4 formati qo'llab-quvvatlanadi.
              </div>
            </div>
          )}
        </div>

        {/* Bottom Playback Bar (Visible only for native HTML5 video) */}
        {activeVideoUrl && !youtubeEmbedUrl && (
          <div className="p-3 sm:p-4 bg-slate-950/95 border-t border-slate-800/80 backdrop-blur-md space-y-2.5 z-20">
            <div className="relative flex items-center group/scrubber cursor-pointer">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={(e) => seekTo(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between text-slate-300 text-xs">
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={togglePlay}
                  className="w-8 h-8 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center font-bold transition-all active:scale-95"
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current translate-x-0.5" />}
                </button>

                <button
                  onClick={() => seekRelative(-5)}
                  title="5 soniya orqaga"
                  className="w-7 h-7 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors"
                >
                  <Rewind className="w-4 h-4" />
                </button>

                <button
                  onClick={() => seekRelative(5)}
                  title="5 soniya oldinga"
                  className="w-7 h-7 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors"
                >
                  <FastForward className="w-4 h-4" />
                </button>

                <div className="text-[11px] font-mono text-slate-400 pl-1">
                  <span className="text-slate-200 font-bold">{formatTime(currentTime)}</span> / {formatTime(duration)}
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 relative">
                <div className="relative">
                  <button
                    onClick={() => setSpeedMenuOpen(!speedMenuOpen)}
                    className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 font-mono text-[11px] text-slate-300 font-bold flex items-center gap-1"
                  >
                    <span>{playbackSpeed}x</span>
                  </button>

                  {speedMenuOpen && (
                    <div className="absolute bottom-full mb-2 right-0 bg-slate-900 border border-slate-800 rounded-xl p-1 shadow-2xl flex flex-col gap-0.5 z-30 min-w-[70px]">
                      {[0.75, 1, 1.25, 1.5, 2].map(speed => (
                        <button
                          key={speed}
                          onClick={() => changeSpeed(speed)}
                          className={`px-2 py-1 rounded text-[11px] font-mono text-left transition-colors ${
                            playbackSpeed === speed ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          {speed}x
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={toggleMute}
                  className="w-7 h-7 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  onClick={toggleFullscreen}
                  className="w-7 h-7 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors"
                >
                  {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Side Lecture Drawer (4 Columns on Desktop) */}
      <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-border bg-card/60 flex flex-col h-full">
        <div className="p-3 border-b border-border grid grid-cols-2 gap-1 bg-muted/20">
          <button
            onClick={() => setActiveTab('chapters')}
            className={`py-2 px-3 rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'chapters'
                ? 'bg-card text-foreground shadow-sm border border-border'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <List className="w-3.5 h-3.5 text-cyan-400" />
            <span>Mavzular ({chapters.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`py-2 px-3 rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'notes'
                ? 'bg-card text-foreground shadow-sm border border-border'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>Konspekt ({notes.length})</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2 max-h-[360px] lg:max-h-[460px]">
          {activeTab === 'chapters' ? (
            <div className="space-y-1.5">
              {chapters.map((ch, idx) => {
                const isActive = currentChapter?.id === ch.id;

                return (
                  <button
                    key={ch.id}
                    onClick={() => seekTo(ch.timeSeconds)}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-start gap-2.5 ${
                      isActive
                        ? 'bg-cyan-950/30 border-cyan-500/50 text-foreground'
                        : 'bg-muted/30 border-border/60 hover:bg-muted/70 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <div className="mt-0.5">
                      <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        isActive ? 'bg-cyan-500 text-slate-950' : 'bg-muted text-muted-foreground'
                      }`}>
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className={`font-semibold line-clamp-1 ${isActive ? 'text-cyan-400' : 'text-foreground'}`}>
                          {ch.title}
                        </span>
                        <span className="text-[10px] font-mono text-muted-foreground shrink-0 ml-2">
                          {ch.durationString}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              {notes.map((note, i) => (
                <div key={i} className="p-3 rounded-xl bg-muted/30 border border-border text-xs text-muted-foreground leading-relaxed flex items-start gap-2">
                  <Bookmark className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-3 border-t border-border bg-muted/20 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
          <span>Holat: {hasRealVideo ? "Video mavjud" : "Kutilmoqda"}</span>
          <span className="text-cyan-400 font-semibold">{hasRealVideo ? "HD Pleyer" : "Matnli Dars"}</span>
        </div>
      </div>

      {/* Add / Change Video Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <Video className="w-5 h-5 text-cyan-400" />
                <span>Video Dars Havolasi</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-muted-foreground hover:text-foreground text-sm font-mono"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Ushbu dars uchun YouTube havolasini (masalan: <code className="text-primary font-mono">https://www.youtube.com/watch?v=...</code>) yoki to'g'ridan-to'g'ri MP4 video manzilini kiriting.
            </p>

            <form onSubmit={handleSaveVideoUrl} className="space-y-4">
              <div>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground text-xs font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-border text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
                >
                  {urlSavedSuccess ? <Check className="w-4 h-4" /> : null}
                  <span>{urlSavedSuccess ? "Saqlandi!" : "Saqlash va Ochish"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

