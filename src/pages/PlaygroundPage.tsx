import React, { useState } from 'react';
import { VSCodeStudio } from '../components/editor/VSCodeStudio';
import { WebPlayground } from '../components/playground/WebPlayground';
import { PythonPlayground } from '../components/playground/PythonPlayground';
import { Code, Terminal, Sparkles, Monitor } from 'lucide-react';
import { Button, Card, PageHeader } from '../components/ui';

export const PlaygroundPage: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'vscode' | 'web' | 'python'>('vscode');

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Mode Switcher */}
      <PageHeader
        badge="PROFESSIONAL DASTURLASH MUHITI (IDE)"
        badgeVariant="cyan"
        title="MYTECH Code Studio & Laboratoriya"
        description="Visual Studio Code formatidagi to'liq quvvatli muharrir: Monaco Editor, ko'p faylli arxitektura, jonli Live Preview, Python WASM va SQL tahlillari."
        actions={
          <div className="flex items-center p-1 bg-muted/60 rounded-lg border border-border overflow-x-auto text-xs font-mono">
            <button
              onClick={() => setActiveMode('vscode')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap font-medium ${
                activeMode === 'vscode'
                  ? 'bg-background text-foreground font-semibold shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>VS Code Studio</span>
            </button>

            <button
              onClick={() => setActiveMode('web')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap font-medium ${
                activeMode === 'web'
                  ? 'bg-background text-foreground font-semibold shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Code className="w-3.5 h-3.5 text-primary" />
              <span>Web Qumdon</span>
            </button>

            <button
              onClick={() => setActiveMode('python')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all whitespace-nowrap font-medium ${
                activeMode === 'python'
                  ? 'bg-background text-foreground font-semibold shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-success" />
              <span>Python 3 WASM</span>
            </button>
          </div>
        }
      />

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
