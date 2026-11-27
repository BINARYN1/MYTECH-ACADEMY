// ============================================================================
// MYTECH ACADEMY — UNIVERSAL RESILIENT CODE EDITOR
// Full Monaco IDE with Auto-Fallback to High-Performance Lite Code Engine
// Zero-Lag, Real-Time Sync, Synchronized Scrolling, Smart Auto-Indent
// ============================================================================

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { MonacoIntelliSenseService } from '../../services/monacoIntelliSenseService';
import { monacoLoader } from '../../services/monacoLoaderService';
import { Code2, Sparkles, RefreshCw, Check } from 'lucide-react';

export interface EditorMarker {
  line: number;
  column: number;
  endLine?: number;
  endColumn?: number;
  message: string;
  severity?: 'error' | 'warning';
}

export interface MonacoCodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  readOnly?: boolean;
  onCursorChange?: (line: number, column: number, selectedText?: string) => void;
  height?: string;
  onSave?: () => void;
  markers?: EditorMarker[];
  jumpToLine?: { line: number; column: number; timestamp: number } | null;
}

export const MonacoCodeEditor: React.FC<MonacoCodeEditorProps> = ({
  value,
  onChange,
  language,
  readOnly = false,
  onCursorChange,
  height = '100%',
  onSave,
  markers = [],
  jumpToLine = null
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<any>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Keep latest callbacks in refs to prevent closure staleness
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const onCursorChangeRef = useRef(onCursorChange);
  onCursorChangeRef.current = onCursorChange;

  const onSaveRef = useRef(onSave);
  onSaveRef.current = onSave;

  const [monacoReady, setMonacoReady] = useState<boolean>(() => monacoLoader.isReady());
  const [useMonaco, setUseMonaco] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [isRetrying, setIsRetrying] = useState<boolean>(false);
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });
  const { theme } = useTheme();

  // Normalize language names
  const getMonacoLanguage = (lang: string) => {
    const l = (lang || '').toLowerCase();
    if (l === 'js' || l === 'javascript') return 'javascript';
    if (l === 'ts' || l === 'typescript') return 'typescript';
    if (l === 'py' || l === 'python') return 'python';
    if (l === 'html' || l === 'htm') return 'html';
    if (l === 'css') return 'css';
    if (l === 'sql') return 'sql';
    if (l === 'json') return 'json';
    if (l === 'md' || l === 'markdown') return 'markdown';
    return 'javascript';
  };

  const monacoLang = getMonacoLanguage(language);

  // Attempt Monaco load
  const loadMonacoEngine = useCallback(async () => {
    if (monacoLoader.isReady()) {
      setMonacoReady(true);
      setLoadError(false);
      return;
    }

    try {
      setIsRetrying(true);
      await monacoLoader.loadMonaco(4500);
      setMonacoReady(true);
      setLoadError(false);
    } catch {
      // Gracefully switch to Lite Editor
      setLoadError(true);
    } finally {
      setIsRetrying(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    if (!monacoLoader.isReady()) {
      loadMonacoEngine();
    } else {
      setMonacoReady(true);
    }
    return () => {
      isMounted = false;
    };
  }, [loadMonacoEngine]);

  // Mount or update Monaco instance
  useEffect(() => {
    if (!monacoReady || !useMonaco || !window.monaco || !containerRef.current) {
      return;
    }

    // Register IntelliSense providers
    try {
      MonacoIntelliSenseService.registerProviders(window.monaco);
    } catch (e) {
      console.warn('IntelliSense registration notice:', e);
    }

    if (!editorRef.current) {
      try {
        const editor = window.monaco.editor.create(containerRef.current, {
          value: value ?? '',
          language: monacoLang,
          theme: theme === 'dark' ? 'vs-dark' : 'vs',
          readOnly,
          fontSize: 13,
          lineHeight: 20,
          fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
          tabSize: 2,
          insertSpaces: true,
          automaticLayout: true,
          wordWrap: 'on',
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          lineNumbers: 'on',
          roundedSelection: false,
          renderLineHighlight: 'all',
          bracketPairColorization: { enabled: true },
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          smoothScrolling: true,
          folding: true,
          glyphMargin: false,
          fixedOverflowWidgets: true
        });

        editor.onDidChangeModelContent(() => {
          const currentVal = editor.getValue();
          if (onChangeRef.current) {
            onChangeRef.current(currentVal);
          }
        });

        editor.onDidChangeCursorPosition((e: any) => {
          setCursorPos({ line: e.position.lineNumber, col: e.position.column });
          if (onCursorChangeRef.current) {
            const selection = editor.getSelection();
            const selectedText = selection ? editor.getModel()?.getValueInRange(selection) : '';
            onCursorChangeRef.current(e.position.lineNumber, e.position.column, selectedText);
          }
        });

        editor.addCommand(window.monaco.KeyMod.CtrlCmd | window.monaco.KeyCode.KeyS, () => {
          if (onSaveRef.current) onSaveRef.current();
        });

        editorRef.current = editor;
      } catch (err) {
        console.warn('Monaco create error, fallback active:', err);
        setLoadError(true);
      }
    } else {
      // If editor already exists, ensure language matches
      const model = editorRef.current.getModel();
      if (model && window.monaco) {
        window.monaco.editor.setModelLanguage(model, monacoLang);
      }
    }
  }, [monacoReady, useMonaco, monacoLang]);

  // Sync external value into Monaco when changed externally (e.g. task/file switch, reset button)
  useEffect(() => {
    if (editorRef.current) {
      const model = editorRef.current.getModel();
      if (model && editorRef.current.getValue() !== (value ?? '')) {
        editorRef.current.setValue(value ?? '');
      }
    }
  }, [value]);

  // Sync readOnly prop
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.updateOptions({ readOnly });
    }
  }, [readOnly]);

  // Sync theme
  useEffect(() => {
    if (editorRef.current && window.monaco) {
      window.monaco.editor.setTheme(theme === 'dark' ? 'vs-dark' : 'vs');
    }
  }, [theme]);

  // Apply Diagnostic Markers (Squiggly underlines and error tooltips)
  useEffect(() => {
    if (!editorRef.current || !window.monaco) return;
    const model = editorRef.current.getModel();
    if (!model) return;

    if (markers && markers.length > 0) {
      const monacoMarkers = markers.map((m) => ({
        startLineNumber: m.line,
        startColumn: m.column,
        endLineNumber: m.endLine || m.line,
        endColumn: m.endColumn || 1000,
        message: m.message,
        severity:
          m.severity === 'warning'
            ? window.monaco.MarkerSeverity.Warning
            : window.monaco.MarkerSeverity.Error
      }));
      window.monaco.editor.setModelMarkers(model, 'mytech-diagnostics', monacoMarkers);
    } else {
      window.monaco.editor.setModelMarkers(model, 'mytech-diagnostics', []);
    }
  }, [markers, monacoReady]);

  // Jump to specific line on request
  useEffect(() => {
    if (!jumpToLine || !editorRef.current) return;
    try {
      editorRef.current.revealLineInCenter(jumpToLine.line);
      editorRef.current.setPosition({ lineNumber: jumpToLine.line, column: jumpToLine.column });
      editorRef.current.focus();
    } catch (_) {}
  }, [jumpToLine]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (editorRef.current) {
        editorRef.current.dispose();
        editorRef.current = null;
      }
    };
  }, []);

  // Synchronized scroll handler for Lite Editor
  const handleTextareaScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  // Lite Editor smart keyboard features
  const handleLiteKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;
    const curVal = target.value;

    // Ctrl+S or Cmd+S
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      if (onSaveRef.current) onSaveRef.current();
      return;
    }

    // Ctrl+/ or Cmd+/ Comment Toggle
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
      e.preventDefault();
      const commentChar = monacoLang === 'python' ? '#' : '//';
      const before = curVal.substring(0, start);
      const after = curVal.substring(end);
      const lineStart = before.lastIndexOf('\n') + 1;
      const lineEnd = curVal.indexOf('\n', end);
      const fullEnd = lineEnd === -1 ? curVal.length : lineEnd;
      const selectedBlock = curVal.substring(lineStart, fullEnd);

      const lines = selectedBlock.split('\n');
      const allCommented = lines.every((l) => l.trimStart().startsWith(commentChar));
      const newBlock = lines
        .map((l) => {
          if (allCommented) {
            return l.replace(new RegExp(`^(\\s*)${commentChar}\\s?`), '$1');
          } else {
            return `${commentChar} ${l}`;
          }
        })
        .join('\n');

      const newVal = curVal.substring(0, lineStart) + newBlock + curVal.substring(fullEnd);
      onChangeRef.current(newVal);
      return;
    }

    // Tab & Shift+Tab Indentation
    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) {
        // Shift+Tab: Unindent
        const lineStart = curVal.lastIndexOf('\n', start - 1) + 1;
        if (curVal.substring(lineStart, lineStart + 2) === '  ') {
          const newVal = curVal.substring(0, lineStart) + curVal.substring(lineStart + 2);
          onChangeRef.current(newVal);
          setTimeout(() => {
            target.selectionStart = Math.max(lineStart, start - 2);
            target.selectionEnd = Math.max(lineStart, end - 2);
          }, 0);
        }
      } else {
        // Tab: Insert 2 spaces
        const newVal = curVal.substring(0, start) + '  ' + curVal.substring(end);
        onChangeRef.current(newVal);
        setTimeout(() => {
          target.selectionStart = target.selectionEnd = start + 2;
        }, 0);
      }
      return;
    }

    // Smart Enter with Auto-Indentation
    if (e.key === 'Enter') {
      e.preventDefault();
      const prevLine = curVal.substring(0, start).split('\n').pop() || '';
      const matchIndent = prevLine.match(/^\s*/);
      let indent = matchIndent ? matchIndent[0] : '';

      // If line ended with opening brace/bracket, add 2 extra spaces
      const trimmed = prevLine.trim();
      if (trimmed.endsWith('{') || trimmed.endsWith(':') || trimmed.endsWith('[') || trimmed.endsWith('(')) {
        indent += '  ';
      }

      const newVal = curVal.substring(0, start) + '\n' + indent + curVal.substring(end);
      onChangeRef.current(newVal);
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 1 + indent.length;
      }, 0);
      return;
    }

    // Auto-closing brackets and quotes
    const pairs: Record<string, string> = {
      '(': ')',
      '[': ']',
      '{': '}',
      '"': '"',
      "'": "'",
      '`': '`'
    };

    if (pairs[e.key] && start === end) {
      e.preventDefault();
      const closeChar = pairs[e.key];
      const newVal = curVal.substring(0, start) + e.key + closeChar + curVal.substring(end);
      onChangeRef.current(newVal);
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 1;
      }, 0);
      return;
    }
  };

  // Cursor position tracker for Lite Editor
  const handleLiteSelect = (e: React.SyntheticEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    const textUpToCursor = target.value.substring(0, target.selectionStart);
    const lines = textUpToCursor.split('\n');
    const line = lines.length;
    const col = lines[lines.length - 1].length + 1;
    setCursorPos({ line, col });

    if (onCursorChangeRef.current) {
      const selected = target.value.substring(target.selectionStart, target.selectionEnd);
      onCursorChangeRef.current(line, col, selected);
    }
  };

  const lines = (value ?? '').split('\n');
  const lineCount = lines.length;

  return (
    <div
      className="w-full h-full flex flex-col bg-[#0B0F19] text-[#F1F5F9] border border-[#253148] rounded-xl overflow-hidden relative select-none font-mono"
      style={{ height, minHeight: height === '100%' ? '100%' : height }}
    >
      {/* Editor Engine Status Header */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#111A29] border-b border-[#253148] text-[11px] text-[#9AA8BD] shrink-0 select-none">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              monacoReady && useMonaco ? 'bg-[#10B981]' : 'bg-[#38BDF8]'
            }`}
          />
          <span className="font-bold text-[#F1F5F9] uppercase tracking-wide">
            {language}
          </span>
          <span className="text-[10px] text-[#9AA8BD]">
            {monacoReady && useMonaco ? 'Monaco Pro' : 'Lite Fast Engine'}
          </span>
        </div>

        <div className="flex items-center gap-3 text-[10px]">
          <span>Ln {cursorPos.line}, Col {cursorPos.col}</span>
          <span>{lineCount} qator</span>

          {/* Engine Toggle / Retry button */}
          {monacoReady ? (
            <button
              type="button"
              onClick={() => setUseMonaco(!useMonaco)}
              className="text-[#8AB4FF] hover:underline flex items-center gap-1 font-mono"
            >
              <Sparkles className="w-3 h-3" />
              <span>{useMonaco ? 'Lite Rejim' : 'Monaco Rejim'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={loadMonacoEngine}
              disabled={isRetrying}
              className="text-[#8AB4FF] hover:underline flex items-center gap-1 font-mono"
              title="Monaco CDN-ni qayta yuklash"
            >
              <RefreshCw className={`w-3 h-3 ${isRetrying ? 'animate-spin' : ''}`} />
              <span>{isRetrying ? 'Yuklanmoqda...' : 'Monaco yuklash'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Editor Main Canvas Body */}
      <div className="flex-1 w-full relative overflow-hidden flex flex-col">
        {/* Monaco Container (Active when Monaco is ready and enabled) */}
        <div
          ref={containerRef}
          className={`w-full h-full flex-1 ${monacoReady && useMonaco ? 'block' : 'hidden'}`}
          style={{ width: '100%', height: '100%' }}
        />

        {/* High-Performance Lite Code Engine (Active when Monaco is loading or user toggled Lite mode) */}
        {(!monacoReady || !useMonaco) && (
          <div className="w-full h-full flex-1 flex overflow-hidden bg-[#080B12]">
            {/* Synchronized Line Numbers Column */}
            <div
              ref={lineNumbersRef}
              className="w-11 bg-[#0E1420] text-[#64748B] select-none py-3 text-right pr-2.5 border-r border-[#253148] shrink-0 font-mono text-[12px] leading-5 overflow-hidden"
            >
              {lines.map((_, i) => (
                <div key={i} className="leading-5 h-5">
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Code Input Area */}
            <textarea
              ref={textareaRef}
              value={value ?? ''}
              readOnly={readOnly}
              onChange={(e) => onChangeRef.current(e.target.value)}
              onKeyDown={handleLiteKeyDown}
              onSelect={handleLiteSelect}
              onScroll={handleTextareaScroll}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              className="flex-1 p-3 bg-transparent text-[#F3F6FC] outline-none resize-none font-mono text-[12px] leading-5 whitespace-pre overflow-auto selection:bg-[#8AB4FF]/30 border-none"
              style={{ tabSize: 2 }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
