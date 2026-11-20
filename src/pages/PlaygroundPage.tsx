import React, { useState } from 'react';
import { VSCodeStudio } from '../components/editor/VSCodeStudio';
import { WebPlayground } from '../components/playground/WebPlayground';
import { PythonPlayground } from '../components/playground/PythonPlayground';
import { Code, Terminal, Sparkles, BookOpen, Layers, Monitor } from 'lucide-react';

export const PlaygroundPage: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'vscode' | 'web' | 'python'>('vscode');

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Mode Switcher */}
      <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-primary text-xs font-mono font-semibold">
            <Monitor className="w-4 h-4" />
            <span>PROFESSIONAL DASTURLASH MUHITI (IDE)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            MYTECH Code Studio & Laboratoriya
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Visual Studio Code formatidagi to'liq quvvatli muharrir: Monaco Editor, ko'p faylli arxitektura, jonli Live Preview, Python WASM va SQL tahlillari.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center p-1 bg-muted rounded-2xl border border-border overflow-x-auto">
          <button
            onClick={() => setActiveMode('vscode')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
              activeMode === 'vscode'
                ? 'bg-card text-foreground font-bold border border-border shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>VS Code Studio (Full IDE)</span>
          </button>

          <button
            onClick={() => setActiveMode('web')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
              activeMode === 'web'
                ? 'bg-card text-foreground font-bold border border-border shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Code className="w-3.5 h-3.5 text-primary" />
            <span>Tezkor Web Qumdon</span>
          </button>

          <button
            onClick={() => setActiveMode('python')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
              activeMode === 'python'
                ? 'bg-card text-foreground font-bold border border-border shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-emerald-500" />
            <span>Tezkor Python 3</span>
          </button>
        </div>
      </div>

      {/* Main Studio View */}
      <div>
        {activeMode === 'vscode' && (
          <VSCodeStudio title="MYTECH Visual Studio Code" />
        )}

        {activeMode === 'web' && (
          <WebPlayground title="MYTECH Web Laboratoriyasi (HTML5/CSS3/ES6+)" />
        )}

        {activeMode === 'python' && (
          <PythonPlayground title="MYTECH Python Laboratoriyasi (Algoritmlar va Data)" />
        )}
      </div>
    </div>
  );
};
