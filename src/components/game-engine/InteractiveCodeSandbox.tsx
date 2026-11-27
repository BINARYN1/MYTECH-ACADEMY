// ==========================================
// MYTECH ACADEMY — INTERACTIVE CODE SANDBOX
// Safe Real-time Sandboxed HTML/CSS Runner with Line Numbers
// ==========================================

import React, { useState, useEffect, useRef } from 'react';
import { 
  Code2, 
  Play, 
  RotateCcw, 
  Copy, 
  Check, 
  Eye, 
  ExternalLink,
  Terminal,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { Button, Badge } from '../ui';

interface InteractiveCodeSandboxProps {
  initialCode: string;
  onChange?: (newCode: string) => void;
  readOnly?: boolean;
  title?: string;
  language?: 'html' | 'css' | 'javascript';
  height?: string;
  onRun?: (code: string) => void;
  showPreview?: boolean;
}

export const InteractiveCodeSandbox: React.FC<InteractiveCodeSandboxProps> = ({
  initialCode,
  onChange,
  readOnly = false,
  title = 'Kod Tahrirlovchi',
  language = 'html',
  height = '340px',
  onRun,
  showPreview = true
}) => {
  const [code, setCode] = useState<string>(initialCode);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCode(initialCode);
  }, [initialCode]);

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setCode(val);
    if (onChange) {
      onChange(val);
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    if (onChange) {
      onChange(initialCode);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (_) {}
  };

  const handleRun = () => {
    if (onRun) {
      onRun(code);
    }
  };

  // Support Tab key in textarea
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const val = target.value;
      const newVal = val.substring(0, start) + '  ' + val.substring(end);
      setCode(newVal);
      if (onChange) onChange(newVal);
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      }, 0);
    }
  };

  const lineCount = code.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 8) }, (_, i) => i + 1);

  // Generate safe sandbox document with basic default styling
  const generatePreviewDoc = () => {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body {
      margin: 0;
      padding: 16px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      background-color: #0E1420;
      color: #F3F6FC;
      line-height: 1.5;
    }
    h1, h2, h3, h4, h5, h6 {
      color: #8AB4FF;
      margin-top: 0;
      font-weight: 700;
    }
    h1 { font-size: 1.6rem; margin-bottom: 0.5rem; }
    h2 { font-size: 1.35rem; margin-bottom: 0.45rem; }
    h3 { font-size: 1.15rem; margin-bottom: 0.4rem; }
    p {
      color: #9AA8BD;
      font-size: 0.95rem;
      margin-bottom: 0.75rem;
    }
    .terminal-box {
      background: #111A29;
      border: 1px solid #253148;
      border-radius: 8px;
      padding: 14px;
      margin-top: 12px;
      font-family: monospace;
    }
    ul, ol {
      padding-left: 20px;
      color: #9AA8BD;
    }
    li {
      margin-bottom: 4px;
    }
    code {
      background: #151E2C;
      color: #C7F36B;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: monospace;
      font-size: 0.9em;
    }
  </style>
</head>
<body>
  ${code}
</body>
</html>`;
  };

  return (
    <div className={`rounded-xl border border-[#253148] bg-[#080B12] overflow-hidden flex flex-col ${isFullscreen ? 'fixed inset-4 z-50 shadow-2xl' : ''}`}>
      {/* Sandbox Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0E1420] border-b border-[#253148]">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-mono font-bold text-[#F3F6FC] ml-1 flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5 text-[#8AB4FF]" />
            {title}
          </span>
          <Badge variant="outline" size="sm" className="hidden sm:inline-flex">
            {language.toUpperCase()}
          </Badge>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Mobile view toggle */}
          {showPreview && (
            <div className="flex lg:hidden rounded-lg bg-[#111A29] border border-[#253148] p-0.5">
              <button
                type="button"
                onClick={() => setActiveTab('editor')}
                className={`px-2 py-1 text-[11px] font-mono rounded ${activeTab === 'editor' ? 'bg-[#8AB4FF] text-[#080B12] font-bold' : 'text-[#9AA8BD]'}`}
              >
                Kod
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-2 py-1 text-[11px] font-mono rounded ${activeTab === 'preview' ? 'bg-[#8AB4FF] text-[#080B12] font-bold' : 'text-[#9AA8BD]'}`}
              >
                Natija
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="p-1.5 rounded-lg border border-[#253148] bg-[#111A29] text-[#9AA8BD] hover:text-[#F3F6FC] transition-colors"
            title="Kodni nusxalash"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#C7F36B]" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {!readOnly && (
            <button
              type="button"
              onClick={handleReset}
              className="p-1.5 rounded-lg border border-[#253148] bg-[#111A29] text-[#9AA8BD] hover:text-[#F3F6FC] transition-colors"
              title="Kodni boshlang'ich holatga qaytarish"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg border border-[#253148] bg-[#111A29] text-[#9AA8BD] hover:text-[#F3F6FC] transition-colors hidden sm:block"
            title={isFullscreen ? "Kichraytirish" : "To'liq ekran"}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          {onRun && (
            <Button
              variant="primary"
              size="sm"
              onClick={handleRun}
              icon={<Play className="w-3.5 h-3.5 fill-current" />}
            >
              Tekshirish
            </Button>
          )}
        </div>
      </div>

      {/* Editor & Preview Workspace */}
      <div className={`grid ${showPreview ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'} divide-y lg:divide-y-0 lg:divide-x divide-[#253148]`} style={{ minHeight: height }}>
        {/* Code Editor Panel */}
        <div className={`flex flex-col bg-[#080B12] ${showPreview && activeTab === 'preview' ? 'hidden lg:flex' : 'flex'}`}>
          <div className="flex flex-1 overflow-auto relative font-mono text-xs">
            {/* Line Numbers */}
            <div
              ref={lineNumbersRef}
              className="w-10 py-3 bg-[#0E1420]/60 border-r border-[#253148] select-none text-right pr-2 text-[#9AA8BD]/50 shrink-0 font-mono text-[11px] leading-5 overflow-hidden"
            >
              {lineNumbers.map((n) => (
                <div key={n} className="leading-5 h-5">{n}</div>
              ))}
            </div>

            {/* Editable Area */}
            <textarea
              ref={textareaRef}
              value={code}
              onChange={handleCodeChange}
              onKeyDown={handleKeyDown}
              onScroll={(e) => {
                if (lineNumbersRef.current) {
                  lineNumbersRef.current.scrollTop = e.currentTarget.scrollTop;
                }
              }}
              readOnly={readOnly}
              spellCheck={false}
              placeholder="HTML kodingizni shu yerga yozing..."
              className="flex-1 p-3 bg-transparent text-[#F3F6FC] font-mono text-xs leading-5 resize-none focus:outline-none focus:ring-0 border-none overflow-auto"
              style={{ minHeight: height }}
            />
          </div>

          {/* Editor Status Footer */}
          <div className="flex items-center justify-between px-3 py-1.5 bg-[#0E1420] border-t border-[#253148] text-[11px] font-mono text-[#9AA8BD]">
            <span>Qatorlar: {lineCount}</span>
            <span>Belgilar: {code.length}</span>
            <span className="text-[#8AB4FF]">UTF-8 • HTML5</span>
          </div>
        </div>

        {/* Live Sandboxed Preview Panel */}
        {showPreview && (
          <div className={`flex flex-col bg-[#0E1420] ${activeTab === 'editor' ? 'hidden lg:flex' : 'flex'}`}>
            <div className="flex items-center justify-between px-3 py-1.5 bg-[#111A29] border-b border-[#253148] text-xs font-mono text-[#9AA8BD]">
              <span className="flex items-center gap-1.5 text-[#C7F36B] font-semibold">
                <Eye className="w-3.5 h-3.5" />
                <span>Jonli Virtual Ko'rinish</span>
              </span>
              <span className="text-[10px] text-[#9AA8BD]">Izolyatsiyalangan Sandbox</span>
            </div>

            <div className="flex-1 min-h-[220px] bg-[#0E1420] relative">
              <iframe
                title="Sandbox Preview"
                srcDoc={generatePreviewDoc()}
                sandbox="allow-scripts"
                className="w-full h-full border-none min-h-[280px]"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
