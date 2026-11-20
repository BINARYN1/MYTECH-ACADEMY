// ==========================================
// MYTECH ACADEMY — PERSONAL DIGITAL WORKSPACE PAGE
// 7 Modules: Projects, Snippets, Notes, Tasks, Bookmarks, Activity & AI Drawer
// Persistent Storage & Clean Productivity UI
// ==========================================

import React, { useState, useEffect } from 'react';
import { 
  FolderGit2, 
  Code2, 
  FileText, 
  CheckSquare, 
  Bookmark, 
  Activity, 
  Bot, 
  Plus, 
  Search, 
  Trash2, 
  Copy, 
  Check, 
  Sparkles, 
  Calendar, 
  Clock, 
  Tag, 
  Layers,
  ArrowRight,
  Pin
} from 'lucide-react';
import { 
  WorkspaceSnippet, 
  WorkspaceNote, 
  WorkspaceTask, 
  WorkspaceBookmark 
} from '../types/ecosystem';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ModalContext';
import { AIMentorService } from '../services/aiMentorService';

const STORAGE_SNIPPETS_KEY = 'mytech_workspace_snippets';
const STORAGE_NOTES_KEY = 'mytech_workspace_notes';
const STORAGE_TASKS_KEY = 'mytech_workspace_tasks';
const STORAGE_BOOKMARKS_KEY = 'mytech_workspace_bookmarks';

