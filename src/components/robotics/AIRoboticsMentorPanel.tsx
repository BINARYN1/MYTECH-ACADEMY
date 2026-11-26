import React, { useState } from 'react';
import { 
  Brain, 
  Cpu, 
  Send, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Lightbulb, 
  ShieldCheck, 
  Code2, 
  Terminal,
  RefreshCw
} from 'lucide-react';
import { AIRoboticsMentorService, RoboticsDiagnosticResult } from '../../services/aiRoboticsMentorService';
import { Button, Card, Badge } from '../ui';

interface AIRoboticsMentorPanelProps {
  currentCode?: string;
  lessonTitle?: string;
}

export const AIRoboticsMentorPanel: React.FC<AIRoboticsMentorPanelProps> = ({
  currentCode = '',
  lessonTitle = 'Robototexnika Darsi'
}) => {
  const [problemDescription, setProblemDescription] = useState('');
  const [activeTab, setActiveTab] = useState<'diagnostic' | 'linebyline' | 'chat'>('diagnostic');
  const [analyzing, setAnalyzing] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<RoboticsDiagnosticResult | null>(null);
  const [lineByLineExplanation, setLineByLineExplanation] = useState<string | null>(null);

  const handleRunDiagnostic = async () => {
    setAnalyzing(true);
    try {
      const res = await AIRoboticsMentorService.diagnoseSimulationProblem(
        problemDescription,
        currentCode,
        'Arduino'
      );
      setDiagnosticResult(res);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleExplainCode = async () => {
    setAnalyzing(true);
    try {
      const explanation = await AIRoboticsMentorService.explainCodeLineByLine(
        currentCode,
        'arduino'
      );
      setLineByLineExplanation(explanation);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <Card className="p-5 bg-[#111A29] border-[#253148] space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#253148] pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#B9A2FF]/10 text-[#B9A2FF] flex items-center justify-center font-bold">
            <Brain className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#F3F6FC]">
              AI Robototexnika Ustozi
            </h3>
            <span className="text-[10px] font-mono text-[#9AA8BD]">
              Arduino & Apparat Diagnostikasi
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs font-mono">
          <button
            onClick={() => setActiveTab('diagnostic')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'diagnostic'
                ? 'bg-[#B9A2FF]/15 text-[#B9A2FF] font-semibold border border-[#B9A2FF]/30'
                : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
            }`}
          >
            Muammo Diagnostikasi
          </button>
          <button
            onClick={() => {
              setActiveTab('linebyline');
              if (!lineByLineExplanation) handleExplainCode();
            }}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'linebyline'
                ? 'bg-[#B9A2FF]/15 text-[#B9A2FF] font-semibold border border-[#B9A2FF]/30'
                : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
            }`}
          >
            Qatorma-qator Tahlil
          </button>
        </div>
      </div>

      {activeTab === 'diagnostic' ? (
        <div className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-[#F3F6FC] block mb-1">
              Simulyatsiyada qanday muammoga duch keldingiz?
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={problemDescription}
                onChange={(e) => setProblemDescription(e.target.value)}
                placeholder="Masalan: Motor aylanmayapti, servo titrayapti yoki masofa 0 sm chiqyapti..."
                className="flex-1 h-9 rounded-lg bg-[#080B12] border border-[#253148] px-3 text-[#F3F6FC] focus:border-[#B9A2FF] outline-none text-xs"
              />
              <Button
                variant="ai"
                size="sm"
                loading={analyzing}
                onClick={handleRunDiagnostic}
                icon={<Sparkles className="w-3.5 h-3.5" />}
              >
                Tahlil Qilish
              </Button>
            </div>
          </div>

          {diagnosticResult && (
            <div className="space-y-3 pt-2">
              {/* Warnings / Errors */}
              {diagnosticResult.pinoutIssues.length > 0 && (
                <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/25 space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-400 font-semibold font-mono text-[11px]">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>PINOUT & APPARAT XATOLIKLARI</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-[#F3F6FC]">
                    {diagnosticResult.pinoutIssues.map((issue, idx) => (
                      <li key={idx} className="leading-relaxed">{issue}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Hints before full code */}
              <div className="p-3.5 rounded-lg bg-[#080B12] border border-[#253148] space-y-2">
                <div className="flex items-center gap-2 text-[#8AB4FF] font-semibold font-mono text-[11px]">
                  <Lightbulb className="w-3.5 h-3.5 text-[#8AB4FF]" />
                  <span>AI MENTOR KO'RSATMASI (HINTS)</span>
                </div>
                <p className="text-[#9AA8BD] leading-relaxed">
                  {diagnosticResult.simulationExplanation}
                </p>
                <div className="space-y-1.5 pt-1">
                  {diagnosticResult.hints.map((hint, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[#F3F6FC]">
                      <span className="text-[#C7F36B] font-bold">✓</span>
                      <span>{hint}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-[#9AA8BD]">
              {lessonTitle} kodi tahlili:
            </span>
            <button
              onClick={handleExplainCode}
              disabled={analyzing}
              className="text-[#B9A2FF] hover:underline flex items-center gap-1 font-mono text-[11px]"
            >
              <RefreshCw className={`w-3 h-3 ${analyzing ? 'animate-spin' : ''}`} />
              <span>Qayta tahlil qilish</span>
            </button>
          </div>

          <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] max-h-72 overflow-y-auto font-mono text-[11px] text-[#F3F6FC] whitespace-pre-wrap leading-relaxed select-text">
            {lineByLineExplanation || 'Kodni tahlil qilish uchun tugmani bosing...'}
          </div>
        </div>
      )}
    </Card>
  );
};
