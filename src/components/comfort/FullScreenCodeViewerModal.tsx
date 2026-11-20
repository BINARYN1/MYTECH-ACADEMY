import React, { useState } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Maximize2, 
  ZoomIn, 
  ZoomOut, 
  Columns, 
  Rows, 
  Code 
} from 'lucide-react';

interface FullScreenCodeViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  code: string;
  language?: string;
  title?: string;
  lineExplorations?: { line: string; explanation: string }[];
}

export const FullScreenCodeViewerModal: React.FC<FullScreenCodeViewerModalProps> = ({
  isOpen,
  onClose,
  code,
  language = 'html',
  title = 'Kod Tafsilotlari',
  lineExplorations
}) => {
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState<number>(18);
  const [layoutMode, setLayoutMode] = useState<'sideBySide' | 'stacked'>('sideBySide');

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split('\n');

  return (
    <div className="fixed inset-0 z-[110] bg-background/95 backdrop-blur-md flex flex-col p-4 sm:p-6 text-foreground overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
            <Code className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground truncate">{title}</h3>
            <span className="text-xs font-mono text-muted-foreground uppercase">{language} • To'liq Ekran Kod Ko'rish</span>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center gap-2">
          {/* Font Size Adjusters */}
          <div className="flex items-center gap-1 bg-muted p-1 rounded-xl text-xs font-mono">
            <button
              onClick={() => setFontSize(prev => Math.max(14, prev - 2))}
              className="p-1.5 rounded-lg hover:bg-card transition-colors"
              title="Shriftni kichiklashtirish"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 font-bold">{fontSize}px</span>
            <button
              onClick={() => setFontSize(prev => Math.min(28, prev + 2))}
              className="p-1.5 rounded-lg hover:bg-card transition-colors"
              title="Shriftni kattalashtirish"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Layout Toggle */}
          {lineExplorations && lineExplorations.length > 0 && (
            <button
              onClick={() => setLayoutMode(prev => prev === 'sideBySide' ? 'stacked' : 'sideBySide')}
              className="p-2 rounded-xl border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground text-xs flex items-center gap-1.5 transition-colors"
              title="Ko'rinishni almashtirish"
            >
              {layoutMode === 'sideBySide' ? <Columns className="w-4 h-4 text-primary" /> : <Rows className="w-4 h-4 text-primary" />}
              <span className="hidden sm:inline font-mono">{layoutMode === 'sideBySide' ? 'Yonma-yon' : 'Ustma-ust'}</span>
            </button>
          )}

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 font-bold text-xs font-mono transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Nusxalandi!' : 'Kodni Nusxalash'}</span>
          </button>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="p-2 rounded-xl border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            title="Yopish (Escape)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={`flex-1 overflow-auto mt-4 gap-4 ${
        layoutMode === 'sideBySide' && lineExplorations && lineExplorations.length > 0
          ? 'grid grid-cols-1 lg:grid-cols-12'
          : 'flex flex-col'
      }`}>
        {/* Code Viewport with Line Numbers */}
        <div className={`rounded-2xl border border-border bg-black/90 p-4 sm:p-6 overflow-auto shadow-2xl ${
          layoutMode === 'sideBySide' && lineExplorations && lineExplorations.length > 0
            ? 'lg:col-span-7'
            : 'w-full'
        }`}>
          <div
            className="font-mono text-emerald-400 select-text"
            style={{ fontSize: `${fontSize}px`, lineHeight: 1.8 }}
          >
            {lines.map((lineText, idx) => (
              <div key={idx} className="flex hover:bg-white/5 px-2 rounded transition-colors group">
                <span className="w-10 shrink-0 text-muted-foreground/40 select-none text-right pr-4 font-mono group-hover:text-primary">
                  {idx + 1}
                </span>
                <span className="whitespace-pre flex-1 text-slate-100 font-medium">
                  {lineText}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Side-by-Side Explanations */}
        {lineExplorations && lineExplorations.length > 0 && (
          <div className={`rounded-2xl border border-border bg-card p-4 sm:p-6 overflow-auto space-y-3 ${
            layoutMode === 'sideBySide' ? 'lg:col-span-5' : 'w-full mt-4'
          }`}>
            <h4 className="text-sm font-bold font-mono text-primary uppercase tracking-wider pb-2 border-b border-border">
              Qatorma-Qator Izohlar:
            </h4>
            <div className="space-y-3">
              {lineExplorations.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-muted/40 border border-border space-y-1.5">
                  <pre className="font-mono text-xs font-bold text-primary overflow-x-auto">
                    {item.line}
                  </pre>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
