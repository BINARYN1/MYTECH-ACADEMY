// ============================================================================
// MYTECH ACADEMY — ROBUST MONACO EDITOR ASYNC LOADER SERVICE
// Multi-CDN Resilience, AMD Loader Polling, Timeout Protection & De-duplication
// ============================================================================

declare global {
  interface Window {
    require?: any;
    define?: any;
    monaco?: any;
  }
}

export type MonacoLoadStatus = 'unloaded' | 'loading' | 'ready' | 'error';

class MonacoLoaderService {
  private static instance: MonacoLoaderService;
  private loadPromise: Promise<any> | null = null;
  private status: MonacoLoadStatus = 'unloaded';

  private constructor() {
    if (typeof window !== 'undefined' && window.monaco) {
      this.status = 'ready';
    }
  }

  public static getInstance(): MonacoLoaderService {
    if (!MonacoLoaderService.instance) {
      MonacoLoaderService.instance = new MonacoLoaderService();
    }
    return MonacoLoaderService.instance;
  }

  public getStatus(): MonacoLoadStatus {
    if (typeof window !== 'undefined' && window.monaco) {
      return 'ready';
    }
    return this.status;
  }

  public isReady(): boolean {
    return typeof window !== 'undefined' && !!window.monaco;
  }

  /**
   * Loads Monaco Editor safely via AMD loader with multiple CDN fallbacks
   */
  public async loadMonaco(timeoutMs = 5000): Promise<any> {
    if (typeof window === 'undefined') return null;
    if (window.monaco) {
      this.status = 'ready';
      return window.monaco;
    }
    if (this.loadPromise) {
      return this.loadPromise;
    }

    this.status = 'loading';

    this.loadPromise = new Promise((resolve, reject) => {
      let isSettled = false;

      const timer = setTimeout(() => {
        if (!isSettled) {
          isSettled = true;
          this.status = 'error';
          this.loadPromise = null;
          reject(new Error('Monaco Editor CDN yuklanishi vaqt chegarasidan oshdi.'));
        }
      }, timeoutMs);

      const tryRequireMonaco = (vsUrl: string): Promise<any> => {
        return new Promise((res, rej) => {
          if (!window.require) {
            return rej(new Error('window.require topilmadi'));
          }

          try {
            window.require.config({
              paths: { vs: vsUrl }
            });

            window.require(
              ['vs/editor/editor.main'],
              (monaco: any) => {
                const result = monaco || window.monaco;
                if (result) {
                  res(result);
                } else {
                  rej(new Error('Monaco obyekti qaytmadi'));
                }
              },
              (err: any) => {
                rej(err);
              }
            );
          } catch (e) {
            rej(e);
          }
        });
      };

      const ensureLoaderScript = async (): Promise<void> => {
        if (window.require) return;

        // Poll for existing script tag in index.html for up to 1.5 seconds
        const start = Date.now();
        while (Date.now() - start < 1500) {
          if (window.require) return;
          await new Promise((r) => setTimeout(r, 50));
        }

        if (window.require) return;

        // Inject cdnjs loader script dynamically
        await new Promise<void>((res, rej) => {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs/loader.min.js';
          script.async = true;
          script.onload = () => res();
          script.onerror = () => {
            // Try fallback jsdelivr
            const fallbackScript = document.createElement('script');
            fallbackScript.src = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs/loader.js';
            fallbackScript.async = true;
            fallbackScript.onload = () => res();
            fallbackScript.onerror = () => rej(new Error('Monaco loader script yuklanmadi'));
            document.head.appendChild(fallbackScript);
          };
          document.head.appendChild(script);
        });
      };

      ensureLoaderScript()
        .then(() => {
          // Primary: cdnjs
          return tryRequireMonaco('https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs')
            .catch(() => {
              // Secondary: jsdelivr
              return tryRequireMonaco('https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs');
            });
        })
        .then((monaco) => {
          if (!isSettled) {
            isSettled = true;
            clearTimeout(timer);
            this.status = 'ready';
            resolve(monaco);
          }
        })
        .catch((err) => {
          if (!isSettled) {
            isSettled = true;
            clearTimeout(timer);
            this.status = 'error';
            this.loadPromise = null;
            reject(err);
          }
        });
    });

    return this.loadPromise;
  }
}

export const monacoLoader = MonacoLoaderService.getInstance();
