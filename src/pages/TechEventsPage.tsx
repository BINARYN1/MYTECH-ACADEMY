import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Trophy, 
  Users, 
  Clock, 
  Zap, 
  ArrowRight, 
  Plus, 
  CheckCircle2, 
  ExternalLink, 
  Send, 
  Sparkles, 
  ShieldCheck,
  Code2,
  FileCode,
  Layers
} from 'lucide-react';
import { TechEvent, TechEventSubmission } from '../types/events';
import { TechEventsService } from '../data/techEventsData';
import { useAuth } from '../context/AuthContext';
import { PageHeader, Card, Badge, Button } from '../components/ui';

export const TechEventsPage: React.FC = () => {
  const { user, isAdmin } = useAuth();

  const [events, setEvents] = useState<TechEvent[]>(() => TechEventsService.getEvents());
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id || '');
  const activeEvent = events.find((e) => e.id === selectedEventId) || events[0];

  const [isRegistered, setIsRegistered] = useState<boolean>(false);
  const [submissions, setSubmissions] = useState<TechEventSubmission[]>([]);

  // Submission Modal
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [projectTitle, setProjectTitle] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');

  // Admin Create Event Modal
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventTagline, setNewEventTagline] = useState('');
  const [newEventCategory, setNewEventCategory] = useState<any>('coding');
  const [newEventDesc, setNewEventDesc] = useState('');

  useEffect(() => {
    if (activeEvent) {
      setIsRegistered(TechEventsService.isUserRegistered(activeEvent.id));
      setSubmissions(TechEventsService.getSubmissionsForEvent(activeEvent.id));
    }
  }, [activeEvent?.id]);

  const handleRegister = () => {
    if (!activeEvent) return;
    TechEventsService.registerForEvent(activeEvent.id);
    setIsRegistered(true);
  };

  const handleSubmitProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle || !projectDesc) return;

    const sub = TechEventsService.submitProject({
      eventId: activeEvent.id,
      userId: user?.id || 'guest_user',
      userName: user?.name || 'Talaba',
      projectTitle,
      repoUrl,
      demoUrl,
      codeSnippet,
      description: projectDesc
    });

    setSubmissions((prev) => [sub, ...prev]);
    setSubmitModalOpen(false);
    setProjectTitle('');
    setRepoUrl('');
    setDemoUrl('');
    setProjectDesc('');
    setCodeSnippet('');
  };

  const handleCreateAdminEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle) return;

    const created = TechEventsService.createAdminEvent({
      titleUz: newEventTitle,
      tagline: newEventTagline,
      category: newEventCategory,
      status: 'upcoming',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '2026-12-31',
      bannerColor: '#8AB4FF',
      description: newEventDesc,
      taskRequirements: ['Topshiriq shartlariga to\'liq javob berish.'],
      judgingCriteria: [{ id: 'c1', label: 'Umumiy Sifat', maxScore: 50 }],
      rewards: [{ place: '1-O\'rin', xp: 500, badgeName: 'Event Winner' }]
    });

    const refreshed = TechEventsService.getEvents();
    setEvents(refreshed);
    setSelectedEventId(created.id);
    setAdminModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header */}
      <PageHeader
        badge="MYTECH ECOSYSTEM — TECH WORLD EVENTS"
        badgeVariant="cyan"
        title="Texnologik Tadbirlar va Xakatonlar"
        description="Muntazam o'tkaziladigan haftalik tanlovlar, kiber-xakatonlar va innovatsion loyihalar poygasida qatnashing, nufuzli unvonlar va katta XP mukofotlariga ega bo'ling."
        actions={
          isAdmin ? (
            <Button
              variant="primary"
              size="sm"
              onClick={() => setAdminModalOpen(true)}
              icon={<Plus className="w-3.5 h-3.5" />}
              className="text-xs font-mono"
            >
              + Tadbir Tashkil Qilish
            </Button>
          ) : undefined
        }
      />

      {/* Events Grid & Detail Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Events Cards List (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          <span className="text-xs font-mono font-bold text-[#9AA8BD] uppercase tracking-wider block">
            Barcha Tadbirlar ({events.length})
          </span>

          <div className="space-y-3">
            {events.map((ev) => {
              const isSelected = activeEvent?.id === ev.id;
              return (
                <button
                  key={ev.id}
                  onClick={() => setSelectedEventId(ev.id)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? 'bg-[#151E2C] border-[#8AB4FF] shadow-sm'
                      : 'bg-[#111A29] border-[#253148] hover:border-[#8AB4FF]/50'
                  }`}
                >
                  <div className="flex items-start justify-between w-full">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: ev.bannerColor }}
                      />
                      <span className="text-xs font-mono font-bold text-[#F3F6FC]">{ev.titleUz}</span>
                    </div>
                    <Badge variant={ev.status === 'active' ? 'success' : 'secondary'} size="sm">
                      {ev.status.toUpperCase()}
                    </Badge>
                  </div>

                  <p className="text-[11px] text-[#9AA8BD] line-clamp-2">{ev.tagline}</p>

                  <div className="flex items-center justify-between text-[11px] font-mono text-[#9AA8BD] pt-1 border-t border-[#253148] w-full">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#8AB4FF]" />
                      <span>{ev.startDate} — {ev.endDate}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#F59E0B]">
                      <Users className="w-3 h-3" />
                      <span>{ev.participantsCount} ishtirokchi</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Event Command Center (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="p-6 bg-[#111A29] border-[#253148] space-y-5 shadow-2xl">
            {/* Event Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#253148] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="cyan" size="sm">{activeEvent?.category.toUpperCase()}</Badge>
                  <span className="text-xs font-mono text-[#9AA8BD]">
                    {activeEvent?.startDate} dan {activeEvent?.endDate} gacha
                  </span>
                </div>
                <h2 className="text-lg font-bold font-mono text-[#F3F6FC]">{activeEvent?.titleUz}</h2>
                <p className="text-xs text-[#8AB4FF] font-mono">{activeEvent?.tagline}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {isRegistered ? (
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setSubmitModalOpen(true)}
                    icon={<Send className="w-4 h-4" />}
                    className="text-xs font-mono"
                  >
                    Loyiha Topshirish
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleRegister}
                    icon={<Zap className="w-4 h-4" />}
                    className="text-xs font-mono"
                  >
                    Ro'yxatdan O'tish
                  </Button>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-[#9AA8BD] leading-relaxed">
              {activeEvent?.description}
            </p>

            {/* Task Requirements */}
            <div className="space-y-2.5">
              <span className="text-xs font-mono font-bold text-[#F3F6FC] uppercase">
                Topshiriq Talablari
              </span>
              <div className="space-y-1.5">
                {activeEvent?.taskRequirements.map((req, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#080B12] rounded-lg border border-[#253148] text-xs font-mono text-[#F3F6FC] flex items-center gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#8AB4FF] shrink-0" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Judging Criteria & Rewards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#080B12] rounded-xl border border-[#253148] space-y-2">
                <span className="text-xs font-mono font-bold text-[#9AA8BD] uppercase block">
                  Baholash Mezonlari
                </span>
                <div className="space-y-1.5">
                  {activeEvent?.judgingCriteria.map((c) => (
                    <div key={c.id} className="flex justify-between text-xs font-mono">
                      <span className="text-[#F3F6FC]">{c.label}</span>
                      <span className="text-[#38BDF8] font-bold">{c.maxScore} ball</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-[#080B12] rounded-xl border border-[#253148] space-y-2">
                <span className="text-xs font-mono font-bold text-[#9AA8BD] uppercase block">
                  Mukofotlar Fondi
                </span>
                <div className="space-y-1.5">
                  {activeEvent?.rewards.map((r, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs font-mono">
                      <span className="text-[#F3F6FC]">{r.place}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#F59E0B] font-bold">+{r.xp} XP</span>
                        <Badge variant="success" size="sm">{r.badgeName}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Submissions Section */}
            <div className="space-y-3 pt-2 border-t border-[#253148]">
              <span className="text-xs font-mono font-bold text-[#F3F6FC] uppercase">
                Topshirilgan Loyihalar ({submissions.length})
              </span>

              {submissions.length === 0 ? (
                <div className="p-4 text-center text-xs font-mono text-[#9AA8BD] bg-[#080B12] rounded-xl border border-[#253148]">
                  Hozircha topshirilgan ishlar yo'q. Birinchilardan bo'lib o'z loyihangizni yuboring!
                </div>
              ) : (
                <div className="space-y-2">
                  {submissions.map((s) => (
                    <div
                      key={s.id}
                      className="p-3 bg-[#080B12] rounded-lg border border-[#253148] text-xs font-mono space-y-1"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-[#F3F6FC]">{s.projectTitle}</span>
                        <span className="text-[10px] text-[#9AA8BD]">{s.userName}</span>
                      </div>
                      <p className="text-[11px] text-[#9AA8BD]">{s.description}</p>
                      {s.repoUrl && (
                        <a
                          href={s.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[10px] text-[#8AB4FF] hover:underline flex items-center gap-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Repozitoriy havolasi</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Submission Modal */}
      {submitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#080B12] rounded-2xl border border-[#253148] p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold font-mono text-[#F3F6FC]">
              Loyiha Ishini Topshirish
            </h3>
            <form onSubmit={handleSubmitProject} className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-[#9AA8BD] block mb-1">Loyiha nomi:</label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                  required
                />
              </div>

              <div>
                <label className="text-[#9AA8BD] block mb-1">GitHub / Repozitoriy havolasi:</label>
                <input
                  type="url"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                />
              </div>

              <div>
                <label className="text-[#9AA8BD] block mb-1">Jonli Demo havolasi (ixtiyoriy):</label>
                <input
                  type="url"
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  placeholder="https://mytech-project.vercel.app"
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                />
              </div>

              <div>
                <label className="text-[#9AA8BD] block mb-1">Loyiha tavsifi & yechim mohiyati:</label>
                <textarea
                  value={projectDesc}
                  onChange={(e) => setProjectDesc(e.target.value)}
                  rows={3}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#253148]">
                <Button variant="outline" size="sm" onClick={() => setSubmitModalOpen(false)}>
                  Bekor qilish
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  Yuborish
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Event Modal */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#080B12] rounded-2xl border border-[#253148] p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold font-mono text-[#F3F6FC]">
              Yangi Tadbir / Xakaton Tashkil Qilish (Admin)
            </h3>
            <form onSubmit={handleCreateAdminEvent} className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-[#9AA8BD] block mb-1">Tadbir nomi:</label>
                <input
                  type="text"
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                  required
                />
              </div>

              <div>
                <label className="text-[#9AA8BD] block mb-1">Qisqa shior (Tagline):</label>
                <input
                  type="text"
                  value={newEventTagline}
                  onChange={(e) => setNewEventTagline(e.target.value)}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                />
              </div>

              <div>
                <label className="text-[#9AA8BD] block mb-1">Kategoriya:</label>
                <select
                  value={newEventCategory}
                  onChange={(e) => setNewEventCategory(e.target.value)}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                >
                  <option value="coding">Haftalik Coding Challenge</option>
                  <option value="ai">AI Innovatsiyalar Haftaligi</option>
                  <option value="robotics">Robototexnika Missiyasi</option>
                  <option value="hackathon">Jamoaviy Xakaton</option>
                </select>
              </div>

              <div>
                <label className="text-[#9AA8BD] block mb-1">Tadbir tavsifi:</label>
                <textarea
                  value={newEventDesc}
                  onChange={(e) => setNewEventDesc(e.target.value)}
                  rows={3}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#253148]">
                <Button variant="outline" size="sm" onClick={() => setAdminModalOpen(false)}>
                  Bekor qilish
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  E'lon Qilish
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