export const PersonalWorkspacePage: React.FC = () => {
  const { progress } = useProgress();
  const showToast = useToast();

  const [activeTab, setActiveTab] = useState<'snippets' | 'notes' | 'tasks' | 'bookmarks' | 'activity'>('notes');
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Snippets State
  const [snippets, setSnippets] = useState<WorkspaceSnippet[]>(() => {
    try {
      const s = localStorage.getItem(STORAGE_SNIPPETS_KEY);
      if (s) return JSON.parse(s);
    } catch {}
    return [
      {
        id: 'snip-1',
        title: 'Deep Clone Object (JavaScript)',
        language: 'javascript',
        code: `const deepClone = (obj) => {\n  if (typeof structuredClone === 'function') return structuredClone(obj);\n  return JSON.parse(JSON.stringify(obj));\n};`,
        tags: ['JS', 'Utility', 'Object'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'snip-2',
        title: 'Supabase Safe Query Wrapper',
        language: 'typescript',
        code: `export async function safeFetch<T>(promise: Promise<{ data: T | null; error: any }>): Promise<T | null> {\n  const { data, error } = await promise;\n  if (error) { console.error(error); return null; }\n  return data;\n}`,
        tags: ['Supabase', 'TypeScript'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  });

  // 2. Notes State
  const [notes, setNotes] = useState<WorkspaceNote[]>(() => {
    try {
      const s = localStorage.getItem(STORAGE_NOTES_KEY);
      if (s) return JSON.parse(s);
    } catch {}
    return [
      {
        id: 'note-1',
        title: 'React 18 Fiber & Virtual DOM Qoidalari',
        category: 'Frontend',
        content: `### React 18 Muhim Tushunchalari:
1. **Concurrent Mode**: UI bloklanmasdan orqa fonda render qilish.
2. **useTransition**: Past ustuvorlikdagi renderlarni ajratish.
3. **useDeferredValue**: Qidiruv inputlarida kechiktirilgan qiymat olish.
4. **Clean Code**: Ortiqcha useEffect ishlatmaslik, derived state'dan foydalanish.`,
        tags: ['React', 'Frontend', 'Architecture'],
        isPinned: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'note-2',
        title: 'PostgreSQL va RLS Xavfsizlik Tamoyillari',
        category: 'Database',
        content: `### RLS (Row Level Security):
- Barcha jadvallarda \`ENABLE ROW LEVEL SECURITY\` bo'lishi shart.
- Foydalanuvchi faqat o'ziga tegishli \`auth.uid() = user_id\` yozuvlarni ko'rishi kerak.
- Super Adminlar uchun \`public.is_admin(auth.uid())\` tekshiruvi.`,
        tags: ['PostgreSQL', 'Security', 'RLS'],
        isPinned: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  });

  // 3. Tasks State
  const [tasks, setTasks] = useState<WorkspaceTask[]>(() => {
    try {
      const s = localStorage.getItem(STORAGE_TASKS_KEY);
      if (s) return JSON.parse(s);
    } catch {}
    return [
      {
        id: 'task-1',
        title: 'HTML & CSS Boss Challenge jangini yakunlash',
        status: 'done',
        priority: 'high',
        createdAt: new Date().toISOString()
      },
      {
        id: 'task-2',
        title: 'Project Lab da yangi Portfolio yaratish va saqlash',
        status: 'in_progress',
        priority: 'urgent',
        createdAt: new Date().toISOString()
      },
      {
        id: 'task-3',
        title: 'SQL Joinlar va Indekslar mavzusini takrorlash',
        status: 'todo',
        priority: 'medium',
        createdAt: new Date().toISOString()
      }
    ];
  });

  // 4. Bookmarks State
  const [bookmarks, setBookmarks] = useState<WorkspaceBookmark[]>(() => {
    try {
      const s = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
      if (s) return JSON.parse(s);
    } catch {}
    return [
      {
        id: 'bm-1',
        title: 'MDN Web Docs — Semantik HTML5',
        url: 'https://developer.mozilla.org/en-US/docs/Glossary/Semantics',
        category: 'Hujjatlar',
        notes: 'Doimiy murojaat uchun rasmiy qo\'llanma',
        createdAt: new Date().toISOString()
      },
      {
        id: 'bm-2',
        title: 'React.dev Rasmiy Hujjatlari',
        url: 'https://react.dev',
        category: 'Framework',
        notes: 'React 18 arxitekturasi va Hooklar',
        createdAt: new Date().toISOString()
      }
    ];
  });

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SNIPPETS_KEY, JSON.stringify(snippets));
      localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(notes));
      localStorage.setItem(STORAGE_TASKS_KEY, JSON.stringify(tasks));
      localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {}
  }, [snippets, notes, tasks, bookmarks]);

  // Modals
  const [showAddSnippet, setShowAddSnippet] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);

  // New Forms State
  const [newSnipTitle, setNewSnipTitle] = useState('');
  const [newSnipCode, setNewSnipCode] = useState('');
  const [newSnipLang, setNewSnipLang] = useState<any>('javascript');

  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNoteCategory, setNewNoteCategory] = useState('Dasturlash');

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<any>('medium');

  // Handlers
  const handleCreateSnippet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSnipTitle.trim() || !newSnipCode.trim()) return;

    const snip: WorkspaceSnippet = {
      id: `snip-${Date.now()}`,
      title: newSnipTitle.trim(),
      language: newSnipLang,
      code: newSnipCode.trim(),
      tags: [newSnipLang.toUpperCase()],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setSnippets([snip, ...snippets]);
    setShowAddSnippet(false);
    setNewSnipTitle('');
    setNewSnipCode('');
    showToast('Kod parchasi (snippet) muvaffaqiyatli saqlandi! 📌', 'success');
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim()) return;

    const note: WorkspaceNote = {
      id: `note-${Date.now()}`,
      title: newNoteTitle.trim(),
      category: newNoteCategory,
      content: newNoteContent,
      tags: [newNoteCategory],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setNotes([note, ...notes]);
    setShowAddNote(false);
    setNewNoteTitle('');
    setNewNoteContent('');
    showToast('Yangi eslatma muvaffaqiyatli saqlandi! 📝', 'success');
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const task: WorkspaceTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      status: 'todo',
      priority: newTaskPriority,
      createdAt: new Date().toISOString()
    };

    setTasks([task, ...tasks]);
    setShowAddTask(false);
    setNewTaskTitle('');
    showToast('Yangi vazifa ro\'yxatga qo\'shildi! ✅', 'success');
  };

  const handleToggleTaskStatus = (id: string) => {
    setTasks(tasks.map((t) => {
      if (t.id === id) {
        const nextStatus = t.status === 'todo' ? 'in_progress' : t.status === 'in_progress' ? 'done' : 'todo';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Nusxa olindi! 📋', 'info');
  };

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-base sm:text-lg text-foreground tracking-wide flex items-center gap-2">
              Shaxsiy Ish Joyi (Personal Workspace)
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono font-bold">
                Digital Hub
              </span>
            </h1>
            <p className="text-xs text-muted-foreground">
              Eslatmalar, kod parchalari, vazifalar va muhim xatcho'plar yagona tartibli joyda
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Qidiruv..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-muted border border-border text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center justify-between border-b border-border pb-2 overflow-x-auto gap-2">
        <div className="flex items-center gap-1.5">
          {[
            { id: 'notes', label: 'Eslatmalarim (Notes)', count: notes.length, icon: FileText },
            { id: 'snippets', label: 'Kod Parchalari (Snippets)', count: snippets.length, icon: Code2 },
            { id: 'tasks', label: 'Vazifalar (Tasks)', count: tasks.filter((t) => t.status !== 'done').length, icon: CheckSquare },
            { id: 'bookmarks', label: 'Xatcho\'plar (Bookmarks)', count: bookmarks.length, icon: Bookmark },
            { id: 'activity', label: 'Faollik Tarixi', count: progress?.completedLessons?.length || 0, icon: Activity }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground font-bold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/20 font-mono">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Add Action Button */}
        {activeTab === 'notes' && (
          <button
            onClick={() => setShowAddNote(true)}
            className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Yangi Eslatma</span>
          </button>
        )}
        {activeTab === 'snippets' && (
          <button
            onClick={() => setShowAddSnippet(true)}
            className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Yangi Snippet</span>
          </button>
        )}
        {activeTab === 'tasks' && (
          <button
            onClick={() => setShowAddTask(true)}
            className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Yangi Vazifa</span>
          </button>
        )}
      </div>

      {/* TAB 1: NOTES */}
      {activeTab === 'notes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <div
              key={note.id}
              className="p-5 rounded-2xl bg-card border border-border shadow-xs flex flex-col justify-between space-y-3 hover:border-primary/40 transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-muted text-primary font-mono font-bold">
                    {note.category}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-mono">
                    {new Date(note.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-foreground leading-snug">{note.title}</h3>
                <div className="text-xs text-muted-foreground line-clamp-4 leading-relaxed whitespace-pre-wrap font-sans">
                  {note.content}
                </div>
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between">
                <div className="flex gap-1">
                  {note.tags.map((t, idx) => (
                    <span key={idx} className="text-[9px] px-1.5 py-0.5 rounded bg-muted/60 text-muted-foreground font-mono">
                      #{t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => setNotes(notes.filter((n) => n.id !== note.id))}
                  className="p-1 rounded text-muted-foreground hover:text-rose-500 transition"
                  title="O'chirish"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: SNIPPETS */}
      {activeTab === 'snippets' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {snippets.map((snip) => (
            <div
              key={snip.id}
              className="p-5 rounded-2xl bg-card border border-border shadow-xs space-y-3 hover:border-primary/40 transition flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Code2 className="w-4 h-4 text-primary" />
                    {snip.title}
                  </h3>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary font-mono font-bold uppercase">
                    {snip.language}
                  </span>
                </div>

                <pre className="p-3 rounded-xl bg-muted/50 border border-border text-[11px] font-mono text-slate-300 overflow-x-auto max-h-40 leading-relaxed">
                  {snip.code}
                </pre>
              </div>

              <div className="pt-2 border-t border-border flex items-center justify-between">
                <div className="flex gap-1">
                  {snip.tags.map((t, idx) => (
                    <span key={idx} className="text-[9px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground font-mono">
                      #{t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => copyToClipboard(snip.code)}
                    className="px-2.5 py-1 rounded-lg bg-card hover:bg-muted text-xs font-semibold text-primary border border-border flex items-center gap-1 transition"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Nusxa</span>
                  </button>
                  <button
                    onClick={() => setSnippets(snippets.filter((s) => s.id !== snip.id))}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-rose-500 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: TASKS (Kanban / Todo) */}
      {activeTab === 'tasks' && (
        <div className="space-y-3 max-w-2xl">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition ${
                task.status === 'done'
                  ? 'bg-muted/30 border-border opacity-60'
                  : 'bg-card border-border shadow-xs'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleToggleTaskStatus(task.id)}
                  className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                    task.status === 'done'
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  {task.status === 'done' && <Check className="w-3.5 h-3.5" />}
                </button>
                <div>
                  <div className={`text-xs font-semibold text-foreground ${task.status === 'done' ? 'line-through' : ''}`}>
                    {task.title}
                  </div>
                  <span className="text-[10px] text-muted-foreground font-mono">
                    Holat: {task.status === 'done' ? 'Bajarildi' : task.status === 'in_progress' ? 'Jarayonda' : 'Rejada'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold uppercase ${
                    task.priority === 'urgent'
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : task.priority === 'high'
                      ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {task.priority}
                </span>

                <button
                  onClick={() => setTasks(tasks.filter((t) => t.id !== task.id))}
                  className="p-1 rounded text-muted-foreground hover:text-rose-500"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: BOOKMARKS */}
      {activeTab === 'bookmarks' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {bookmarks.map((bm) => (
            <div
              key={bm.id}
              className="p-4 rounded-2xl bg-card border border-border shadow-xs flex items-center justify-between"
            >
              <div>
                <h3 className="text-xs font-bold text-foreground">{bm.title}</h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">{bm.notes}</p>
                <a
                  href={bm.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] font-mono text-primary hover:underline mt-1 inline-block"
                >
                  {bm.url} ↗
                </a>
              </div>
              <button
                onClick={() => setBookmarks(bookmarks.filter((b) => b.id !== bm.id))}
                className="p-1 rounded text-muted-foreground hover:text-rose-500"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: RECENT ACTIVITY */}
      {activeTab === 'activity' && (
        <div className="p-6 rounded-2xl bg-card border border-border shadow-xs space-y-4">
          <h2 className="text-xs font-bold text-foreground uppercase font-mono">
            Oxirgi Ta'lim Faoliyati
          </h2>
          <div className="space-y-3">
            {(progress?.completedLessons || []).slice(0, 8).map((lesId, i) => (
              <div key={i} className="flex items-center gap-3 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-foreground font-semibold">Dars yakunlandi: {lesId}</span>
                <span className="text-[10px] text-muted-foreground font-mono">+50 XP olindi</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: ADD NOTE */}
      {showAddNote && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreateNote} className="bg-card border border-border rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <h2 className="text-sm font-bold text-foreground">Yangi Eslatma Yaratish</h2>
            <div>
              <label className="text-xs font-semibold text-foreground">Sarlavha:</label>
              <input
                type="text"
                required
                value={newNoteTitle}
                onChange={(e) => setNewNoteTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-xs text-foreground mt-1 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground">Kategoriya:</label>
              <input
                type="text"
                value={newNoteCategory}
                onChange={(e) => setNewNoteCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-xs text-foreground mt-1 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground">Mazmuni (Markdown):</label>
              <textarea
                rows={5}
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                className="w-full p-3 rounded-xl bg-muted border border-border text-xs text-foreground mt-1 focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddNote(false)}
                className="px-4 py-2 rounded-xl bg-muted text-xs font-semibold text-muted-foreground"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold"
              >
                Saqlash
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: ADD SNIPPET */}
      {showAddSnippet && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreateSnippet} className="bg-card border border-border rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <h2 className="text-sm font-bold text-foreground">Yangi Kod Parchasi (Snippet)</h2>
            <div>
              <label className="text-xs font-semibold text-foreground">Nom / Vazifasi:</label>
              <input
                type="text"
                required
                value={newSnipTitle}
                onChange={(e) => setNewSnipTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-xs text-foreground mt-1 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground">Dasturlash Tili:</label>
              <select
                value={newSnipLang}
                onChange={(e) => setNewSnipLang(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-xs text-foreground mt-1"
              >
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="html">HTML</option>
                <option value="css">CSS</option>
                <option value="sql">SQL</option>
                <option value="bash">Bash</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground">Kod:</label>
              <textarea
                rows={5}
                required
                value={newSnipCode}
                onChange={(e) => setNewSnipCode(e.target.value)}
                className="w-full p-3 rounded-xl bg-muted border border-border font-mono text-xs text-foreground mt-1 focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddSnippet(false)}
                className="px-4 py-2 rounded-xl bg-muted text-xs font-semibold text-muted-foreground"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold"
              >
                Saqlash
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: ADD TASK */}
      {showAddTask && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreateTask} className="bg-card border border-border rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h2 className="text-sm font-bold text-foreground">Yangi Vazifa Qo'shish</h2>
            <div>
              <label className="text-xs font-semibold text-foreground">Vazifa Nomi:</label>
              <input
                type="text"
                required
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-xs text-foreground mt-1 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground">Ustuvorlik (Priority):</label>
              <select
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-xs text-foreground mt-1"
              >
                <option value="low">Oddiy (Low)</option>
                <option value="medium">O'rta (Medium)</option>
                <option value="high">Yuqori (High)</option>
                <option value="urgent">Shoshilinch (Urgent)</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddTask(false)}
                className="px-4 py-2 rounded-xl bg-muted text-xs font-semibold text-muted-foreground"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold"
              >
                Qo'shish
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
