import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  RotateCcw, 
  Trash2,
  BookmarkPlus, 
  CheckCircle2, 
  Monitor, 
  Tablet, 
  Smartphone,
  Copy,
  Terminal as TerminalIcon,
  Check,
  Code
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { MonacoCodeEditor } from '../editor/MonacoCodeEditor';
import { diagnoseHtmlCode, diagnoseJsCode } from '../../services/codeDiagnosticsService';

interface WebPlaygroundProps {
  initialHtml?: string;
  initialCss?: string;
  initialJs?: string;
  title?: string;
  onSaveProject?: (projectData: { title: string; code: string }) => void;
}

export const WebPlayground: React.FC<WebPlaygroundProps> = ({
  initialHtml = `<!-- MYTECH ACADEMY Live Web Laboratoriyasi -->
<div class="card">
  <div class="badge">MYTECH 3D LAB</div>
  <h1>Salom, Kelajak Muhandisi!</h1>
  <p>HTML, CSS va JavaScript kodlaringiz real vaqtda pastdagi ekranda chiziladi.</p>
  <button id="actionBtn" onclick="handleClick()">Meni bosing 🚀</button>
  <div id="output"></div>
</div>`,
  initialCss = `body {
  margin: 0;
  padding: 24px;
  background: #020617;
  color: #f8fafc;
  font-family: system-ui, -apple-system, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
}

.card {
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 16px;
  padding: 32px;
  max-width: 480px;
  box-shadow: 0 10px 30px rgba(0, 240, 255, 0.1);
  text-align: center;
}

.badge {
  display: inline-block;
  background: rgba(0, 240, 255, 0.1);
  color: #00f0ff;
  border: 1px solid rgba(0, 240, 255, 0.3);
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 16px;
}

h1 {
  font-size: 22px;
  margin: 0 0 12px;
  color: #ffffff;
}

p {
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 24px;
}

button {
  background: #06b6d4;
  color: #0b0f19;
  border: none;
  font-weight: 700;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  transition: opacity 0.2s;
}

button:hover {
  opacity: 0.9;
}

#output {
  margin-top: 20px;
  font-weight: 600;
  color: #10b981;
}`,
  initialJs = `let clickCount = 0;

function handleClick() {
  clickCount++;
  const output = document.getElementById('output');
  output.innerText = 'Tugma ' + clickCount + ' marta bosildi! 🎉 Interfaol ishlamoqda!';
  console.log('Foydalanuvchi tugmani bosdi. Jami:', clickCount);
}`,
  title = 'HTML/CSS/JS Live Web Laboratoriya',
  onSaveProject
}) => {
  const [html, setHtml] = useState(initialHtml);
  const [css, setCss] = useState(initialCss);
  const [js, setJs] = useState(initialJs);
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [deviceView, setDeviceView] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const { saveUserProject } = useProgress();

  const runCode = () => {
    setConsoleLogs([]);
    const combinedDoc = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <style>${css}</style>
          <script>
            // Console capture
            const _log = console.log;
            console.log = function(...args) {
              _log.apply(console, args);
              window.parent.postMessage({ type: 'CONSOLE_LOG', data: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
            };
            window.onerror = function(msg, url, line) {
              window.parent.postMessage({ type: 'CONSOLE_ERROR', data: msg + ' (qator: ' + line + ')' }, '*');
            };
          </script>
        </head>
        <body>
          ${html}
          <script>
            try {
              ${js}
            } catch (err) {
              console.error(err);
            }
          <\/script>
        </body>
      </html>
    `;

    if (iframeRef.current) {
      iframeRef.current.srcdoc = combinedDoc;
    }
  };

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data?.type === 'CONSOLE_LOG') {
        setConsoleLogs(prev => [...prev, `[LOG]: ${e.data.data}`]);
      } else if (e.data?.type === 'CONSOLE_ERROR') {
        setConsoleLogs(prev => [...prev, `[ERROR]: ${e.data.data}`]);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    runCode();
  }, []);

  const handleSave = () => {
    const combinedCode = `<!-- HTML -->\n${html}\n\n/* CSS */\n${css}\n\n// JS\n${js}`;
    if (onSaveProject) {
      onSaveProject({ title, code: combinedCode });
    } else {
      saveUserProject({
        title,
        trackId: 'frontend',
        language: 'html/css/js',
        code: combinedCode,
        description: 'Web laboratoriyada saqlangan interaktiv loyiha'
      });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const copyCode = () => {
    const currentCode = activeTab === 'html' ? html : activeTab === 'css' ? css : js;
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClearCode = () => {
    if (activeTab === 'html') setHtml('');
    else if (activeTab === 'css') setCss('');
    else setJs('');
  };

  const handleResetCode = () => {
    setHtml(initialHtml);
    setCss(initialCss);
    setJs(initialJs);
    setTimeout(() => runCode(), 50);
  };

  const deviceWidthClasses = {
    desktop: 'w-full',
    tablet: 'max-w-[768px] mx-auto',
    mobile: 'max-w-[375px] mx-auto'
  };

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="p-4 rounded-2xl bg-card border border-border flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2">
          {/* Language Tabs */}
          <div className="flex items-center p-1 bg-muted rounded-xl">
            <button
              onClick={() => setActiveTab('html')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                activeTab === 'html' ? 'bg-card text-cyan-500 shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              HTML
            </button>
            <button
              onClick={() => setActiveTab('css')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                activeTab === 'css' ? 'bg-card text-blue-500 shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              CSS
            </button>
            <button
              onClick={() => setActiveTab('js')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                activeTab === 'js' ? 'bg-card text-amber-500 shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              JavaScript
            </button>
          </div>

          {/* Device viewport switcher */}
          <div className="hidden sm:flex items-center p-1 bg-muted rounded-xl border border-border/80">
            <button
              onClick={() => setDeviceView('desktop')}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                deviceView === 'desktop' ? 'bg-card text-cyan-500' : 'text-muted-foreground'
              }`}
              title="Desktop ko'rinishi"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDeviceView('tablet')}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                deviceView === 'tablet' ? 'bg-card text-cyan-500' : 'text-muted-foreground'
              }`}
              title="Planshet ko'rinishi (768px)"
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDeviceView('mobile')}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                deviceView === 'mobile' ? 'bg-card text-cyan-500' : 'text-muted-foreground'
              }`}
              title="Mobil telefon ko'rinishi (375px)"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Action Buttons: Run, Clear, Reset, Copy, Save */}
        <div className="flex items-center gap-2">
          <button
            onClick={runCode}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20 active:scale-95 transition-all"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Ishga tushirish (Run)</span>
          </button>

          <button
            onClick={copyCode}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition-colors"
            title="Kodni nusxalash"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            onClick={handleClearCode}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-rose-500 border border-border transition-colors"
            title="Kodni tozalash"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          <button
            onClick={handleResetCode}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition-colors"
            title="Boshlang'ich holatga qaytarish"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handleSave}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition-colors"
          >
            {saved ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <BookmarkPlus className="w-4 h-4 text-cyan-500" />}
            <span>{saved ? 'Saqlandi!' : 'Portfolioga saqlash'}</span>
          </button>
        </div>
      </div>

      {/* Editor & Preview Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Code Editor Textarea */}
        <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl flex flex-col h-[520px]">
          <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-400 font-bold uppercase">
              {activeTab} MUHARRIRI
            </span>
            <span className="text-[11px] text-slate-400">
              Jonli kod kiritish oynasi
            </span>
          </div>

          <div className="flex-1 relative overflow-hidden">
            {activeTab === 'html' && (
              <MonacoCodeEditor
                value={html}
                onChange={setHtml}
                language="html"
                height="100%"
                markers={diagnoseHtmlCode(html).map(e => ({
                  line: e.location.line,
                  column: e.location.column,
                  message: `${e.category}: ${e.whatIsWrong}`,
                  severity: e.severity
                }))}
              />
            )}
            {activeTab === 'css' && (
              <MonacoCodeEditor
                value={css}
                onChange={setCss}
                language="css"
                height="100%"
              />
            )}
            {activeTab === 'js' && (
              <MonacoCodeEditor
                value={js}
                onChange={setJs}
                language="javascript"
                height="100%"
                markers={diagnoseJsCode(js).map(e => ({
                  line: e.location.line,
                  column: e.location.column,
                  message: `${e.category}: ${e.whatIsWrong}`,
                  severity: e.severity
                }))}
              />
            )}
          </div>
        </div>

        {/* Right: Live Preview Iframe & Interactive Console */}
        <div className="rounded-2xl bg-card border border-border overflow-hidden shadow-xl flex flex-col h-[520px]">
          <div className="p-3 bg-muted/40 border-b border-border flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-foreground flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5 text-cyan-500" />
              <span>JONLI BRAUZER NATIJASI</span>
            </span>
            <span className="text-[11px] text-muted-foreground font-mono">
              Real vaqtda iframe
            </span>
          </div>

          {/* Iframe Viewport Container */}
          <div className="flex-1 bg-white relative overflow-auto p-1">
            <iframe
              ref={iframeRef}
              title="preview"
              sandbox="allow-scripts allow-modals allow-forms"
              className={`h-full border-none transition-all duration-300 ${deviceWidthClasses[deviceView]}`}
            />
          </div>

          {/* Embedded Console Bar */}
          <div className="h-32 bg-slate-950 border-t border-slate-800 p-3 overflow-y-auto font-mono text-[11px] text-slate-300 space-y-1">
            <div className="flex items-center justify-between text-slate-500 text-[10px] pb-1 border-b border-slate-900">
              <span className="flex items-center gap-1 text-cyan-400">
                <TerminalIcon className="w-3 h-3" />
                <span>Brauzer Konsoli (Console)</span>
              </span>
              <button
                onClick={() => setConsoleLogs([])}
                className="text-slate-500 hover:text-slate-300"
              >
                Tozalash
              </button>
            </div>
            {consoleLogs.length > 0 ? (
              consoleLogs.map((log, idx) => (
                <div
                  key={idx}
                  className={`leading-tight ${
                    log.startsWith('[ERROR]') ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                >
                  {log}
                </div>
              ))
            ) : (
              <div className="text-slate-600 italic">Konsol bo'sh. Kod orqali console.log() chaqiring.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
