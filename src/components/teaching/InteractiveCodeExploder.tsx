import React, { useState } from 'react';
import { 
  Code2, 
  Terminal, 
  Check, 
  Copy, 
  Sparkles, 
  ArrowRight, 
  HelpCircle, 
  Layers, 
  Play, 
  AlertTriangle, 
  Lightbulb, 
  FileCode, 
  Info,
  Globe,
  Eye
} from 'lucide-react';
import { CodeAnalysisSection, CodeBreakdownLine, CodeBreakdownToken } from '../../types';
import { sanitizeHtml } from '../../utils/sanitizeHtml';

interface InteractiveCodeExploderProps {
  analysis?: CodeAnalysisSection;
  fallbackCode?: string;
  fallbackLanguage?: string;
  title?: string;
}

// Intelligent token parser for HTML, JavaScript, and other languages
const parseLineTokensDynamically = (lineCode: string, language: string): CodeBreakdownToken[] => {
  const trimmed = lineCode.trim();
  const tokens: CodeBreakdownToken[] = [];

  if (!trimmed) return tokens;

  // HTML Comments: <!-- ... -->
  if (trimmed.startsWith('<!--')) {
    return [
      {
        token: trimmed,
        name: "HTML Izohi (Comment)",
        meaning: "Brauzer ekranda ko'rsatmaydigan, faqat dasturchi o'qishi uchun mo'ljallangan eslatma matni",
        role: "Kodni tushunishni osonlashtirish va bo'limlarni belgilash",
        ruleOrBestPractice: "HTML izohi <!-- bilan ochilib, --> bilan yopiladi. Ekranda ko'rinmaydi."
      }
    ];
  }

  // HTML DOCTYPE
  if (trimmed.toLowerCase().includes('!doctype html')) {
    return [
      {
        token: '<!DOCTYPE html>',
        name: "Hujjat turi deklaratsiyasi (Document Type Declaration)",
        meaning: "Brauzerga ushbu fayl eng zamonaviy HTML5 standartida yozilganini xabar qiluvchi buyruq",
        role: "Brauzerning to'g'ri (Standartlar rejimi) ishlashini ta'minlaydi va eski 'quirks' rejimga o'tib ketishdan saqlaydi",
        ruleOrBestPractice: "Har bir HTML faylining eng birinchi qatori aynan <!DOCTYPE html> bilan boshlanishi shart! Bu oddiy teg emas, yopiluvchi jufti bo'lmaydi."
      }
    ];
  }

  // HTML Specific deep parser
  if (language === 'html' || trimmed.startsWith('<') || trimmed.includes('</') || trimmed.includes('>')) {
    // 1. Opening angle bracket
    if (trimmed.includes('<') && !trimmed.startsWith('</')) {
      tokens.push({
        token: '<',
        name: "Ochuvchi burchakli qavs (Less-than / Angle bracket)",
        meaning: "HTML tegining boshlanishini bildiruvchi asosiy belgi",
        role: "Brauzerga 'Hozir teg boshlanadi, diqqat bilan o'qi' degan signalni beradi",
        ruleOrBestPractice: "Burchakli qavssiz yozilgan so'zni brauzer oddiy matn deb hisoblaydi va sarlavha yoki element sifatida tanimaydi."
      });
    }

    // 2. Identify tag name (e.g. h1, h2, p, strong, a, img)
    const tagMatch = trimmed.match(/<\/?([a-zA-Z0-9]+)/);
    if (tagMatch) {
      const tagName = tagMatch[1].toLowerCase();
      let tagMeaning = `HTML ning <${tagName}> elementi`;
      let tagRole = "Sahifada belgilangan strukturaviy yoki semantik blokni yaratadi";

      if (tagName === 'h1') {
        tagMeaning = "1-darajali bosh sarlavha (Heading 1)";
        tagRole = "Sahifaning eng asosiy, eng muhim mavzusi va bosh sarlavhasini belgilaydi";
      } else if (tagName.startsWith('h') && tagName.length === 2) {
        tagMeaning = `${tagName[1]}-darajali bo'lim sarlavhasi (Heading ${tagName[1]})`;
        tagRole = "Bo'limlar va quyi mavzularni ierarxik tartibda ajratib ko'rsatadi";
      } else if (tagName === 'p') {
        tagMeaning = "Paragraf matni (Paragraph)";
        tagRole = "Oddiy o'qiladigan matn blokini hosil qiladi va tepa-pastidan bo'sh joy qoldiradi";
      } else if (tagName === 'br') {
        tagMeaning = "Qatorni bo'lish (Line Break)";
        tagRole = "Matn ichida yangi qatordan boshlash (Enter kabi) vazifasini bajaradi";
      } else if (tagName === 'hr') {
        tagMeaning = "Gorizontal ajratuvchi chiziq (Horizontal Rule)";
        tagRole = "Mavzular orasiga bo'luvchi to'g'ri chiziq tortadi";
      } else if (tagName === 'strong') {
        tagMeaning = "Muhim qalin matn (Strong Importance)";
        tagRole = "Matnga semantik yuqori muhimlik berib, uni qalin (bold) qilib ko'rsatadi";
      } else if (tagName === 'b') {
        tagMeaning = "Vizual qalin matn (Stylistic Bold)";
        tagRole = "Maxsus muhimliksiz, shunchaki vizual qalin ko'rsatadi";
      } else if (tagName === 'em') {
        tagMeaning = "Urg'uli kursiv matn (Emphasis)";
        tagRole = "So'zga emotsional urg'u berib, uni qiyiq (italic) ko'rsatadi";
      } else if (tagName === 'i') {
        tagMeaning = "Kursiv matn (Italic / Alternate Voice)";
        tagRole = "Texnik atamalar yoki chet tildagi iboralarni qiyiq ko'rsatadi";
      } else if (tagName === 'img') {
        tagMeaning = "Rasm elementi (Image)";
        tagRole = "Sahifaga tashqi grafik rasmni yuklaydi va aks ettiradi";
      } else if (tagName === 'a') {
        tagMeaning = "Gipersilka / Havola (Anchor / Link)";
        tagRole = "Boshqa sahifaga, saytga yoki bo'limga o'tuvchi faol havolani yaratadi";
      }

      tokens.push({
        token: tagName,
        name: `Teg nomi (${tagName})`,
        meaning: tagMeaning,
        role: tagRole,
        ruleOrBestPractice: "HTML5 standartiga ko'ra teg nomlari har doim kichik harflar bilan (masalan, <h1> emas, <H1> yozilmasin) yozilishi shart."
      });
    }

    // 3. Attributes (e.g. src="...", href="...", alt="...")
    const attrMatches = [...trimmed.matchAll(/([a-zA-Z-]+)=["']([^"']*)["']/g)];
    for (const match of attrMatches) {
      const attrName = match[1];
      const attrVal = match[2];
      tokens.push({
        token: `${attrName}="${attrVal}"`,
        name: `Atribut (${attrName})`,
        meaning: `'${attrName}' — elementga qo'shimcha ma'lumot yoki parametr beruvchi xususiyat`,
        role: `Elementning xatti-harakatini yoki manzilini belgilaydi (Qiymati: "${attrVal}")`,
        ruleOrBestPractice: "Atribut qiymatlari har doim qo'shtirnoq ichida yozilishi shart."
      });
    }

    // 4. Closing bracket of opening tag
    if (trimmed.includes('>')) {
      tokens.push({
        token: '>',
        name: "Yopuvchi burchakli qavs (Greater-than)",
        meaning: "Teg e'lon qilinishi tugaganini bildiruvchi belgi",
        role: "Teg nomi va atributlar tugaganini brauzerga anglatadi; bundan keyin kontent boshlanadi",
        ruleOrBestPractice: "Agar burchakli qavs yopilmasa, brauzer butun sahifani buzib ko'rsatishi mumkin."
      });
    }

    // 5. Inner Text Content
    const innerContentMatch = trimmed.match(/>([^<]+)</);
    if (innerContentMatch && innerContentMatch[1].trim()) {
      tokens.push({
        token: innerContentMatch[1].trim(),
        name: "Element Kontenti (Matn)",
        meaning: "Foydalanuvchi ekranda bevosita ko'radigan haqiqiy matn",
        role: "Ochuvchi va yopuvchi teglar orasida joylashib, ekranda aks etadi",
        ruleOrBestPractice: "Kontent ochuvchi <tag> va yopuvchi </tag> teglari o'rtasiga yoziladi."
      });
    }

    // 6. Closing Tag: </tag>
    const closingTagMatch = trimmed.match(/<\/([a-zA-Z0-9]+)>/);
    if (closingTagMatch) {
      tokens.push({
        token: `</${closingTagMatch[1]}>`,
        name: `Yopuvchi teg (Closing </${closingTagMatch[1]}>)`,
        meaning: `Ushbu <${closingTagMatch[1]}> elementining tugaganini bildiruvchi juft teg`,
        role: "Element maydoni qayerda tugashini brauzerga qat'iy ma'lum qiladi",
        ruleOrBestPractice: "Yopuvchi tegda teg nomidan oldin slash (/) belgisi yoziladi. Ko'p uchraydigan xato — tegni yopishni unutishdir."
      });
    }

    if (tokens.length > 0) {
      return tokens;
    }
  }

  // Fallback for JS keywords
  const keywords = ['const', 'let', 'var', 'function', 'return', 'import', 'export', 'default', 'if', 'else', 'for', 'while'];
  const words = trimmed.split(/[\s,()\[\]{};:.=<>+*-]+/);

  for (const w of words) {
    if (!w) continue;
    if (keywords.includes(w)) {
      tokens.push({
        token: w,
        name: "Kalit so'z (Keyword)",
        meaning: `'${w}' dasturlash tilining zaxiralangan boshqaruv so'zi`,
        role: "Dastur mantig'ini, e'lonlarni yoki blok boshqaruvini belgilaydi",
        ruleOrBestPractice: "Kalit so'zlarni o'zgaruvchi yoki funksiya nomi sifatida ishlatish qat'iyan taqiqlanadi."
      });
    }
  }

  return tokens;
};

