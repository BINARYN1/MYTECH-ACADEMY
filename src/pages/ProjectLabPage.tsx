// ==========================================
// MYTECH ACADEMY — PROJECT LABORATORY PAGE
// Professional Multi-file IDE, Live Preview, Version History,
// AI Code Review & Portfolio Integration
// ==========================================

import React, { useState, useEffect, useRef } from 'react';
import { 
  FolderGit2, 
  Play, 
  Save, 
  RotateCcw, 
  Sparkles, 
  History, 
  Plus, 
  Check, 
  Layers, 
  Eye, 
  Code2, 
  ExternalLink, 
  Monitor, 
  Tablet, 
  Smartphone, 
  FolderOpen, 
  Download, 
  FileCode, 
  Trash2, 
  Brain, 
  AlertCircle,
  Copy
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PROJECT_TEMPLATES } from '../data/projectTemplatesData';
import { LabProject, ProjectVersion, ProjectTemplate } from '../types/ecosystem';
import { AIMentorService } from '../services/aiMentorService';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ModalContext';
import { MonacoCodeEditor } from '../components/editor/MonacoCodeEditor';

const STORAGE_LAB_PROJECTS_KEY = 'mytech_lab_projects';

export const ProjectLabPage: React.FC = () => {
  const { progress, saveUserProject } = useProgress();
  const showToast = useToast();

  // Load existing lab projects or initialize with default
  const [projects, setProjects] = useState<LabProject[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LAB_PROJECTS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}

    const defaultTpl = PROJECT_TEMPLATES[0];
    return [
      {
        id: 'proj-default-1',
        title: 'Mening Shaxsiy Portfoliom',
        description: 'Veb dasturlash ko\'nikmalarim va loyihalarim jamlangan rasmiy sayt.',
        category: 'frontend',
        html: defaultTpl.initialHtml,
        css: defaultTpl.initialCss,
        js: defaultTpl.initialJs,
        versions: [
          {
            id: 'v1',
            projectId: 'proj-default-1',
            versionNumber: 1,
            title: '1.0 Boshlang\'ich Shablon',
            codeHtml: defaultTpl.initialHtml,
            codeCss: defaultTpl.initialCss,
            codeJs: defaultTpl.initialJs,
            notes: 'Loyiha yaratildi va dastlabki struktura shakllantirildi.',
            createdAt: new Date().toISOString()
          }
        ],
        inPortfolio: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  });

  const [activeProjectId, setActiveProjectId] = useState<string>(() => projects[0]?.id || 'proj-default-1');
  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  // Code buffers
  const [htmlCode, setHtmlCode] = useState<string>(activeProject?.html || '');
  const [cssCode, setCssCode] = useState<string>(activeProject?.css || '');
  const [jsCode, setJsCode] = useState<string>(activeProject?.js || '');

  // Active Editor Tab
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  // Modals & Drawers
  const [showNewModal, setShowNewModal] = useState<boolean>(false);
  const [showVersionsModal, setShowVersionsModal] = useState<boolean>(false);
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);
  const [isReviewing, setIsReviewing] = useState<boolean>(false);
  const [reviewResult, setReviewResult] = useState<string>('');

  // New Project Form State
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('tpl-portfolio');

  // Live Preview Iframe Ref
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Sync buffer when project changes
  useEffect(() => {
    if (activeProject) {
      setHtmlCode(activeProject.html);
      setCssCode(activeProject.css);
      setJsCode(activeProject.js);
    }
  }, [activeProjectId]);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LAB_PROJECTS_KEY, JSON.stringify(projects));
    } catch {}
  }, [projects]);

  // Update Live Preview
  useEffect(() => {
    const updatePreview = () => {
      if (!iframeRef.current) return;
      const doc = iframeRef.current.contentDocument || iframeRef.current.contentWindow?.document;
      if (!doc) return;

      let injectedHtml = htmlCode;
      // Inject CSS
      if (injectedHtml.includes('</head>')) {
        injectedHtml = injectedHtml.replace('</head>', `<style>${cssCode}</style></head>`);
      } else {
        injectedHtml = `<style>${cssCode}</style>` + injectedHtml;
      }

      // Inject JS
      if (injectedHtml.includes('</body>')) {
        injectedHtml = injectedHtml.replace('</body>', `<script>${jsCode}</script></body>`);
      } else {
        injectedHtml = injectedHtml + `<script>${jsCode}</script>`;
      }

      doc.open();
      doc.write(injectedHtml);
      doc.close();
    };

    const timer = setTimeout(updatePreview, 300);
    return () => clearTimeout(timer);
  }, [htmlCode, cssCode, jsCode]);

  // Save Current Project & Create Version
  const handleSaveProject = () => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === activeProjectId) {
          const nextVerNum = (p.versions.length || 0) + 1;
          const newVer: ProjectVersion = {
            id: `v${Date.now()}`,
            projectId: p.id,
            versionNumber: nextVerNum,
            title: `Versiya ${nextVerNum}.0`,
            codeHtml: htmlCode,
            codeCss: cssCode,
            codeJs: jsCode,
            notes: 'Qo\'lda saqlangan versiya nusxasi',
            createdAt: new Date().toISOString()
          };

          return {
            ...p,
            html: htmlCode,
            css: cssCode,
            js: jsCode,
            versions: [newVer, ...p.versions],
            updatedAt: new Date().toISOString()
          };
        }
        return p;
      })
    );

    showToast('Loyiha va yangi versiya muvaffaqiyatli saqlandi! 💾', 'success');
  };

  // Add / Sync to Portfolio
  const handleAddToPortfolio = () => {
    // Save to global ProgressContext savedProjects
    saveUserProject({
      title: activeProject.title,
      trackId: 'frontend',
      language: 'html',
      description: activeProject.description,
      code: `/* HTML */\n${htmlCode}\n\n/* CSS */\n${cssCode}\n\n/* JS */\n${jsCode}`,
      files: [
        { id: '1', name: 'index.html', language: 'html', content: htmlCode },
        { id: '2', name: 'style.css', language: 'css', content: cssCode },
        { id: '3', name: 'script.js', language: 'javascript', content: jsCode }
      ],
      progress: 100,
      status: 'completed',
      updatedAt: new Date().toISOString()
    });

    setProjects((prev) =>
      prev.map((p) => (p.id === activeProjectId ? { ...p, inPortfolio: true } : p))
    );

    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    } catch {}

    showToast('Loyiha shaxsiy Portfolio ro\'yxatiga qo\'shildi! 🚀', 'success');
  };

  // Create New Project from Template
  const handleCreateNewProject = (e: React.FormEvent) => {
    e.preventDefault();
    const tpl = PROJECT_TEMPLATES.find((t) => t.id === selectedTemplateId) || PROJECT_TEMPLATES[0];
    const newProjId = `proj-${Date.now()}`;

    const newProj: LabProject = {
      id: newProjId,
      title: newTitle.trim() || tpl.titleUz,
      description: newDesc.trim() || tpl.descriptionUz,
      category: tpl.category,
      html: tpl.initialHtml,
      css: tpl.initialCss,
      js: tpl.initialJs,
      versions: [
        {
          id: `v1-${Date.now()}`,
          projectId: newProjId,
          versionNumber: 1,
          title: '1.0 Boshlang\'ich Shablon',
          codeHtml: tpl.initialHtml,
          codeCss: tpl.initialCss,
          codeJs: tpl.initialJs,
          notes: `${tpl.titleUz} shabloni asosida loyiha yaratildi.`,
          createdAt: new Date().toISOString()
        }
      ],
      inPortfolio: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setProjects((prev) => [newProj, ...prev]);
    setActiveProjectId(newProjId);
    setShowNewModal(false);
    setNewTitle('');
    setNewDesc('');
    showToast('Yangi loyiha muvaffaqiyatli ochildi! 🎉', 'success');
  };

  // Rollback to specific version
  const handleRestoreVersion = (ver: ProjectVersion) => {
    setHtmlCode(ver.codeHtml);
    setCssCode(ver.codeCss);
    setJsCode(ver.codeJs);
    setShowVersionsModal(false);
    showToast(`Versiya ${ver.versionNumber}.0 ga muvaffaqiyatli qaytarildi! ⏪`, 'info');
  };

  // AI Code Review Request
  const handleRunAICodeReview = async () => {
    setIsReviewing(true);
    setShowReviewModal(true);
    setReviewResult('');

    try {
      const codePayload = `LOYIHA: ${activeProject.title}\n\n=== HTML ===\n${htmlCode.slice(0, 800)}\n\n=== CSS ===\n${cssCode.slice(0, 800)}\n\n=== JAVASCRIPT ===\n${jsCode.slice(0, 800)}`;
      const prompt = `Ushbu loyihani professional Senior Lead sifatida tekshirib ber:
1. Kodning tozaligi (Clean Code) va semantika
2. Xavfsizlik va xatoliklar (Security & Bugs)
3. Responsive va CSS tavsiyalari
4. 3 ta eng muhim yaxshilanish (Key Recommendations)
5. Baholash: 100 ballik tizimda`;

      const response = await AIMentorService.askMentor(
        `${prompt}\n\n${codePayload}`,
        'code_review',
        false
      );

      setReviewResult(response);
    } catch (err: any) {
      setReviewResult('AI Mentor bilan bog\'lanishda xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.');
    } finally {
      setIsReviewing(false);
    }
  };

  // Download Project ZIP / HTML File
  const handleExportBundle = () => {
    const fullHtml = `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>${activeProject.title}</title>
  <style>${cssCode}</style>
</head>
<body>
  ${htmlCode}
  <script>${jsCode}</script>
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeProject.title.toLowerCase().replace(/\s+/g, '_')}_mytech.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Loyiha bitta HTML fayl ko\'rinishida yuklab olindi! 📥', 'success');
  };

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Header Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-base sm:text-lg text-foreground tracking-wide flex items-center gap-2">
              Loyiha Laboratoriyasi (Project Lab)
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono font-bold">
                Professional IDE
              </span>
            </h1>
            <p className="text-xs text-muted-foreground">
              HTML5, CSS3, JavaScript va React loyihalari, Live Preview va AI Mentor auditi
            </p>
          </div>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Project Selector Dropdown */}
          <select
            value={activeProjectId}
            onChange={(e) => setActiveProjectId(e.target.value)}
            className="px-3 py-2 rounded-xl bg-muted border border-border text-xs font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                📁 {p.title}
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowNewModal(true)}
            className="px-3 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground border border-border text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 text-primary" />
            <span>Yangi Loyiha</span>
          </button>

          <button
            onClick={handleSaveProject}
            className="px-3 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition flex items-center gap-1.5 shadow-sm active:scale-95"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Saqlash</span>
          </button>

          <button
            onClick={() => setShowVersionsModal(true)}
            className="px-3 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground border border-border text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
            title="Versiyalar tarixi"
          >
            <History className="w-3.5 h-3.5 text-indigo-400" />
            <span>Versiyalar ({activeProject.versions.length})</span>
          </button>

          <button
            onClick={handleRunAICodeReview}
            className="px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm active:scale-95"
            title="AI Mentor orqali tekshirish"
          >
            <Brain className="w-3.5 h-3.5" />
            <span>AI Tekshiruv</span>
          </button>

          <button
            onClick={handleAddToPortfolio}
            className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm active:scale-95"
            title="Shaxsiy Portfolio'ga saqlash"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Portfolio'ga Qo'shish</span>
          </button>

          <button
            onClick={handleExportBundle}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition"
            title="Faylni yuklab olish"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Dual-Pane Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-[680px]">
        {/* Left Column (6 Cols): Multi-File Code Editor */}
        <div className="lg:col-span-6 flex flex-col rounded-2xl bg-card border border-border overflow-hidden shadow-sm">
          {/* File Tab Selector */}
          <div className="h-12 px-3 bg-muted/60 border-b border-border flex items-center justify-between select-none">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab('html')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                  activeTab === 'html'
                    ? 'bg-card text-orange-500 border border-border shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                <span>index.html</span>
              </button>

              <button
                onClick={() => setActiveTab('css')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                  activeTab === 'css'
                    ? 'bg-card text-sky-500 border border-border shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                <span>style.css</span>
              </button>

              <button
                onClick={() => setActiveTab('js')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                  activeTab === 'js'
                    ? 'bg-card text-amber-500 border border-border shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>script.js</span>
              </button>
            </div>

            <div className="text-[11px] font-mono text-muted-foreground">
              {activeTab === 'html' ? 'HTML5 Markup' : activeTab === 'css' ? 'CSS3 Styling' : 'ES6+ Logic'}
            </div>
          </div>

          {/* Monaco Editor Pane */}
          <div className="flex-1 relative">
            {activeTab === 'html' && (
              <MonacoCodeEditor
                value={htmlCode}
                language="html"
                height="100%"
                onChange={(val) => setHtmlCode(val)}
              />
            )}
            {activeTab === 'css' && (
              <MonacoCodeEditor
                value={cssCode}
                language="css"
                height="100%"
                onChange={(val) => setCssCode(val)}
              />
            )}
            {activeTab === 'js' && (
              <MonacoCodeEditor
                value={jsCode}
                language="javascript"
                height="100%"
                onChange={(val) => setJsCode(val)}
              />
            )}
          </div>
        </div>

        {/* Right Column (6 Cols): Live Preview Iframe with Device Simulator */}
        <div className="lg:col-span-6 flex flex-col rounded-2xl bg-card border border-border overflow-hidden shadow-sm">
          {/* Preview Toolbar */}
          <div className="h-12 px-4 bg-muted/60 border-b border-border flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-bold text-foreground">Jonli Natija (Live Preview)</span>
            </div>

            {/* Device Switcher */}
            <div className="flex items-center p-0.5 rounded-lg bg-card border border-border">
              <button
                onClick={() => setPreviewDevice('desktop')}
                className={`p-1.5 rounded-md transition ${
                  previewDevice === 'desktop' ? 'bg-muted text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Desktop (100%)"
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setPreviewDevice('tablet')}
                className={`p-1.5 rounded-md transition ${
                  previewDevice === 'tablet' ? 'bg-muted text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Planshet (768px)"
              >
                <Tablet className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setPreviewDevice('mobile')}
                className={`p-1.5 rounded-md transition ${
                  previewDevice === 'mobile' ? 'bg-muted text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Mobil (375px)"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Device Frame Wrapper */}
          <div className="flex-1 bg-black/40 flex items-center justify-center p-3 overflow-hidden">
            <div
              className={`h-full bg-white transition-all duration-300 rounded-xl overflow-hidden shadow-xl border border-border ${
                previewDevice === 'mobile'
                  ? 'w-[375px]'
                  : previewDevice === 'tablet'
                  ? 'w-[768px]'
                  : 'w-full'
              }`}
            >
              <iframe
                ref={iframeRef}
                title="Live Preview"
                sandbox="allow-scripts allow-modals"
                className="w-full h-full border-none bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: Create New Project */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-2xl p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                <Plus className="w-4 h-4 text-primary" />
                Yangi Loyiha Yaratish
              </h2>
              <button
                onClick={() => setShowNewModal(false)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateNewProject} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Loyiha Nomi:
                </label>
                <input
                  type="text"
                  required
                  placeholder="Masalan: Mening Shaxsiy Veb Ilovam..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Qisqacha Tavsif:
                </label>
                <input
                  type="text"
                  placeholder="Loyiha maqsadi va vazifalari..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-2">
                  Tayyor Shablonni Tanlang (7 ta Professional Shablon):
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
                  {PROJECT_TEMPLATES.map((t) => (
                    <div
                      key={t.id}
                      onClick={() => setSelectedTemplateId(t.id)}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition ${
                        selectedTemplateId === t.id
                          ? 'bg-primary/10 border-primary shadow-xs'
                          : 'bg-muted/40 border-border hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-foreground">{t.titleUz}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground font-mono">
                          {t.difficulty}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                        {t.descriptionUz}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground text-xs font-semibold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold shadow-sm"
                >
                  Loyihani Ochish 🚀
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Version History Drawer / Modal */}
      {showVersionsModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-xl p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                <History className="w-4 h-4 text-indigo-400" />
                Versiyalar Tarixi ({activeProject.title})
              </h2>
              <button
                onClick={() => setShowVersionsModal(false)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {activeProject.versions.map((ver, idx) => (
                <div
                  key={ver.id}
                  className="p-3.5 rounded-xl bg-muted/40 border border-border flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-foreground">{ver.title}</span>
                      {idx === 0 && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-bold">
                          Hozirgi
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{ver.notes}</p>
                    <span className="text-[10px] font-mono text-muted-foreground/80">
                      {new Date(ver.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={() => handleRestoreVersion(ver)}
                    className="px-3 py-1.5 rounded-lg bg-card hover:bg-muted text-xs font-bold text-primary border border-border transition shrink-0"
                  >
                    Qaytarish ⏪
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: AI Code Review Results */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-2xl p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-500" />
                AI Mentor — Kod Tekshiruvi (Code Review)
              </h2>
              <button
                onClick={() => setShowReviewModal(false)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            {isReviewing ? (
              <div className="py-12 flex flex-col items-center justify-center space-y-3">
                <div className="w-8 h-8 border-3 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs font-mono text-muted-foreground animate-pulse">
                  AI Mentor kodingizni sinchkovlik bilan tekshirmoqda...
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-muted/40 border border-border max-h-96 overflow-y-auto text-xs text-foreground leading-relaxed whitespace-pre-wrap font-sans">
                  {reviewResult}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setShowReviewModal(false)}
                    className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold"
                  >
                    Tushunarli, Rahmat!
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
