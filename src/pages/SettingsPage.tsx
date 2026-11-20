import React, { useState } from 'react';
import { 
  Settings, 
  Sun, 
  Moon, 
  Cpu, 
  Target, 
  Key, 
  RotateCcw, 
  Download, 
  ShieldCheck, 
  Check, 
  Sparkles,
  Bot
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useProgress } from '../context/ProgressContext';
import { useAuth } from '../context/AuthContext';
import { VoicePreviewCenter } from '../components/voice/VoicePreviewCenter';

export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme, performanceMode, togglePerformanceMode } = useTheme();
  const { dailyGoal, setDailyGoalMinutes, resetAllProgress, progress } = useProgress();
  const { backendStatus } = useAuth();

  const [apiKey, setApiKey] = useState(() => localStorage.getItem('mytech_gemini_key') || '');
  const [apiKeySaved, setApiKeySaved] = useState(false);
  const [resetConfirmed, setResetConfirmed] = useState(false);

  const handleSaveApiKey = () => {
    localStorage.setItem('mytech_gemini_key', apiKey.trim());
    setApiKeySaved(true);
    setTimeout(() => setApiKeySaved(false), 2500);
  };

  const handleExportBackup = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `mytech_academy_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const goalOptions = [15, 30, 45, 60];

  return (
    <div className="space-y-8 pb-12 max-w-4xl">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm space-y-2">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-primary">
          <Settings className="w-4 h-4" />
          <span>PLATFORMA VA TIZIM SOZLAMALARI</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          Sozlamalar
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Tizim ko'rinishi, 3D WebGL grafikasi tezligi, kunlik o'quv maqsadi va sun'iy intellekt sozlamalarini boshqaring.
        </p>
      </div>

      {/* 1. Theme Setting */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">Tizim Mavzusi (Appearance)</h2>
          <p className="text-xs text-muted-foreground">O'zingizga qulay qorong'u yoki yorug' rejimni tanlang.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => {
              if (theme !== 'dark') toggleTheme();
            }}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
              theme === 'dark'
                ? 'bg-primary/10 border-primary text-primary font-bold shadow-sm'
                : 'bg-muted/40 border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-primary" />
              <div>
                <div className="text-xs font-bold text-foreground">Dark Rejim</div>
                <div className="text-[10px] text-muted-foreground font-mono">Ko'zni charchatmaydi</div>
              </div>
            </div>
            {theme === 'dark' && <Check className="w-4 h-4 text-primary" />}
          </button>

          <button
            onClick={() => {
              if (theme !== 'light') toggleTheme();
            }}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
              theme === 'light'
                ? 'bg-primary/10 border-primary text-primary font-bold shadow-sm'
                : 'bg-muted/40 border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-3">
              <Sun className="w-5 h-5 text-amber-500" />
              <div>
                <div className="text-xs font-bold text-foreground">Light Rejim</div>
                <div className="text-[10px] text-muted-foreground font-mono">Klassik yorug' ko'rinish</div>
              </div>
            </div>
            {theme === 'light' && <Check className="w-4 h-4 text-primary" />}
          </button>
        </div>
      </div>

      {/* 2. 3D Graphics Performance Mode */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">3D WebGL Grafikasi & Tezlik</h2>
          <p className="text-xs text-muted-foreground">Kompyuteringiz quvvatiga mos 3D render rejimini belgilang.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => {
              if (performanceMode !== 'high') togglePerformanceMode();
            }}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
              performanceMode === 'high'
                ? 'bg-primary/10 border-primary text-primary font-bold shadow-sm'
                : 'bg-muted/40 border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-primary" />
              <div>
                <div className="text-xs font-bold text-foreground">HD 60FPS (Yuqori Grafika)</div>
                <div className="text-[10px] text-muted-foreground font-mono">Maksimal sifat va antialiasing</div>
              </div>
            </div>
            {performanceMode === 'high' && <Check className="w-4 h-4 text-primary" />}
          </button>

          <button
            onClick={() => {
              if (performanceMode !== 'eco') togglePerformanceMode();
            }}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
              performanceMode === 'eco'
                ? 'bg-amber-500/10 border-amber-500 text-amber-500 font-bold shadow-sm'
                : 'bg-muted/40 border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5 text-amber-500" />
              <div>
                <div className="text-xs font-bold text-foreground">Eco Rejim (Tejamkor)</div>
                <div className="text-[10px] text-muted-foreground font-mono">Noutbuk batareyasini tejaydi</div>
              </div>
            </div>
            {performanceMode === 'eco' && <Check className="w-4 h-4 text-amber-500" />}
          </button>
        </div>
      </div>

      {/* 3. Daily Study Goal */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">Kunlik Ta'lim Maqsadi</h2>
          <p className="text-xs text-muted-foreground">Har kuni platformada necha daqiqa o'rganishni rejalashtirasiz?</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {goalOptions.map(minutes => (
            <button
              key={minutes}
              onClick={() => setDailyGoalMinutes(minutes)}
              className={`p-3 rounded-2xl border text-center transition-all ${
                dailyGoal.targetMinutes === minutes
                  ? 'bg-primary text-primary-foreground font-bold shadow-sm border-primary'
                  : 'bg-muted/40 border-border text-foreground hover:bg-muted'
              }`}
            >
              <div className="text-base font-extrabold">{minutes} daqiqa</div>
              <div className="text-[10px] font-mono opacity-80">kuniga</div>
            </button>
          ))}
        </div>
      </div>

      {/* 4. AI Mentor (Gemini API Key) */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            <div>
              <h2 className="text-sm font-bold text-foreground">Google Gemini AI Kaliti (Ixtiyoriy)</h2>
              <p className="text-xs text-muted-foreground">
                O'zingizning bepul Gemini API kalitingizni ulasangiz, AI Ustoz yanada tezroq va cheklovlarsiz ishlaydi.
              </p>
            </div>
          </div>
          <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border shrink-0 ${
            apiKey.trim() 
              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' 
              : 'bg-muted text-muted-foreground border-border'
          }`}>
            {apiKey.trim() ? '● Gemini Faol' : '○ Mahalliy Oflayn Rejim'}
          </span>
        </div>

        <div className="flex gap-2">
          <input
            type="password"
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
            placeholder="AIzaSy... kalitingizni kiriting"
            className="flex-1 bg-muted/50 border border-border rounded-xl px-4 py-2.5 text-xs text-foreground font-mono focus:outline-none focus:border-primary"
          />
          <button
            onClick={handleSaveApiKey}
            className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs transition-colors shrink-0 shadow-sm"
          >
            {apiKeySaved ? 'Saqlandi! ✓' : 'Saqlash'}
          </button>
        </div>
        <p className="text-[11px] text-muted-foreground font-mono">
          * Kalit faqat sizning brauzeringizda saqlanadi, serverlarga yuborilmaydi.
        </p>
      </div>

      {/* 5. AI Voice & Acoustic Preview Center */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">AI Ovoz va Akustika Markazi (Voice Preview Center)</h2>
          <p className="text-xs text-muted-foreground">
            Ko‘p tilli nutq sintezi, 5 ta AI Companion ovozlarini tinglash va shaxsiy parametrlarni sozlash.
          </p>
        </div>
        <VoicePreviewCenter />
      </div>

      {/* 6. Database & Storage Status */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <div>
            <h2 className="text-sm font-bold text-foreground">Ma'lumotlar Saqlanish Holati</h2>
            <p className="text-xs text-muted-foreground">
              Dars progressi, sinf ishlari va uyga vazifalar qayerda saqlanayotganini tekshiring.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-muted/30 border border-border space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-foreground font-semibold">Faol Saqlash Muhiti:</span>
            <span className="text-emerald-500 font-bold">
              {backendStatus.connected && backendStatus.mode === 'cloud' ? '● Supabase Cloud Database' : '● Mahalliy Xotira (LocalStorage)'}
            </span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {backendStatus.connected && backendStatus.mode === 'cloud'
              ? "Barcha o'quv natijalari, testlar va uy vazifalari Supabase bulutli ma'lumotlar bazasida xavfsiz sinxronlashmoqda."
              : "Barcha dars progressi, yozilgan kodlar, sinf ishlari va uy vazifalari sizning brauzeringiz xotirasida (LocalStorage) xavfsiz saqlanmoqda. Boshqa qurilmaga o'tish uchun zaxira nusxani yuklab oling."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            onClick={handleExportBackup}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition-colors"
          >
            <Download className="w-4 h-4 text-primary" />
            <span>Zaxira Nusxani Yuklab Olish (.json)</span>
          </button>

          {!resetConfirmed ? (
            <button
              onClick={() => setResetConfirmed(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs font-semibold border border-rose-500/30 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Barcha Progressni O'chirish</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 p-1.5 rounded-xl bg-rose-950/30 border border-rose-500/40">
              <span className="text-xs text-rose-400 px-2 font-mono">Ishonchingiz komilmi?</span>
              <button
                onClick={() => {
                  resetAllProgress();
                  setResetConfirmed(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-500 text-white font-bold text-xs"
              >
                Ha, o'chirilsin
              </button>
              <button
                onClick={() => setResetConfirmed(false)}
                className="px-3 py-1.5 rounded-lg bg-muted text-foreground text-xs"
              >
                Bekor qilish
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