// Syntax highlighter helper that safely renders HTML code without breaking
const renderHighlightedCodeLine = (line: string, language: string) => {
  if (!line) return <span>&nbsp;</span>;

  // If HTML, highlight tags, attributes, strings, comments
  if (language === 'html' || line.includes('<') || line.includes('>')) {
    // Escape HTML characters into safe tokens
    const parts: React.ReactNode[] = [];
    let remaining = line;
    let keyIdx = 0;

    // Comments
    if (remaining.trim().startsWith('<!--')) {
      return <span className="text-slate-500 italic">{line}</span>;
    }

    // Regex for tag brackets, tag names, attributes, values, content
    const tagRegex = /(<\/?[a-zA-Z0-9!]+)|(\s+[a-zA-Z-]+(?==))|(=["'][^"']*["'])|(>)|([^<>]+)/g;
    let match;

    while ((match = tagRegex.exec(line)) !== null) {
      const [full, tagOpen, attrName, attrVal, tagClose, textContent] = match;

      if (tagOpen) {
        parts.push(
          <span key={keyIdx++} className="text-cyan-400 font-bold">
            {tagOpen}
          </span>
        );
      } else if (attrName) {
        parts.push(
          <span key={keyIdx++} className="text-amber-400">
            {attrName}
          </span>
        );
      } else if (attrVal) {
        parts.push(
          <span key={keyIdx++} className="text-emerald-400 font-mono">
            {attrVal}
          </span>
        );
      } else if (tagClose) {
        parts.push(
          <span key={keyIdx++} className="text-cyan-400 font-bold">
            {tagClose}
          </span>
        );
      } else if (textContent) {
        parts.push(
          <span key={keyIdx++} className="text-slate-100">
            {textContent}
          </span>
        );
      }
    }

    return <span>{parts}</span>;
  }

  // Fallback default
  return <span className="text-slate-100">{line}</span>;
};

