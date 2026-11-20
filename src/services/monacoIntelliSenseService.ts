// ==========================================
// MYTECH ACADEMY — FULL VS CODE STYLE INTELLISENSE SERVICE
// Multi-language Autocomplete, Snippets, Parameter Hints & Hover Documentation
// ==========================================

export class MonacoIntelliSenseService {
  private static registered = false;

  public static registerProviders(monaco: any): void {
    if (!monaco || this.registered) return;
    this.registered = true;

    try {
      this.registerPythonIntelliSense(monaco);
      this.registerJavaScriptIntelliSense(monaco);
      this.registerHtmlIntelliSense(monaco);
      this.registerCssIntelliSense(monaco);
    } catch (e) {
      console.warn('Failed to register some Monaco IntelliSense providers', e);
    }
  }

  // ==========================================
  // 1. PYTHON INTELLISENSE & PARAMETER HINTS
  // ==========================================
  private static registerPythonIntelliSense(monaco: any): void {
    // 1. Completion Provider
    monaco.languages.registerCompletionItemProvider('python', {
      triggerCharacters: ['.', '(', ' '],
      provideCompletionItems: (model: any, position: any) => {
        const word = model.getWordUntilPosition(position);
        const range = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn
        };

        const lineContent = model.getLineContent(position.lineNumber);
        const textBefore = lineContent.substring(0, position.column - 1).trim();

        const suggestions: any[] = [];

        // Check if dot completion (methods)
        if (textBefore.endsWith('.')) {
          const stringMethods = ['split', 'join', 'strip', 'lower', 'upper', 'replace', 'startswith', 'endswith', 'find', 'count'];
          const listMethods = ['append', 'extend', 'insert', 'remove', 'pop', 'clear', 'index', 'count', 'sort', 'reverse'];
          const dictMethods = ['get', 'keys', 'values', 'items', 'update', 'pop', 'clear'];

          const allMethods = Array.from(new Set([...stringMethods, ...listMethods, ...dictMethods]));
          allMethods.forEach(method => {
            suggestions.push({
              label: method,
              kind: monaco.languages.CompletionItemKind.Method,
              insertText: `${method}($0)`,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              documentation: `Python obyekt metodi: .${method}()`,
              range
            });
          });

          return { suggestions };
        }

        // Standard Python Builtin Functions
        const builtins = [
          { name: 'print', insert: 'print(${1:qiymat})', detail: 'print(*values, sep=" ", end="\\n")', doc: "Konsolga ma'lumot chop etish funksiyasi." },
          { name: 'input', insert: 'input("${1:Matn kiriting: }")', detail: 'input(prompt="")', doc: "Foydalanuvchidan konsol orqali ma'lumot qabul qilish." },
          { name: 'len', insert: 'len(${1:obyekt})', detail: 'len(s)', doc: "Obyekt (satr, ro'yxat) uzunligini qaytaradi." },
          { name: 'range', insert: 'range(${1:boshlanish}, ${2:tugash})', detail: 'range(start, stop[, step])', doc: "Ketma-ket sonlar oraliq generatori." },
          { name: 'int', insert: 'int(${1:x})', detail: 'int(x=0)', doc: "Butun songa aylantirish." },
          { name: 'str', insert: 'str(${1:obyekt})', detail: 'str(object="")', doc: "Satrga (string) aylantirish." },
          { name: 'float', insert: 'float(${1:x})', detail: 'float(x=0.0)', doc: "Haqiqiy o'nli songa aylantirish." },
          { name: 'list', insert: 'list(${1:iterable})', detail: 'list()', doc: "Ro'yxat (massiv) yaratish." },
          { name: 'dict', insert: 'dict(${1})', detail: 'dict()', doc: "Lug'at (kalit-qiymat) yaratish." },
          { name: 'type', insert: 'type(${1:obyekt})', detail: 'type(object)', doc: "Obyektning turini aniqlash." },
          { name: 'enumerate', insert: 'enumerate(${1:iterable})', detail: 'enumerate(iterable, start=0)', doc: "Indeks va qiymatni birga qaytaruvchi generator." },
          { name: 'zip', insert: 'zip(${1:iter1}, ${2:iter2})', detail: 'zip(*iterables)', doc: "Bir nechta ro'yxatni parallel birlashtirish." },
          { name: 'sum', insert: 'sum(${1:iterable})', detail: 'sum(iterable, start=0)', doc: "Yig'indini hisoblash." },
          { name: 'max', insert: 'max(${1:arg1}, ${2:arg2})', detail: 'max(iterable)', doc: "Maksimal qiymatni topish." },
          { name: 'min', insert: 'min(${1:arg1}, ${2:arg2})', detail: 'min(iterable)', doc: "Minimal qiymatni topish." }
        ];

        builtins.forEach(b => {
          suggestions.push({
            label: b.name,
            kind: monaco.languages.CompletionItemKind.Function,
            insertText: b.insert,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: b.detail,
            documentation: b.doc,
            range
          });
        });

        // Snippets for Python Constructs
        const snippets = [
          {
            label: 'def',
            insert: 'def ${1:funksiya_nomi}(${2:parametr}):\n    """${3:Tavsif}"""\n    ${4:pass}\n    return ${5:None}',
            detail: 'Funksiya e\'lon qilish',
            doc: 'Yangi Python funksiyasi shabloni.'
          },
          {
            label: 'if',
            insert: 'if ${1:shart}:\n    ${2:pass}',
            detail: 'If shartli operatori',
            doc: 'Shart tekshirish bloki.'
          },
          {
            label: 'ifelse',
            insert: 'if ${1:shart}:\n    ${2:pass}\nelse:\n    ${3:pass}',
            detail: 'If-Else shartli operatori',
            doc: 'To\'liq tarmoqlanuvchi shart bloki.'
          },
          {
            label: 'for',
            insert: 'for ${1:element} in ${2:ro\'yxat}:\n    ${3:print(element)}',
            detail: 'For takrorlanish sikli',
            doc: 'Elementlar bo\'yicha aylanuvchi for sikli.'
          },
          {
            label: 'forrange',
            insert: 'for i in range(${1:10}):\n    ${2:print(i)}',
            detail: 'For-in-range sikli',
            doc: 'Berilgan son marta takrorlanuvchi sikl.'
          },
          {
            label: 'while',
            insert: 'while ${1:shart}:\n    ${2:pass}',
            detail: 'While sikli',
            doc: 'Shart to\'g\'ri bo\'lguncha ishlaydigan sikl.'
          },
          {
            label: 'tryexcept',
            insert: 'try:\n    ${1:pass}\nexcept ${2:Exception} as e:\n    ${3:print(f"Xato: {e}")}',
            detail: 'Try-Except xatolarni ushlash',
            doc: 'Istisnolarni xavfsiz boshqarish.'
          },
          {
            label: 'class',
            insert: 'class ${1:KlassNomi}:\n    def __init__(self, ${2:param}):\n        self.${2:param} = ${2:param}\n',
            detail: 'OOP Klass yaratish',
            doc: 'Obyektga yo\'naltirilgan dasturlash sinfi shabloni.'
          },
          {
            label: 'withopen',
            insert: 'with open("${1:fayl.txt}", "${2:r}", encoding="utf-8") as f:\n    ${3:matn = f.read()}',
            detail: 'Fayl bilan xavfsiz ishlash',
            doc: 'Faylni ochish va avtomatik yopish shabloni.'
          }
        ];

        snippets.forEach(s => {
          suggestions.push({
            label: s.label,
            kind: monaco.languages.CompletionItemKind.Snippet,
            insertText: s.insert,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: s.detail,
            documentation: s.doc,
            range
          });
        });

        return { suggestions };
      }
    });

