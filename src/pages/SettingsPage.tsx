import React, { useState } from 'react';
import { 
  Settings, 
  Moon, 
  Sun, 
  Sparkles, 
  Cpu, 
  Bot, 
  Download, 
  RotateCcw, 
  ShieldCheck, 
  Check, 
  Volume2
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useProgress } from '../context/ProgressContext';
import { useAuth } from '../context/AuthContext';
import { useConfirm, useToast } from '../context/ModalContext';
import { VoicePreviewCenter } from '../components/voice/VoicePreviewCenter';
import { PageHeader, Card, Button, Badge } from '../components/ui';
import { AIClient } from '../services/aiClient';

export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme, performanceMode, togglePerformanceMode } = useTheme();
  const { progress, dailyGoal, setDailyGoalMinutes, resetAllProgress } = useProgress();
  const { backendStatus } = useAuth();
  const confirm = useConfirm();
  const showToast = useToast();

  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem('mytech_gemini_api_key') || '';
  });
  const [apiKeySaved, setApiKeySaved] = useState(false);

  const handleSaveApiKey = () => {
    AIClient.setUserCustomKey(apiKey.trim());
    setApiKeySaved(true);
    showToast('Gemini API kaliti muvaffaqiyatli saqlandi', 'success');
    setTimeout(() => setApiKeySaved(false), 2000);
  };

  const handleExportBackup = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `mytech_academy_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Zaxira nusxa (.json) yuklab olindi', 'success');
  };

  const goalOptions = [15, 30, 45, 60];

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      {/* Header */}
      <PageHeader
        badge="PLATFORMA VA TIZIM SOZLAMALARI"
        badgeVariant="cyan"
        title="Sozlamalar"
        description="Tizim ko'rinishi, 3D WebGL grafikasi tezligi, kunlik o'quv maqsadi va sun'iy intellekt sozlamalarini boshqaring."
      />

      {/* 1. Theme Setting */}
      <Card className="p-5 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">Tizim Mavzusi (Appearance)</h2>
          <p className="text-xs text-muted-foreground">O'zingizga qulay qorong'u yoki yorug' rejimni tanlang.</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              if (theme !== 'dark') toggleTheme();
            }}
            className={`p-3.5 rounded-lg border text-left transition-all flex items-center justify-between ${
              theme === 'dark'
                ? 'bg-primary/10 border-primary text-primary font-semibold shadow-sm'
                : 'bg-muted/40 border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Moon className="w-4 h-4 text-primary" />
              <div>
                <div className="text-xs font-semibold text-foreground">Dark Rejim</div>
                <div className="text-[10px] text-muted-foreground font-mono">Studio qorong'i ko'rinish</div>
              </div>
            </div>
            {theme === 'dark' && <Check className="w-4 h-4 text-primary" />}
          </button>

          <button
            onClick={() => {
              if (theme !== 'light') toggleTheme();
            }}
            className={`p-3.5 rounded-lg border text-left transition-all flex items-center justify-between ${
              theme === 'light'
                ? 'bg-primary/10 border-primary text-primary font-semibold shadow-sm'
                : 'bg-muted/40 border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Sun className="w-4 h-4 text-amber-500" />
              <div>
                <div className="text-xs font-semibold text-foreground">Light Rejim</div>
                <div className="text-[10px] text-muted-foreground font-mono">Klassik yorug' ko'rinish</div>
              </div>
            </div>
            {theme === 'light' && <Check className="w-4 h-4 text-primary" />}
          </button>
        </div>
      </Card>

      {/* 2. 3D Graphics Performance Mode */}
      <Card className="p-5 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">3D WebGL Grafikasi & Tezlik</h2>
          <p className="text-xs text-muted-foreground">Kompyuteringiz quvvatiga mos 3D render rejimini belgilang.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={() => {
              if (performanceMode !== 'high') togglePerformanceMode();
            }}
            className={`p-3.5 rounded-lg border text-left transition-all flex items-center justify-between ${
              performanceMode === 'high'
                ? 'bg-primary/10 border-primary text-primary font-semibold shadow-sm'
                : 'bg-muted/40 border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-primary" />
              <div>
                <div className="text-xs font-semibold text-foreground">HD 60FPS (Yuqori Grafika)</div>
                <div className="text-[10px] text-muted-foreground font-mono">Maksimal sifat va antialiasing</div>
              </div>
            </div>
            {performanceMode === 'high' && <Check className="w-4 h-4 text-primary" />}
          </button>

          <button
            onClick={() => {
              if (performanceMode !== 'eco') togglePerformanceMode();
            }}
            className={`p-3.5 rounded-lg border text-left transition-all flex items-center justify-between ${
              performanceMode === 'eco'
                ? 'bg-amber-500/10 border-amber-500 text-amber-500 font-semibold shadow-sm'
                : 'bg-muted/40 border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Cpu className="w-4 h-4 text-amber-500" />
              <div>
                <div className="text-xs font-semibold text-foreground">Eco Rejim (Tejamkor)</div>
                <div className="text-[10px] text-muted-foreground font-mono">Noutbuk batareyasini tejaydi</div>
              </div>
            </div>
            {performanceMode === 'eco' && <Check className="w-4 h-4 text-amber-500" />}
          </button>
        </div>
      </Card>

      {/* 3. Daily Study Goal */}
      <Card className="p-5 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">Kunlik Ta'lim Maqsadi</h2>
          <p className="text-xs text-muted-foreground">Har kuni platformada necha daqiqa o'rganishni rejalashtirasiz?</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {goalOptions.map(minutes => (
            <button
              key={minutes}
              onClick={() => setDailyGoalMinutes(minutes)}
              className={`p-3 rounded-lg border text-center transition-all ${
                dailyGoal.targetMinutes === minutes
                  ? 'bg-primary text-primary-foreground font-bold shadow-sm border-primary'
                  : 'bg-muted/40 border-border text-foreground hover:bg-muted'
              }`}
            >
              <div className="text-sm font-bold">{minutes} daqiqa</div>
              <div className="text-[10px] font-mono opacity-80">kuniga</div>
            </button>
          ))}
        </div>
      </Card>

      {/* 4. AI Mentor (Gemini API Key) */}
      <Card className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Bot className="w-4 h-4 text-primary" />
            <div>
              <h2 className="text-sm font-bold text-foreground">Google Gemini AI Kaliti (Ixtiyoriy)</h2>
              <p className="text-xs text-muted-foreground">
                O'zingizning bepul Gemini API kalitingizni ulasangiz, AI Ustoz yanada tezroq va cheklovlarsiz ishlaydi.
              </p>
            </div>
          </div>
          <Badge variant={apiKey.trim() ? 'success' : 'secondary'} size="sm">
            {apiKey.trim() ? '● Gemini Faol' : '○ Mahalliy Rejim'}
          </Badge>
        </div>

        <div className="flex gap-2">
          <input
            type="password"
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
            placeholder="AIzaSy... kalitingizni kiriting"
            className="flex-1 h-9 bg-muted/40 border border-input rounded-lg px-3 text-xs text-foreground font-mono focus:outline-none focus:border-primary transition-colors"
          />
          <Button
            variant="primary"
            size="sm"
            onClick={handleSaveApiKey}
          >
            {apiKeySaved ? 'Saqlandi! ✓' : 'Saqlash'}
          </Button>
        </div>
        <p className="text-[11px] text-muted-foreground font-mono">
          * Kalit faqat sizning brauzeringizda saqlanadi, tashqi serverlarga yuborilmaydi.
        </p>
      </Card>

      {/* 5. AI Voice & Acoustic Preview Center */}
      <Card className="p-5 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-foreground">AI Ovoz va Akustika Markazi</h2>
          <p className="text-xs text-muted-foreground">
            Ko‘p tilli nutq sintezi, 5 ta AI Companion ovozlarini tinglash va shaxsiy parametrlarni sozlash.
          </p>
        </div>
        <VoicePreviewCenter />
      </Card>

      {/* 6. Database & Storage Status */}
      <Card className="p-5 space-y-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <div>
            <h2 className="text-sm font-bold text-foreground">Ma'lumotlar Saqlanish Holati</h2>
            <p className="text-xs text-muted-foreground">
              Dars progressi, sinf ishlari va uyga vazifalar qayerda saqlanayotganini tekshiring.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-muted/40 border border-border space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-foreground font-medium">Faol Saqlash Muhiti:</span>
            <span className="text-emerald-500 font-semibold">
              {backendStatus.connected && backendStatus.mode === 'cloud' ? '● Supabase Cloud Database' : '● Mahalliy Xotira (LocalStorage)'}
            </span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {backendStatus.connected && backendStatus.mode === 'cloud'
              ? "Barcha o'quv natijalari, testlar va uy vazifalari Supabase bulutli ma'lumotlar bazasida xavfsiz sinxronlashmoqda."
              : "Barcha dars progressi, yozilgan kodlar, sinf ishlari va uy vazifalari sizning brauzeringiz xotirasida (LocalStorage) xavfsiz saqlanmoqda."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExportBackup}
            icon={<Download className="w-3.5 h-3.5 text-primary" />}
          >
            Zaxira Nusxani Yuklash (.json)
          </Button>

          <Button
            variant="destructive"
            size="sm"
            onClick={async () => {
              const confirmed = await confirm({
                title: "Diqqat: Progressni Tozalash",
                description: "Barcha yakunlangan darslar, to'plangan XP ochkolari va saqlangan loyihalar o'chiriladi. Ushbu amalni ortga qaytarib bo'lmaydi. Davom ettirasizmi?",
                confirmText: "Ha, tozalansin",
                cancelText: "Bekor qilish",
                variant: 'danger'
              });
              if (confirmed) {
                resetAllProgress();
                showToast("Barcha ta'lim progressi muvaffaqiyatli tozalandi.", 'info');
              }
            }}
            icon={<RotateCcw className="w-3.5 h-3.5" />}
          >
            Barcha Progressni Tozalash
          </Button>
        </div>
      </Card>
    </div>
  );
};
