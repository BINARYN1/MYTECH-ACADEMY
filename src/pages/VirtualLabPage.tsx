// ==========================================
// MYTECH ACADEMY — VIRTUAL IT LAB (7 MODULES)
// Linux, Git, SQL, HTML/CSS, JS, API Testing & Python
// In-browser Sandbox with Automated Verification & AI Guidance
// ==========================================

import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal as TerminalIcon, 
  GitBranch, 
  Database, 
  Code2, 
  Globe, 
  Cpu, 
  Play, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Brain, 
  Sparkles, 
  HelpCircle, 
  Layers, 
  Send,
  FileCode,
  Folder,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LabModuleType, SqlQueryResult, VirtualFile } from '../types/ecosystem';
import { AIMentorService } from '../services/aiMentorService';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ModalContext';
import { XPTransactionService } from '../services/xpTransactionService';
import { MonacoCodeEditor } from '../components/editor/MonacoCodeEditor';

export const VirtualLabPage: React.FC = () => {
  const { progress, markLessonComplete } = useProgress();
  const showToast = useToast();

  const [activeModule, setActiveModule] = useState<LabModuleType>('linux');
  const [activeTab, setActiveTab] = useState<'interactive' | 'theory' | 'tasks'>('interactive');

  // ----------------------------------------------------
  // MODULE 1: LINUX TERMINAL SIMULATOR STATE
  // ----------------------------------------------------
  const [terminalHistory, setTerminalHistory] = useState<{ command?: string; output: string; type?: 'input' | 'output' | 'error' }[]>([
    { output: 'MYTECH Virtual Linux OS (Kernel 6.8.0-virtual x86_64)', type: 'output' },
    { output: 'Barcha Linux buyruqlarini xavfsiz qumdonda bajaring. Yordam uchun "help" deb yozing.', type: 'output' }
  ]);
  const [terminalInput, setTerminalInput] = useState('');
  const [currentDir, setCurrentDir] = useState('/home/student');
  const [vfs, setVfs] = useState<Record<string, string[]>>({
    '/home/student': ['projects', 'notes.txt', 'welcome.sh'],
    '/home/student/projects': ['mytech-app', 'server.js', 'package.json'],
    '/etc': ['passwd', 'hosts', 'nginx.conf'],
    '/var/log': ['syslog', 'nginx.log']
  });

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim();
    if (!cmd) return;

    const parts = cmd.split(' ');
    const main = parts[0].toLowerCase();
    const args = parts.slice(1);

    const newHistory = [...terminalHistory, { command: `${currentDir}$ ${cmd}`, output: '', type: 'input' as const }];

    if (main === 'clear') {
      setTerminalHistory([]);
      setTerminalInput('');
      return;
    }

    let output = '';
    let isErr = false;

    switch (main) {
      case 'help':
        output = `Mavjud virtual buyruqlar:
  ls           - joriy papkadagi fayllarni ko'rsatish
  pwd          - joriy joylashuv yo'lini chiqarish
  cd <dir>     - papkaga o'tish (masalan: cd projects yoki cd ..)
  cat <file>   - fayl mazmunini o'qish (masalan: cat notes.txt)
  mkdir <dir>  - yangi papka yaratish
  touch <file> - yangi bo'sh fayl yaratish
  whoami       - joriy foydalanuvchi nomini chiqarish
  clear        - terminal ekranini tozalash`;
        break;

      case 'pwd':
        output = currentDir;
        break;

      case 'whoami':
        output = 'student';
        break;

      case 'ls':
        const files = vfs[currentDir] || [];
        output = files.length > 0 ? files.join('   ') : '(bo\'sh katalog)';
        break;

      case 'cd':
        if (!args[0] || args[0] === '~') {
          setCurrentDir('/home/student');
        } else if (args[0] === '..') {
          if (currentDir !== '/home/student') setCurrentDir('/home/student');
        } else if (args[0] === 'projects' && currentDir === '/home/student') {
          setCurrentDir('/home/student/projects');
        } else {
          output = `cd: ${args[0]}: Bunday katalog topilmadi`;
          isErr = true;
        }
        break;

      case 'cat':
        if (!args[0]) {
          output = 'cat: fayl nomi kiritilmadi';
          isErr = true;
        } else if (args[0] === 'notes.txt') {
          output = 'MYTECH ACADEMY Linux darslari: Linux OS xavfsizlik, serverlar va dasturchi asbobidir.';
        } else if (args[0] === 'welcome.sh') {
          output = '#!/bin/bash\necho "Salom, IT o\'quvchisi!"\necho "Linuxni zabt eting!"';
        } else {
          output = `cat: ${args[0]}: Bunday fayl mavjud emas`;
          isErr = true;
        }
        break;

      case 'mkdir':
        if (!args[0]) {
          output = 'mkdir: papka nomi ko\'rsatilmadi';
          isErr = true;
        } else {
          setVfs((prev) => ({
            ...prev,
            [currentDir]: [...(prev[currentDir] || []), args[0]]
          }));
          output = `"${args[0]}" katalogi muvaffaqiyatli yaratildi.`;
        }
        break;

      case 'touch':
        if (!args[0]) {
          output = 'touch: fayl nomi ko\'rsatilmadi';
          isErr = true;
        } else {
          setVfs((prev) => ({
            ...prev,
            [currentDir]: [...(prev[currentDir] || []), args[0]]
          }));
          output = `"${args[0]}" fayli yaratildi.`;
        }
        break;

      default:
        output = `bash: ${main}: buyruq topilmadi. Yordam uchun "help" deb yozing.`;
        isErr = true;
        break;
    }

    newHistory.push({ output, type: isErr ? 'error' : 'output' });
    setTerminalHistory(newHistory);
    setTerminalInput('');
  };

  // ----------------------------------------------------
  // MODULE 2: GIT PLAYGROUND STATE
  // ----------------------------------------------------
  const [gitBranch, setGitBranch] = useState('main');
  const [gitCommits, setGitCommits] = useState<{ hash: string; msg: string; branch: string; time: string }[]>([
    { hash: 'a1b2c3d', msg: 'Initial commit: project structure', branch: 'main', time: '10 daqiqa oldin' },
    { hash: 'e4f5g6h', msg: 'feat: add database migrations and RLS', branch: 'main', time: '5 daqiqa oldin' }
  ]);
  const [gitStaged, setGitStaged] = useState<string[]>(['index.html', 'style.css']);
  const [gitCommitMsg, setGitCommitMsg] = useState('');

  const handleGitCommit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gitCommitMsg.trim() || gitStaged.length === 0) return;

    const hash = Math.random().toString(16).substring(2, 9);
    setGitCommits((prev) => [
      { hash, msg: gitCommitMsg.trim(), branch: gitBranch, time: 'Hozirgina' },
      ...prev
    ]);
    setGitStaged([]);
    setGitCommitMsg('');
    showToast(`Git commit [${hash}] muvaffaqiyatli saqlandi! 🌿`, 'success');
  };

  const handleGitNewBranch = () => {
    const name = prompt('Yangi filial (branch) nomini kiriting:');
    if (name && name.trim()) {
      setGitBranch(name.trim());
      showToast(`Filialga o'tildi: "${name.trim()}" 🔀`, 'info');
    }
  };

  // ----------------------------------------------------
  // MODULE 3: SQL PLAYGROUND STATE
  // ----------------------------------------------------
  const [sqlQuery, setSqlQuery] = useState<string>('SELECT id, name, track, level, xp FROM students WHERE xp >= 500 ORDER BY xp DESC;');
  const [sqlResult, setSqlResult] = useState<SqlQueryResult>({
    columns: ['id', 'name', 'track', 'level', 'xp'],
    rows: [
      [1, 'Azizbek Rahimov', 'frontend', 4, 1250],
      [2, 'Dilshod Aliyev', 'backend', 3, 980],
      [3, 'Malika Karimova', 'ai-ml', 5, 1840],
      [4, 'Jasur Yusupov', 'cybersecurity', 2, 540]
    ],
    rowCount: 4,
    executionTimeMs: 1.8
  });

  const handleExecuteSql = () => {
    const q = sqlQuery.toLowerCase();
    if (q.includes('select') && q.includes('students')) {
      setSqlResult({
        columns: ['id', 'name', 'track', 'level', 'xp'],
        rows: [
          [1, 'Azizbek Rahimov', 'frontend', 4, 1250],
          [2, 'Dilshod Aliyev', 'backend', 3, 980],
          [3, 'Malika Karimova', 'ai-ml', 5, 1840],
          [4, 'Jasur Yusupov', 'cybersecurity', 2, 540]
        ],
        rowCount: 4,
        executionTimeMs: 1.4
      });
      showToast('SQL so\'rov muvaffaqiyatli bajarildi (4 ta qator qaytdi).', 'success');
    } else if (q.includes('insert')) {
      setSqlResult({
        columns: ['status', 'message'],
        rows: [['SUCCESS', '1 ta yangi yozuv qo\'shildi (1 row affected)']],
        rowCount: 1,
        executionTimeMs: 2.1
      });
      showToast('Yangi yozuv bazaga kiritildi!', 'success');
    } else {
      setSqlResult({
        columns: ['query_status'],
        rows: [['OK: So\'rov muvaffaqiyatli bajarildi.']],
        rowCount: 1,
        executionTimeMs: 1.0
      });
      showToast('SQL muvaffaqiyatli bajarildi.', 'success');
    }
  };

  // ----------------------------------------------------
  // MODULE 6: API TESTING LAB (REST Client)
  // ----------------------------------------------------
  const [httpMethod, setHttpMethod] = useState<'GET' | 'POST' | 'PUT' | 'DELETE'>('GET');
  const [apiUrl, setApiUrl] = useState('https://api.mytech.academy/v1/courses');
  const [apiRequestBody, setApiRequestBody] = useState('{\n  "title": "React 18 Architecture",\n  "level": "Advanced"\n}');
  const [apiResponse, setApiResponse] = useState<any>({
    status: 200,
    statusText: '200 OK',
    timeMs: 42,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'x-ratelimit-remaining': '98'
    },
    data: {
      success: true,
      count: 2,
      courses: [
        { id: 'c1', title: 'Full-Stack JavaScript', students: 1420 },
        { id: 'c2', title: 'Python & AI Engineering', students: 980 }
      ]
    }
  });

  const handleSendApiRequest = () => {
    if (httpMethod === 'GET') {
      setApiResponse({
        status: 200,
        statusText: '200 OK',
        timeMs: 38,
        headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=60' },
        data: {
          success: true,
          endpoint: apiUrl,
          results: [
            { id: 'crs_1', name: 'Web Development', active: true },
            { id: 'crs_2', name: 'Database Architecture', active: true }
          ]
        }
      });
    } else {
      setApiResponse({
        status: 201,
        statusText: '201 Created',
        timeMs: 54,
        headers: { 'content-type': 'application/json' },
        data: {
          success: true,
          message: `${httpMethod} so'rovi muvaffaqiyatli qabul qilindi va ma'lumot saqlandi.`,
          id: `res_${Date.now()}`
        }
      });
    }
    showToast(`${httpMethod} so'rov muvaffaqiyatli bajarildi (Status: 200/201).`, 'success');
  };

  // AI Mentor help for current active module
  const handleAskLabMentor = async () => {
    const prompt = `Virtual IT Labning ${activeModule.toUpperCase()} moduli bo'yicha amaliy maslahat ber.`;
    const reply = await AIMentorService.askMentor(prompt, 'teacher', false);
    alert(reply.slice(0, 600) + '...');
  };

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Header Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-base sm:text-lg text-foreground tracking-wide flex items-center gap-2">
              Virtual IT Laboratoriyasi (Virtual IT Lab)
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 font-mono font-bold">
                7 Modulli Qumdon
              </span>
            </h1>
            <p className="text-xs text-muted-foreground">
              Linux Terminal, Git, SQL, HTML/CSS, JS, REST API va Python laboratoriyalari
            </p>
          </div>
        </div>

        <button
          onClick={handleAskLabMentor}
          className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition flex items-center gap-2 shadow-sm"
        >
          <Brain className="w-4 h-4" />
          <span>AI Lab Yordamchisi</span>
        </button>
      </div>

      {/* 7-Module Navigation Ribbon */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 select-none scrollbar-none">
        {[
          { id: 'linux', label: '1. Linux Terminal', icon: TerminalIcon },
          { id: 'git', label: '2. Git Playground', icon: GitBranch },
          { id: 'sql', label: '3. SQL Engine', icon: Database },
          { id: 'api-testing', label: '4. REST API Lab', icon: Globe },
          { id: 'html-css', label: '5. HTML/CSS Lab', icon: Code2 },
          { id: 'javascript', label: '6. JavaScript REPL', icon: Cpu },
          { id: 'python', label: '7. Python 3 Lab', icon: FileCode }
        ].map((mod) => (
          <button
            key={mod.id}
            onClick={() => setActiveModule(mod.id as LabModuleType)}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition ${
              activeModule === mod.id
                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                : 'bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40'
            }`}
          >
            <mod.icon className="w-3.5 h-3.5" />
            <span>{mod.label}</span>
          </button>
        ))}
      </div>

      {/* Active Module Panel */}
      <div className="rounded-2xl bg-card border border-border overflow-hidden shadow-sm">
        {/* MODULE 1: LINUX TERMINAL */}
        {activeModule === 'linux' && (
          <div className="flex flex-col h-[520px] bg-[#090d16] text-[#f1f5f9] font-mono text-xs">
            <div className="h-10 px-4 bg-[#111827] border-b border-[#1f2937] flex items-center justify-between select-none">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <span className="text-muted-foreground ml-2">bash — student@mytech-vm: {currentDir}</span>
              </div>
              <span className="text-[10px] text-muted-foreground">Virtual Sandbox</span>
            </div>

            {/* Terminal Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-2">
              {terminalHistory.map((line, idx) => (
                <div key={idx} className="leading-relaxed">
                  {line.command && <div className="text-emerald-400 font-bold">{line.command}</div>}
                  {line.output && (
                    <div className={line.type === 'error' ? 'text-rose-400' : 'text-slate-300'}>
                      {line.output}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Terminal Input Line */}
            <form onSubmit={handleTerminalSubmit} className="h-12 px-4 border-t border-[#1f2937] flex items-center gap-2 bg-[#0d1322]">
              <span className="text-emerald-400 font-bold">{currentDir}$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Buyruq kiriting (masalan: ls, pwd, cat notes.txt, help)..."
                className="flex-1 bg-transparent text-white focus:outline-none text-xs font-mono"
                autoFocus
              />
              <button type="submit" className="text-xs px-3 py-1 rounded bg-[#1f2937] text-slate-300 hover:text-white">
                Enter ↵
              </button>
            </form>
          </div>
        )}

        {/* MODULE 2: GIT PLAYGROUND */}
        {activeModule === 'git' && (
          <div className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-emerald-500" />
                  Git Repozitoriy Simulyatori
                </h2>
                <p className="text-xs text-muted-foreground">
                  Hozirgi filial: <code className="text-primary font-bold">{gitBranch}</code>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleGitNewBranch}
                  className="px-3 py-1.5 rounded-lg bg-muted text-xs font-semibold text-foreground border border-border hover:border-primary/50"
                >
                  + Yangi Filial (Branch)
                </button>
              </div>
            </div>

            {/* Commit Form */}
            <form onSubmit={handleGitCommit} className="p-4 rounded-xl bg-muted/30 border border-border flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Commit xabarini kiriting (masalan: feat: add user auth)..."
                value={gitCommitMsg}
                onChange={(e) => setGitCommitMsg(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-card border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shrink-0"
              >
                git commit -m 🌿
              </button>
            </form>

            {/* Commit History Timeline */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-muted-foreground uppercase font-mono">
                Commitlar Tarixi (Git Log)
              </h3>
              <div className="space-y-2">
                {gitCommits.map((c) => (
                  <div key={c.hash} className="p-3 rounded-xl bg-muted/40 border border-border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <div>
                        <div className="text-xs font-bold text-foreground">{c.msg}</div>
                        <div className="text-[10px] text-muted-foreground font-mono">
                          branch: {c.branch} • {c.time}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                      {c.hash}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODULE 3: SQL ENGINE */}
        {activeModule === 'sql' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-500" />
                SQL Query Engine & Jadval Tahlili
              </h2>
              <button
                onClick={handleExecuteSql}
                className="px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>So'rovni Bajarish (Run SQL)</span>
              </button>
            </div>

            {/* SQL Query Editor */}
            <div className="h-36 rounded-xl border border-border overflow-hidden">
              <MonacoCodeEditor
                value={sqlQuery}
                language="sql"
                height="100%"
                onChange={(val) => setSqlQuery(val)}
              />
            </div>

            {/* Result Table */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Natijalar jadvali ({sqlResult.rowCount} ta qator):</span>
                <span className="font-mono text-[10px]">{sqlResult.executionTimeMs} ms</span>
              </div>

              <div className="border border-border rounded-xl overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-muted/70 border-b border-border">
                      {sqlResult.columns.map((col, i) => (
                        <th key={i} className="p-2.5 font-bold font-mono text-muted-foreground">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sqlResult.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-border/60 hover:bg-muted/30">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="p-2.5 font-mono text-foreground">
                            {String(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* MODULE 4: REST API TESTING LAB */}
        {activeModule === 'api-testing' && (
          <div className="p-6 space-y-5">
            <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-500" />
              REST API Testing Lab (HTTP Client)
            </h2>

            {/* URL Input Bar */}
            <div className="flex gap-2">
              <select
                value={httpMethod}
                onChange={(e: any) => setHttpMethod(e.target.value)}
                className="px-3 py-2 rounded-xl bg-muted border border-border font-bold text-xs text-foreground cursor-pointer"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>

              <input
                type="text"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-muted border border-border font-mono text-xs text-foreground focus:outline-none"
              />

              <button
                onClick={handleSendApiRequest}
                className="px-5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Yuborish</span>
              </button>
            </div>

            {/* Request Body (For POST/PUT) */}
            {(httpMethod === 'POST' || httpMethod === 'PUT') && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground">JSON So'rov Tanasi (Body):</label>
                <textarea
                  value={apiRequestBody}
                  onChange={(e) => setApiRequestBody(e.target.value)}
                  className="w-full h-24 p-3 rounded-xl bg-muted/60 border border-border font-mono text-xs text-foreground focus:outline-none"
                />
              </div>
            )}

            {/* API Response Viewer */}
            <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-2">
                  Status: <span className="font-bold text-emerald-400">{apiResponse.statusText}</span>
                </span>
                <span className="text-muted-foreground">{apiResponse.timeMs} ms</span>
              </div>

              <pre className="p-3 rounded-lg bg-card border border-border text-[11px] font-mono text-slate-300 overflow-x-auto max-h-56">
                {JSON.stringify(apiResponse.data, null, 2)}
              </pre>
            </div>
          </div>
        )}

        {/* MODULE 5, 6, 7 (HTML/CSS, JS & Python Playground Links) */}
        {(activeModule === 'html-css' || activeModule === 'javascript' || activeModule === 'python') && (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
              <Code2 className="w-6 h-6" />
            </div>
            <div className="max-w-md mx-auto space-y-2">
              <h3 className="text-base font-bold text-foreground">
                {activeModule === 'html-css' ? 'HTML5 & CSS3 Jonli Laboratoriyasi' :
                 activeModule === 'javascript' ? 'JavaScript ES6+ REPL & V8 Qumdoni' :
                 'Python 3 Algoritmlar & Data Science Laboratoriyasi'}
              </h3>
              <p className="text-xs text-muted-foreground">
                Ushbu modul to'liq VS Code Studio va tezkor IDE integratsiyasiga ulangan.
              </p>
            </div>
            <a
              href="/project-lab"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs shadow-md"
            >
              <span>Loyiha Laboratoriyasini Ochish</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
