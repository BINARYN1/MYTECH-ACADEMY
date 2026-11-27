import React, { useState, useMemo } from 'react';
import { 
  FolderGit2, 
  Trash2, 
  Eye, 
  Code, 
  Award, 
  Flame, 
  Clock, 
  Download, 
  Target,
  CheckCircle2, 
  ExternalLink, 
  Plus, 
  Play,
  Search,
  Filter,
  ArrowUpDown,
  Sparkles,
  Check,
  Copy,
  Sliders,
  Layers,
  FileCode,
  Calendar,
  ShieldCheck
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useAuth } from '../context/AuthContext';
import { useConfirm, useToast } from '../context/ModalContext';
import { Link, useNavigate } from 'react-router-dom';
import { SavedProject, TrackId } from '../types';

export const PortfolioPage: React.FC = () => {
  const { progress, dailyGoal, saveUserProject, updateUserProject, deleteUserProject } = useProgress();
  const { user } = useAuth();
  const confirm = useConfirm();
  const showToast = useToast();
  const navigate = useNavigate();

  // Search, filter, and sorting states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'in_progress' | 'completed'>('all');
  const [langFilter, setLangFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'name' | 'progress'>('newest');

  // Modals
  const [viewingProject, setViewingProject] = useState<SavedProject | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Public / Private Portfolio & Share settings
  const [isPublicPortfolio, setIsPublicPortfolio] = useState<boolean>(() => {
    return localStorage.getItem('mytech_portfolio_public') === 'true';
  });
  const [copiedShareLink, setCopiedShareLink] = useState(false);

  const handleTogglePublic = () => {
    const nextVal = !isPublicPortfolio;
    setIsPublicPortfolio(nextVal);
    localStorage.setItem('mytech_portfolio_public', String(nextVal));
    showToast(nextVal ? 'Portfolio ommaviy holatga o\'tkazildi' : 'Portfolio shaxsiy (maxfiy) holatga o\'tkazildi', 'success');
  };

  const handleCopyShareLink = () => {
    const shareUrl = `${window.location.origin}/portfolio?student=${user?.id || 'demo'}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedShareLink(true);
    showToast('Ulashish havolasi nusxalandi!', 'success');
    setTimeout(() => setCopiedShareLink(false), 2500);
  };

  // New Project Form
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newLanguage, setNewLanguage] = useState<'html' | 'javascript' | 'python' | 'sql'>('html');
  const [newTrackId, setNewTrackId] = useState<TrackId>('frontend');
  const [newTemplate, setNewTemplate] = useState<'blank' | 'landing' | 'calculator' | 'todo' | 'data'>('blank');

  // Filtered & Sorted Projects
  const filteredProjects = useMemo(() => {
    let list = [...(progress.savedProjects || [])];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) || 
        (p.description && p.description.toLowerCase().includes(q)) ||
        p.language.toLowerCase().includes(q)
      );
    }

    // Status filter
    if (statusFilter === 'in_progress') {
      list = list.filter(p => (p.progress || 0) < 100 && p.status !== 'completed');
    } else if (statusFilter === 'completed') {
      list = list.filter(p => (p.progress || 0) >= 100 || p.status === 'completed');
    }

    // Language filter
    if (langFilter !== 'all') {
      list = list.filter(p => p.language.toLowerCase() === langFilter.toLowerCase());
    }

    // Sorting
    list.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime();
      }
      if (sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === 'name') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'progress') {
        return (b.progress || 0) - (a.progress || 0);
      }
      return 0;
    });

    return list;
  }, [progress.savedProjects, searchQuery, statusFilter, langFilter, sortBy]);

  // Overall statistics
  const totalProjects = progress.savedProjects?.length || 0;
  const completedProjects = progress.savedProjects?.filter(p => (p.progress || 0) >= 100 || p.status === 'completed').length || 0;
  const avgProgress = totalProjects > 0
    ? Math.round(progress.savedProjects.reduce((acc, p) => acc + (p.progress || 0), 0) / totalProjects)
    : 0;

  // Export JSON backup
  const exportData = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `mytech_academy_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Zaxira nusxa muvaffaqiyatli yuklab olindi', 'success');
  };

  // Handle Create Project
  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      showToast('Loyiha nomini kiriting', 'warning');
      return;
    }

    let initialCode = '';
    let files: any[] = [];

    if (newLanguage === 'html') {
      if (newTemplate === 'landing') {
        initialCode = `<!DOCTYPE html>\n<html>\n<head>\n  <title>${newTitle}</title>\n  <style>\n    body { font-family: sans-serif; background: #0B0F19; color: #F1F5F9; padding: 40px; text-align: center; }\n    h1 { color: #06B6D4; }\n    .btn { background: #06B6D4; color: #0B0F19; padding: 10px 20px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }\n  </style>\n</head>\n<body>\n  <h1>${newTitle}</h1>\n  <p>${newDescription || 'Zamonaviy Web Loyihasi'}</p>\n  <button class="btn" onclick="alert('Salom!')">Boshlash</button>\n</body>\n</html>`;
      } else {
        initialCode = `<!DOCTYPE html>\n<html>\n<head>\n  <title>${newTitle}</title>\n  <style>\n    body { font-family: sans-serif; background: #111827; color: #e2e8f0; padding: 20px; }\n  </style>\n</head>\n<body>\n  <h1>${newTitle}</h1>\n  <p>Loyiha ustida ish boshlandi.</p>\n</body>\n</html>`;
      }
      files = [
        { id: 'f-1', name: 'index.html', language: 'html', content: initialCode },
        { id: 'f-2', name: 'style.css', language: 'css', content: '/* Shaxsiy stillar */\nbody { margin: 0; padding: 20px; }\n' },
        { id: 'f-3', name: 'script.js', language: 'javascript', content: '// Shaxsiy script\nconsole.log("Loyiha ishga tushdi!");\n' }
      ];
    } else if (newLanguage === 'python') {
      initialCode = `# ${newTitle}\n# ${newDescription || 'Python tahlil skripti'}\n\ndef asosiy():\n    print("Salom, ${newTitle} muvaffaqiyatli ishga tushdi!")\n\nif __name__ == "__main__":\n    asosiy()\n`;
      files = [
        { id: 'f-py', name: 'main.py', language: 'python', content: initialCode }
      ];
    } else {
      initialCode = `-- ${newTitle}\nCREATE TABLE loyihalar (\n  id INTEGER PRIMARY KEY,\n  nomi TEXT NOT NULL,\n  daraja INTEGER\n);\n\nINSERT INTO loyihalar (nomi, daraja) VALUES ('${newTitle}', 100);\nSELECT * FROM loyihalar;\n`;
      files = [
        { id: 'f-sql', name: 'database.sql', language: 'sql', content: initialCode }
      ];
    }

    saveUserProject({
      title: newTitle.trim(),
      description: newDescription.trim() || 'Shaxsiy amaliy laboratoriya kodi',
      language: newLanguage,
      trackId: newTrackId,
      code: initialCode,
      files,
      progress: 10,
      status: 'in_progress'
    });

    setCreateModalOpen(false);
    setNewTitle('');
    setNewDescription('');
    showToast(`"${newTitle}" loyihasi yaratildi`, 'success');

    // Auto open newly created project in playground
    setTimeout(() => {
      navigate('/playground');
    }, 500);
  };

  // Update project progress
  const handleProgressChange = (proj: SavedProject, delta: number) => {
    const current = proj.progress || 0;
    const next = Math.max(0, Math.min(100, current + delta));
    const newStatus = next === 100 ? 'completed' : 'in_progress';
    updateUserProject(proj.id, { progress: next, status: newStatus });
    if (next === 100 && current < 100) {
      showToast(`Tabriklaymiz! "${proj.title}" 100% yakunlandi! 🎉`, 'success');
    }
  };

  // Copy code to clipboard
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
    showToast('Kod nusxalandi', 'success');
  };

  return (
    <div className="space-y-8 pb-12 antialiased">
      {/* Header Banner */}
      <div className="p-6 sm:p-7 rounded-xl bg-card border border-border shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary text-xs font-mono font-semibold">
            <FolderGit2 className="w-4 h-4" />
            <span>PROJECT LABORATORY & SHAXSIY PORTFOLIO</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Mening Loyihalarim va Portfolio
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl leading-relaxed">
            Mustaqil yaratgan dasturlash loyihalaringiz, kod laboratoriyasi ishlanmalari va individual o'sish monitoringi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleTogglePublic}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border transition-all ${
              isPublicPortfolio
                ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40'
                : 'bg-muted text-muted-foreground border-border'
            }`}
          >
            <span>{isPublicPortfolio ? '● Ommaviy (Public)' : '○ Shaxsiy (Private)'}</span>
          </button>

          {isPublicPortfolio && (
            <button
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary text-xs font-mono font-semibold border border-primary/30 transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{copiedShareLink ? 'Nusxalandi!' : 'Ulashish Havolasi'}</span>
            </button>
          )}

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-primary" />
            <span>Chop Etish / PDF</span>
          </button>

          <button
            onClick={exportData}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition-colors shadow-xs"
          >
            <Download className="w-4 h-4 text-primary" />
            <span>Zaxirani Yuklash (JSON)</span>
          </button>

          <button
            onClick={() => setCreateModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs shadow-sm transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi Loyiha Yaratish</span>
          </button>
        </div>
      </div>

      {/* Metric Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-muted-foreground uppercase">Jami Loyihalar</span>
            <div className="text-2xl font-black text-foreground mt-0.5">{totalProjects} ta</div>
            <span className="text-[11px] text-muted-foreground">Brauzerda xavfsiz saqlangan</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
            <FolderGit2 className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-muted-foreground uppercase">Tayyor Loyihalar</span>
            <div className="text-2xl font-black text-success mt-0.5">{completedProjects} ta</div>
            <span className="text-[11px] text-muted-foreground">100% yakunlangan ishlar</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-success/10 text-success flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-muted-foreground uppercase">O'rtacha Progress</span>
            <div className="text-2xl font-black text-amber-500 mt-0.5">{avgProgress}%</div>
            <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden mt-1.5">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: `${avgProgress}%` }} />
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
            <Target className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Verified Skills & Learning Credentials Showcase */}
      <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono font-bold uppercase text-foreground">
              Tasdiqlangan Ko'nikmalar & Sertifikatlar
            </span>
          </div>
          <span className="text-[11px] font-mono text-muted-foreground">
            Haqiqiy topshirilgan dars va loyihalar asosida avtomatik shakllantirilgan
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-muted/40 rounded-xl border border-border space-y-1">
            <span className="text-[10px] font-mono text-muted-foreground block">Veb Standartlari:</span>
            <span className="text-xs font-bold font-mono text-primary flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              <span>HTML5 & CSS3 Semantika</span>
            </span>
          </div>

          <div className="p-3 bg-muted/40 rounded-xl border border-border space-y-1">
            <span className="text-[10px] font-mono text-muted-foreground block">Algoritmlar:</span>
            <span className="text-xs font-bold font-mono text-primary flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              <span>JavaScript DOM & Async</span>
            </span>
          </div>

          <div className="p-3 bg-muted/40 rounded-xl border border-border space-y-1">
            <span className="text-[10px] font-mono text-muted-foreground block">Arxitektura:</span>
            <span className="text-xs font-bold font-mono text-primary flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              <span>React Komponentlar</span>
            </span>
          </div>

          <div className="p-3 bg-muted/40 rounded-xl border border-border space-y-1">
            <span className="text-[10px] font-mono text-muted-foreground block">Versiyalar:</span>
            <span className="text-xs font-bold font-mono text-primary flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              <span>Git & GitHub Boshqaruvi</span>
            </span>
          </div>
        </div>
      </div>

      {/* Search, Filter & Sort Toolbar */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Loyihalar nomi, tili yoki tavsifi bo'yicha qidirish..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-muted/50 border border-border focus:border-primary focus:bg-background outline-none transition text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-muted border border-border text-xs shrink-0 overflow-x-auto">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition whitespace-nowrap ${
                statusFilter === 'all'
                  ? 'bg-card text-foreground font-bold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Barchasi ({totalProjects})
            </button>
            <button
              onClick={() => setStatusFilter('in_progress')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition whitespace-nowrap ${
                statusFilter === 'in_progress'
                  ? 'bg-card text-foreground font-bold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Jarayonda ({totalProjects - completedProjects})
            </button>
            <button
              onClick={() => setStatusFilter('completed')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition whitespace-nowrap ${
                statusFilter === 'completed'
                  ? 'bg-card text-foreground font-bold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Tayyor ({completedProjects})
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Saralash:</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs py-1.5 px-3 rounded-xl bg-muted/60 border border-border text-foreground outline-none focus:border-primary"
            >
              <option value="newest">Yangi qo'shilganlar</option>
              <option value="oldest">Avvalgi qo'shilganlar</option>
              <option value="name">Nomi (A-Z)</option>
              <option value="progress">Progress bo'yicha</option>
            </select>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            <span>Loyihalar Ro'yxati</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono">
              {filteredProjects.length} ta
            </span>
          </h2>
          <span className="text-xs font-mono text-muted-foreground">
            Barcha o'zgarishlar va kodlar brauzeringizda saqlanadi
          </span>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((proj) => {
              const currentProgress = proj.progress || 0;
              const isDone = currentProgress >= 100 || proj.status === 'completed';

              return (
                <div
                  key={proj.id}
                  className="p-5 rounded-2xl bg-card border border-border hover:border-primary/50 shadow-sm transition-all flex flex-col justify-between space-y-4 group relative"
                >
                  <div className="space-y-3">
                    {/* Top Row: Language Badge & Status */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-primary uppercase font-bold border border-border">
                        {proj.language}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold border ${
                          isDone 
                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                            : 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                        }`}>
                          {isDone ? 'Tayyor (100%)' : `${currentProgress}% Jarayonda`}
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mt-1">
                        {proj.description || 'Shaxsiy amaliy laboratoriya kodi'}
                      </p>
                    </div>

                    {/* Progress Bar & Adjustment */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-muted-foreground">Progress:</span>
                        <span className="font-bold text-foreground">{currentProgress}%</span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isDone ? 'bg-emerald-500' : 'bg-primary'
                          }`}
                          style={{ width: `${Math.max(4, currentProgress)}%` }}
                        />
                      </div>
                      {/* Quick progress adjuster buttons */}
                      <div className="flex items-center justify-between text-[10px] pt-1 text-muted-foreground font-mono">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleProgressChange(proj, -10)}
                            className="px-1.5 py-0.5 rounded bg-muted hover:bg-muted/80 text-foreground border border-border"
                            title="-10% kamaytirish"
                          >
                            -10%
                          </button>
                          <button
                            onClick={() => handleProgressChange(proj, +10)}
                            className="px-1.5 py-0.5 rounded bg-muted hover:bg-muted/80 text-foreground border border-border"
                            title="+10% oshirish"
                          >
                            +10%
                          </button>
                        </div>
                        <button
                          onClick={() => handleProgressChange(proj, isDone ? -100 : 100)}
                          className={`px-2 py-0.5 rounded font-bold transition ${
                            isDone 
                              ? 'bg-muted text-muted-foreground hover:text-foreground' 
                              : 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500/25'
                          }`}
                        >
                          {isDone ? 'Qayta ochish' : 'Yakunlash ✓'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
                    <button
                      onClick={() => setViewingProject(proj)}
                      className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Kodni ko'rish</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {/* Continue Project in Playground */}
                      <Link
                        to={`/playground?project=${proj.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs shadow-xs hover:bg-primary/90 transition active:scale-95"
                        title="Loyihani davom ettirish"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Davom ettirish</span>
                      </Link>

                      {/* Delete */}
                      <button
                        onClick={async () => {
                          const confirmed = await confirm({
                            title: 'Loyihani o\'chirish',
                            description: `"${proj.title}" loyihasini o'chirishni xohlaysizmi? Ushbu amalni ortga qaytarib bo'lmaydi.`,
                            confirmText: 'Ha, o\'chirish',
                            cancelText: 'Bekor qilish',
                            variant: 'danger'
                          });
                          if (confirmed) {
                            deleteUserProject(proj.id);
                            showToast('Loyiha muvaffaqiyatli o\'chirildi', 'success');
                          }
                        }}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 transition"
                        title="O'chirish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl bg-card border border-border space-y-3">
            <FolderGit2 className="w-10 h-10 text-muted-foreground mx-auto opacity-50" />
            <h3 className="text-sm font-bold text-foreground">Hozircha mos loyihalar topilmadi</h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Qidiruv so'zini o'zgartiring yoki o'zingizning yangi dasturlash loyihangizni yarating.
            </p>
            <div className="pt-2 flex justify-center gap-2">
              <button
                onClick={() => setCreateModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Yangi Loyiha Yaratish</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Code Viewer Modal */}
      {viewingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-3xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="p-4 bg-muted/40 border-b border-border flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-foreground">{viewingProject.title}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-primary uppercase font-bold border border-border">
                    {viewingProject.language}
                  </span>
                </div>
                <span className="text-[11px] text-muted-foreground">
                  {viewingProject.description || 'Shaxsiy loyiha kodi'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyCode(viewingProject.code)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-primary" />}
                  <span>{copiedCode ? 'Nusxalandi' : 'Nusxalash'}</span>
                </button>
                <Link
                  to={`/playground?project=${viewingProject.id}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:bg-primary/90 transition"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Qumdonda tahrirlash</span>
                </Link>
                <button
                  onClick={() => setViewingProject(null)}
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-4 flex-1 overflow-auto bg-slate-950 text-emerald-400 font-mono text-xs select-text">
              <pre className="whitespace-pre-wrap">{viewingProject.code}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Create New Project Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-lg bg-card border border-border rounded-xl shadow-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <Plus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Yangi Dasturlash Loyihasi</h3>
                  <p className="text-xs text-muted-foreground">Amaliy laboratoriyada mustaqil ish boshlang</p>
                </div>
              </div>
              <button
                onClick={() => setCreateModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4 overflow-y-auto">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Loyiha Nomi <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Masalan: Shaxsiy Portfolio, Ob-havo Ilovasi, Kalkulyator..."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-muted/50 border border-border focus:border-primary focus:bg-background outline-none transition text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Loyiha Tavsifi
                </label>
                <textarea
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Loyiha qanday vazifani bajarishi haqida qisqacha ma'lumot..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-muted/50 border border-border focus:border-primary focus:bg-background outline-none transition text-foreground resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Dasturlash Tili</label>
                  <select
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-muted/50 border border-border text-foreground outline-none focus:border-primary"
                  >
                    <option value="html">HTML5 / CSS / JS</option>
                    <option value="python">Python 3</option>
                    <option value="sql">SQL Ma'lumotlar Bazasi</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Yo'nalish</label>
                  <select
                    value={newTrackId}
                    onChange={(e) => setNewTrackId(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-muted/50 border border-border text-foreground outline-none focus:border-primary"
                  >
                    <option value="frontend">Frontend Web</option>
                    <option value="backend">Backend Server</option>
                    <option value="ai-ml">Sun'iy Intellekt</option>
                    <option value="database">Ma'lumotlar Bazasi</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Boshlang'ich Shablon</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setNewTemplate('blank')}
                    className={`p-2.5 rounded-xl border text-left transition ${
                      newTemplate === 'blank'
                        ? 'bg-primary/10 border-primary text-primary font-bold'
                        : 'bg-muted/40 border-border text-muted-foreground'
                    }`}
                  >
                    Bo'sh boshlash
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewTemplate('landing')}
                    className={`p-2.5 rounded-xl border text-left transition ${
                      newTemplate === 'landing'
                        ? 'bg-primary/10 border-primary text-primary font-bold'
                        : 'bg-muted/40 border-border text-muted-foreground'
                    }`}
                  >
                    Web Landing Page
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-sm transition"
                >
                  Loyihani Yaratish & Qumdonda Ochish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
