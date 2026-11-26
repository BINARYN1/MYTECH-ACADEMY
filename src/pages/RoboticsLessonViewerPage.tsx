import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Circle, 
  Clock, 
  Award, 
  Cpu, 
  Terminal, 
  ExternalLink, 
  Code2, 
  BookOpen, 
  Layers, 
  HelpCircle, 
  Play, 
  Check, 
  Copy,
  ChevronRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ROBOTICS_CURRICULUM } from '../data/robotics/roboticsCurriculum';
import { RoboticsSimulatorBridge } from '../components/robotics/RoboticsSimulatorBridge';
import { AIRoboticsMentorPanel } from '../components/robotics/AIRoboticsMentorPanel';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ModalContext';
import { PageHeader, Card, Badge, Button, ProgressBar } from '../components/ui';

export const RoboticsLessonViewerPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { progress, markLessonComplete, isLessonCompleted } = useProgress();
  const showToast = useToast();

  const lesson = ROBOTICS_CURRICULUM.find(l => l.id === lessonId || l.slug === lessonId) || ROBOTICS_CURRICULUM[0];
  const isCompleted = isLessonCompleted(lesson.id);

  const [activeStep, setActiveStep] = useState<number>(1);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [bridgeOpen, setBridgeOpen] = useState(false);

  const currentIndex = ROBOTICS_CURRICULUM.findIndex(l => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? ROBOTICS_CURRICULUM[currentIndex - 1] : null;
  const nextLesson = currentIndex < ROBOTICS_CURRICULUM.length - 1 ? ROBOTICS_CURRICULUM[currentIndex + 1] : null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(lesson.codeSnippet.code);
    setCopiedCode(true);
    showToast('Kod xotiraga nusxalandi!', 'success');
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleAnswerSelect = (qIdx: number, optIdx: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleCheckQuiz = () => {
    setQuizSubmitted(true);
    const total = lesson.knowledgeCheck.length;
    let correct = 0;
    lesson.knowledgeCheck.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) correct++;
    });

    if (correct === total && !isCompleted) {
      markLessonComplete(lesson.id, lesson.xpReward);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      showToast(`Tabriklaymiz! +${lesson.xpReward} XP muvaffaqiyatli qo'shildi!`, 'success');
    } else {
      showToast(`Natija: ${correct} / ${total} ta to'g'ri javob`, correct > 0 ? 'info' : 'error');
    }
  };

  const stepsList = [
    { num: 1, label: '1. Maqsad va Nazariya' },
    { num: 2, label: '2. Sxema va Ulanish' },
    { num: 3, label: '3. Amaliy Mashg\'ulot' },
    { num: 4, label: '4. Kod Tahlili' },
    { num: 5, label: '5. Bilimni Sinash' }
  ];

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      {/* Top Back Navigation */}
      <div className="flex items-center justify-between">
        <Link
          to="/robotics"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9AA8BD] hover:text-[#F3F6FC] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Robototexnika Akademiyasiga Qaytish</span>
        </Link>

        <div className="flex items-center gap-2">
          {isCompleted && (
            <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#C7F36B]">
              <CheckCircle2 className="w-4 h-4" />
              <span>O'zlashtirilgan (+{lesson.xpReward} XP)</span>
            </span>
          )}
        </div>
      </div>

      {/* Lesson Header Banner */}
      <Card className="p-6 bg-[#111A29] border-[#253148] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="cyan" size="sm">
              {lesson.tier.toUpperCase()} TIER
            </Badge>
            <span className="text-xs font-mono text-[#9AA8BD]">•</span>
            <span className="text-xs font-mono text-[#9AA8BD]">
              {lesson.durationMinutes} daqiqa
            </span>
            <span className="text-xs font-mono text-[#9AA8BD]">•</span>
            <span className="text-xs font-mono text-[#C7F36B] font-semibold">
              +{lesson.xpReward} XP
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setBridgeOpen(true)}
              icon={<Play className="w-3.5 h-3.5 fill-current text-[#8AB4FF]" />}
            >
              Simulyatorda Ochish
            </Button>
          </div>
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#F3F6FC] tracking-tight">
            {lesson.titleUz}
          </h1>
          <p className="text-xs sm:text-sm text-[#9AA8BD] mt-1.5 leading-relaxed">
            {lesson.objective}
          </p>
        </div>

        {/* 5-Step Horizontal Breadcrumb Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-[#253148]">
          {stepsList.map(step => (
            <button
              key={step.num}
              onClick={() => setActiveStep(step.num)}
              className={`p-2.5 rounded-lg border text-left text-xs font-mono transition-all ${
                activeStep === step.num
                  ? 'bg-[#8AB4FF] text-[#080B12] font-bold border-[#8AB4FF] shadow-sm'
                  : 'bg-[#080B12] text-[#9AA8BD] border-[#253148] hover:text-[#F3F6FC]'
              }`}
            >
              {step.label}
            </button>
          ))}
        </div>
      </Card>

      {/* STEP 1: Simple Explanation & Objective */}
      {activeStep === 1 && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold text-xs font-mono">
              01
            </div>
            <h3 className="text-base font-bold text-[#F3F6FC]">
              Darsning Nazariy Tushuntirishi & Maqsadi
            </h3>
          </div>

          <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#8AB4FF] font-semibold">
              KONSEPSIYA VA SODDA ANALOGIYA:
            </h4>
            <p className="text-xs sm:text-sm text-[#F3F6FC] leading-relaxed">
              {lesson.simpleExplanation}
            </p>
          </div>

          <div className="flex justify-end pt-2">
            <Button variant="primary" size="md" onClick={() => setActiveStep(2)} icon={<ArrowRight className="w-4 h-4" />}>
              Keyingi: Sxema va Ulanish
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 2: Visual Illustration & Pinouts */}
      {activeStep === 2 && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold text-xs font-mono">
              02
            </div>
            <h3 className="text-base font-bold text-[#F3F6FC]">
              Vizual Sxema va Komponentlar Pinouti
            </h3>
          </div>

          <p className="text-xs text-[#9AA8BD]">
            {lesson.visualIllustration.description}
          </p>

          {/* ASCII / Schematic Diagram */}
          <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] font-mono text-xs text-[#8AB4FF] overflow-x-auto select-text">
            <pre className="leading-relaxed">
              {lesson.visualIllustration.asciiDiagram}
            </pre>
          </div>

          {/* Connections Table */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA8BD] font-semibold">
              Simlar va Pinlar Ulanish Jadvali:
            </h4>
            <div className="border border-[#253148] rounded-lg overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#0E1420] text-[#9AA8BD] font-mono border-b border-[#253148]">
                  <tr>
                    <th className="p-2.5">Qayerdan</th>
                    <th className="p-2.5">Qayerga</th>
                    <th className="p-2.5">Vazifasi & Izoh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#253148] font-mono text-[11px]">
                  {lesson.visualIllustration.connections.map((c, i) => (
                    <tr key={i} className="hover:bg-[#151E2C]/50">
                      <td className="p-2.5 text-[#8AB4FF]">{c.from}</td>
                      <td className="p-2.5 text-[#C7F36B]">{c.to}</td>
                      <td className="p-2.5 text-[#9AA8BD] font-sans text-xs">{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" size="sm" onClick={() => setActiveStep(1)} icon={<ArrowLeft className="w-3.5 h-3.5" />}>
              Oldingisi
            </Button>
            <Button variant="primary" size="md" onClick={() => setActiveStep(3)} icon={<ArrowRight className="w-4 h-4" />}>
              Keyingi: Amaliy Mashg'ulot
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 3: Practical Activity */}
      {activeStep === 3 && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold text-xs font-mono">
              03
            </div>
            <h3 className="text-base font-bold text-[#F3F6FC]">
              Amaliy Mashq va Tajriba
            </h3>
          </div>

          <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#C7F36B] font-semibold">
              ASOSIY AMALIY VAZIFA:
            </h4>
            <p className="text-xs sm:text-sm text-[#F3F6FC] leading-relaxed">
              {lesson.practicalActivity.task}
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA8BD] font-semibold">
              Bajarish Bosqichlari:
            </h4>
            <div className="space-y-2">
              {lesson.practicalActivity.steps.map((st, i) => (
                <div key={i} className="p-3 rounded-lg bg-[#080B12] border border-[#253148] flex items-start gap-3 text-xs">
                  <span className="w-5 h-5 rounded-full bg-[#8AB4FF]/10 text-[#8AB4FF] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-[#F3F6FC] leading-relaxed">{st}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#151E2C] border border-[#253148] space-y-1.5 text-xs">
            <span className="font-mono text-[#8AB4FF] font-semibold block">⚡ QO'SHIMCHA CHALLENGE (Qiyinroq vazifa):</span>
            <p className="text-[#9AA8BD]">{lesson.practicalActivity.challengeTask}</p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" size="sm" onClick={() => setActiveStep(2)} icon={<ArrowLeft className="w-3.5 h-3.5" />}>
              Oldingisi
            </Button>
            <Button variant="primary" size="md" onClick={() => setActiveStep(4)} icon={<ArrowRight className="w-4 h-4" />}>
              Keyingi: Kod Tahlili
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 4: Code Explanation & Line by Line Breakdown */}
      {activeStep === 4 && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold text-xs font-mono">
                04
              </div>
              <h3 className="text-base font-bold text-[#F3F6FC]">
                Dastur Kodi va Qatorma-qator Tahlil
              </h3>
            </div>

            <Button variant="outline" size="sm" onClick={handleCopyCode} icon={copiedCode ? <Check className="w-3.5 h-3.5 text-[#C7F36B]" /> : <Copy className="w-3.5 h-3.5" />}>
              {copiedCode ? 'Nusxalandi' : 'Kodni Nusxalash'}
            </Button>
          </div>

          {/* Code Viewer */}
          <div className="rounded-xl bg-[#080B12] border border-[#253148] p-4 font-mono text-xs text-[#8AB4FF] overflow-x-auto select-text">
            <pre className="leading-relaxed">
              <code>{lesson.codeSnippet.code}</code>
            </pre>
          </div>

          {/* Line by Line breakdown cards */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA8BD] font-semibold">
              Muhim Qatorlar Tushuntirishi:
            </h4>
            <div className="space-y-2">
              {lesson.codeSnippet.lineExplanations.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-[#080B12] border border-[#253148] space-y-1 text-xs">
                  <div className="font-mono text-[#8AB4FF] font-semibold">{item.lines}</div>
                  <p className="text-[#9AA8BD]">{item.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" size="sm" onClick={() => setActiveStep(3)} icon={<ArrowLeft className="w-3.5 h-3.5" />}>
              Oldingisi
            </Button>
            <Button variant="primary" size="md" onClick={() => setActiveStep(5)} icon={<ArrowRight className="w-4 h-4" />}>
              Keyingi: Bilimni Sinash
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 5: Knowledge Check (Quiz) & Completion Tracking */}
      {activeStep === 5 && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold text-xs font-mono">
              05
            </div>
            <h3 className="text-base font-bold text-[#F3F6FC]">
              Bilimni Sinash va Darsni Yakunlash
            </h3>
          </div>

          <div className="space-y-4">
            {lesson.knowledgeCheck.map((q, qIdx) => {
              const selected = selectedAnswers[qIdx];
              const isCorrect = selected === q.correctIndex;
              return (
                <div key={qIdx} className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-3 text-xs">
                  <div className="font-semibold text-[#F3F6FC] text-sm">
                    {qIdx + 1}. {q.question}
                  </div>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = selected === optIdx;
                      let btnStyle = 'bg-[#111A29] border-[#253148] text-[#9AA8BD] hover:text-[#F3F6FC] hover:border-[#8AB4FF]/40';
                      if (isChosen) {
                        btnStyle = 'bg-[#8AB4FF]/10 text-[#8AB4FF] border-[#8AB4FF] font-semibold';
                      }
                      if (quizSubmitted) {
                        if (optIdx === q.correctIndex) {
                          btnStyle = 'bg-[#C7F36B]/15 text-[#C7F36B] border-[#C7F36B] font-semibold';
                        } else if (isChosen && !isCorrect) {
                          btnStyle = 'bg-rose-500/15 text-rose-400 border-rose-500 font-semibold';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={quizSubmitted}
                          onClick={() => handleAnswerSelect(qIdx, optIdx)}
                          className={`w-full p-2.5 rounded-lg border text-left transition-all ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="p-2.5 rounded-lg bg-[#151E2C] text-[#9AA8BD] text-[11px] leading-relaxed">
                      💡 <strong>Izoh:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!quizSubmitted ? (
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleCheckQuiz}
              disabled={Object.keys(selectedAnswers).length < lesson.knowledgeCheck.length}
            >
              Javoblarni Tekshirish & Darsni Yakunlash
            </Button>
          ) : (
            <div className="p-4 rounded-xl bg-[#0E1420] border border-[#253148] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#C7F36B]" />
                <div>
                  <div className="font-bold text-[#F3F6FC] text-sm">Dars muvaffaqiyatli topshirildi!</div>
                  <span className="text-xs text-[#9AA8BD]">+{lesson.xpReward} XP yozildi. Keyingi bosqichga o'tishingiz mumkin.</span>
                </div>
              </div>

              {nextLesson && (
                <Link to={`/robotics/lesson/${nextLesson.id}`}>
                  <Button variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />}>
                    Keyingi Darsga O'tish
                  </Button>
                </Link>
              )}
            </div>
          )}
        </Card>
      )}

      {/* Embedded AI Robotics Mentor Assistant Panel */}
      <AIRoboticsMentorPanel
        currentCode={lesson.codeSnippet.code}
        lessonTitle={lesson.titleUz}
      />

      {/* Simulator Bridge Modal */}
      {bridgeOpen && (
        <RoboticsSimulatorBridge
          isOpen={true}
          onClose={() => setBridgeOpen(false)}
          projectTitle={lesson.titleUz}
          starterCode={lesson.codeSnippet.code}
          schematicSummary={lesson.visualIllustration.title}
          simulatorUrl={lesson.simulatorLink?.url}
          platform={lesson.simulatorLink?.platform}
        />
      )}
    </div>
  );
};
