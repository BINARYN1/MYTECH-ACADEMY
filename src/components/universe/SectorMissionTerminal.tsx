import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Play, 
  RotateCcw, 
  ArrowRight, 
  Sparkles, 
  HelpCircle, 
  Terminal, 
  Eye, 
  Code2, 
  BookOpen, 
  Zap, 
  X,
  Lock,
  Award
} from 'lucide-react';
import { WorldSectorNode, LearningWorldId } from '../../types/universe';
import { UniverseProgressionService } from '../../services/universeProgressionService';
import { MonacoCodeEditor } from '../editor/MonacoCodeEditor';
import { pyodideRunner } from '../../services/pyodideRunner';
import { useProgress } from '../../context/ProgressContext';
import { Button, Badge, Card } from '../ui';

interface SectorMissionTerminalProps {
  sector: WorldSectorNode;
  worldId: LearningWorldId;
  worldName: string;
  isCompleted: boolean;
  onClose: () => void;
  onCompletedSuccess: (sectorId: string, awardedXP: number, nextSector?: WorldSectorNode) => void;
}

export const SectorMissionTerminal: React.FC<SectorMissionTerminalProps> = ({
  sector,
  worldId,
  worldName,
  isCompleted: initialCompleted,
  onClose,
  onCompletedSuccess
}) => {
  const { markLessonComplete, triggerCelebration } = useProgress();
  const [code, setCode] = useState(sector.starterCode);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [validationResults, setValidationResults] = useState<{
    tested: boolean;
    allPassed: boolean;
    results: { id: string; label: string; passed: boolean; message: string; hint?: string }[];
  }>({
    tested: false,
    allPassed: false,
    results: []
  });

  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedState, setCompletedState] = useState(initialCompleted);
  const [earnedXP, setEarnedXP] = useState(0);
  const [pythonOutput, setPythonOutput] = useState<string>('');

  // Reset editor when sector changes
  useEffect(() => {
    setCode(sector.starterCode);
    setValidationResults({ tested: false, allPassed: false, results: [] });
    setRevealedHints(0);
    setCompletedState(initialCompleted);
    setPythonOutput('');
  }, [sector.id, initialCompleted]);

  // Handle Code Validation
  const handleRunValidation = async () => {
    setIsSubmitting(true);

    try {
      // 1. Python specific runtime execution if language is Python
      if (sector.language === 'python') {
        const pyResult = await pyodideRunner.executeCode(code);
        if (pyResult.stdout) {
          setPythonOutput(pyResult.stdout);
        } else if (pyResult.stderr) {
          setPythonOutput(`Xatolik: ${pyResult.stderr}`);
        }
      }

      // 2. Validate against sector rules
      const ruleResults = sector.validationRules.map((rule) => {
        let passed = false;
        try {
          passed = rule.check(code);
        } catch (e) {
          passed = false;
        }

        return {
          id: rule.id,
          label: rule.label,
          passed,
          message: passed ? 'Muvaffaqiyatli tekshirildi' : rule.errorMessage,
          hint: rule.hint
        };
      });

      const allPassed = ruleResults.length > 0 && ruleResults.every((r) => r.passed);

      setValidationResults({
        tested: true,
        allPassed,
        results: ruleResults
      });

      // 3. If passed and not previously completed, save and award XP
      if (allPassed && !completedState) {
        triggerCelebration();
        const outcome = await UniverseProgressionService.completeSectorNode(worldId, sector);
        
        if (sector.lessonId) {
          markLessonComplete(sector.lessonId, outcome.awardedXP);
        }

        setCompletedState(true);
        setEarnedXP(outcome.awardedXP);
        onCompletedSuccess(sector.id, outcome.awardedXP, outcome.nextSector);
      }
    } catch (err) {
      console.error('Validation error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetCode = () => {
    setCode(sector.starterCode);
    setValidationResults({ tested: false, allPassed: false, results: [] });
    setPythonOutput('');
  };

  const handleRevealNextHint = () => {
    if (revealedHints < sector.hints.length) {
      setRevealedHints((h) => h + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md">
      <div className="w-full max-w-6xl h-[92vh] flex flex-col bg-[#080B12] rounded-2xl border border-[#253148] shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#111A29] border-b border-[#253148]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            </div>
            <div className="h-4 w-px bg-[#253148]" />
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#8AB4FF]" />
              <span className="text-xs font-mono font-bold text-[#F3F6FC]">{worldName}</span>
              <span className="text-xs text-[#9AA8BD] font-mono">/</span>
              <span className="text-xs font-mono text-[#8AB4FF]">{sector.title}</span>
            </div>
            <Badge variant={sector.type === 'boss' ? 'destructive' : 'cyan'} size="sm">
              {sector.type.toUpperCase()}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#080B12] border border-[#253148] text-xs font-mono text-[#F59E0B]">
              <Zap className="w-3.5 h-3.5" />
              <span>+{sector.xpReward} XP</span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Terminal Workspace Split */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 divide-y lg:divide-y-0 lg:divide-x divide-[#253148]">
          
          {/* Left Column: Objectives, Theory, Instructions, Validation checklist (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col h-full overflow-y-auto p-5 space-y-5 bg-[#0D131F]">
            
            {/* Sector Title and Overview */}
            <div className="space-y-1">
              <div className="text-[11px] font-mono text-[#8AB4FF] uppercase tracking-wider">
                {sector.titleUz}
              </div>
              <h2 className="text-lg font-bold font-mono text-[#F3F6FC]">{sector.title}</h2>
              <p className="text-xs text-[#9AA8BD] leading-relaxed">{sector.description}</p>
            </div>

            {/* Objective Box */}
            <div className="p-3.5 rounded-xl bg-[#111A29] border border-[#253148] space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#38BDF8]">
                <Sparkles className="w-4 h-4" />
                <span>Asosiy Maqsad</span>
              </div>
              <p className="text-xs text-[#F3F6FC] leading-relaxed font-sans">{sector.objective}</p>
            </div>

            {/* Theory Summary */}
            <div className="p-3.5 rounded-xl bg-[#111A29] border border-[#253148] space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#8AB4FF]">
                <BookOpen className="w-4 h-4" />
                <span>Nazariy Ma'lumot</span>
              </div>
              <p className="text-xs text-[#9AA8BD] leading-relaxed font-sans">{sector.theorySummary}</p>
            </div>

            {/* Automated Validation Rules Checklist */}
            <div className="p-3.5 rounded-xl bg-[#111A29] border border-[#253148] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#F3F6FC]">
                  Tekshiruv Qoidalari ({sector.validationRules.length})
                </span>
                {validationResults.tested && (
                  <Badge variant={validationResults.allPassed ? 'success' : 'destructive'} size="sm">
                    {validationResults.allPassed ? 'HAMMASI TO\'G\'RI' : 'XATOLIKLAR MAVJUD'}
                  </Badge>
                )}
              </div>

              <div className="space-y-2">
                {sector.validationRules.map((rule, idx) => {
                  const check = validationResults.results.find((r) => r.id === rule.id);
                  const isPassed = check?.passed;

                  return (
                    <div
                      key={rule.id}
                      className={`p-2.5 rounded-lg border text-xs font-mono space-y-1 transition-all ${
                        check
                          ? isPassed
                            ? 'bg-[#080B12] border-[#10B981]/50 text-[#F3F6FC]'
                            : 'bg-[#151E2C] border-[#EF4444]/50 text-[#EF4444]'
                          : 'bg-[#080B12] border-[#253148] text-[#9AA8BD]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {check ? (
                          isPassed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-[#EF4444] shrink-0" />
                          )
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-[#64748B] shrink-0" />
                        )}
                        <span className="font-bold">{idx + 1}. {rule.label}</span>
                      </div>

                      {check && !isPassed && (
                        <div className="text-[11px] text-[#EF4444] pl-5">{check.message}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Progressive Hints Section */}
            {sector.hints && sector.hints.length > 0 && (
              <div className="p-3.5 rounded-xl bg-[#111A29] border border-[#253148] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#F59E0B]">
                    <HelpCircle className="w-4 h-4" />
                    <span>Maslahatlar ({revealedHints}/{sector.hints.length})</span>
                  </div>
                  {revealedHints < sector.hints.length && (
                    <button
                      onClick={handleRevealNextHint}
                      className="text-[11px] font-mono text-[#8AB4FF] hover:underline"
                    >
                      Maslahatni ochish (+1)
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  {sector.hints.slice(0, revealedHints).map((hint, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-[#080B12] border border-[#253148] text-xs font-sans text-[#F3F6FC] leading-relaxed"
                    >
                      <span className="font-mono text-[#F59E0B] font-bold mr-1.5">{idx + 1}.</span>
                      {hint}
                    </div>
                  ))}
                  {revealedHints === 0 && (
                    <p className="text-[11px] text-[#9AA8BD] italic">
                      Agar topshiriqda qiyinchilik tug'ilsa, yordamchi maslahatni bosing.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Interactive Code Editor & Live Preview (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col h-full bg-[#080B12]">
            
            {/* Editor Toolbar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#111A29] border-b border-[#253148]">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('editor')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    activeTab === 'editor'
                      ? 'bg-[#151E2C] text-[#8AB4FF] border border-[#8AB4FF]'
                      : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Kod Muharriri ({sector.language.toUpperCase()})</span>
                </button>

                {sector.language !== 'python' && (
                  <button
                    onClick={() => setActiveTab('preview')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                      activeTab === 'preview'
                        ? 'bg-[#151E2C] text-[#8AB4FF] border border-[#8AB4FF]'
                        : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Jonli Natija</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetCode}
                  icon={<RotateCcw className="w-3 h-3" />}
                  className="text-xs font-mono"
                >
                  Tiklash
                </Button>
              </div>
            </div>

            {/* Editor / Preview Content */}
            <div className="flex-1 relative overflow-hidden">
              {activeTab === 'editor' ? (
                <div className="w-full h-full">
                  <MonacoCodeEditor
                    value={code}
                    onChange={(val) => setCode(val)}
                    language={sector.language}
                    height="100%"
                  />
                </div>
              ) : (
                /* Live Preview Iframe for HTML/CSS/JS */
                <div className="w-full h-full bg-white">
                  <iframe
                    title="Live Preview"
                    srcDoc={code}
                    className="w-full h-full border-none"
                    sandbox="allow-scripts"
                  />
                </div>
              )}
            </div>

            {/* Python Execution Terminal Output (if applicable) */}
            {sector.language === 'python' && pythonOutput && (
              <div className="p-3 bg-[#0D131F] border-t border-[#253148] max-h-36 overflow-y-auto font-mono text-xs text-[#38BDF8]">
                <div className="text-[10px] text-[#9AA8BD] mb-1 font-bold">CPython 3.12 Wasm Chiqishi:</div>
                <pre className="whitespace-pre-wrap">{pythonOutput}</pre>
              </div>
            )}

            {/* Bottom Actions Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#111A29] border-t border-[#253148]">
              <div className="flex items-center gap-3">
                {completedState ? (
                  <div className="flex items-center gap-2 text-xs font-mono text-[#10B981]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Ushbu sektor muvaffaqiyatli topshirildi!</span>
                  </div>
                ) : (
                  <span className="text-xs font-mono text-[#9AA8BD]">
                    Barcha shartlarni bajaring va tekshiruvni bosing.
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleRunValidation}
                  loading={isSubmitting}
                  icon={<Play className="w-4 h-4 fill-current" />}
                  className="font-mono text-xs"
                >
                  Tekshirish va Kompilyatsiya
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
