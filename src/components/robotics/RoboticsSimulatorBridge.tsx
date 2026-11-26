import React, { useState } from 'react';
import { 
  ExternalLink, 
  Copy, 
  Check, 
  AlertTriangle, 
  ShieldCheck, 
  Cpu, 
  Play, 
  RotateCcw, 
  Maximize2, 
  Minimize2,
  Info,
  Layers,
  Terminal,
  HelpCircle,
  X
} from 'lucide-react';
import { Button, Badge, Card } from '../ui';
import { useToast } from '../../context/ModalContext';

export interface SimulatorBridgeProps {
  simulatorUrl?: string;
  platform?: 'wokwi' | 'spyral' | 'internal_3d';
  projectTitle: string;
  starterCode?: string;
  schematicSummary?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const RoboticsSimulatorBridge: React.FC<SimulatorBridgeProps> = ({
  simulatorUrl = 'https://wokwi.com/projects/new/arduino-uno',
  platform = 'wokwi',
  projectTitle,
  starterCode = '',
  schematicSummary = 'Arduino Uno + L298N + TT Motors',
  isOpen,
  onClose
}) => {
  const showToast = useToast();
  const [copied, setCopied] = useState(false);
  const [embedMode, setEmbedMode] = useState<boolean>(false);
  const [iframeError, setIframeError] = useState(false);

  if (!isOpen) return null;

  const isSpyral = platform === 'spyral' || simulatorUrl.includes('tryspyral.com');
  const isWokwi = platform === 'wokwi' || simulatorUrl.includes('wokwi.com');

  const handleCopyCode = () => {
    if (!starterCode) return;
    navigator.clipboard.writeText(starterCode);
    setCopied(true);
    showToast('Starter kod xotiraga nusxalandi!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLaunchExternal = () => {
    window.open(simulatorUrl, '_blank', 'noopener,noreferrer');
    showToast(`${isSpyral ? 'SPYRAL' : 'Wokwi'} yangi oynada ochildi`, 'info');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-4xl bg-[#111A29] border border-[#253148] rounded-xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-[#F3F6FC]">
        
        {/* Header Bar */}
        <div className="p-4 sm:p-5 border-b border-[#253148] bg-[#0E1420] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center shrink-0">
              <Cpu className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Badge variant={isSpyral ? 'ai' : 'primary'} size="sm">
                  {isSpyral ? 'SPYRAL ROBOTICS LAB' : 'WOKWI SIMULATOR'}
                </Badge>
                <span className="text-[11px] font-mono text-[#9AA8BD] hidden sm:inline">
                  Simulyator Ko'prigi
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#F3F6FC] truncate mt-0.5">
                {projectTitle}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">

          {/* Security & Embedding Diagnostic Alert */}
          <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#8AB4FF] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <div className="font-semibold text-[#F3F6FC] flex items-center gap-2">
                <span>Xavfsizlik va Ruxsatlar Tahlili (Integration Policy)</span>
              </div>
              <p className="text-[#9AA8BD] leading-relaxed">
                {isSpyral ? (
                  <>
                    <strong>tryspyral.com/robotics-lab</strong> xavfsizlik siyosati (<code className="text-[#8AB4FF]">X-Frame-Options: SAMEORIGIN</code> va <code className="text-[#8AB4FF]">frame-ancestors 'self'</code>) ga ega bo'lib, to'g'ridan-to'g'ri iframe ichida ko'rsatishni cheklaydi. Rasmiy embedding o'qituvchi API kalitini talab qiladi. Shu sababli, MYTECH orqali starter kodni tayyorlab, rasmiy simulyatorni yangi xavfsiz oynada ishga tushirasiz.
                  </>
                ) : (
                  <>
                    <strong>wokwi.com</strong> Arduino, ESP32 va mikrokontrollerlar uchun eng aniq raqamli elektronika simulyatoridir. Siz simulyatsiyani to'g'ridan-to'g'ri yangi xavfsiz oynada ishga tushirishingiz yoki ichki oynada ochishni sinab ko'rishingiz mumkin.
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Embed or Launch Switcher View */}
          {embedMode && !isSpyral ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[#9AA8BD]">Ichki Simulyator Oynasi:</span>
                <button
                  onClick={() => setEmbedMode(false)}
                  className="text-[#8AB4FF] hover:underline flex items-center gap-1 font-mono"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Katta ko'rinishga qaytish</span>
                </button>
              </div>

              <div className="relative w-full h-[460px] rounded-xl border border-[#253148] overflow-hidden bg-[#080B12]">
                <iframe
                  src={simulatorUrl}
                  title="Wokwi Embedded Simulator"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
                  onError={() => setIframeError(true)}
                />

                {iframeError && (
                  <div className="absolute inset-0 bg-[#080B12]/95 p-6 flex flex-col items-center justify-center text-center space-y-3">
                    <AlertTriangle className="w-8 h-8 text-amber-400" />
                    <h4 className="text-sm font-bold">Brauzer xavfsizlik cheklovi tufayli iframe bloklandi</h4>
                    <p className="text-xs text-[#9AA8BD] max-w-md">
                      Brauzeringizning Cross-Origin siyosati ushbu simulyatorni ichki oynada ko'rsatishni to'xtatdi. Simulyatsiyani to'liq ekranda ochish uchun quyidagi tugmani bosing.
                    </p>
                    <Button variant="primary" size="md" onClick={handleLaunchExternal} icon={<ExternalLink className="w-3.5 h-3.5" />}>
                      Yangi Oynada Ishga Tushirish
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              
              {/* Left Column: Pre-flight Checklist & Component Wiring (6 cols) */}
              <div className="md:col-span-6 space-y-4">
                <div className="space-y-1.5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA8BD] font-semibold">
                    1. Sxema va Komponentlar Tarkibi
                  </h4>
                  <div className="p-3 rounded-lg bg-[#080B12] border border-[#253148] text-xs font-mono text-[#F3F6FC] leading-relaxed">
                    {schematicSummary}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA8BD] font-semibold">
                    2. Qadam-ba-qadam Yo'riqnoma:
                  </h4>
                  <ul className="space-y-2 text-xs text-[#9AA8BD]">
                    <li className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#8AB4FF]/10 text-[#8AB4FF] text-[10px] font-mono flex items-center justify-center shrink-0 mt-0.5">1</span>
                      <span>O'ng tarafdagi starter C++ / Python kodini bir marta bosish bilan nusxalang.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#8AB4FF]/10 text-[#8AB4FF] text-[10px] font-mono flex items-center justify-center shrink-0 mt-0.5">2</span>
                      <span><strong>"Simulyatorda Ishga Tushirish"</strong> tugmasini bosing (yangi xavfsiz oynada ochiladi).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#8AB4FF]/10 text-[#8AB4FF] text-[10px] font-mono flex items-center justify-center shrink-0 mt-0.5">3</span>
                      <span>Kodni simulyator muharririga joylang va "Play" (Ishga tushirish) tugmasini bosing.</span>
                    </li>
                  </ul>
                </div>

                {/* Launch CTA Card */}
                <div className="p-4 rounded-xl bg-[#151E2C] border border-[#253148] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#F3F6FC]">
                      {isSpyral ? 'SPYRAL Robotics Lab' : 'Wokwi Simulator'}
                    </span>
                    <Badge variant="cyan" size="sm">
                      Tashqi Resurs
                    </Badge>
                  </div>
                  <p className="text-[11px] text-[#9AA8BD]">
                    Siz MYTECH ACADEMY platformasidan tashqariga chiqmaysiz — yangi oynada simulyatsiya ishlash paytida MYTECH oynasi fonida faol bo'lib turadi.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Button
                      variant="primary"
                      size="md"
                      onClick={handleLaunchExternal}
                      icon={<ExternalLink className="w-3.5 h-3.5" />}
                      className="w-full sm:w-auto"
                    >
                      Simulyatorda Ishga Tushirish
                    </Button>

                    {!isSpyral && (
                      <Button
                        variant="outline"
                        size="md"
                        onClick={() => setEmbedMode(true)}
                        icon={<Maximize2 className="w-3.5 h-3.5" />}
                        className="w-full sm:w-auto text-xs"
                      >
                        Ichki Oynada Sinash
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Starter Code & Copy Station (6 cols) */}
              <div className="md:col-span-6 space-y-2 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#9AA8BD] font-semibold">
                    Starter Dastur Kodi
                  </span>
                  <button
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#151E2C] hover:bg-[#253148] border border-[#253148] text-xs font-mono text-[#F3F6FC] transition-colors"
                  >
                    {copied ? <Check className="w-3 h-3 text-[#C7F36B]" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? 'Nusxalandi!' : 'Kodni Nusxalash'}</span>
                  </button>
                </div>

                <div className="flex-1 rounded-xl bg-[#080B12] border border-[#253148] p-3.5 font-mono text-xs text-[#8AB4FF] overflow-x-auto select-text min-h-[220px] max-h-[340px]">
                  <pre className="leading-relaxed">
                    <code>{starterCode || '// Ushbu loyiha uchun maxsus kod tez orada yuklanadi.'}</code>
                  </pre>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-3.5 sm:p-4 border-t border-[#253148] bg-[#0E1420] flex items-center justify-between text-xs text-[#9AA8BD]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]" />
            <span className="font-mono text-[11px]">MYTECH Bridge Protocol: Ver. 2.4</span>
          </div>
          <Button variant="outline" size="sm" onClick={onClose}>
            Yopish
          </Button>
        </div>

      </div>
    </div>
  );
};