    // 2. Python Parameter Hints (Signature Help)
    monaco.languages.registerSignatureHelpProvider('python', {
      signatureHelpTriggerCharacters: ['(', ','],
      provideSignatureHelp: (model: any, position: any) => {
        const lineContent = model.getLineContent(position.lineNumber);
        const textBefore = lineContent.substring(0, position.column - 1);

        if (textBefore.includes('print(')) {
          return {
            value: {
              activeParameter: 0,
              activeSignature: 0,
              signatures: [
                {
                  label: 'print(*values, sep=" ", end="\\n", file=None, flush=False)',
                  documentation: 'Qiymatlarni konsolga chiqaradi.',
                  parameters: [
                    { label: '*values', documentation: 'Chiqarilishi kerak bo\'lgan bir yoki bir nechta qiymatlar.' },
                    { label: 'sep=" "', documentation: 'Qiymatlar orasidagi ajratuvchi belgi (standart: bo\'sh joy).' },
                    { label: 'end="\\n"', documentation: 'Qator oxiriga qo\'yiladigan belgi (standart: yangi qator).' }
                  ]
                }
              ]
            },
            dispose: () => {}
          };
        }

        if (textBefore.includes('input(')) {
          return {
            value: {
              activeParameter: 0,
              activeSignature: 0,
              signatures: [
                {
                  label: 'input(prompt="") -> str',
                  documentation: 'Foydalanuvchidan qator matn so\'raydi va uni string ko\'rinishida qaytaradi.',
                  parameters: [
                    { label: 'prompt', documentation: 'Foydalanuvchiga ko\'rsatiladigan savol matni.' }
                  ]
                }
              ]
            },
            dispose: () => {}
          };
        }

        if (textBefore.includes('range(')) {
          return {
            value: {
              activeParameter: 0,
              activeSignature: 0,
              signatures: [
                {
                  label: 'range(start, stop[, step]) -> range object',
                  documentation: 'start dan stop gacha (stop kirmaydi) step qadam bilan sonlar ketma-ketligini qaytaradi.',
                  parameters: [
                    { label: 'start', documentation: 'Boshlang\'ich son.' },
                    { label: 'stop', documentation: 'Tugash chegarasi.' },
                    { label: 'step', documentation: 'Har bir qadam oralig\'i.' }
                  ]
                }
              ]
            },
            dispose: () => {}
          };
        }

        return null;
      }
    });

