// ============================================================================
// MYTECH ACADEMY — REAL IN-BROWSER PYTHON RUNTIME (PYODIDE WEBASSEMBLY)
// Executes real Python 3.12 code inside the browser with stdout/stderr capture,
// timeout protection, and complete exception tracebacks.
// ============================================================================

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<any>;
    pyodideInstance?: any;
  }
}

const PYODIDE_CDN_SCRIPT = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';

export interface PythonExecutionResult {
  stdout: string;
  stderr: string;
  hasError: boolean;
  executionTimeMs: number;
}

export type PyodideStatus = 'unloaded' | 'loading' | 'ready' | 'error';

class PyodideRunnerService {
  private pyodide: any = null;
  private loadPromise: Promise<any> | null = null;
  private status: PyodideStatus = 'unloaded';
  private statusListeners: ((status: PyodideStatus) => void)[] = [];

  public getStatus(): PyodideStatus {
    return this.status;
  }

  public onStatusChange(listener: (status: PyodideStatus) => void): () => void {
    this.statusListeners.push(listener);
    listener(this.status);
    return () => {
      this.statusListeners = this.statusListeners.filter((l) => l !== listener);
    };
  }

  private setStatus(newStatus: PyodideStatus) {
    this.status = newStatus;
    this.statusListeners.forEach((l) => l(newStatus));
  }

  /**
   * Dynamically loads Pyodide WebAssembly runtime
   */
  public async initPyodide(): Promise<any> {
    if (this.pyodide) return this.pyodide;
    if (this.loadPromise) return this.loadPromise;

    this.setStatus('loading');

    this.loadPromise = new Promise(async (resolve, reject) => {
      try {
        // 1. Check if script is already present
        if (!window.loadPyodide) {
          await new Promise<void>((res, rej) => {
            const existingScript = document.querySelector('script[src*="pyodide"]');
            if (existingScript) {
              if (window.loadPyodide) {
                res();
                return;
              }
              existingScript.addEventListener('load', () => res());
              existingScript.addEventListener('error', () => rej(new Error('Pyodide script load failed')));
              return;
            }

            const script = document.createElement('script');
            script.src = PYODIDE_CDN_SCRIPT;
            script.async = true;
            script.onload = () => res();
            script.onerror = () => rej(new Error('Pyodide CDN ulanishida xatolik yuz berdi. Internet aloqasini tekshiring.'));
            document.head.appendChild(script);
          });
        }

        if (!window.loadPyodide) {
          throw new Error('loadPyodide topilmadi');
        }

        // 2. Initialize Pyodide instance
        const pyodide = await window.loadPyodide({
          indexURL: PYODIDE_INDEX_URL
        });

        this.pyodide = pyodide;
        window.pyodideInstance = pyodide;
        this.setStatus('ready');
        resolve(pyodide);
      } catch (err) {
        this.setStatus('error');
        this.loadPromise = null;
        reject(err);
      }
    });

    return this.loadPromise;
  }

  /**
   * Executes arbitrary Python code safely with output redirection & timeout
   */
  public async executeCode(
    code: string,
    timeoutMs: number = 10000
  ): Promise<PythonExecutionResult> {
    const startTime = performance.now();
    let stdoutBuffer: string[] = [];
    let stderrBuffer: string[] = [];

    const pyodide = await this.initPyodide();

    // Set stdout & stderr handlers
    pyodide.setStdout({
      batched: (text: string) => {
        stdoutBuffer.push(text);
      }
    });

    pyodide.setStderr({
      batched: (text: string) => {
        stderrBuffer.push(text);
      }
    });

    // Execute with timeout wrapper
    let timeoutId: any;
    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => {
        reject(
          new Error(
            `Bajarilish vaqti tugadi (Timeout: ${timeoutMs / 1000}s). Dasturda cheksiz sikl (infinite loop) mavjud bo'lishi mumkin.`
          )
        );
      }, timeoutMs);
    });

    try {
      const executionPromise = pyodide.runPythonAsync(code);
      await Promise.race([executionPromise, timeoutPromise]);
      clearTimeout(timeoutId);

      const elapsed = Math.round(performance.now() - startTime);
      return {
        stdout: stdoutBuffer.join('\n'),
        stderr: stderrBuffer.join('\n'),
        hasError: false,
        executionTimeMs: elapsed
      };
    } catch (err: any) {
      clearTimeout(timeoutId);
      const elapsed = Math.round(performance.now() - startTime);

      let cleanError = err?.message || String(err);
      // Clean up internal Pyodide CPython stack frames for better student readability
      if (cleanError.includes('PythonError:')) {
        cleanError = cleanError.replace(/^PythonError:\s*/, '');
      }

      return {
        stdout: stdoutBuffer.join('\n'),
        stderr: cleanError,
        hasError: true,
        executionTimeMs: elapsed
      };
    }
  }
}

export const pyodideRunner = new PyodideRunnerService();
