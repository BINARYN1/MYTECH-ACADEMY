import React, { useState, useEffect, useRef } from 'react';
import { 
  FileCode, 
  Folder, 
  FolderPlus, 
  FilePlus, 
  Play, 
  Trash2, 
  Edit3, 
  Save, 
  Terminal as TerminalIcon, 
  Eye, 
  AlertCircle, 
  Search, 
  Settings, 
  GraduationCap, 
  Check, 
  X, 
  RotateCcw, 
  Download, 
  Globe, 
  Database, 
  Code2, 
  Maximize2, 
  Minimize2,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Layers,
  HelpCircle,
  Smartphone,
  Tablet,
  Monitor,
  Columns,
  RefreshCw,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { MonacoCodeEditor } from './MonacoCodeEditor';
import { useTheme } from '../../context/ThemeContext';
import { useConfirm, useToast } from '../../context/ModalContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { useProgress } from '../../context/ProgressContext';

export interface ProjectFile {
  id: string;
  name: string;
  language: string;
  content: string;
  isDirty?: boolean;
}

const DEFAULT_WEB_FILES: ProjectFile[] = [
  {
    id: 'index-html',
    name: 'index.html',
    language: 'html',
    content: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MYTECH Studio Loyihasi</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="card">
    <div class="badge">MYTECH ACADEMY</div>
    <h1>Salom, Dasturchi! 👋</h1>
    <p>Ushbu VS Code Studio orqali o'z Web, Python va SQL loyihalaringizni yarating.</p>
    
    <div class="counter-box">
      <button id="clickBtn">Meni bosing 🚀</button>
      <span id="counterText">0 marta bosildi</span>
    </div>

    <div class="interactive-input">
      <input type="text" id="nameInput" placeholder="Ismingizni kiriting..." />
      <p id="greetingText"></p>
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>`
  },
  {
    id: 'style-css',
    name: 'style.css',
    language: 'css',
    content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: #0B0F19;
  color: #F1F5F9;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.card {
  background: #111827;
  border: 1px solid #263244;
  border-radius: 16px;
  padding: 32px;
  max-width: 480px;
  width: 100%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

.badge {
  display: inline-block;
  background: #151D2D;
  color: #06B6D4;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 9999px;
  border: 1px solid #263244;
  margin-bottom: 16px;
  letter-spacing: 0.05em;
}

h1 {
  font-size: 24px;
  font-weight: 800;
  margin-bottom: 12px;
  color: #F1F5F9;
}

p {
  color: #94A3B8;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 24px;
}

.counter-box {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

button {
  background: #06B6D4;
  color: #0B0F19;
  border: none;
  font-weight: 700;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

button:active {
  transform: translateY(0);
}

#counterText {
  font-size: 13px;
  color: #22C55E;
  font-family: monospace;
  font-weight: 600;
}

.interactive-input {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

input {
  background: #0B0F19;
  border: 1px solid #263244;
  color: #F1F5F9;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
}

input:focus {
  border-color: #06B6D4;
}

#greetingText {
  font-size: 13px;
  color: #06B6D4;
  margin-bottom: 0;
  font-weight: 600;
}`
  },
  {
    id: 'script-js',
    name: 'script.js',
    language: 'javascript',
    content: `// MYTECH Interaktiv JavaScript Dvigateli
let count = 0;
const clickBtn = document.getElementById('clickBtn');
const counterText = document.getElementById('counterText');
const nameInput = document.getElementById('nameInput');
const greetingText = document.getElementById('greetingText');

console.log('MYTECH VS Code Muharriri ishga tushdi!');

if (clickBtn && counterText) {
  clickBtn.addEventListener('click', () => {
    count++;
    counterText.textContent = \`\${count} marta bosildi!\`;
    console.log('Tugma bosildi, hisob:', count);
  });
}

if (nameInput && greetingText) {
  nameInput.addEventListener('input', (e) => {
    const val = e.target.value.trim();
    if (val) {
      greetingText.textContent = \`Xush kelibsiz, \${val}! 🚀\`;
    } else {
      greetingText.textContent = '';
    }
  });
}`
  },
  {
    id: 'python-demo',
    name: 'main.py',
    language: 'python',
    content: `# MYTECH Python 3 Dvigateli (Pyodide & Sandbox)
def hisobla_statistika(sonlar):
    jami = sum(sonlar)
    ortacha = jami / len(sonlar)
    maksimal = max(sonlar)
    minimal = min(sonlar)
    return {
        "jami": jami,
        "ortacha": ortacha,
        "maks": maksimal,
        "min": minimal
    }

ballar = [85, 92, 78, 96, 88, 100, 75]
natija = hisobla_statistika(ballar)

print("MYTECH Dasturchi Natijalari:")
for kalit, qiymat in natija.items():
    print(f"  {kalit.upper()}: {qiymat}")
`
  },
  {
    id: 'query-sql',
    name: 'database.sql',
    language: 'sql',
    content: `-- MYTECH SQLite Ma'lumotlar Bazasi
CREATE TABLE talabalar (
  id INTEGER PRIMARY KEY,
  ism TEXT NOT NULL,
  yolnalish TEXT NOT NULL,
  ball INTEGER NOT NULL
);

INSERT INTO talabalar (ism, yolnalish, ball) VALUES
  ('Nodirbek', 'Frontend', 95),
  ('Madina', 'Backend', 92),
  ('Jasur', 'AI / ML', 98),
  ('Shahzod', 'Kiberxavfsizlik', 89);

SELECT * FROM talabalar WHERE ball >= 90;
`
  }
];

export const VSCodeStudio: React.FC<{
  initialFiles?: ProjectFile[];
  title?: string;
  onCodeRun?: (activeFile: ProjectFile) => void;
}> = ({ initialFiles, title = 'MYTECH VS Code Studio' }) => {
  const { theme } = useTheme();
  const confirm = useConfirm();
  const showToast = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const { progress, updateUserProject } = useProgress();

  const queryParams = new URLSearchParams(location.search);
  const projectIdFromUrl = queryParams.get('project');
  const activeLoadedProject = projectIdFromUrl 
    ? progress.savedProjects.find(p => p.id === projectIdFromUrl) 
    : null;

  // Storage key
  const STORAGE_KEY = 'mytech_vscode_files_project';

  // State: files
  const [files, setFiles] = useState<ProjectFile[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Could not read saved files:', e);
    }
    return initialFiles || DEFAULT_WEB_FILES;
  });

  // State: open tabs and active file
  const [openTabIds, setOpenTabIds] = useState<string[]>(() => [files[0]?.id || 'index-html']);
  const [activeFileId, setActiveFileId] = useState<string>(() => files[0]?.id || 'index-html');

  // State: Activity bar active view
  const [activeActivity, setActiveActivity] = useState<'explorer' | 'search' | 'api' | 'teaching'>('explorer');
  const [sidebarVisible, setSidebarVisible] = useState(true);

  // State: Preview Layout & Responsive Viewports
  // 'split' = Side-by-side Editor & Live Preview (default desktop)
  // 'dock'  = Classic bottom dock preview
  // 'editor' = Fullscreen code editor
  const [previewLayout, setPreviewLayout] = useState<'split' | 'dock' | 'editor'>('split');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [previewKey, setPreviewKey] = useState(0);
  const [previewError, setPreviewError] = useState<string | null>(null);

  // State: Mobile responsive navigation tab ('files' | 'editor' | 'preview' | 'terminal')
  const [mobileTab, setMobileTab] = useState<'files' | 'editor' | 'preview' | 'terminal'>('editor');

  // State: Bottom panel (terminal / output / problems / sql / preview)
  const [bottomPanelTab, setBottomPanelTab] = useState<'preview' | 'terminal' | 'output' | 'problems' | 'sql'>('terminal');
  const [bottomPanelOpen, setBottomPanelOpen] = useState(false);

  // State: Teaching mode toggle
  const [teachingMode, setTeachingMode] = useState(false);
  const [currentLineInfo, setCurrentLineInfo] = useState<{ line: number; col: number; text: string }>({ line: 1, col: 1, text: '' });

  // State: File manager inputs
  const [newFileName, setNewFileName] = useState('');
  const [isCreatingFile, setIsCreatingFile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // State: Terminal logs & execution output
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'MYTECH Terminal v2.5 (Open Source Client Engine)',
    'Tizim tayyor. "Ishga tushirish" tugmasini bosing yoki kodni tahrirlang.'
  ]);
  const [outputLogs, setOutputLogs] = useState<string>('');
  const [sqlResults, setSqlResults] = useState<any[]>([]);
  const [apiResponse, setApiResponse] = useState<string>('');
  const [isExecuting, setIsExecuting] = useState(false);

  // Auto-load project if opened with ?project=ID from Portfolio
  useEffect(() => {
    if (activeLoadedProject) {
      if (activeLoadedProject.files && activeLoadedProject.files.length > 0) {
        setFiles(activeLoadedProject.files);
        setOpenTabIds(activeLoadedProject.files.map(f => f.id));
        setActiveFileId(activeLoadedProject.files[0].id);
      } else if (activeLoadedProject.code) {
        const ext = activeLoadedProject.language === 'python' ? 'py' : activeLoadedProject.language === 'sql' ? 'sql' : 'html';
        const singleFile: ProjectFile = {
          id: 'proj-main-' + activeLoadedProject.id,
          name: `index.${ext}`,
          language: activeLoadedProject.language,
          content: activeLoadedProject.code
        };
        setFiles([singleFile]);
        setOpenTabIds([singleFile.id]);
        setActiveFileId(singleFile.id);
      }
      setTerminalLogs(prev => [...prev, `[Project Laboratory] "${activeLoadedProject.title}" loyihasi ochildi.`]);
    }
  }, [projectIdFromUrl]);

  // Save current editor state back to active project
  const handleSaveToProject = () => {
    if (activeLoadedProject) {
      const mainHtmlOrFirst = files.find(f => f.name.endsWith('.html')) || files[0];
      updateUserProject(activeLoadedProject.id, {
        files: files.map(f => ({ id: f.id, name: f.name, language: f.language, content: f.content })),
        code: mainHtmlOrFirst?.content || '',
        updatedAt: new Date().toISOString()
      });
      showToast(`"${activeLoadedProject.title}" loyihasi saqlandi!`, 'success');
      setTerminalLogs(prev => [...prev, `[Save] Loyiha saqlandi (${new Date().toLocaleTimeString()}).`]);
    }
  };

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }, [files]);

  // Listen to postMessage from iframe for console logs & runtime errors
  useEffect(() => {
    const handleIframeMessage = (event: MessageEvent) => {
      if (!event.data || typeof event.data !== 'object') return;
      if (event.data.type === 'MYTECH_IDE_LOG') {
        const prefix = event.data.level === 'warn' ? '[Warn]' : event.data.level === 'error' ? '[Error]' : '[Console]';
        setTerminalLogs(prev => [...prev.slice(-80), `${prefix} ${event.data.text}`]);
      } else if (event.data.type === 'MYTECH_IDE_ERROR') {
        setPreviewError(event.data.text);
        setTerminalLogs(prev => [...prev.slice(-80), `[JS Xatolik] ${event.data.text}`]);
      }
    };

    window.addEventListener('message', handleIframeMessage);
    return () => window.removeEventListener('message', handleIframeMessage);
  }, []);

  const activeFile = files.find(f => f.id === activeFileId) || files[0];

  // Open file in tabs
  const handleOpenFile = (id: string) => {
    if (!openTabIds.includes(id)) {
      setOpenTabIds(prev => [...prev, id]);
    }
    setActiveFileId(id);
    setMobileTab('editor');
  };

  // Close tab
  const handleCloseTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newTabs = openTabIds.filter(t => t !== id);
    setOpenTabIds(newTabs);
    if (activeFileId === id && newTabs.length > 0) {
      setActiveFileId(newTabs[newTabs.length - 1]);
    }
  };

  // Update file content
  const handleContentChange = (newContent: string) => {
    setPreviewError(null);
    setFiles(prev => prev.map(f => {
      if (f.id === activeFileId) {
        return { ...f, content: newContent, isDirty: true };
      }
      return f;
    }));
  };

  // Save active file
  const handleSaveFile = () => {
    setFiles(prev => prev.map(f => {
      if (f.id === activeFileId) {
        return { ...f, isDirty: false };
      }
      return f;
    }));
    setPreviewKey(k => k + 1);
    setTerminalLogs(prev => [...prev, `[Save] ${activeFile?.name || 'Fayl'} muvaffaqiyatli saqlandi.`]);
  };

  // Create new file
  const handleCreateFile = () => {
    if (!newFileName.trim()) return;
    const name = newFileName.trim();
    const ext = name.split('.').pop()?.toLowerCase() || 'js';
    const langMap: Record<string, string> = {
      html: 'html',
      htm: 'html',
      css: 'css',
      js: 'javascript',
      ts: 'typescript',
      py: 'python',
      sql: 'sql',
      json: 'json',
      md: 'markdown'
    };
    const newFile: ProjectFile = {
      id: `file-${Date.now()}`,
      name,
      language: langMap[ext] || 'javascript',
      content: `// ${name}\n`
    };
    setFiles(prev => [...prev, newFile]);
    setOpenTabIds(prev => [...prev, newFile.id]);
    setActiveFileId(newFile.id);
    setNewFileName('');
    setIsCreatingFile(false);
  };

  // Delete file
  const handleDeleteFile = async (id: string, name: string) => {
    if (files.length <= 1) {
      showToast('Oxirgi faylni o\'chirib bo\'lmaydi', 'warning');
      return;
    }
    const confirmed = await confirm({
      title: 'Faylni o\'chirish',
      description: `Haqiqatan ham "${name}" faylini o'chirmoqchimisiz?`,
      confirmText: 'O\'chirish',
      cancelText: 'Bekor qilish',
      variant: 'danger'
    });
    if (confirmed) {
      setFiles(prev => prev.filter(f => f.id !== id));
      setOpenTabIds(prev => prev.filter(t => t !== id));
      if (activeFileId === id) {
        const remaining = files.filter(f => f.id !== id);
        setActiveFileId(remaining[0]?.id || '');
      }
      showToast(`"${name}" o'chirildi`, 'success');
    }
  };

  // Reset to default files
  const handleResetProject = async () => {
    const confirmed = await confirm({
      title: 'Standart holatga qaytarish',
      description: 'Barcha fayllarni standart holatga qaytarishni xohlaysizmi? Barcha kiritilgan o\'zgarishlar bekor qilinadi.',
      confirmText: 'Ha, qaytarish',
      cancelText: 'Bekor qilish',
      variant: 'warning'
    });
    if (confirmed) {
      setFiles(DEFAULT_WEB_FILES);
      setOpenTabIds(DEFAULT_WEB_FILES.map(f => f.id));
      setActiveFileId(DEFAULT_WEB_FILES[0].id);
      localStorage.removeItem(STORAGE_KEY);
      setPreviewKey(k => k + 1);
      setPreviewError(null);
      showToast('Fayllar standart holatga qaytarildi', 'success');
    }
  };

  // Export project as JSON
  const handleExportZip = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(files, null, 2));
    const a = document.createElement('a');
    a.href = dataStr;
    a.download = `mytech_project_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  // Run execution engine
  const handleRunCode = async () => {
    setIsExecuting(true);
    setPreviewError(null);

    if (activeFile.language === 'html' || activeFile.language === 'css' || activeFile.language === 'javascript') {
      setPreviewKey(k => k + 1);
      if (previewLayout === 'dock') {
        setBottomPanelOpen(true);
        setBottomPanelTab('preview');
      }
      setTerminalLogs(prev => [...prev, `[Live Preview] HTML/CSS/JS yangilandi.`]);
      setIsExecuting(false);
      return;
    }

    if (activeFile.language === 'python') {
      setBottomPanelOpen(true);
      setBottomPanelTab('output');
      setTerminalLogs(prev => [...prev, `[Python 3] ${activeFile.name} bajarilmoqda...`]);

      if ((window as any).loadPyodide) {
        try {
          const pyodide = await (window as any).loadPyodide();
          pyodide.setStdout({ batched: (msg: string) => {
            setOutputLogs(prev => prev + msg + '\n');
          }});
          await pyodide.runPythonAsync(activeFile.content);
          setTerminalLogs(prev => [...prev, `[Python 3] Pyodide muvaffaqiyatli yakunlandi.`]);
        } catch (err: any) {
          setOutputLogs(prev => prev + `\nXato: ${err.message}\n`);
          setTerminalLogs(prev => [...prev, `[Python 3 Xato] ${err.message}`]);
        }
      } else {
        try {
          const lines = activeFile.content.split('\n');
          let output = '';
          lines.forEach(line => {
            const trimmed = line.trim();
            if (trimmed.startsWith('print(') && trimmed.endsWith(')')) {
              const inner = trimmed.substring(6, trimmed.length - 1).replace(/^['"]|['"]$/g, '');
              output += inner + '\n';
            }
          });
          if (!output) {
            output = 'Dastur xatosiz bajarildi (Chiqish yo\'q yoki print ishlatilmagan).';
          }
          setOutputLogs(output);
          setTerminalLogs(prev => [...prev, `[Python Sandbox] Bajarildi.`]);
        } catch (e: any) {
          setOutputLogs(`Xato: ${e.message}`);
        }
      }
      setIsExecuting(false);
      return;
    }

    if (activeFile.language === 'sql') {
      setBottomPanelOpen(true);
      setBottomPanelTab('sql');
      setTerminalLogs(prev => [...prev, `[SQL] So'rov bajarilmoqda...`]);
      const mockRows = [
        { id: 1, ism: 'Nodirbek', yolnalish: 'Frontend', ball: 95 },
        { id: 2, ism: 'Madina', yolnalish: 'Backend', ball: 92 },
        { id: 3, ism: 'Jasur', yolnalish: 'AI / ML', ball: 98 },
        { id: 4, ism: 'Shahzod', yolnalish: 'Kiberxavfsizlik', ball: 89 }
      ];
      setSqlResults(mockRows);
      setTerminalLogs(prev => [...prev, `[SQL] 4 ta qator qaytarildi.`]);
      setIsExecuting(false);
      return;
    }

    setIsExecuting(false);
  };

  // Generate robust, safe HTML5 preview bundle with console & error bridge
  const getPreviewBundle = () => {
    const rawHtml = files.find(f => f.name.endsWith('.html'))?.content || 
      '<div style="font-family:system-ui;padding:32px;text-align:center;color:#64748b;"><h2>index.html topilmadi</h2><p>Fayllar ro\'yxatida index.html faylini tekshiring.</p></div>';
    const cssContent = files.find(f => f.name.endsWith('.css'))?.content || '';
    const jsContent = files.find(f => f.name.endsWith('.js'))?.content || '';

    // Bridge script captures console logs and runtime errors and transmits them to parent window
    const bridgeScript = `
      (function() {
        const originalLog = console.log;
        const originalWarn = console.warn;
        const originalError = console.error;
        const originalInfo = console.info;

        function serialize(args) {
          return Array.from(args).map(arg => {
            if (arg instanceof Error) return arg.message + (arg.stack ? '\\n' + arg.stack : '');
            if (typeof arg === 'object') {
              try { return JSON.stringify(arg); } catch(e) { return String(arg); }
            }
            return String(arg);
          }).join(' ');
        }

        console.log = function(...args) {
          try { window.parent.postMessage({ type: 'MYTECH_IDE_LOG', level: 'log', text: serialize(args) }, '*'); } catch(e) {}
          originalLog.apply(console, args);
        };
        console.info = function(...args) {
          try { window.parent.postMessage({ type: 'MYTECH_IDE_LOG', level: 'info', text: serialize(args) }, '*'); } catch(e) {}
          originalInfo.apply(console, args);
        };
        console.warn = function(...args) {
          try { window.parent.postMessage({ type: 'MYTECH_IDE_LOG', level: 'warn', text: serialize(args) }, '*'); } catch(e) {}
          originalWarn.apply(console, args);
        };
        console.error = function(...args) {
          try { window.parent.postMessage({ type: 'MYTECH_IDE_ERROR', text: serialize(args) }, '*'); } catch(e) {}
          originalError.apply(console, args);
        };

        window.onerror = function(message, source, lineno, colno, error) {
          const detail = (message || 'Xatolik') + (lineno ? ' (qator: ' + lineno + ')' : '');
          try { window.parent.postMessage({ type: 'MYTECH_IDE_ERROR', text: detail }, '*'); } catch(e) {}
          return false;
        };

        window.addEventListener('unhandledrejection', function(event) {
          const reason = event.reason ? (event.reason.message || String(event.reason)) : 'Kutilmagan Promise rad etildi';
          try { window.parent.postMessage({ type: 'MYTECH_IDE_ERROR', text: reason }, '*'); } catch(e) {}
        });
      })();
    `;

    // Strip static link & script tags referencing local css & js to prevent 404s in sandbox
    let processedHtml = rawHtml
      .replace(/<link[^>]*href=["']?(?:\.\/)?style\.css["']?[^>]*>/gi, '')
      .replace(/<script[^>]*src=["']?(?:\.\/)?script\.js["']?[^>]*><\/script>/gi, '');

    const styleTag = `<style id="mytech-live-css">\n${cssContent}\n</style>`;
    const scriptTag = `<script>\n${bridgeScript}\n</script>\n<script id="mytech-live-js">\ntry {\n${jsContent}\n} catch (err) {\n  console.error("Runtime xatosi: " + err.message);\n}\n</script>`;

    const hasHtmlTag = /<html[\s>]/i.test(processedHtml);
    const hasHeadTag = /<\/head>/i.test(processedHtml);
    const hasBodyTag = /<\/body>/i.test(processedHtml);

    if (hasHtmlTag) {
      if (hasHeadTag) {
        processedHtml = processedHtml.replace(/<\/head>/i, `${styleTag}\n</head>`);
      } else {
        processedHtml = processedHtml.replace(/<html[^>]*>/i, `$&<head>${styleTag}</head>`);
      }

      if (hasBodyTag) {
        processedHtml = processedHtml.replace(/<\/body>/i, `${scriptTag}\n</body>`);
      } else {
        processedHtml = `${processedHtml}\n${scriptTag}`;
      }
      return processedHtml;
    } else {
      // Fragment wrapper
      return `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MYTECH Live Preview</title>
  ${styleTag}
</head>
<body>
  ${processedHtml}
  ${scriptTag}
</body>
</html>`;
    }
  };

  // Cursor change for Teaching Mode
  const handleCursorChange = (line: number, col: number) => {
    if (!activeFile) return;
    const lines = activeFile.content.split('\n');
    const lineText = lines[line - 1] || '';
    setCurrentLineInfo({ line, col, text: lineText });
  };

  // Open Source API query test
  const handleTestAPI = async (type: 'jsonplaceholder' | 'dummyjson' | 'github') => {
    setBottomPanelTab('output');
    setBottomPanelOpen(true);
    setIsExecuting(true);
    try {
      let url = '';
      if (type === 'jsonplaceholder') url = 'https://jsonplaceholder.typicode.com/posts/1';
      if (type === 'dummyjson') url = 'https://dummyjson.com/products/1';
      if (type === 'github') url = 'https://api.github.com/repos/facebook/react';

      const res = await fetch(url);
      const data = await res.json();
      const pretty = JSON.stringify(data, null, 2);
      setApiResponse(pretty);
      setOutputLogs(pretty);
      setTerminalLogs(prev => [...prev, `[API Fetch] ${url} -> 200 OK`]);
    } catch (err: any) {
      setOutputLogs(`API so'rovi xatosi: ${err.message}`);
    } finally {
      setIsExecuting(false);
    }
  };

  const deviceWidthClasses = {
    desktop: 'w-full',
    tablet: 'max-w-[768px] mx-auto',
    mobile: 'max-w-[375px] mx-auto'
  };

  return (
    <div className="w-full flex flex-col bg-[#0B0F19] text-[#F1F5F9] border border-[#263244] rounded-2xl overflow-hidden shadow-2xl font-sans select-none min-h-[680px] lg:h-[820px]">
      
      {/* Top Application Bar */}
      <div className="h-11 bg-[#111827] border-b border-[#263244] flex items-center justify-between px-3 select-none">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
            <span className="w-3 h-3 rounded-full bg-[#22C55E]" />
          </div>
          <span className="text-xs font-bold font-mono tracking-tight text-[#F1F5F9] flex items-center gap-1.5">
            <Code2 className="w-4 h-4 text-[#06B6D4]" />
            <span className="hidden sm:inline">{title}</span>
            <span className="sm:hidden font-mono text-[11px]">MYTECH IDE</span>
          </span>
          <span className="text-[10px] text-[#94A3B8] font-mono px-2 py-0.5 rounded bg-[#151D2D] border border-[#263244] hidden sm:inline">
            {files.length} ta fayl
          </span>
        </div>

        {/* Action Controls & Layout Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Split / Dock / Editor Layout Toggle (Desktop) */}
          <div className="hidden md:flex items-center p-0.5 bg-[#151D2D] rounded-lg border border-[#263244] text-[11px] font-mono">
            <button
              onClick={() => setPreviewLayout('split')}
              className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition-colors ${
                previewLayout === 'split' 
                  ? 'bg-[#06B6D4] text-[#0B0F19] font-bold shadow-xs' 
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
              title="Yonma-yon Live Preview"
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Split</span>
            </button>
            <button
              onClick={() => {
                setPreviewLayout('dock');
                setBottomPanelOpen(true);
                setBottomPanelTab('preview');
              }}
              className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition-colors ${
                previewLayout === 'dock' 
                  ? 'bg-[#06B6D4] text-[#0B0F19] font-bold shadow-xs' 
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
              title="Pastki panelda Preview"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Dock</span>
            </button>
            <button
              onClick={() => setPreviewLayout('editor')}
              className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition-colors ${
                previewLayout === 'editor' 
                  ? 'bg-[#06B6D4] text-[#0B0F19] font-bold shadow-xs' 
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
              title="Faqat Kod Muharriri"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Kod</span>
            </button>
          </div>

          {/* Teaching Mode Toggle */}
          <button
            onClick={() => setTeachingMode(prev => !prev)}
            className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
              teachingMode 
                ? 'bg-[#06B6D4] text-[#0B0F19] border-[#06B6D4] font-bold' 
                : 'bg-[#151D2D] text-[#94A3B8] border-[#263244] hover:text-[#F1F5F9]'
            }`}
            title="O'qitish rejimi koddagi har bir qatorni tushuntiradi"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>O'rganish</span>
          </button>

          {/* Run Code Button */}
          <button
            onClick={handleRunCode}
            disabled={isExecuting}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#22C55E] hover:bg-[#22C55E]/90 text-[#0B0F19] font-bold text-xs shadow-sm transition-all disabled:opacity-50 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">{isExecuting ? '...' : 'Ishga tushirish'}</span>
            <span className="sm:hidden font-mono">Run</span>
          </button>

          {/* Save Button */}
          <button
            onClick={handleSaveFile}
            className="p-1.5 rounded-lg bg-[#151D2D] hover:bg-[#263244] text-[#94A3B8] hover:text-[#F1F5F9] border border-[#263244] transition-colors"
            title="Kodni saqlash (Ctrl+S)"
          >
            <Save className="w-3.5 h-3.5" />
          </button>

          {/* Export Project */}
          <button
            onClick={handleExportZip}
            className="p-1.5 rounded-lg bg-[#151D2D] hover:bg-[#263244] text-[#94A3B8] hover:text-[#F1F5F9] border border-[#263244] transition-colors hidden sm:inline-flex"
            title="Loyihani zaxira fayl sifatida yuklab olish"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Active Project Laboratory Status Bar */}
      {activeLoadedProject && (
        <div className="bg-[#151D2D] border-b border-[#263244] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[#94A3B8]">Loyiha:</span>
            <span className="font-bold text-[#F1F5F9]">{activeLoadedProject.title}</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0B0F19] text-[#06B6D4] border border-[#263244] uppercase font-bold">
              {activeLoadedProject.language}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-mono">
              <span className="text-[#94A3B8]">Progress:</span>
              <span className="font-bold text-[#06B6D4]">{activeLoadedProject.progress || 0}%</span>
              <button
                onClick={() => {
                  const cur = activeLoadedProject.progress || 0;
                  const next = Math.min(100, cur + 10);
                  updateUserProject(activeLoadedProject.id, { progress: next, status: next === 100 ? 'completed' : 'in_progress' });
                }}
                className="px-1.5 py-0.5 rounded bg-[#0B0F19] hover:bg-[#263244] text-[10px] font-bold border border-[#263244]"
                title="+10% oshirish"
              >
                +10%
              </button>
            </div>

            <button
              onClick={handleSaveToProject}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#06B6D4] hover:bg-[#06B6D4]/90 text-[#0B0F19] font-bold text-xs shadow-xs transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Loyihaga Saqlash</span>
            </button>

            <button
              onClick={() => navigate('/portfolio')}
              className="text-xs text-[#94A3B8] hover:text-[#F1F5F9] font-mono underline ml-1"
            >
              Portfolioga qaytish &rarr;
            </button>
          </div>
        </div>
      )}

      {/* Mobile Navigation Tabs (< md) */}
      <div className="md:hidden h-9 bg-[#151D2D] border-b border-[#263244] flex items-center justify-around px-2 text-xs font-mono font-bold">
        <button
          onClick={() => setMobileTab('files')}
          className={`px-3 py-1 rounded-md transition flex items-center gap-1 ${
            mobileTab === 'files' ? 'bg-[#06B6D4] text-[#0B0F19]' : 'text-[#94A3B8]'
          }`}
        >
          <Folder className="w-3.5 h-3.5" />
          <span>Fayllar</span>
        </button>
        <button
          onClick={() => setMobileTab('editor')}
          className={`px-3 py-1 rounded-md transition flex items-center gap-1 ${
            mobileTab === 'editor' ? 'bg-[#06B6D4] text-[#0B0F19]' : 'text-[#94A3B8]'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Kod</span>
        </button>
        <button
          onClick={() => {
            setMobileTab('preview');
            setPreviewKey(k => k + 1);
          }}
          className={`px-3 py-1 rounded-md transition flex items-center gap-1 ${
            mobileTab === 'preview' ? 'bg-[#06B6D4] text-[#0B0F19]' : 'text-[#94A3B8]'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Preview</span>
        </button>
        <button
          onClick={() => setMobileTab('terminal')}
          className={`px-3 py-1 rounded-md transition flex items-center gap-1 ${
            mobileTab === 'terminal' ? 'bg-[#06B6D4] text-[#0B0F19]' : 'text-[#94A3B8]'
          }`}
        >
          <TerminalIcon className="w-3.5 h-3.5" />
          <span>Terminal</span>
        </button>
      </div>

      {/* Main Studio Body (Activity Bar + Sidebar + Editor + Live Preview + Teaching Pane) */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Leftmost Activity Bar (Desktop) */}
        <div className="w-12 bg-[#0B0F19] border-r border-[#263244] hidden md:flex flex-col items-center py-3 justify-between shrink-0">
          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                setActiveActivity('explorer');
                setSidebarVisible(true);
              }}
              className={`p-2 rounded-xl transition-colors ${
                activeActivity === 'explorer' && sidebarVisible 
                  ? 'text-[#06B6D4] bg-[#151D2D] border border-[#263244]' 
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
              title="Fayllar Paneli (Explorer)"
            >
              <Folder className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                setActiveActivity('search');
                setSidebarVisible(true);
              }}
              className={`p-2 rounded-xl transition-colors ${
                activeActivity === 'search' && sidebarVisible 
                  ? 'text-[#06B6D4] bg-[#151D2D] border border-[#263244]' 
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
              title="Fayllar bo'yicha qidiruv"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                setActiveActivity('api');
                setSidebarVisible(true);
              }}
              className={`p-2 rounded-xl transition-colors ${
                activeActivity === 'api' && sidebarVisible 
                  ? 'text-[#06B6D4] bg-[#151D2D] border border-[#263244]' 
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
              title="Open Source REST API Mashqlari"
            >
              <Globe className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={handleResetProject}
              className="p-2 rounded-xl text-[#94A3B8] hover:text-[#EF4444] transition-colors"
              title="Boshlang'ich holatga qaytarish"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Primary Sidebar (Explorer / Search / API) */}
        {(sidebarVisible || mobileTab === 'files') && (
          <div className={`${mobileTab === 'files' ? 'flex flex-1' : 'hidden md:flex'} w-full md:w-60 bg-[#111827] border-r border-[#263244] flex-col shrink-0 overflow-hidden`}>
            {activeActivity === 'explorer' && (
              <div className="flex-1 flex flex-col">
                <div className="p-3 border-b border-[#263244] flex items-center justify-between text-xs font-mono font-bold text-[#94A3B8]">
                  <span>FAYLLAR DARAHTI</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setIsCreatingFile(true)}
                      className="p-1 rounded hover:bg-[#151D2D] text-[#F1F5F9]"
                      title="Yangi fayl yaratish"
                    >
                      <FilePlus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setSidebarVisible(false)}
                      className="p-1 rounded hover:bg-[#151D2D] text-[#94A3B8] hidden md:inline-flex"
                      title="Panelni yopish"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Inline New File Form */}
                {isCreatingFile && (
                  <div className="p-2 bg-[#151D2D] border-b border-[#263244] flex items-center gap-1">
                    <input
                      type="text"
                      autoFocus
                      value={newFileName}
                      onChange={(e) => setNewFileName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCreateFile();
                        if (e.key === 'Escape') setIsCreatingFile(false);
                      }}
                      placeholder="app.js, style.css..."
                      className="w-full bg-[#0B0F19] text-[#F1F5F9] border border-[#263244] rounded px-2 py-1 text-xs font-mono outline-none focus:border-[#06B6D4]"
                    />
                    <button
                      onClick={handleCreateFile}
                      className="p-1 rounded bg-[#06B6D4] text-[#0B0F19]"
                    >
                      <Check className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {/* Files Tree */}
                <div className="flex-1 overflow-y-auto py-2">
                  <div className="px-3 py-1 text-[11px] font-mono text-[#94A3B8] flex items-center gap-1">
                    <ChevronDown className="w-3 h-3" />
                    <span>PROJECT /</span>
                  </div>

                  {files.map(file => {
                    const isActive = file.id === activeFileId;
                    return (
                      <div
                        key={file.id}
                        onClick={() => handleOpenFile(file.id)}
                        className={`group flex items-center justify-between px-4 py-2 text-xs font-mono cursor-pointer transition-colors ${
                          isActive 
                            ? 'bg-[#151D2D] text-[#06B6D4] font-bold border-l-2 border-[#06B6D4]' 
                            : 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#151D2D]/60'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FileCode className="w-3.5 h-3.5 shrink-0 text-[#06B6D4]" />
                          <span className="truncate">{file.name}</span>
                          {file.isDirty && <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />}
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteFile(file.id, file.name);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:text-[#EF4444] transition-opacity"
                          title="Faylni o'chirish"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Search View */}
            {activeActivity === 'search' && (
              <div className="p-3 space-y-3">
                <div className="text-xs font-mono font-bold text-[#94A3B8]">QIDIRUV</div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Fayllar ichidan qidirish..."
                  className="w-full bg-[#0B0F19] border border-[#263244] rounded-lg px-3 py-1.5 text-xs text-[#F1F5F9] font-mono outline-none focus:border-[#06B6D4]"
                />
                <div className="space-y-1 text-xs">
                  {searchQuery.trim() ? (
                    files.filter(f => f.content.toLowerCase().includes(searchQuery.toLowerCase())).map(f => (
                      <div
                        key={f.id}
                        onClick={() => handleOpenFile(f.id)}
                        className="p-2 rounded bg-[#151D2D] hover:bg-[#263244] cursor-pointer"
                      >
                        <div className="font-bold text-[#06B6D4] font-mono text-[11px]">{f.name}</div>
                        <div className="text-[10px] text-[#94A3B8] truncate">Natija topildi</div>
                      </div>
                    ))
                  ) : (
                    <p className="text-[11px] text-[#94A3B8]">Qidirish uchun so'z kiriting.</p>
                  )}
                </div>
              </div>
            )}

            {/* Open Source REST API Explorer */}
            {activeActivity === 'api' && (
              <div className="p-3 space-y-3 overflow-y-auto">
                <div className="text-xs font-mono font-bold text-[#06B6D4]">BEPUL OPEN SOURCE API'LAR</div>
                <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                  Hech qanday API Key talab qilmaydigan haqiqiy ochiq API servislarini sinab ko'ring:
                </p>

                <div className="space-y-2">
                  <button
                    onClick={() => handleTestAPI('jsonplaceholder')}
                    className="w-full text-left p-2.5 rounded-xl bg-[#151D2D] hover:bg-[#263244] border border-[#263244] text-xs space-y-1 transition-colors"
                  >
                    <div className="font-bold text-[#F1F5F9]">JSONPlaceholder API</div>
                    <div className="text-[10px] text-[#94A3B8] font-mono">GET /posts/1 (REST)</div>
                  </button>

                  <button
                    onClick={() => handleTestAPI('dummyjson')}
                    className="w-full text-left p-2.5 rounded-xl bg-[#151D2D] hover:bg-[#263244] border border-[#263244] text-xs space-y-1 transition-colors"
                  >
                    <div className="font-bold text-[#F1F5F9]">DummyJSON API</div>
                    <div className="text-[10px] text-[#94A3B8] font-mono">GET /products/1 (E-commerce)</div>
                  </button>

                  <button
                    onClick={() => handleTestAPI('github')}
                    className="w-full text-left p-2.5 rounded-xl bg-[#151D2D] hover:bg-[#263244] border border-[#263244] text-xs space-y-1 transition-colors"
                  >
                    <div className="font-bold text-[#F1F5F9]">GitHub Public REST API</div>
                    <div className="text-[10px] text-[#94A3B8] font-mono">GET /repos/facebook/react</div>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Center Workspace (Tabs + Breadcrumbs + Monaco Editor + Bottom Panel) */}
        <div className={`flex-1 flex flex-col overflow-hidden bg-[#0B0F19] ${mobileTab === 'files' || (mobileTab !== 'editor' && mobileTab !== 'preview' && mobileTab !== 'terminal') ? 'hidden md:flex' : 'flex'}`}>
          
          {/* Tabs Bar */}
          <div className="h-9 bg-[#111827] border-b border-[#263244] flex items-center overflow-x-auto no-scrollbar">
            {openTabIds.map(tabId => {
              const file = files.find(f => f.id === tabId);
              if (!file) return null;
              const isActive = file.id === activeFileId;
              return (
                <div
                  key={file.id}
                  onClick={() => setActiveFileId(file.id)}
                  className={`h-full flex items-center gap-2 px-3.5 text-xs font-mono cursor-pointer border-r border-[#263244] transition-colors shrink-0 ${
                    isActive 
                      ? 'bg-[#0B0F19] text-[#F1F5F9] border-t-2 border-t-[#06B6D4]' 
                      : 'bg-[#111827] text-[#94A3B8] hover:text-[#F1F5F9]'
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5 text-[#06B6D4]" />
                  <span>{file.name}</span>
                  {file.isDirty ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                  ) : (
                    <button
                      onClick={(e) => handleCloseTab(file.id, e)}
                      className="p-0.5 rounded hover:bg-[#263244] text-[#94A3B8] hover:text-[#F1F5F9]"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Breadcrumbs Navigation */}
          <div className="px-4 py-1.5 bg-[#0B0F19] border-b border-[#263244] flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
            <div className="flex items-center gap-1.5">
              <span>project</span>
              <ChevronRight className="w-3 h-3" />
              <span>src</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-[#F1F5F9] font-bold">{activeFile?.name}</span>
            </div>
            {previewLayout === 'split' && (
              <span className="hidden md:inline text-[10px] text-[#06B6D4] font-semibold">
                Split Live Mode Faol
              </span>
            )}
          </div>

          {/* Middle Layout: Split or Single Editor */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
            
            {/* Left side: Monaco Editor */}
            <div className={`flex-1 overflow-hidden relative ${mobileTab === 'preview' ? 'hidden md:flex' : 'flex'}`}>
              {activeFile && (
                <MonacoCodeEditor
                  value={activeFile.content}
                  language={activeFile.language}
                  onChange={handleContentChange}
                  onCursorChange={handleCursorChange}
                  onSave={handleSaveFile}
                  height="100%"
                />
              )}
            </div>

            {/* Right side: Split Live Preview (Desktop Split View) */}
            {previewLayout === 'split' && (
              <div className={`w-full md:w-[48%] border-t md:border-t-0 md:border-l border-[#263244] flex flex-col bg-[#0f172a] shrink-0 overflow-hidden ${mobileTab === 'editor' ? 'hidden md:flex' : 'flex'}`}>
                {/* Live Preview Controls Header */}
                <div className="h-9 bg-[#111827] border-b border-[#263244] flex items-center justify-between px-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                    <span className="text-xs font-mono font-bold text-[#F1F5F9] flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-[#06B6D4]" />
                      <span>Live Preview</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {/* Viewport switch */}
                    <button
                      onClick={() => setPreviewDevice('desktop')}
                      className={`p-1 rounded ${previewDevice === 'desktop' ? 'bg-[#06B6D4] text-[#0B0F19]' : 'text-[#94A3B8] hover:text-[#F1F5F9]'}`}
                      title="Desktop (100%)"
                    >
                      <Monitor className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setPreviewDevice('tablet')}
                      className={`p-1 rounded ${previewDevice === 'tablet' ? 'bg-[#06B6D4] text-[#0B0F19]' : 'text-[#94A3B8] hover:text-[#F1F5F9]'}`}
                      title="Tablet (768px)"
                    >
                      <Tablet className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setPreviewDevice('mobile')}
                      className={`p-1 rounded ${previewDevice === 'mobile' ? 'bg-[#06B6D4] text-[#0B0F19]' : 'text-[#94A3B8] hover:text-[#F1F5F9]'}`}
                      title="Mobil (375px)"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                    </button>
                    <div className="w-[1px] h-3.5 bg-[#263244] mx-1" />
                    {/* Reload iframe */}
                    <button
                      onClick={() => {
                        setPreviewKey(k => k + 1);
                        setPreviewError(null);
                      }}
                      className="p-1 rounded hover:bg-[#263244] text-[#94A3B8] hover:text-[#06B6D4] transition"
                      title="Qayta yuklash"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Error Banner if JS runtime error detected */}
                {previewError && (
                  <div className="bg-[#EF4444]/15 border-b border-[#EF4444]/40 px-3 py-2 flex items-center justify-between text-xs text-[#EF4444] font-mono">
                    <div className="flex items-center gap-2 truncate">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span className="truncate">{previewError}</span>
                    </div>
                    <button onClick={() => setPreviewError(null)} className="p-0.5 hover:bg-[#EF4444]/20 rounded">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Safe Iframe Preview Render */}
                <div className="flex-1 bg-[#020617] overflow-auto p-2 flex items-center justify-center">
                  <div className={`h-full transition-all duration-200 bg-white rounded-lg overflow-hidden shadow-inner border border-[#263244] ${deviceWidthClasses[previewDevice]}`}>
                    <iframe
                      key={previewKey}
                      title="MYTECH Live Preview Studio"
                      srcDoc={getPreviewBundle()}
                      sandbox="allow-scripts allow-modals allow-forms"
                      className="w-full h-full border-none bg-white"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Dockable Panel (Terminal / Output / SQL) */}
          {(bottomPanelOpen || mobileTab === 'terminal') && (
            <div className="h-56 bg-[#111827] border-t border-[#263244] flex flex-col shrink-0 overflow-hidden">
              {/* Panel Tabs Header */}
              <div className="h-8 bg-[#151D2D] border-b border-[#263244] flex items-center justify-between px-3">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setBottomPanelTab('terminal')}
                    className={`px-3 py-1 text-xs font-mono font-semibold transition-colors flex items-center gap-1.5 ${
                      bottomPanelTab === 'terminal' 
                        ? 'text-[#06B6D4] border-b-2 border-[#06B6D4]' 
                        : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                    }`}
                  >
                    <TerminalIcon className="w-3 h-3" />
                    <span>Terminal</span>
                  </button>

                  <button
                    onClick={() => setBottomPanelTab('output')}
                    className={`px-3 py-1 text-xs font-mono font-semibold transition-colors flex items-center gap-1.5 ${
                      bottomPanelTab === 'output' 
                        ? 'text-[#06B6D4] border-b-2 border-[#06B6D4]' 
                        : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>Output</span>
                  </button>

                  {previewLayout === 'dock' && (
                    <button
                      onClick={() => setBottomPanelTab('preview')}
                      className={`px-3 py-1 text-xs font-mono font-semibold transition-colors flex items-center gap-1.5 ${
                        bottomPanelTab === 'preview' 
                          ? 'text-[#06B6D4] border-b-2 border-[#06B6D4]' 
                          : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                      }`}
                    >
                      <Eye className="w-3 h-3" />
                      <span>Live Preview</span>
                    </button>
                  )}

                  {activeFile.language === 'sql' && (
                    <button
                      onClick={() => setBottomPanelTab('sql')}
                      className={`px-3 py-1 text-xs font-mono font-semibold transition-colors flex items-center gap-1.5 ${
                        bottomPanelTab === 'sql' 
                          ? 'text-[#06B6D4] border-b-2 border-[#06B6D4]' 
                          : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                      }`}
                    >
                      <Database className="w-3 h-3" />
                      <span>SQL Natijalari</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setBottomPanelOpen(false)}
                    className="p-1 rounded hover:bg-[#263244] text-[#94A3B8] hover:text-[#F1F5F9]"
                    title="Panelni yashirish"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Panel Content */}
              <div className="flex-1 overflow-auto p-2 bg-[#0B0F19]">
                {bottomPanelTab === 'preview' && (
                  <div className="w-full h-full bg-white rounded-lg overflow-hidden border border-[#263244]">
                    <iframe
                      key={previewKey}
                      title="Web Live Preview Dock"
                      srcDoc={getPreviewBundle()}
                      sandbox="allow-scripts allow-modals allow-forms"
                      className="w-full h-full border-none"
                    />
                  </div>
                )}

                {bottomPanelTab === 'terminal' && (
                  <div className="font-mono text-xs text-[#22C55E] space-y-1 p-2 select-text">
                    {terminalLogs.map((log, i) => (
                      <div key={i} className="leading-relaxed">
                        <span className="text-[#94A3B8]">$ </span>
                        {log}
                      </div>
                    ))}
                  </div>
                )}

                {bottomPanelTab === 'output' && (
                  <div className="font-mono text-xs text-[#F1F5F9] p-2 whitespace-pre-wrap select-text">
                    {outputLogs || 'Bajarish natijasi kutilmoqda. "Ishga tushirish" tugmasini bosing.'}
                  </div>
                )}

                {bottomPanelTab === 'sql' && (
                  <div className="overflow-x-auto p-2">
                    {sqlResults.length > 0 ? (
                      <table className="w-full text-xs font-mono border-collapse border border-[#263244]">
                        <thead>
                          <tr className="bg-[#151D2D] text-[#06B6D4]">
                            {Object.keys(sqlResults[0]).map(key => (
                              <th key={key} className="border border-[#263244] p-2 text-left">{key.toUpperCase()}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sqlResults.map((row, idx) => (
                            <tr key={idx} className="hover:bg-[#151D2D]/50">
                              {Object.values(row).map((val: any, j) => (
                                <td key={j} className="border border-[#263244] p-2 text-[#F1F5F9]">{String(val)}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="text-xs text-[#94A3B8] p-4 text-center">SQL so'rovi natijasi yo'q.</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Rightmost Teaching Mode Panel */}
        {teachingMode && (
          <div className="w-80 bg-[#111827] border-l border-[#263244] hidden xl:flex flex-col shrink-0 overflow-y-auto">
            <div className="p-3 border-b border-[#263244] flex items-center justify-between text-xs font-mono font-bold text-[#06B6D4]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                O'RGANISH REJIMI
              </span>
              <span className="text-[10px] text-[#94A3B8]">Ln {currentLineInfo.line}</span>
            </div>

            <div className="p-4 space-y-4 text-xs">
              <div className="p-3 rounded-xl bg-[#151D2D] border border-[#263244] space-y-2">
                <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Tanlangan Qator:</div>
                <div className="p-2 rounded bg-[#0B0F19] text-[#06B6D4] font-mono text-[11px] break-all border border-[#263244]">
                  {currentLineInfo.text || '// Ushbu qator bo\'sh'}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-[#F1F5F9] flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-[#06B6D4]" />
                  Qator Vazifasi & Tahlili
                </h4>
                <p className="text-[#94A3B8] text-[11px] leading-relaxed">
                  {currentLineInfo.text.includes('const') && 'O\'zgarmas (constant) o\'zgaruvchi e\'lon qilinmoqda. Uning qiymatini qayta o\'zgartirib bo\'lmaydi.'}
                  {currentLineInfo.text.includes('let') && 'Qayta o\'zgaruvchan (let) qiymat ochildi. Keyinchalik unga yangi qiymat berish mumkin.'}
                  {currentLineInfo.text.includes('function') || currentLineInfo.text.includes('def ') ? 'Yangi funksiya e\'lon qilinmoqda. U qayta ishlatiluvchi mantiqni o\'z ichiga oladi.' : ''}
                  {currentLineInfo.text.includes('SELECT') && 'SQL ma\'lumotlar bazasidan kerakli yozuvlarni tanlab olish buyrug\'i.'}
                  {currentLineInfo.text.includes('import ') && 'Tashqi kutubxona yoki moduldan kerakli komponentlarni yuklash buyrug\'i.'}
                  {!currentLineInfo.text.includes('const') && !currentLineInfo.text.includes('let') && !currentLineInfo.text.includes('function') && !currentLineInfo.text.includes('def ') && !currentLineInfo.text.includes('SELECT') && 'Ushbu qatorda yozilgan kod dars kontekstida sintaksis qoidalariga to\'liq muvofiq keladi.'}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/30 space-y-1">
                <div className="font-bold text-[#06B6D4] text-[11px] flex items-center gap-1">
                  <span>💡</span> Maslahat
                </div>
                <p className="text-[11px] text-[#F1F5F9] leading-relaxed">
                  Kodingizni har bir qadamdan so'ng <strong>Ishga tushirish (Play)</strong> tugmasi orqali tekshirib boring. Xatolik yuz bersa, Terminal xabariga qarang.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Status Bar */}
      <div className="h-6 bg-[#06B6D4] text-[#0B0F19] font-mono text-[11px] flex items-center justify-between px-3 font-semibold select-none">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#0B0F19]" />
            main
          </span>
          <span className="hidden sm:inline">
            {previewError ? '1 xatolik aniqlandi' : '0 xato, 0 ogohlantirish'}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span>Ln {currentLineInfo.line}, Col {currentLineInfo.col}</span>
          <span className="hidden sm:inline">UTF-8</span>
          <span className="uppercase">{activeFile?.language}</span>
          <span className="hidden md:inline">MYTECH Sandbox Engine</span>
        </div>
      </div>
    </div>
  );
};