export const InteractiveCodeExploder: React.FC<InteractiveCodeExploderProps> = ({
  analysis,
  fallbackCode,
  fallbackLanguage = 'html',
  title
}) => {
  const codeText = analysis?.code || fallbackCode || `<h1>Salom, dunyo!</h1>`;
  const language = analysis?.language || fallbackLanguage;
  const lines = codeText.split('\n');

  const [selectedLineIdx, setSelectedLineIdx] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [activeOutputTab, setActiveOutputTab] = useState<'browser' | 'console'>('browser');

  const currentLineCode = lines[selectedLineIdx] || '';
  const currentLineNum = selectedLineIdx + 1;

  const foundBreakdown: CodeBreakdownLine | undefined = analysis?.lines.find(
    l => l.lineNumber === currentLineNum
  );

  const tokens: CodeBreakdownToken[] = foundBreakdown?.tokens && foundBreakdown.tokens.length > 0
    ? foundBreakdown.tokens
    : parseLineTokensDynamically(currentLineCode, language);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isHtml = language === 'html' || codeText.includes('<');

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-border bg-muted/40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-mono font-bold text-xs">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span>{title || analysis?.title || "Interaktiv Qatorma-Qator Kod Tahlili"}</span>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                {language}
              </span>
            </h3>
            <p className="text-xs text-muted-foreground hidden sm:block">
              Istalgan qator ustiga bosing — har bir belgi va tegning aniq anatomiyasi ochiladi.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-background hover:bg-muted text-foreground border border-border transition-colors shadow-sm"
            title="Kodni nusxalash"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-500 font-semibold">Nusxalandi</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                <span>Kodni nusxalash</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Grid: Left Code Viewer, Right Deep Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
        {/* Left Column: Interactive Code Viewer */}
        <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-border bg-[#0B0F19] flex flex-col justify-between">
          <div className="p-3 sm:p-4 overflow-x-auto">
            <div className="text-[11px] font-mono text-slate-400 mb-2.5 flex items-center justify-between">
              <span className="font-semibold text-slate-300">KOD MUHARRIRI (Qatorni tanlang):</span>
              <span>{lines.length} qator</span>
            </div>

            <div className="space-y-1 font-mono text-xs sm:text-[13px] leading-relaxed select-none">
              {lines.map((line, idx) => {
                const isSelected = selectedLineIdx === idx;
                const lineNum = idx + 1;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedLineIdx(idx)}
                    className={`group flex items-start gap-3 px-3 py-1.5 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-cyan-500/20 border border-cyan-500/40 text-foreground font-semibold shadow-md'
                        : 'hover:bg-slate-900/60 text-slate-300 hover:text-white border border-transparent'
                    }`}
                  >
                    <span
                      className={`w-7 text-right select-none font-mono text-xs shrink-0 transition-colors ${
                        isSelected ? 'text-cyan-400 font-bold' : 'text-slate-500'
                      }`}
                    >
                      {lineNum}
                    </span>

                    <span className="flex-1 font-mono break-all whitespace-pre overflow-x-auto">
                      {renderHighlightedCodeLine(line, language)}
                    </span>

                    {isSelected && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-cyan-400 px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-800 shrink-0">
                        Tanlangan <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Output Bar: Browser Viewport vs Console */}
          <div className="p-3 sm:p-4 border-t border-[#1E293B] bg-[#0E1524]">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveOutputTab('browser')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-colors ${
                    activeOutputTab === 'browser'
                      ? 'bg-cyan-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Brauzerdagi Natija</span>
                </button>

                {!isHtml && (
                  <button
                    onClick={() => setActiveOutputTab('console')}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-colors ${
                      activeOutputTab === 'console'
                        ? 'bg-cyan-500 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Konsol</span>
                  </button>
                )}
              </div>

              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Jonli render
              </span>
            </div>

            {/* Output Display Area */}
            {activeOutputTab === 'browser' ? (
              <div className="rounded-xl border border-slate-700 bg-white dark:bg-slate-950 p-4 text-slate-900 dark:text-slate-100 min-h-[90px] flex flex-col justify-center">
                {analysis?.executionResult?.browserOutput ? (
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase text-slate-400 dark:text-slate-500 mb-1 border-b border-slate-200 dark:border-slate-800 pb-1 flex items-center justify-between">
                      <span>Brauzer oynasi (Google Chrome / Safari)</span>
                      <span>100% Zoom</span>
                    </div>
                    <div className="font-sans text-sm sm:text-base leading-relaxed">
                      {analysis.executionResult.browserOutput}
                    </div>
                  </div>
                ) : (
                  <div
                    className="prose dark:prose-invert max-w-none text-sm"
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(codeText) }}
                  />
                )}
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-400">
                {analysis?.executionResult?.consoleOutput || '> Bajarildi (Exit Code: 0)'}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Selected Line Deep Breakdown */}
        <div className="lg:col-span-6 p-4 sm:p-6 bg-card flex flex-col justify-between space-y-6 overflow-y-auto max-h-[700px]">
          <div className="space-y-6">
            {/* Active Line Banner */}
            <div className="p-3.5 rounded-xl bg-muted/50 border border-border space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-primary font-bold">
                  QATOR #{currentLineNum} ANATOMIYASI
                </span>
                <span className="text-muted-foreground text-[11px]">
                  {tokens.length} ta muhim belgi va token
                </span>
              </div>
              <div className="font-mono text-xs sm:text-sm font-bold text-foreground bg-[#0B0F19] p-2.5 rounded-lg border border-border/80 overflow-x-auto">
                {renderHighlightedCodeLine(currentLineCode || '// Bo\'sh qator', language)}
              </div>
            </div>

            {/* Line Purpose / Explanation */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground uppercase tracking-wider font-mono">
                <Info className="w-3.5 h-3.5 text-primary" />
                <span>Ushbu Qatorning Asosiy Vazifasi:</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {foundBreakdown?.explanation || (
                  currentLineCode.includes('<h1>')
                    ? "Ushbu qatorda 1-darajali bosh sarlavha ochilib, ichiga sarlavha matni yozilgan va teg yakunlangan."
                    : currentLineCode.includes('<p>')
                    ? "Ushbu qatorda foydalanuvchi o'qishi uchun paragraf matn bloki e'lon qilingan."
                    : "Ushbu qator sahifaning mantiqiy tuzilishiga xizmat qiladi."
                )}
              </p>
            </div>

            {/* Tokens Breakdown: Deep Q&A for EVERY token */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Kodni belgilarigacha tushuntirish:</span>
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">
                  (Belgilar tahlili)
                </span>
              </div>

              <div className="space-y-3">
                {tokens.map((tok, tIdx) => (
                  <div
                    key={tIdx}
                    className="p-3.5 rounded-xl bg-muted/30 border border-border/80 hover:border-border transition-colors space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md font-mono font-bold text-xs bg-primary/10 text-primary border border-primary/20">
                          {tok.token}
                        </span>
                        <span className="font-semibold text-foreground">
                          {tok.name || "Sintaktik belgi"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-1.5 text-muted-foreground leading-relaxed pt-1">
                      <div>
                        <strong className="text-foreground font-medium">Bu nima? </strong>
                        <span>{tok.meaning}</span>
                      </div>

                      <div>
                        <strong className="text-foreground font-medium">Nima uchun kerak? </strong>
                        <span>{tok.role}</span>
                      </div>

                      {tok.comparison && (
                        <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400">
                          <strong className="font-medium">Farqi: </strong>
                          <span>{tok.comparison}</span>
                        </div>
                      )}

                      {tok.ruleOrBestPractice && (
                        <div className="text-[11px] text-muted-foreground/90 font-mono bg-background/50 p-2 rounded-md border border-border/40">
                          💡 <span className="font-semibold">Qoida:</span> {tok.ruleOrBestPractice}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Brauzerda nima ro'y beradi */}
            <div className="p-3.5 rounded-xl bg-cyan-500/5 border border-cyan-500/20 space-y-1.5 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-cyan-400 font-mono">
                <Globe className="w-3.5 h-3.5" />
                <span>Brauzer buni qanday tushunadi?</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {analysis?.executionResult?.whatHappensInternally ||
                  "Brauzer ushbu kodni satrma-satr o'qib (HTML Parser), DOM (Document Object Model) daraxtiga tugun sifatida joylashtiradi va ekranda chizadi."}
              </p>
            </div>
          </div>

          {/* Bottom Footnote */}
          <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] font-mono text-muted-foreground">
            <span>MYTECH Interaktiv O'qituvchi</span>
            <span className="text-primary font-semibold">100% Belgilar Tahlili</span>
          </div>
        </div>
      </div>
    </div>
  );
};

