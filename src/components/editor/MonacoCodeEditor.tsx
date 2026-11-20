import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { MonacoIntelliSenseService } from '../../services/monacoIntelliSenseService';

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

declare global {
  interface Window {
    require?: any;
    monaco?: any;
  }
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
  const [monacoLoaded, setMonacoLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const { theme } = useTheme();

  // Map language aliases
  const getMonacoLanguage = (lang: string) => {
    const l = lang.toLowerCase();
    if (l === 'js' || l === 'javascript') return 'javascript';
    if (l === 'ts' || l === 'typescript') return 'typescript';
    if (l === 'py' || l === 'python') return 'python';
    if (l === 'html') return 'html';
    if (l === 'css') return 'css';
    if (l === 'sql') return 'sql';
    if (l === 'json') return 'json';
    if (l === 'md' || l === 'markdown') return 'markdown';
    return 'javascript';
  };

  const monacoLang = getMonacoLanguage(language);

  // Initialize or load Monaco
  useEffect(() => {
    let isMounted = true;

    const initMonaco = () => {
      if (!window.monaco) {
        if (window.require) {
          try {
            window.require.config({
              paths: {
                vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs'
              }
            });
            window.require(['vs/editor/editor.main'], (monaco: any) => {
              if (isMounted) {
                setMonacoLoaded(true);
              }
            });
          } catch (err) {
            console.warn('Monaco AMD loader issue, fallback active:', err);
            if (isMounted) setLoadError(true);
          }
        } else {
          // Dynamic script injection if index.html didn't load it yet
          const existingScript = document.querySelector('script[src*="vs/loader.min.js"]');
          if (!existingScript) {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/loader.min.js';
            script.async = true;
            script.onload = () => {
              if (window.require) {
                window.require.config({
                  paths: {
                    vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs'
                  }
                });
                window.require(['vs/editor/editor.main'], () => {
                  if (isMounted) setMonacoLoaded(true);
                });
              }
            };
            script.onerror = () => {
              if (isMounted) setLoadError(true);
            };
            document.body.appendChild(script);
          } else {
            // Check again shortly
            const timer = setTimeout(() => {
              if (window.monaco && isMounted) setMonacoLoaded(true);
              else if (isMounted) setLoadError(true);
            }, 2000);
            return () => clearTimeout(timer);
          }
        }
      } else {
        if (isMounted) setMonacoLoaded(true);
      }
    };

    initMonaco();

    return () => {
      isMounted = false;
    };
  }, []);

  // Create or update Monaco instance
  useEffect(() => {
    if (!monacoLoaded || !window.monaco || !containerRef.current) return;

    // Register full VS Code style IntelliSense providers
    MonacoIntelliSenseService.registerProviders(window.monaco);

    if (!editorRef.current) {
      const editor = window.monaco.editor.create(containerRef.current, {
        value,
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
        minimap: { enabled: true, maxColumn: 80 },
        scrollBeyondLastLine: false,
        lineNumbers: 'on',
        roundedSelection: false,
        renderLineHighlight: 'all',
        bracketPairColorization: { enabled: true },
        cursorBlinking: 'smooth',
        cursorSmoothCaretAnimation: 'on',
        smoothScrolling: true,
        folding: true,
        glyphMargin: true,
        fixedOverflowWidgets: true
      });

      // Change listener
      editor.onDidChangeModelContent(() => {
        const currentVal = editor.getValue();
        onChange(currentVal);
      });

      // Cursor change listener
      editor.onDidChangeCursorPosition((e: any) => {
        if (onCursorChange) {
          const selection = editor.getSelection();
          const selectedText = selection ? editor.getModel()?.getValueInRange(selection) : '';
          onCursorChange(e.position.lineNumber, e.position.column, selectedText);
        }
      });

      // Save shortcut
      editor.addCommand(window.monaco.KeyMod.CtrlCmd | window.monaco.KeyCode.KeyS, () => {
        if (onSave) onSave();
      });

      editorRef.current = editor;
    } else {
      const model = editorRef.current.getModel();
      if (model) {
        if (editorRef.current.getValue() !== value) {
          editorRef.current.setValue(value);
        }
        window.monaco.editor.setModelLanguage(model, monacoLang);
      }
    }

    return () => {
      // Don't dispose on quick re-renders, handle on unmount
    };
  }, [monacoLoaded, monacoLang]);

  // Update theme when theme changes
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
      const monacoMarkers = markers.map(m => ({
        startLineNumber: m.line,
        startColumn: m.column,
        endLineNumber: m.endLine || m.line,
        endColumn: m.endColumn || 1000,
        message: m.message,
        severity: m.severity === 'warning'
          ? window.monaco.MarkerSeverity.Warning
          : window.monaco.MarkerSeverity.Error
      }));
      window.monaco.editor.setModelMarkers(model, 'mytech-diagnostics', monacoMarkers);
    } else {
      window.monaco.editor.setModelMarkers(model, 'mytech-diagnostics', []);
    }
  }, [markers, monacoLoaded]);

  // Jump to specific line on request
  useEffect(() => {
    if (!jumpToLine || !editorRef.current) return;
    try {
      editorRef.current.revealLineInCenter(jumpToLine.line);
      editorRef.current.setPosition({ lineNumber: jumpToLine.line, column: jumpToLine.column });
      editorRef.current.focus();
    } catch (e) {
      console.warn('Failed to jump to line', e);
    }
  }, [jumpToLine]);

  // Handle unmount cleanup
  useEffect(() => {
    return () => {
      if (editorRef.current) {
        editorRef.current.dispose();
        editorRef.current = null;
      }
    };
  }, []);

  // Fallback editor when Monaco CDN is not yet loaded or in offline testing
  if (!monacoLoaded) {
    const lines = value.split('\n');

    return (
      <div 
        className="w-full h-full flex flex-col font-mono text-xs bg-[#111827] text-[#F1F5F9] border border-[#263244] rounded-lg overflow-hidden relative select-text"
        style={{ minHeight: '320px', height }}
      >
        <div className="flex items-center justify-between px-3 py-1.5 bg-[#151D2D] border-b border-[#263244] text-[11px] text-[#94A3B8]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4] animate-pulse" />
            <span className="font-semibold text-[#F1F5F9]">{language.toUpperCase()} Muharrir</span>
            <span className="text-[10px] text-[#94A3B8]">(Monaco yuklanmoqda...)</span>
          </div>
          <div className="text-[10px]">{lines.length} qator</div>
        </div>

        <div className="flex-1 flex overflow-auto relative">
          {/* Line Numbers */}
          <div className="w-12 bg-[#0B0F19] text-[#64748B] select-none py-3 px-2 text-right border-r border-[#263244] shrink-0 font-mono text-[12px] leading-6">
            {lines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          {/* Text Area Input */}
          <textarea
            value={value}
            readOnly={readOnly}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                if (onSave) onSave();
              }
              // Tab key indent
              if (e.key === 'Tab') {
                e.preventDefault();
                const start = e.currentTarget.selectionStart;
                const end = e.currentTarget.selectionEnd;
                const newVal = value.substring(0, start) + '  ' + value.substring(end);
                onChange(newVal);
                setTimeout(() => {
                  e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 2;
                }, 0);
              }
            }}
            onSelect={(e) => {
              if (onCursorChange) {
                const target = e.currentTarget;
                const textUpToCursor = target.value.substring(0, target.selectionStart);
                const curLines = textUpToCursor.split('\n');
                const line = curLines.length;
                const col = curLines[curLines.length - 1].length + 1;
                const selected = target.value.substring(target.selectionStart, target.selectionEnd);
                onCursorChange(line, col, selected);
              }
            }}
            spellCheck={false}
            className="flex-1 p-3 bg-transparent text-[#F1F5F9] outline-none resize-none font-mono text-[12px] leading-6 whitespace-pre overflow-auto selection:bg-[#06B6D4]/30"
          />
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef} 
      className="w-full rounded-lg overflow-hidden border border-[#263244]"
      style={{ height, minHeight: '320px' }} 
    />
  );
};