    // 3. Python Hover Documentation
    monaco.languages.registerHoverProvider('python', {
      provideHover: (model: any, position: any) => {
        const word = model.getWordAtPosition(position);
        if (!word) return null;

        const docs: { [key: string]: string } = {
          print: '### `print(*values, sep=" ", end="\\n")`\n\nStandart konsolga matn yoki o\'zgaruvchilarni chiqaradi.\n\n```python\nprint("Salom, Dunyo!")\n```',
          input: '### `input(prompt="") -> str`\n\nFoydalanuvchidan matn kiritishni so\'raydi.\n\n```python\nism = input("Ismingiz nima? ")\n```',
          len: '### `len(s) -> int`\n\nSatr yoki ro\'yxatdagi elementlar sonini hisoblaydi.\n\n```python\nuzunlik = len([1, 2, 3]) # 3\n```',
          range: '### `range(stop) / range(start, stop, step)`\n\nKetma-ket raqamlar ketma-ketligini hosil qiladi.',
          def: '### `def function_name():`\n\nPython da qayta ishlatiluvchi funksiya e\'lon qilish kalit so\'zi.'
        };

        if (docs[word.word]) {
          return {
            range: new monaco.Range(position.lineNumber, word.startColumn, position.lineNumber, word.endColumn),
            contents: [{ value: docs[word.word] }]
          };
        }

        return null;
      }
    });
  }

  // ==========================================
  // 2. JAVASCRIPT & TYPESCRIPT INTELLISENSE
  // ==========================================
  private static registerJavaScriptIntelliSense(monaco: any): void {
    const registerForLang = (lang: string) => {
      monaco.languages.registerCompletionItemProvider(lang, {
        triggerCharacters: ['.', '(', '"', "'", '<'],
        provideCompletionItems: (model: any, position: any) => {
          const word = model.getWordUntilPosition(position);
          const range = {
            startLineNumber: position.lineNumber,
            endLineNumber: position.lineNumber,
            startColumn: word.startColumn,
            endColumn: word.endColumn
          };

          const lineContent = model.getLineContent(position.lineNumber);
          const textBefore = lineContent.substring(0, position.column - 1).trim();

          const suggestions: any[] = [];

          // Dot completion for console
          if (textBefore.endsWith('console.')) {
            ['log', 'warn', 'error', 'table', 'clear', 'time', 'timeEnd'].forEach(fn => {
              suggestions.push({
                label: fn,
                kind: monaco.languages.CompletionItemKind.Method,
                insertText: `${fn}(\${1:qiymat})`,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                detail: `console.${fn}()`,
                documentation: `Konsolga ${fn} formatida chiqarish.`,
                range
              });
            });
            return { suggestions };
          }

          // Dot completion for document
          if (textBefore.endsWith('document.')) {
            [
              { name: 'getElementById', insert: 'getElementById("${1:id}")', detail: 'ID orqali elementni topish' },
              { name: 'querySelector', insert: 'querySelector("${1:selector}")', detail: 'CSS selektor orqali bitta element topish' },
              { name: 'querySelectorAll', insert: 'querySelectorAll("${1:selector}")', detail: 'CSS selektor orqali barcha mos elementlarni topish' },
              { name: 'createElement', insert: 'createElement("${1:div}")', detail: 'Yangi HTML element yaratish' },
              { name: 'addEventListener', insert: 'addEventListener("${1:click}", (e) => {\n    ${2}\n})', detail: 'Hodisa tinglovchi qo\'shish' }
            ].forEach(item => {
              suggestions.push({
                label: item.name,
                kind: monaco.languages.CompletionItemKind.Method,
                insertText: item.insert,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                detail: item.detail,
                range
              });
            });
            return { suggestions };
          }

          // Array Prototype Methods
          if (textBefore.endsWith('.')) {
            [
              { name: 'map', insert: 'map(item => ${1:item})', doc: 'Massiv har bir elementini o\'zgartirib yangi massiv qaytaradi' },
              { name: 'filter', insert: 'filter(item => ${1:shart})', doc: 'Shartga mos elementlarni saralab oladi' },
              { name: 'reduce', insert: 'reduce((acc, curr) => ${1:acc + curr}, 0)', doc: 'Massivni bitta qiymatga yig\'adi' },
              { name: 'forEach', insert: 'forEach(item => {\n    ${1}\n})', doc: 'Har bir element bo\'yicha aylanadi' },
              { name: 'find', insert: 'find(item => ${1:shart})', doc: 'Birinchi mos kelgan elementni topadi' },
              { name: 'includes', insert: 'includes(${1:qiymat})', doc: 'Element bor yoki yo\'qligini tekshiradi (boolean)' },
              { name: 'push', insert: 'push(${1:yangi_element})', doc: 'Massiv oxiriga element qo\'shadi' },
              { name: 'pop', insert: 'pop()', doc: 'Oxirgi elementni olib tashlaydi' }
            ].forEach(m => {
              suggestions.push({
                label: m.name,
                kind: monaco.languages.CompletionItemKind.Method,
                insertText: m.insert,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: m.doc,
                range
              });
            });
            return { suggestions };
          }

          // JS Snippets
          const jsSnippets = [
            { label: 'clg', insert: 'console.log(${1:natija});', detail: 'console.log snippet', doc: 'Konsolga chiqarish qisqartmasi.' },
            { label: 'fn', insert: 'function ${1:nomi}(${2:param}) {\n    ${3}\n}', detail: 'Function Declaration', doc: 'Standart JavaScript funksiyasi.' },
            { label: 'afn', insert: 'const ${1:nomi} = (${2:param}) => {\n    ${3}\n};', detail: 'Arrow Function', doc: 'O\'qsimon (arrow) funksiya.' },
            { label: 'asyncfn', insert: 'async function ${1:fetchData}() {\n    const res = await fetch("${2:url}");\n    const data = await res.json();\n    return data;\n}', detail: 'Async/Await Function', doc: 'Asinxron API dan ma\'lumot olish shabloni.' },
            { label: 'trycatch', insert: 'try {\n    ${1}\n} catch (error) {\n    console.error(error);\n}', detail: 'Try/Catch bloki', doc: 'Xatoliklarni xavfsiz boshqarish.' }
          ];

          jsSnippets.forEach(s => {
            suggestions.push({
              label: s.label,
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: s.insert,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: s.detail,
              documentation: s.doc,
              range
            });
          });

          return { suggestions };
        }
      });
    };

    registerForLang('javascript');
    registerForLang('typescript');
  }

  // ==========================================
  // 3. HTML INTELLISENSE & TAG SNIPPETS
  // ==========================================
  private static registerHtmlIntelliSense(monaco: any): void {
    monaco.languages.registerCompletionItemProvider('html', {
      triggerCharacters: ['<', ' ', '"', ':'],
      provideCompletionItems: (model: any, position: any) => {
        const word = model.getWordUntilPosition(position);
        const range = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn
        };

        const suggestions: any[] = [];

        // HTML5 Complete Skeleton Boilerplate
        suggestions.push({
          label: 'html:5',
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: [
            '<!DOCTYPE html>',
            '<html lang="uz">',
            '<head>',
            '    <meta charset="UTF-8">',
            '    <meta name="viewport" content="width=device-width, initial-scale=1.0">',
            '    <title>${1:Hujjat Nomi}</title>',
            '</head>',
            '<body>',
            '    ${2:<h1>Assalomu alaykum!</h1>}',
            '</body>',
            '</html>'
          ].join('\n'),
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          detail: 'HTML5 Standart Skelet Shablon',
          documentation: 'To\'liq valid HTML5 hujjati skeleti.',
          range
        });

        // Atomic Elements
        const htmlTags = [
          { name: 'h1', insert: '<h1>${1:Bosh sarlavha}</h1>', doc: '1-darajali bosh sarlavha' },
          { name: 'h2', insert: '<h2>${1:Ikkinchi darajali sarlavha}</h2>', doc: '2-darajali sarlavha' },
          { name: 'h3', insert: '<h3>${1:Uchinchi darajali sarlavha}</h3>', doc: '3-darajali sarlavha' },
          { name: 'p', insert: '<p>${1:Paragraf matni...}</p>', doc: 'Oddiy matnli paragraf' },
          { name: 'a', insert: '<a href="${1:https://mytech.uz}">${2:Havola matni}</a>', doc: 'Giperhavola tegi' },
          { name: 'a:blank', insert: '<a href="${1:https://google.com}" target="_blank" rel="noopener noreferrer">${2:Yangi oynada ochish}</a>', doc: 'Yangi yorliqda ochiluvchi xavfsiz havola' },
          { name: 'img', insert: '<img src="${1:rasm.jpg}" alt="${2:Rasm tavsifi}" width="${3:400}" height="${4:300}">', doc: 'Rasm joylashtiruvchi toq element' },
          { name: 'ul', insert: '<ul>\n    <li>${1:Birinchi band}</li>\n    <li>${2:Ikkinchi band}</li>\n</ul>', doc: 'Tartibsiz (nuqtali) ro\'yxat' },
          { name: 'ol', insert: '<ol>\n    <li>${1:1-qadam}</li>\n    <li>${2:2-qadam}</li>\n</ol>', doc: 'Tartibli (raqamlangan) ro\'yxat' },
          { name: 'li', insert: '<li>${1:Band}</li>', doc: 'Ro\'yxat elementi' },
          { name: 'table', insert: '<table border="1">\n    <thead>\n        <tr>\n            <th>${1:№}</th>\n            <th>${2:Nomi}</th>\n        </tr>\n    </thead>\n    <tbody>\n        <tr>\n            <td>1</td>\n            <td>${3:Ma\'lumot}</td>\n        </tr>\n    </tbody>\n</table>', doc: 'Jadval shabloni' },
          { name: 'form', insert: '<form action="${1:#}" method="${2:POST}">\n    <label for="${3:ism}">Ism:</label>\n    <input type="text" id="${3:ism}" name="${3:ism}" placeholder="Ismingizni yozing" required>\n    <button type="submit">Yuborish</button>\n</form>', doc: 'Foydalanuvchi anketasi / Forma' },
          { name: 'button', insert: '<button type="${1:button}">${2:Tugma}</button>', doc: 'Chertiladigan interaktiv tugma' },
          { name: 'div', insert: '<div class="${1:container}">\n    ${2}\n</div>', doc: 'Blokli umumiy konteyner' },
          { name: 'span', insert: '<span>${1:Matn}</span>', doc: 'Qator ichidagi inline konteyner' }
        ];

        htmlTags.forEach(t => {
          suggestions.push({
            label: t.name,
            kind: monaco.languages.CompletionItemKind.Element,
            insertText: t.insert,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: `<${t.name}> element`,
            documentation: t.doc,
            range
          });
        });

        // Global Attributes
        const attributes = [
          { name: 'class', insert: 'class="${1:nomi}"', doc: 'CSS klassi' },
          { name: 'id', insert: 'id="${1:noyob_id}"', doc: 'Noyob identifikator' },
          { name: 'src', insert: 'src="${1:manba_yo\'li}"', doc: 'Manba manzili' },
          { name: 'href', insert: 'href="${1:url_manzil}"', doc: 'Havola manzili' },
          { name: 'alt', insert: 'alt="${1:muqobil_matn}"', doc: 'Rasm ochilmay qolgandagi tavsif' },
          { name: 'target', insert: 'target="_blank"', doc: 'Yangi oynada ochish' },
          { name: 'style', insert: 'style="${1:color: red;}"', doc: 'Inline CSS uslubi' }
        ];

        attributes.forEach(a => {
          suggestions.push({
            label: a.name,
            kind: monaco.languages.CompletionItemKind.Property,
            insertText: a.insert,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: `Atribut: ${a.name}`,
            documentation: a.doc,
            range
          });
        });

        return { suggestions };
      }
    });
  }

  // ==========================================
  // 4. CSS INTELLISENSE & PROPERTIES
  // ==========================================
  private static registerCssIntelliSense(monaco: any): void {
    monaco.languages.registerCompletionItemProvider('css', {
      triggerCharacters: [':', ' ', ';'],
      provideCompletionItems: (model: any, position: any) => {
        const word = model.getWordUntilPosition(position);
        const range = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn
        };

        const cssProps = [
          { name: 'display: flex', insert: 'display: flex;\njustify-content: ${1:center};\nalign-items: ${2:center};', doc: 'Flexbox konteyneri' },
          { name: 'display: grid', insert: 'display: grid;\ngrid-template-columns: repeat(${1:3}, 1fr);\ngap: ${2:16px};', doc: 'Grid to\'ri' },
          { name: 'background-color', insert: 'background-color: ${1:#00f0ff};', doc: 'Orqa fon rangi' },
          { name: 'color', insert: 'color: ${1:#ffffff};', doc: 'Matn rangi' },
          { name: 'font-size', insert: 'font-size: ${1:16px};', doc: 'Shrift o\'lchami' },
          { name: 'border-radius', insert: 'border-radius: ${1:12px};', doc: 'Burchaklarni yumaloqlash' },
          { name: 'padding', insert: 'padding: ${1:16px};', doc: 'Ichki bo\'shliq' },
          { name: 'margin', insert: 'margin: ${1:0 auto};', doc: 'Tashqi oraliq va markazlashtirish' },
          { name: 'transition', insert: 'transition: all ${1:0.3s} ease;', doc: 'Silliq animatsion o\'tish' }
        ];

        const suggestions = cssProps.map(p => ({
          label: p.name,
          kind: monaco.languages.CompletionItemKind.Property,
          insertText: p.insert,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: p.doc,
          range
        }));

        return { suggestions };
      }
    });
  }
}
