import React, { useState, useEffect } from 'react';
import { 
  Play, 
  RotateCcw, 
  Trash2,
  BookmarkPlus, 
  CheckCircle2, 
  Terminal, 
  Copy, 
  Check,
  AlertCircle,
  HelpCircle,
  Sparkles,
  Zap,
  Info,
  Loader2
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { MonacoCodeEditor } from '../editor/MonacoCodeEditor';
import { diagnosePythonCode } from '../../services/codeDiagnosticsService';
import { pyodideRunner, PyodideStatus } from '../../services/pyodideRunner';

interface PythonPlaygroundProps {
  initialCode?: string;
  title?: string;
  onCodeRunSuccess?: (output: string) => void;
}

export const PythonPlayground: React.FC<PythonPlaygroundProps> = ({
  initialCode = `# MYTECH ACADEMY — Python 3.12 Haqiqiy Laboratoriyasi
# Ushbu kod brauzer ichidagi haqiqiy CPython WebAssembly (Pyodide) muhitida bajariladi.

def fibonacci(n):
    fib = [0, 1]
    for i in range(2, n):
        fib.append(fib[-1] + fib[-2])
    return fib[:n]

# 1. Funksiya hisoblash
n_terms = 10
result = fibonacci(n_terms)
print(f"Fibonacci birinchi {n_terms} ta soni: {result}")

# 2. List comprehension orqali juft sonlar kvadrati
squares = [x**2 for x in result if x % 2 == 0]
print(f"Juft sonlarning kvadratlari: {squares}")

# 3. Lug'at (dict) va tahlil
stats = {"jami_sonlar": len(result), "eng_kattasi": max(result)}
print(f"Tahlil statistikasi: {stats}")
print("CPython WebAssembly da muvaffaqiyatli bajarildi! 🚀")`,
  title = 'Python Interaktiv Qumdon',
  onCodeRunSuccess
}) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [pyStatus, setPyStatus] = useState<PyodideStatus>(pyodideRunner.getStatus());
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const { saveUserProject } = useProgress();

  useEffect(() => {
    const unsub = pyodideRunner.onStatusChange((status) => {
      setPyStatus(status);
    });
    return unsub;
  }, []);

  const runCode = async () => {
    setIsRunning(true);
    setOutput('Python 3.12 WebAssembly tekshirmoqda va bajarmoqda...\n');

    // 1. Run static diagnostics first
    const pyErrors = diagnosePythonCode(code);
    if (pyErrors.length > 0) {
      const top = pyErrors[0];
      const trace = [
        'Traceback (most recent call last):',
        `  File "main.py", line ${top.location.line}, in <module>`,
        `    ${top.problematicCode}`,
        `${top.category.replace(/\\s+/g, '')}: ${top.title}`,
        '',
        `🔍 Nima xato: ${top.whatIsWrong}`,
        `🛠️ Qanday tuzatish kerak: ${top.howToFix}`,
        `💡 Misol: ${top.educationalExample.right}`
      ].join('\n');
      setOutput(trace);
      setIsRunning(false);
      return;
    }

    // 2. Real Python Execution via Pyodide WebAssembly
    try {
      const execResult = await pyodideRunner.executeCode(code, 12000);

      let terminalDisplay = '';
      if (execResult.stdout) {
        terminalDisplay += execResult.stdout;
      }

      if (execResult.hasError) {
        if (terminalDisplay) terminalDisplay += '\n\n';
        terminalDisplay += `❌ XATOLIK:\n${execResult.stderr}`;
      } else {
        if (!terminalDisplay) {
          terminalDisplay = '>>> Dastur muvaffaqiyatli bajarildi (Chiqarish uchun print() dan foydalaning).\n>>> Chiqish kodi: 0';
        } else {
          terminalDisplay += `\n\n[CPython 3.12: Bajarildi (${execResult.executionTimeMs} ms)]`;
        }
        if (onCodeRunSuccess) {
          onCodeRunSuccess(terminalDisplay);
        }
      }

      setOutput(terminalDisplay);
    } catch (err: any) {
      setOutput(`Traceback (most recent call last):\n  File "main.py", line 1\nRuntimeError: ${err?.message || 'Noma\'lum xatolik yuz berdi'}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setCode('');
    setOutput('');
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput('');
  };

  const handleSave = () => {
    saveUserProject({
      title,
      trackId: 'ai-ml',
      language: 'python',
      code: code,
      description: 'Python qumdonida yozilgan algoritm'
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Top Notice */}
      <div className="p-3.5 rounded-2xl bg-muted/40 border border-border text-xs text-muted-foreground flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-cyan-500 shrink-0" />
          <span>
            Python laboratoriyasi brauzer ichidagi to'liq <strong>CPython WebAssembly (Pyodide)</strong> interpretatori orqali ishlaydi. Sikllar, rekursiya, ob'ektlar, lug'at va ro'yxatlar haqiqiy Python 3.12 standartida bajariladi.
          </span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="p-4 rounded-2xl bg-card border border-border flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-muted text-xs font-mono font-bold border border-border">
            {pyStatus === 'loading' ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-500" />
                <span className="text-amber-400">Python 3.12 (Yuklanmoqda...)</span>
              </>
            ) : pyStatus === 'ready' ? (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-400">Python 3.12 (Pyodide Wasm Active)</span>
              </>
            ) : pyStatus === 'error' ? (
              <>
                <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                <span className="text-rose-400">Python 3.12 (Oflayn)</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                <span className="text-cyan-400">Python 3.12 (Wasm Ready)</span>
              </>
            )}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={runCode}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 active:scale-95 transition-all disabled:opacity-50"
          >
            {isRunning ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin fill-current" />
                <span>Bajarilmoqda...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Ishga tushirish (Run)</span>
              </>
            )}
          </button>

          <button
            onClick={handleCopy}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition-colors"
            title="Kodni nusxalash"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            onClick={handleClear}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-rose-500 border border-border transition-colors"
            title="Kodni tozalash"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          <button
            onClick={handleReset}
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

      {/* Editor and Terminal Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Python Editor */}
        <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl flex flex-col h-[480px]">
          <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
            <span className="text-emerald-400 font-bold">PYTHON KOD MUHARRIRI</span>
            <span className="text-[11px] text-slate-400">main.py</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <MonacoCodeEditor
              value={code}
              onChange={setCode}
              language="python"
              height="100%"
              onSave={runCode}
            />
          </div>
        </div>

        {/* Python Stdout Terminal */}
        <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl flex flex-col h-[480px]">
          <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-400 font-bold flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              <span>TERMINAL CHIQISHI (STDOUT)</span>
            </span>
            <button
              onClick={() => setOutput('')}
              className="text-slate-500 hover:text-slate-300 text-[10px]"
            >
              Tozalash
            </button>
          </div>
          <div className="p-4 flex-1 overflow-y-auto font-mono text-xs text-emerald-400 whitespace-pre-wrap leading-relaxed">
            {output || (
              <span className="text-slate-600 italic">
                Natijani ko'rish uchun "Ishga tushirish (Run)" tugmasini bosing...
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
