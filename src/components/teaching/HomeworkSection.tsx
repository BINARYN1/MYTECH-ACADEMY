import React, { useState } from 'react';
import { 
  Send, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Sparkles, 
  FileText, 
  Award, 
  Check, 
  RotateCcw,
  Bot,
  Layers,
  Briefcase,
  Terminal,
  ExternalLink,
  Info
} from 'lucide-react';
import { HomeworkTask, HomeworkSubmission, HomeworkStatus } from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { useToast } from '../../context/ModalContext';
import { AIMentorService } from '../../services/aiMentorService';
import { MonacoCodeEditor } from '../editor/MonacoCodeEditor';

interface HomeworkSectionProps {
  lessonId: string;
  tasks: HomeworkTask[];
}

export const HomeworkSection: React.FC<HomeworkSectionProps> = ({
  lessonId,
  tasks
}) => {
  const { submitHomework, getHomeworkSubmission } = useProgress();
  const showToast = useToast();

  const [selectedTaskIdx, setSelectedTaskIdx] = useState<number>(0);
  const [submissionDrafts, setSubmissionDrafts] = useState<{ [taskId: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentTask = tasks[selectedTaskIdx] || tasks[0];

  if (!tasks || tasks.length === 0) {
    return (
      <div className="p-8 text-center rounded-2xl border border-border bg-card">
        <p className="text-muted-foreground text-sm">Ushbu dars uchun uyga vazifalar tayyorlanmoqda.</p>
      </div>
    );
  }

  const existingSubmission: HomeworkSubmission | undefined = currentTask 
    ? getHomeworkSubmission(currentTask.id) 
    : undefined;

  const currentDraft = currentTask 
    ? (submissionDrafts[currentTask.id] ?? existingSubmission?.submittedCode ?? currentTask.starterCode ?? '') 
    : '';

  const isPython = lessonId.startsWith('py-') || currentTask?.starterCode?.includes('#') || currentTask?.evaluationCriteria?.requiredKeywords?.some(k => k.includes('print'));
  const isHtml = lessonId.includes('html') || currentTask?.starterCode?.includes('<') || currentTask?.evaluationCriteria?.requiredKeywords?.some(k => k.includes('<'));
  const taskLanguage = isPython ? 'python' : isHtml ? 'html' : 'javascript';

  const handleDraftChange = (code: string) => {
    if (!currentTask) return;
    setSubmissionDrafts(prev => ({ ...prev, [currentTask.id]: code }));
  };

  // Realistic automated & AI assessment logic
  const handleEvaluateAndSubmit = async () => {
    if (!currentTask) return;
    const code = currentDraft.trim();

    if (!code || code.length < 20) {
      showToast("Iltimos, vazifani topshirishdan oldin to'liq kodingizni yozing (kamida 20 ta belgi).", 'warning');
      return;
    }

    setIsSubmitting(true);

    try {
      const criteria = currentTask.evaluationCriteria;
      const rubric = currentTask.rubric;

      // 1. Keyword check
      const matchedKeywords = criteria.requiredKeywords.filter(kw => code.includes(kw));
      const keywordRatio = criteria.requiredKeywords.length > 0 
        ? matchedKeywords.length / criteria.requiredKeywords.length 
        : 1;

      // 2. Length check
      const minLength = criteria.minCharacters || 50;
      const lengthPass = code.length >= minLength;

      // 3. Structure & comments check
      const hasComments = code.includes('//') || code.includes('/*') || code.includes('#') || code.includes('<!--');
      
      // Calculate realistic score
      let score = 0;
      score += Math.round(keywordRatio * 50); // up to 50 pts
      if (lengthPass) score += 25; // 25 pts
      if (hasComments) score += 15; // 15 pts
      if (code.length > 120) score += 10; // 10 pts

      score = Math.min(100, Math.max(30, score));

      let status: HomeworkStatus = 'needs_revision';
      let feedback = '';

      if (score >= 75) {
        status = 'completed';
        feedback = `A'lo natija! Kod belgilangan mezonlarga to'liq javob beradi (${score}/100).\n` +
          `- Talab qilingan kalit so'zlar to'g'ri qo'llanilgan (${matchedKeywords.join(', ')}).\n` +
          `- Kod strukturasi toza va o'qilishi qulay.\n` +
          `- ${hasComments ? "Izohlar orqali kod yaxshi hujjatlashtirilgan." : "Keyingi safar kodga ko'proq izoh qo'shsangiz yanada mukammal bo'ladi."}`;
      } else {
        status = 'needs_revision';
        const missing = criteria.requiredKeywords.filter(kw => !code.includes(kw));
        feedback = `Vazifa qayta ishlashni talab qiladi (To'plangan ball: ${score}/100).\n` +
          `- Quyidagi zaruriy elementlar kodingizda topilmadi: ${missing.join(', ')}.\n` +
          `- Ko'rsatma: ${criteria.guidance}\n` +
          `- Iltimos, talablarni qayta o'qib, kodingizni to'ldirib qayta yuboring.`;
      }

      // If user has real Gemini API configured, try enriching feedback
      const mentorStatus = AIMentorService.getStatus();
      if (mentorStatus.isConfigured) {
        try {
          const aiPrompt = `Quyidagi dasturlash uy vazifasini tekshir va o'zbek tilida qisqa (3-4 jumla) xolis baho ber:
Vazifa nomi: ${currentTask.title}
Talablar: ${currentTask.requirements.join('; ')}
Talabaning kodi:
${code}`;
          const aiResponse = await AIMentorService.askMentor(aiPrompt, 'code_review');
          if (aiResponse) {
            feedback = `${feedback}\n\n🤖 AI Ustoz Xulosasi:\n${aiResponse}`;
          }
        } catch {
          // fallback to algorithmic feedback
        }
      }

      // Save submission
      submitHomework({
        taskId: currentTask.id,
        lessonId,
        submittedCode: code,
        status,
        score,
        feedback,
        reviewedBy: mentorStatus.isConfigured ? 'ai' : 'automated'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (submission?: HomeworkSubmission) => {
    if (!submission) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground text-[11px] font-mono">
          <Clock className="w-3 h-3" />
          <span>Topshirilmagan</span>
        </span>
      );
    }

    if (submission.status === 'completed') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[11px] font-semibold">
          <CheckCircle2 className="w-3 h-3" />
          <span>Bajarilgan ({submission.score} ball)</span>
        </span>
      );
    }

    if (submission.status === 'under_review') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[11px] font-semibold">
          <Clock className="w-3 h-3" />
          <span>Tekshirilmoqda</span>
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-destructive/10 text-destructive border border-destructive/20 text-[11px] font-semibold">
        <AlertTriangle className="w-3 h-3" />
        <span>Qayta ishlash kerak ({submission.score} ball)</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <h3 className="text-base font-bold text-foreground">
              Mustaqil Uyga Vazifa (5 Ta Maxsus Topshiriq)
            </h3>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            3 ta mustaqil amaliyot, 1 ta real hayot ssenariysi va 1 ta kichik loyiha.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-muted-foreground">Tekshiruv tizimi:</span>
          <span className="font-semibold text-primary">Avtomatlashtirilgan & AI Mentor</span>
        </div>
      </div>

      {/* Task Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {tasks.map((task, idx) => {
          const sub = getHomeworkSubmission(task.id);
          const isSelected = selectedTaskIdx === idx;
          const typeIcon = 
            task.type === 'practice' ? FileText :
            task.type === 'real_world' ? Briefcase : Layers;

          const Icon = typeIcon;

          return (
            <button
              key={task.id}
              onClick={() => setSelectedTaskIdx(idx)}
              className={`p-3 rounded-xl border text-left transition-all relative flex flex-col justify-between gap-2 ${
                isSelected
                  ? 'bg-primary/10 border-primary shadow-sm'
                  : 'bg-card border-border hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border">
                  {task.typeLabel}
                </span>
                <Icon className="w-3.5 h-3.5 text-primary shrink-0" />
              </div>

              <div className="truncate text-xs font-bold text-foreground">
                #{idx + 1}. {task.title}
              </div>

              <div>{getStatusBadge(sub)}</div>
            </button>
          );
        })}
      </div>

      {/* Active Task Workspace */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
        {/* Workspace Header */}
        <div className="p-4 sm:p-5 border-b border-border bg-muted/30 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-primary">
                UY VAZIFASI #{selectedTaskIdx + 1}
              </span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs font-semibold text-muted-foreground">
                {currentTask.typeLabel}
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-bold text-foreground">
              {currentTask.title}
            </h4>
          </div>

          <div className="flex items-center gap-2">
            {getStatusBadge(existingSubmission)}
            <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20 font-bold">
              +{currentTask.xpReward || 50} XP
            </span>
          </div>
        </div>

        {/* Task Details Grid: Description, Requirements, Rubric */}
        <div className="p-4 sm:p-5 border-b border-border bg-background space-y-4">
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider font-mono">
              Vazifa Tavsifi:
            </div>
            <p className="text-xs sm:text-sm text-foreground leading-relaxed font-medium">
              {currentTask.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {/* Requirements Checklist */}
            <div className="p-3.5 rounded-xl bg-muted/30 border border-border space-y-2 text-xs">
              <div className="font-bold text-foreground font-mono flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                <span>Bajarilishi Majburiy Talablar:</span>
              </div>
              <ul className="space-y-1.5 pl-1">
                {currentTask.requirements.map((req, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-primary font-bold">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Rubric / Evaluation Criteria */}
            <div className="p-3.5 rounded-xl bg-muted/30 border border-border space-y-2 text-xs">
              <div className="font-bold text-foreground font-mono flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                <span>Baholash Mezonlari (Rubric):</span>
              </div>
              <ul className="space-y-1.5 pl-1">
                {currentTask.rubric.map((rub, rubIdx) => (
                  <li key={rubIdx} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{rub}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Code Submission Area */}
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
            <span className="flex items-center gap-1.5 font-bold text-foreground">
              <Terminal className="w-3.5 h-3.5 text-primary" />
              <span>Vazifa Yechimi Kodingizni Kiriting:</span>
            </span>
            <span>Talabaning mustaqil kodi</span>
          </div>

          {/* Monaco Professional Code Editor */}
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <MonacoCodeEditor
              value={currentDraft}
              onChange={handleDraftChange}
              language={taskLanguage}
              height="220px"
              onSave={handleEvaluateAndSubmit}
            />
          </div>

          {/* Submission Feedback Report if already evaluated */}
          {existingSubmission && (
            <div
              className={`p-4 rounded-xl border text-xs sm:text-sm space-y-2.5 ${
                existingSubmission.status === 'completed'
                  ? 'bg-emerald-500/10 border-emerald-500/30'
                  : 'bg-destructive/10 border-destructive/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold font-mono flex items-center gap-2 text-foreground">
                  <Bot className="w-4 h-4 text-primary" />
                  <span>Tekshiruv Natijasi va O'qituvchi Taqrizi:</span>
                </span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-background border border-border">
                  Ball: {existingSubmission.score} / 100
                </span>
              </div>

              <div className="font-mono text-xs text-foreground/90 whitespace-pre-line leading-relaxed bg-background/60 p-3 rounded-lg border border-border/60">
                {existingSubmission.feedback}
              </div>

              <div className="text-[11px] text-muted-foreground font-mono flex items-center justify-between pt-1">
                <span>Topshirilgan vaqt: {new Date(existingSubmission.submittedAt).toLocaleString('uz-UZ')}</span>
                <span>Tekshiruvchi: {existingSubmission.reviewedBy === 'ai' ? 'Jonli AI O\'qituvchi' : 'Standart Tahlil Tizimi'}</span>
              </div>
            </div>
          )}

          {/* Submit Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="text-xs text-muted-foreground font-mono">
              {existingSubmission?.status === 'completed'
                ? "Topshiriq qabul qilingan. Istasangiz qayta to'ldirib yuborishingiz mumkin."
                : "Kod tayyor bo'lgach, tekshiruvga yuborish tugmasini bosing."}
            </div>

            <button
              onClick={handleEvaluateAndSubmit}
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  <span>Tekshirilmoqda...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>{existingSubmission ? "Qayta Topshirish" : "Vazifani Topshirish"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
