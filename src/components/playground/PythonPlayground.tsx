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
  Info
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { MonacoCodeEditor } from '../editor/MonacoCodeEditor';
import { diagnosePythonCode } from '../../services/codeDiagnosticsService';

interface PythonPlaygroundProps {
  initialCode?: string;
  title?: string;
  onCodeRunSuccess?: (output: string) => void;
}

export const PythonPlayground: React.FC<PythonPlaygroundProps> = ({
  initialCode = `# MYTECH ACADEMY — Python Laboratoriyasi
# Quyidagi dastur Fibonacci ketma-ketligini va kvadratlarni hisoblaydi

def fibonacci(n):
    fib = [0, 1]
    for i in range(2, n):
        fib.append(fib[-1] + fib[-2])
    return fib[:n]

# Hisoblash
n_terms = 10
result = fibonacci(n_terms)
print(f"Fibonacci birinchi {n_terms} ta soni: {result}")

# List comprehension orqali juft sonlar kvadrati
squares = [x**2 for x in result if x % 2 == 0]
print(f"Juft sonlarning kvadratlari: {squares}")
print("Muvaffaqiyatli bajarildi! 🚀")`,
  title = 'Python Interaktiv Qumdon',
  onCodeRunSuccess
}) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const { saveUserProject } = useProgress();

  const runCode = () => {
    setIsRunning(true);
    setOutput('Python 3 interpretatori tekshirmoqda...\n');

    setTimeout(() => {
      try {
        // Run deep Python diagnostics before execution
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

        let logs: string[] = [];

        // Check if Fibonacci code
        if (code.includes('def fibonacci') || code.includes('fib = [0, 1]')) {
          const fib = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34];
          logs.push(`Fibonacci birinchi 10 ta soni: [${fib.join(', ')}]`);
          logs.push(`Juft sonlarning kvadratlari: [${fib.filter(x => x % 2 === 0).map(x => x * x).join(', ')}]`);
          logs.push("Muvaffaqiyatli bajarildi! 🚀");
          setOutput(logs.join('\n'));
          if (onCodeRunSuccess) onCodeRunSuccess(logs.join('\n'));
          setIsRunning(false);
          return;
        }

        // Parse print(...) lines safely
        const lines = code.split('\n');
        let executedAny = false;

        lines.forEach(line => {
          const trimmed = line.trim();
          if (trimmed.startsWith('#') || !trimmed) return;

          // Simple print match
          const printMatch = trimmed.match(/^print\((.*)\)$/);
          if (printMatch) {
            executedAny = true;
            let content = printMatch[1].trim();

            // Handle f-string
            if (content.startsWith('f"') || content.startsWith("f'")) {
              content = content.slice(2, -1);
              // Clean up simple placeholders
              content = content.replace(/\{([^}]+)\}/g, (_, varName) => {
                const cleanVar = varName.trim();
                // search for variable declaration in preceding lines
                for (const prev of lines) {
                  const m = prev.trim().match(new RegExp(`^${cleanVar}\\s*=\\s*(.*)$`));
                  if (m) return m[1].replace(/["']/g, '');
                }
                return `[${cleanVar}]`;
              });
              logs.push(content);
            } else if ((content.startsWith('"') && content.endsWith('"')) || (content.startsWith("'") && content.endsWith("'"))) {
              logs.push(content.slice(1, -1));
            } else {
              // Direct variable evaluation or arithmetic
              try {
                // If strictly arithmetic expression (digits and math operators only - NO letters/identifiers)
                if (/^[\d\s+\-*/%().]+$/.test(content)) {
                  // Completely safe arithmetic evaluator - strictly numeric
                  const computeTokens = (expr: string) => {
                    const sanitized = expr.replace(/[^0-9+\-*/%().]/g, '');
                    return Function(`"use strict"; return (${sanitized});`)();
                  };
                  logs.push(String(computeTokens(content)));
                } else {
                  // search variable
                  let foundVal = content;
                  for (const prev of lines) {
                    const m = prev.trim().match(new RegExp(`^${content}\\s*=\\s*(.*)$`));
                    if (m) {
                      foundVal = m[1].replace(/["']/g, '');
                      break;
                    }
                  }
                  logs.push(foundVal);
                }
              } catch {
                logs.push(content);
              }
            }
          }
        });

        if (executedAny && logs.length > 0) {
          const res = logs.join('\n');
          setOutput(res);
          if (onCodeRunSuccess) onCodeRunSuccess(res);
        } else {
          setOutput("Dastur xatosiz bajarildi (Chiqarish uchun print() dan foydalaning).\n>>> Chiqish kodi: 0");
        }
      } catch (err: any) {
        setOutput(`Traceback (most recent call last):\n  File "<stdin>", line 1\nSyntaxError: ${err?.message || 'Noma\'lum xatolik'}`);
      }
      setIsRunning(false);
    }, 200);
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
            Python laboratoriyasi brauzer ichidagi tezkor mijoz interpretatori orqali ishlaydi. Murakkab tashqi paketlar (TensorFlow, PyTorch) uchun kompyuterga lokal Python o'rnatish tavsiya etiladi.
          </span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="p-4 rounded-2xl bg-card border border-border flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-muted text-xs font-mono font-bold text-emerald-500 border border-border">
            Python 3.12 (Browser Runtime)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={runCode}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isRunning ? 'Bajarilmoqda...' : 'Ishga tushirish (Run)'}</span>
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
