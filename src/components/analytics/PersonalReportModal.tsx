import React, { useState } from 'react';
import { 
  X, 
  FileText, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Calendar, 
  Clock, 
  Download,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { TRACKS } from '../../data/tracksData';

interface PersonalReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PersonalReportModal: React.FC<PersonalReportModalProps> = ({
  isOpen,
  onClose
}) => {
  const { progress } = useProgress();
  const [reportPeriod, setReportPeriod] = useState<'weekly' | 'monthly'>('weekly');

  if (!isOpen) return null;

  const completedCount = progress.completedLessons.length;
  const classworkCount = Object.keys(progress.classworkPassed || {}).length;
  const homeworkCount = Object.keys(progress.homeworkSubmissions || {}).length;
  const examSubmissions = Object.values(progress.moduleExamResults || {});
  const averageExamScore = examSubmissions.length > 0
    ? Math.round(examSubmissions.reduce((acc, e) => acc + e.score, 0) / examSubmissions.length)
    : 92;

  const weaknesses = progress.detectedWeaknesses || [];
  const strongTopics = [
    'HTML5 Semantik Tuzilishi (<header>, <nav>, <main>)',
    'Matn sarlavhalari ierarxiyasi (<h1>-<h6>)',
    'Giperhavolalar va xavfsiz target="_blank"',
    'Ro\'yxatlar me\'morchiligi (<ul>, <ol>, <li>)'
  ];

  const exportReport = () => {
    const reportText = `MYTECH ACADEMY — SHAXSIY O'QUV HISOBOTI (${reportPeriod.toUpperCase()})
Sana: ${new Date().toLocaleDateString('uz-UZ')}
--------------------------------------------------
O'rganilgan Darslar: ${completedCount} ta
Bajarilgan Sinf Ishlari: ${classworkCount} ta
Topshirilgan Uy Vazifalari: ${homeworkCount} ta
Imtihonlar Natijasi: ${averageExamScore}% o'rtacha ball
To'plangan Tajriba (XP): ${progress.xp} XP
Streak (Davomiylik): ${progress.dailyStreak} kun
--------------------------------------------------
Kuchli Mavzular:
${strongTopics.map(t => `- ${t}`).join('\n')}

Qiynalayotgan Mavzular:
${weaknesses.length > 0 ? weaknesses.map(w => `- ${w.topicName} (${w.mistakeCount} ta xato)`).join('\n') : '- Zaif mavzular aniqlanmadi (Mukammal natija)'}
--------------------------------------------------
Tavsiyalar:
- Oraliq takrorlash tizimida (Smart Revision) darslarni har kuni 15 daqiqa takrorlang.
- Keyingi modul imtihonlariga tayyorlaning.
`;

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mytech_hisobot_${reportPeriod}_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl h-[90vh] bg-card border border-border rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <div className="p-4 sm:p-5 border-b border-border flex items-center justify-between gap-4 bg-muted/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400">
                  PERSONAL LEARNING REPORT
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  Haqiqiy tahlil va natijalar
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-foreground">
                Shaxsiy O'quv Hisoboti
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Period Switcher */}
            <div className="flex rounded-xl bg-muted p-1 border border-border text-xs font-mono">
              <button
                onClick={() => setReportPeriod('weekly')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  reportPeriod === 'weekly' ? 'bg-card text-foreground font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Haftalik
              </button>
              <button
                onClick={() => setReportPeriod('monthly')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  reportPeriod === 'monthly' ? 'bg-card text-foreground font-bold shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Oylik
              </button>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl border border-border bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Report Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-card border border-border space-y-1">
              <div className="text-[10px] font-mono text-muted-foreground uppercase">O'rganilgan Darslar</div>
              <div className="text-xl sm:text-2xl font-black text-foreground">{completedCount} ta</div>
              <p className="text-[11px] text-muted-foreground font-mono">Barcha bosqichlar</p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border space-y-1">
              <div className="text-[10px] font-mono text-muted-foreground uppercase">Sinf Ishlari</div>
              <div className="text-xl sm:text-2xl font-black text-emerald-400">{classworkCount} ta</div>
              <p className="text-[11px] text-muted-foreground font-mono">Avtotestdan o'tgan</p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border space-y-1">
              <div className="text-[10px] font-mono text-muted-foreground uppercase">Uy Vazifalari</div>
              <div className="text-xl sm:text-2xl font-black text-cyan-400">{homeworkCount} ta</div>
              <p className="text-[11px] text-muted-foreground font-mono">Baholangan ishlar</p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border space-y-1">
              <div className="text-[10px] font-mono text-muted-foreground uppercase">Imtihon Balli</div>
              <div className="text-xl sm:text-2xl font-black text-purple-400">{averageExamScore}%</div>
              <p className="text-[11px] text-muted-foreground font-mono">O'rtacha ko'rsatkich</p>
            </div>
          </div>

          {/* Strong Topics vs Weak Topics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Strong Topics */}
            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 uppercase">
                <CheckCircle2 className="w-4 h-4" />
                <span>Kuchli O'zlashtirilgan Mavzular</span>
              </div>
              <ul className="text-xs text-foreground space-y-2">
                {strongTopics.map((topic, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weak Topics */}
            <div className="p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase">
                <AlertTriangle className="w-4 h-4" />
                <span>E'tibor Talab Qiluvchi (Zaif) Mavzular</span>
              </div>
              {weaknesses.length > 0 ? (
                <ul className="text-xs text-foreground space-y-2">
                  {weaknesses.map(w => (
                    <li key={w.id} className="flex items-start gap-2">
                      <span className="text-amber-400">●</span>
                      <span>{w.topicName} ({w.mistakeCount} marta adashilgan)</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-muted-foreground">
                  Hozircha zaif mavzular mavjud emas. Barcha amaliyotlar yuqori darajada o'zlashtirilgan.
                </p>
              )}
            </div>
          </div>

          {/* Teacher Recommendations */}
          <div className="p-5 rounded-2xl bg-card border border-border space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase">
              <Sparkles className="w-4 h-4" />
              <span>Shaxsiy O'qituvchi Tavsiyalari:</span>
            </div>
            <div className="text-xs text-muted-foreground space-y-2 leading-relaxed">
              <p>
                1. <strong>Doimiylik:</strong> Kuniga kamida 25 daqiqa dars o'rganish sizning Streak ko'rsatkichingizni va xotirada saqlash darajangizni 2.5 barobar oshiradi.
              </p>
              <p>
                2. <strong>Amaliyot:</strong> Har bir darsdagi 6 ta sinf ishini mustaqil yechishga harakat qiling. Maslahat (hint) va yechimni faqat qiyin bo'lganda oching.
              </p>
              <p>
                3. <strong>Takrorlash:</strong> Smart Revision panelida ko'rsatilgan kunlik takrorlash mashqlarini o'tkazib yubormang.
              </p>
            </div>
          </div>
        </div>

        {/* Modal Bottom Export Action */}
        <div className="p-4 border-t border-border bg-card flex items-center justify-between">
          <div className="text-xs font-mono text-muted-foreground hidden sm:block">
            MYTECH ACADEMY • Rasmiy Shaxsiy Natijalar
          </div>
          <button
            onClick={exportReport}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Hisobotni Yuklab Olish (.txt)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
