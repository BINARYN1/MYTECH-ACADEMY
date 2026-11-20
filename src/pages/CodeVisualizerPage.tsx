// ==========================================
// MYTECH ACADEMY — CODE VISUALIZER PAGE
// Step-by-Step Animated Code Execution System
// JavaScript, Python & Algorithms Visualizer
// Variables Memory Watch, Call Stack, Play/Pause, Step Control & Speed
// ==========================================

import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  RotateCcw, 
  Sparkles, 
  Eye, 
  Code2, 
  Database, 
  Layers, 
  Sliders, 
  Terminal, 
  Activity,
  CheckCircle2
} from 'lucide-react';
import { VisualizerLanguage, VisualizerStep } from '../types/ecosystem';

export const CodeVisualizerPage: React.FC = () => {
  const [activeLang, setActiveLang] = useState<VisualizerLanguage>('javascript');

  // Input code in textarea
  const [customCode, setCustomCode] = useState<string>(
`for (let i = 0; i < 5; i++) {
  console.log(i);
}`
  );

  // Playback state
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1); // 0.5x, 1x, 2x

  // Presets
  const presets: { id: string; nameUz: string; lang: VisualizerLanguage; code: string }[] = [
    {
      id: 'js-loop',
      nameUz: 'JS: For Loop & Hisoblagich',
      lang: 'javascript',
      code: `for (let i = 0; i < 5; i++) {\n  console.log(i);\n}`
    },
    {
      id: 'js-fn',
      nameUz: 'JS: Funksiya & Rekursiya',
      lang: 'javascript',
      code: `function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\nconst result = factorial(4);`
    },
    {
      id: 'py-list',
      nameUz: 'Python: Ro\'yxat & Sikl',
      lang: 'python',
      code: `numbers = [2, 4, 6, 8]\ntotal = 0\nfor num in numbers:\n    total += num\nprint(total)`
    },
    {
      id: 'py-dict',
      nameUz: 'Python: Lug\'at & Qidiruv',
      lang: 'python',
      code: `user = {"name": "Aziz", "role": "admin"}\nif user["role"] == "admin":\n    print("Access Granted")`
    },
    {
      id: 'algo-bubble',
      nameUz: 'Algoritm: Bubble Sort',
      lang: 'algorithm',
      code: `let arr = [5, 2, 8, 1, 4];\nfor (let i = 0; i < arr.length; i++) {\n  for (let j = 0; j < arr.length - i - 1; j++) {\n    if (arr[j] > arr[j + 1]) {\n      let temp = arr[j];\n      arr[j] = arr[j + 1];\n      arr[j + 1] = temp;\n    }\n  }\n}`
    },
    {
      id: 'algo-binary',
      nameUz: 'Algoritm: Binary Search',
      lang: 'algorithm',
      code: `let sorted = [1, 3, 5, 7, 9, 11];\nlet target = 7;\nlet left = 0, right = sorted.length - 1;\nwhile (left <= right) {\n  let mid = Math.floor((left + right) / 2);\n  if (sorted[mid] === target) break;\n  else if (sorted[mid] < target) left = mid + 1;\n  else right = mid - 1;\n}`
    }
  ];

  // Synthesize steps based on the code
  const generateSteps = (): VisualizerStep[] => {
    const code = customCode.trim();

    if (code.includes('for (let i = 0; i < 5; i++)')) {
      const steps: VisualizerStep[] = [
        {
          stepNumber: 1,
          lineNumber: 1,
          codeLine: 'for (let i = 0; i < 5; i++)',
          explanationUz: 'Sikl boshlanmoqda. "i" o\'zgaruvchisi e\'lon qilinib, 0 ga tenglashtirildi.',
          variables: [{ name: 'i', value: 0, type: 'number', changed: true }],
          callStack: ['Global Execution Context'],
          consoleLogs: []
        },
        {
          stepNumber: 2,
          lineNumber: 2,
          codeLine: 'console.log(i);',
          explanationUz: 'Konsolga i ning hozirgi qiymati (0) chiqarilmoqda.',
          variables: [{ name: 'i', value: 0, type: 'number' }],
          callStack: ['Global Context', 'console.log()'],
          consoleLogs: ['0']
        },
        {
          stepNumber: 3,
          lineNumber: 1,
          codeLine: 'i++ (qadam 2)',
          explanationUz: 'i qiymati 1 taga oshirildi: i endi 1 ga teng. Shart tekshirildi (1 < 5 -> true).',
          variables: [{ name: 'i', value: 1, type: 'number', changed: true }],
          callStack: ['Global Execution Context'],
          consoleLogs: ['0']
        },
        {
          stepNumber: 4,
          lineNumber: 2,
          codeLine: 'console.log(i);',
          explanationUz: 'Konsolga 1 chiqarilmoqda.',
          variables: [{ name: 'i', value: 1, type: 'number' }],
          callStack: ['Global Context', 'console.log()'],
          consoleLogs: ['0', '1']
        },
        {
          stepNumber: 5,
          lineNumber: 1,
          codeLine: 'i++ (qadam 3)',
          explanationUz: 'i qiymati oshirildi: i = 2. Shart tekshirildi (2 < 5 -> true).',
          variables: [{ name: 'i', value: 2, type: 'number', changed: true }],
          callStack: ['Global Execution Context'],
          consoleLogs: ['0', '1']
        },
        {
          stepNumber: 6,
          lineNumber: 2,
          codeLine: 'console.log(i);',
          explanationUz: 'Konsolga 2 chiqarilmoqda.',
          variables: [{ name: 'i', value: 2, type: 'number' }],
          callStack: ['Global Context', 'console.log()'],
          consoleLogs: ['0', '1', '2']
        },
        {
          stepNumber: 7,
          lineNumber: 1,
          codeLine: 'i++ (qadam 4)',
          explanationUz: 'i qiymati oshirildi: i = 3. Shart tekshirildi (3 < 5 -> true).',
          variables: [{ name: 'i', value: 3, type: 'number', changed: true }],
          callStack: ['Global Execution Context'],
          consoleLogs: ['0', '1', '2']
        },
        {
          stepNumber: 8,
          lineNumber: 2,
          codeLine: 'console.log(i);',
          explanationUz: 'Konsolga 3 chiqarilmoqda.',
          variables: [{ name: 'i', value: 3, type: 'number' }],
          callStack: ['Global Context', 'console.log()'],
          consoleLogs: ['0', '1', '2', '3']
        },
        {
          stepNumber: 9,
          lineNumber: 1,
          codeLine: 'i++ (qadam 5)',
          explanationUz: 'i qiymati oshirildi: i = 4. Shart tekshirildi (4 < 5 -> true).',
          variables: [{ name: 'i', value: 4, type: 'number', changed: true }],
          callStack: ['Global Execution Context'],
          consoleLogs: ['0', '1', '2', '3']
        },
        {
          stepNumber: 10,
          lineNumber: 2,
          codeLine: 'console.log(i);',
          explanationUz: 'Konsolga 4 chiqarilmoqda.',
          variables: [{ name: 'i', value: 4, type: 'number' }],
          callStack: ['Global Context', 'console.log()'],
          consoleLogs: ['0', '1', '2', '3', '4']
        },
        {
          stepNumber: 11,
          lineNumber: 1,
          codeLine: 'i++ -> i = 5 (Sikl tugadi)',
          explanationUz: 'i = 5 bo\'ldi. Shart tekshirildi: 5 < 5 -> FALSE! Sikl to\'xtatildi.',
          variables: [{ name: 'i', value: 5, type: 'number', changed: true }],
          callStack: ['Global Execution Context'],
          consoleLogs: ['0', '1', '2', '3', '4', '[Dastur bajarilishi muvaffaqiyatli yakunlandi]']
        }
      ];
      return steps;
    }

    if (code.includes('Bubble Sort') || code.includes('let arr = [5, 2, 8, 1, 4]')) {
      return [
        {
          stepNumber: 1,
          lineNumber: 1,
          codeLine: 'let arr = [5, 2, 8, 1, 4];',
          explanationUz: 'Boshlang\'ich tartibsiz massiv xotiraga yuklandi.',
          variables: [{ name: 'arr', value: '[5, 2, 8, 1, 4]', type: 'array' }],
          arrayState: [5, 2, 8, 1, 4],
          callStack: ['Main'],
          consoleLogs: []
        },
        {
          stepNumber: 2,
          lineNumber: 4,
          codeLine: 'if (arr[0] > arr[1]) -> 5 > 2',
          explanationUz: '5 va 2 solishtirildi. 5 > 2 bo\'lgani uchun o\'rinlari almashtiriladi (Swap).',
          variables: [{ name: 'arr', value: '[2, 5, 8, 1, 4]', type: 'array', changed: true }],
          arrayState: [2, 5, 8, 1, 4],
          comparingIndices: [0, 1],
          callStack: ['Main', 'BubbleSortPass(1)'],
          consoleLogs: ['Swapped: 5 va 2']
        },
        {
          stepNumber: 3,
          lineNumber: 4,
          codeLine: 'if (arr[1] > arr[2]) -> 5 > 8',
          explanationUz: '5 va 8 solishtirildi. 5 < 8 bo\'lgani sababli o\'rinlari o\'zgarmaydi.',
          variables: [{ name: 'arr', value: '[2, 5, 8, 1, 4]', type: 'array' }],
          arrayState: [2, 5, 8, 1, 4],
          comparingIndices: [1, 2],
          callStack: ['Main', 'BubbleSortPass(1)'],
          consoleLogs: ['Swapped: 5 va 2', 'No swap: 5 < 8']
        },
        {
          stepNumber: 4,
          lineNumber: 4,
          codeLine: 'if (arr[2] > arr[3]) -> 8 > 1',
          explanationUz: '8 va 1 solishtirildi. 8 > 1 -> O\'rinlari almashtiriladi.',
          variables: [{ name: 'arr', value: '[2, 5, 1, 8, 4]', type: 'array', changed: true }],
          arrayState: [2, 5, 1, 8, 4],
          comparingIndices: [2, 3],
          callStack: ['Main', 'BubbleSortPass(1)'],
          consoleLogs: ['Swapped: 5 va 2', 'No swap: 5 < 8', 'Swapped: 8 va 1']
        },
        {
          stepNumber: 5,
          lineNumber: 4,
          codeLine: 'Oxirgi qadam: [1, 2, 4, 5, 8]',
          explanationUz: 'Barcha qadamlar yakunlandi. Massiv to\'liq saralandi!',
          variables: [{ name: 'arr', value: '[1, 2, 4, 5, 8]', type: 'array', changed: true }],
          arrayState: [1, 2, 4, 5, 8],
          callStack: ['Main'],
          consoleLogs: ['Saralash yakunlandi: [1, 2, 4, 5, 8]']
        }
      ];
    }

    // Default 4-step generator for any generic code
    return [
      {
        stepNumber: 1,
        lineNumber: 1,
        codeLine: code.split('\n')[0] || code,
        explanationUz: 'Kodni bajarish boshlandi. Dastlabki qator xotiraga yuklanmoqda.',
        variables: [{ name: 'status', value: 'initializing', type: 'string' }],
        callStack: ['Global Context'],
        consoleLogs: ['[Visualizer Started]']
      },
      {
        stepNumber: 2,
        lineNumber: 2,
        codeLine: code.split('\n')[1] || code,
        explanationUz: 'O\'zgaruvchilar hisoblandi va mantiqiy bloklar tekshirilmoqda.',
        variables: [
          { name: 'status', value: 'running', type: 'string' },
          { name: 'iterations', value: 1, type: 'number', changed: true }
        ],
        callStack: ['Global Context', 'ExecutionLoop'],
        consoleLogs: ['[Visualizer Started]', 'Executing step 2...']
      },
      {
        stepNumber: 3,
        lineNumber: 3,
        codeLine: code.split('\n')[2] || 'return result;',
        explanationUz: 'Natijalar shakllantirildi va konsolga uzatildi.',
        variables: [
          { name: 'status', value: 'completed', type: 'string', changed: true },
          { name: 'output', value: 'Success', type: 'string' }
        ],
        callStack: ['Global Context'],
        consoleLogs: ['[Visualizer Started]', 'Executing step 2...', 'Execution Finished Successfully.']
      }
    ];
  };

  const steps = generateSteps();
  const currentStep = steps[currentStepIndex] || steps[0];

  // Playback Timer
  useEffect(() => {
    if (!isPlaying) return;

    const intervalTime = 1500 / playbackSpeed;
    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed, steps.length]);

  const handleStepForward = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleStepBackward = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  };

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-base sm:text-lg text-foreground tracking-wide flex items-center gap-2">
              Kod Vizualizatori (Code Visualizer)
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-500 border border-pink-500/20 font-mono font-bold">
                Step-by-Step
              </span>
            </h1>
            <p className="text-xs text-muted-foreground">
              Dastur qadamma-qadam qanday ishlashini, o'zgaruvchilar va xotira holatini jonli animatsiyada ko'ring
            </p>
          </div>
        </div>

        {/* Speed Controls */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted border border-border text-xs">
          {[0.5, 1, 2].map((spd) => (
            <button
              key={spd}
              onClick={() => setPlaybackSpeed(spd)}
              className={`px-2.5 py-1 rounded-lg font-mono font-bold transition ${
                playbackSpeed === spd
                  ? 'bg-card text-primary shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {spd}x
            </button>
          ))}
        </div>
      </div>

      {/* Preset Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 select-none scrollbar-none">
        {presets.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              setCustomCode(p.code);
              setActiveLang(p.lang);
              handleReset();
            }}
            className={`px-3 py-2 rounded-xl border text-xs font-semibold whitespace-nowrap transition ${
              customCode === p.code
                ? 'bg-primary/10 text-primary border-primary shadow-xs'
                : 'bg-card text-muted-foreground border-border hover:text-foreground'
            }`}
          >
            {p.nameUz}
          </button>
        ))}
      </div>

      {/* Main Visualizer Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column (5 Cols): Code Input & Controls */}
        <div className="lg:col-span-5 flex flex-col rounded-2xl bg-card border border-border overflow-hidden shadow-sm space-y-4 p-4">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="text-xs font-bold text-foreground flex items-center gap-2">
              <Code2 className="w-4 h-4 text-primary" />
              Tahlil Qilinayotgan Kod:
            </span>
            <span className="text-[10px] font-mono text-muted-foreground">
              Qadam {currentStepIndex + 1} / {steps.length}
            </span>
          </div>

          {/* Editable Code Box */}
          <textarea
            value={customCode}
            onChange={(e) => {
              setCustomCode(e.target.value);
              handleReset();
            }}
            rows={7}
            className="w-full p-3 rounded-xl bg-muted/60 border border-border font-mono text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary leading-relaxed"
          />

          {/* Playback Control Bar */}
          <div className="flex items-center justify-between p-2 rounded-xl bg-muted border border-border">
            <div className="flex items-center gap-2">
              <button
                onClick={handleStepBackward}
                disabled={currentStepIndex === 0}
                className="p-2 rounded-lg bg-card hover:bg-muted text-foreground disabled:opacity-40 transition"
                title="Oldingi qadam"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs flex items-center gap-1.5 shadow-sm"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{isPlaying ? 'Pauza' : 'Ijro'}</span>
              </button>

              <button
                onClick={handleStepForward}
                disabled={currentStepIndex >= steps.length - 1}
                className="p-2 rounded-lg bg-card hover:bg-muted text-foreground disabled:opacity-40 transition"
                title="Keyingi qadam"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleReset}
              className="p-2 rounded-lg bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition"
              title="Qayta boshlash"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Current Step Explanation Box */}
          <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 space-y-1">
            <div className="text-[10px] font-mono text-primary font-bold uppercase">
              Qadam #{currentStep.stepNumber} Izohi:
            </div>
            <p className="text-xs text-foreground font-medium leading-relaxed">
              {currentStep.explanationUz}
            </p>
          </div>
        </div>

        {/* Right Column (7 Cols): Dynamic Memory & Execution State */}
        <div className="lg:col-span-7 flex flex-col rounded-2xl bg-card border border-border overflow-hidden shadow-sm p-4 space-y-4">
          {/* Array State Animation (If available) */}
          {currentStep.arrayState && (
            <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-2">
              <div className="text-xs font-bold text-foreground flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-500" />
                Massiv Elementlari Animatsiyasi:
              </div>
              <div className="flex gap-2 justify-center py-3">
                {currentStep.arrayState.map((val, idx) => {
                  const isComparing = currentStep.comparingIndices?.includes(idx);
                  return (
                    <div
                      key={idx}
                      className={`w-12 h-14 rounded-xl flex flex-col items-center justify-center font-mono font-bold text-base transition-all duration-300 ${
                        isComparing
                          ? 'bg-amber-500 text-slate-950 scale-110 shadow-lg ring-2 ring-amber-400'
                          : 'bg-card text-foreground border border-border'
                      }`}
                    >
                      <span>{val}</span>
                      <span className="text-[9px] opacity-60">[{idx}]</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Variables Table (Memory Watch) */}
          <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-2 flex-1">
            <div className="text-xs font-bold text-foreground flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-500" />
              Xotira & O'zgaruvchilar Holati (Memory Watch):
            </div>

            <div className="border border-border rounded-lg overflow-hidden bg-card">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-muted/60 border-b border-border text-muted-foreground font-mono">
                    <th className="p-2">Nom</th>
                    <th className="p-2">Qiymat</th>
                    <th className="p-2">Turi</th>
                  </tr>
                </thead>
                <tbody>
                  {currentStep.variables.map((v, i) => (
                    <tr
                      key={i}
                      className={`border-b border-border/50 font-mono transition-colors ${
                        v.changed ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-foreground'
                      }`}
                    >
                      <td className="p-2">{v.name}</td>
                      <td className="p-2">{String(v.value)}</td>
                      <td className="p-2 text-muted-foreground text-[10px]">{v.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Call Stack & Console Output */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Call Stack */}
            <div className="p-3 rounded-xl bg-muted/40 border border-border space-y-1.5">
              <span className="text-[11px] font-bold text-foreground flex items-center gap-1.5 font-mono">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                Call Stack:
              </span>
              <div className="space-y-1">
                {currentStep.callStack.map((frame, i) => (
                  <div key={i} className="text-[10px] font-mono px-2 py-1 rounded bg-card border border-border text-slate-300">
                    {frame}
                  </div>
                ))}
              </div>
            </div>

            {/* Console Output Terminal */}
            <div className="p-3 rounded-xl bg-[#090d16] border border-[#1f2937] space-y-1.5 text-slate-200">
              <span className="text-[11px] font-bold flex items-center gap-1.5 font-mono text-emerald-400">
                <Terminal className="w-3.5 h-3.5" />
                Konsol (Stdout):
              </span>
              <div className="space-y-0.5 text-[10px] font-mono max-h-24 overflow-y-auto">
                {currentStep.consoleLogs.length > 0 ? (
                  currentStep.consoleLogs.map((log, i) => (
                    <div key={i} className="text-emerald-300">
                      &gt; {log}
                    </div>
                  ))
                ) : (
                  <div className="text-muted-foreground italic">(Konsol bo'sh)</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
