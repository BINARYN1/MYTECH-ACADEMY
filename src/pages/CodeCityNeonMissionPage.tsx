// ==========================================
// MYTECH ACADEMY — CODE CITY MISSION 02
// Topic: CSS3 Styling (Colors, Borders, Padding & Neon Grids)
// Mission: "STYLE THE NEON TERMINAL GRID"
// 8-Phase Complete Game Mission Architecture
// ==========================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Terminal, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Lightbulb, 
  Play, 
  Code2, 
  Eye, 
  ShieldCheck, 
  Award, 
  RotateCcw,
  Layers,
  ArrowRight,
  Palette
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  GameMissionLayout, 
  GameMissionPhase,
  InteractiveCodeSandbox,
  MissionValidationService,
  ValidationRule,
  ValidationResult
} from '../components/game-engine';
import { Card, Badge, Button, ProgressBar } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useToast } from '../context/ModalContext';
import { XPTransactionService } from '../services/xpTransactionService';
import { useRPG } from '../context/RPGContext';

const MISSION_ID = 'mission-code-city-neon';
const MISSION_STORAGE_KEY = 'mytech_mission_city_neon_done';

export const CodeCityNeonMissionPage: React.FC = () => {
  const navigate = useNavigate();
  const { markLessonComplete, isLessonCompleted } = useProgress();
  const { triggerQuestAction } = useRPG();
  const showToast = useToast();

  const isAlreadyDone = isLessonCompleted(MISSION_ID) || localStorage.getItem(MISSION_STORAGE_KEY) === 'true';

  const [currentPhase, setCurrentPhase] = useState<GameMissionPhase>('story');

  // Interactive Demo State (CSS Style Tweaker)
  const [demoBorderColor, setDemoBorderColor] = useState('#8AB4FF');
  const [demoBorderRadius, setDemoBorderRadius] = useState(10);
  const [demoPadding, setDemoPadding] = useState(20);

  // Practice code
  const [practiceCode, setPracticeCode] = useState<string>(`<style>
  .kiber-terminal {
    background-color: #0E1420;
    border: 2px solid #8AB4FF;
    border-radius: 12px;
    padding: 20px;
    color: #F3F6FC;
  }
  .status-badge {
    color: #C7F36B;
    font-weight: bold;
  }
</style>

<div class="kiber-terminal">
  <h2>Neon Aloqa Qobig'i</h2>
  <p>Holat: <span class="status-badge">Quvvatlandi (100%)</span></p>
  <p>Ushbu blok CSS uslublari yordamida chiroyli ko'rinishga keltirildi.</p>
</div>`);

  // Challenge code
  const [challengeCode, setChallengeCode] = useState<string>(`<!-- TOPSHIRIQ: NEON TERMINALNI KIBERPANK USLUBIDA BEZASH
Talablar:
1. <style> tegi ichida .terminal klassi uchun:
   - background-color (to'q rang, masalan #111A29 yoki #080B12)
   - border (kamida 1px qalinlikdagi chegara, masalan 2px solid #8AB4FF)
   - border-radius (burchaklarni yumaloqlash, masalan 8px yoki 12px)
   - padding (ichki oraliq, kamida 15px)
-->
<style>
  .terminal {
    /* Uslublaringizni shu yerga yozing */
    
  }
</style>

<div class="terminal">
  <h1>Code City Markaziy Terminali</h1>
  <p>Neon tarmoq generatori to'liq faollashtirildi.</p>
</div>
`);

  const [hintLevel, setHintLevel] = useState<number>(1);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  // Challenge CSS Validation Rules
  const challengeRules: ValidationRule[] = [
    {
      id: 'rule-bg',
      label: 'Orqa Fon Rangi (background-color)',
      check: (code) => /background(-color)?\s*:\s*#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)/i.test(code),
      errorMessage: '.terminal klassida to\'g\'ri formatdagi background-color xususiyati topilmadi.',
      hintLevel1: 'Elementning fon rangini o\'zgartirish uchun CSS xususiyatidan foydalaning.',
      hintLevel2: 'background-color: #111A29; shaklida to\'q fon rangi bering.',
      hintLevel3: 'background-color: #111A29;'
    },
    {
      id: 'rule-border',
      label: 'Neon Chegara (border)',
      check: (code) => /border\s*:\s*[^;]+(solid|dashed|dotted)/i.test(code),
      errorMessage: '.terminal uchun border xususiyati (masalan, 2px solid #8AB4FF) ko\'rsatilmagan.',
      hintLevel1: 'Terminal oynasi atrofida ko\'rinadigan ramka (chegara) bo\'lishi shart.',
      hintLevel2: 'border: 2px solid #8AB4FF; yoki border: 1px solid #C7F36B; deb yozing.',
      hintLevel3: 'border: 2px solid #8AB4FF;'
    },
    {
      id: 'rule-radius',
      label: 'Burchaklarni Yumaloqlash (border-radius)',
      check: (code) => /border-radius\s*:\s*\d+px/i.test(code),
      errorMessage: 'Zamonaviy kiber-dizayn uchun border-radius (masalan: 8px yoki 12px) talab qilinadi.',
      hintLevel1: 'Burchaklarni zamonaviy va silliq qilish uchun maxsus radius xususiyati bor.',
      hintLevel2: 'border-radius: 10px; deb yozib burchaklarni yumaloqlang.',
      hintLevel3: 'border-radius: 12px;'
    },
    {
      id: 'rule-padding',
      label: 'Ichki Oraliq (padding)',
      check: (code) => /padding\s*:\s*\d+px/i.test(code),
      errorMessage: 'Matnlar devorga yopishib qolmasligi uchun padding (kamida 12px) qo\'shing.',
      hintLevel1: 'Ichki bo\'shliq yaratish xususiyati kerak.',
      hintLevel2: 'padding: 16px; deb belgilang.',
      hintLevel3: 'padding: 20px;'
    }
  ];

  const handleVerify = () => {
    setIsValidating(true);
    setTimeout(async () => {
      const result = MissionValidationService.validate(challengeCode, challengeRules, hintLevel);
      setValidationResult(result);
      setIsValidating(false);

      if (result.passed) {
        const txResult = await XPTransactionService.claimIdempotentXP(
          'mission_code_city_neon_v1',
          'lesson_complete',
          MISSION_ID,
          120
        );

        markLessonComplete(MISSION_ID, txResult.alreadyAwarded ? 0 : 120);
        triggerQuestAction('complete_lesson', 1);
        localStorage.setItem(MISSION_STORAGE_KEY, 'true');

        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });

        showToast(
          txResult.alreadyAwarded
            ? 'Topshiriq muvaffaqiyatli tekshirildi!'
            : 'Ajoyib! Neon Grid tiklandi! +120 XP hisobingizga qo\'shildi!',
          'success'
        );

        setCurrentPhase('feedback');
      } else {
        showToast('Koddagi talablarni tekshirib qayta urinib ko\'ring.', 'error');
        setCurrentPhase('feedback');
      }
    }, 450);
  };

  const handleNextHint = () => {
    const nextLvl = hintLevel < 3 ? hintLevel + 1 : 1;
    setHintLevel(nextLvl);
    if (validationResult) {
      const updated = MissionValidationService.validate(challengeCode, challengeRules, nextLvl);
      setValidationResult(updated);
    }
  };

  return (
    <GameMissionLayout
      missionNumber="CODE CITY • MISSIYA 02"
      title="Neon Tarmoqni Ranglash (CSS Styling)"
      topic="CSS3 Asoslari: Ranglar, Chegaralar, Radius va Padding"
      xpReward={120}
      backRoute="/world/code-city"
      backLabel="Code City Markaziga Qaytish"
      currentPhase={currentPhase}
      onPhaseChange={setCurrentPhase}
      isCompleted={isAlreadyDone}
    >
      {/* PHASE 1: STORY */}
      {currentPhase === 'story' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold font-mono border border-[#8AB4FF]/30">
              01
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#F3F6FC]">
                1. Missiya Tarixi: Xiralashgan Monoxrom Terminal
              </h2>
              <span className="text-xs font-mono text-[#9AA8BD]">
                CSS Neon District • Tarmoq Optikasi O'chgan
              </span>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#080B12] border border-amber-500/30 space-y-3">
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold">
              <AlertTriangle className="w-4 h-4 animate-pulse" />
              <span>TERMINAL STATUS: XOM HTML (Dizayn va ranglar yo'q)</span>
            </div>

            <p className="text-sm text-[#F3F6FC] leading-relaxed">
              1-Missiyada HTML skeletini muvaffaqiyatli tikladingiz, ammo terminal displeyi xira oq-qora holatda qolmoqda. Operatorlar xabarlarni ajrata olmayapti va interfeys zamonaviy kiber-shahar standartlariga mos emas.
            </p>

            <p className="text-xs text-[#9AA8BD] leading-relaxed">
              <strong>CSS (Cascading Style Sheets)</strong> qoidalarini qo'llab, terminal oynasiga to'q kiberpank foni, yorqin neon chegaralar va qulay ichki bo'shliqlarni joriy qiling.
            </p>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              variant="primary"
              size="md"
              onClick={() => setCurrentPhase('objective')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Keyingi: Kutilayotgan Natija
            </Button>
          </div>
        </Card>
      )}

      {/* PHASE 2: OBJECTIVE */}
      {currentPhase === 'objective' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold font-mono border border-[#8AB4FF]/30">
              02
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#F3F6FC]">
                2. Ta'lim Maqsadi va O'rganiladigan CSS Xususiyatlari
              </h2>
              <span className="text-xs font-mono text-[#9AA8BD]">
                CSS sintaksisi va interfeys bezash asoslari
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
              <span className="text-xs font-bold font-mono text-[#8AB4FF] block">
                1. CSS Selektori va Blok Strukturasi
              </span>
              <p className="text-xs text-[#9AA8BD]">
                Qaysi elementni bezashni ko'rsatish (klass yoki teg nomi) va jingalak qavslar <code>{`{ ... }`}</code> ichiga uslub qoidalarini yozish.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
              <span className="text-xs font-bold font-mono text-[#C7F36B] block">
                2. Fon va Matn Ranglari
              </span>
              <p className="text-xs text-[#9AA8BD]">
                <code>background-color</code> orqali to'q fon, <code>color</code> orqali matn ranglarini HEX kodlarida (masalan, #8AB4FF) belgilash.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
              <span className="text-xs font-bold font-mono text-[#B9A2FF] block">
                3. Chegaralar va Burchaklar (border & radius)
              </span>
              <p className="text-xs text-[#9AA8BD]">
                <code>border: 2px solid #8AB4FF;</code> yordamida kiber-ramka va <code>border-radius: 12px;</code> orqali silliq burchaklar yaratish.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
              <span className="text-xs font-bold font-mono text-[#8AB4FF] block">
                4. Ichki Oraliq (padding)
              </span>
              <p className="text-xs text-[#9AA8BD]">
                Element ichidagi kontent devorlarga yopishib qolmasligi uchun nafas oluvchi bo'shliq hosil qilish.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentPhase('story')}>
              Orqaga: Tarix
            </Button>
            <Button variant="primary" size="md" onClick={() => setCurrentPhase('explanation')} icon={<ArrowRight className="w-4 h-4" />}>
              Keyingi: Sodda Tushuntirish
            </Button>
          </div>
        </Card>
      )}

      {/* PHASE 3: EXPLANATION */}
      {currentPhase === 'explanation' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold font-mono border border-[#8AB4FF]/30">
              03
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#F3F6FC]">
                3. CSS Qoidasi Qanday Tuziladi?
              </h2>
              <span className="text-xs font-mono text-[#9AA8BD]">
                Selektor, xususiyat (property) va qiymat (value)
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-3 font-mono text-xs">
            <span className="text-[#8AB4FF] font-bold block">CSS SINTAKSIS QOLIP:</span>
            <pre className="text-[#F3F6FC] leading-relaxed">
{`.terminal {
  background-color: #0E1420;   /* Orqa fon rangi */
  border: 2px solid #8AB4FF;   /* Qalinlik, uslub, rang */
  border-radius: 10px;         /* Burchak yumaloqligi */
  padding: 16px;               /* Ichki bo'shliq */
}`}
            </pre>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentPhase('objective')}>
              Orqaga: Maqsad
            </Button>
            <Button variant="primary" size="md" onClick={() => setCurrentPhase('demonstration')} icon={<ArrowRight className="w-4 h-4" />}>
              Keyingi: Jonli Rang Sozlagich
            </Button>
          </div>
        </Card>
      )}

      {/* PHASE 4: DEMONSTRATION */}
      {currentPhase === 'demonstration' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold font-mono border border-[#8AB4FF]/30">
              04
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#F3F6FC]">
                4. Jonli CSS Sozlagich: Parametrlarni O'zgartirib Ko'ring
              </h2>
              <span className="text-xs font-mono text-[#9AA8BD]">
                Slider va ranglarni o'zgartirib darhol natijani kuzating
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Controls */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-mono text-[#9AA8BD] block mb-1.5">
                  Chegara Rangi (Border Color):
                </label>
                <div className="flex gap-2">
                  {['#8AB4FF', '#C7F36B', '#B9A2FF', '#F59E0B'].map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setDemoBorderColor(c)}
                      className={`w-9 h-9 rounded-lg border-2 transition-all flex items-center justify-center ${
                        demoBorderColor === c ? 'border-white scale-105' : 'border-[#253148]'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-[#9AA8BD] mb-1">
                  <span>Burchak Yumaloqligi (border-radius):</span>
                  <span className="text-[#8AB4FF] font-bold">{demoBorderRadius}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  value={demoBorderRadius}
                  onChange={e => setDemoBorderRadius(Number(e.target.value))}
                  className="w-full accent-[#8AB4FF]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-[#9AA8BD] mb-1">
                  <span>Ichki Oraliq (padding):</span>
                  <span className="text-[#C7F36B] font-bold">{demoPadding}px</span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="36"
                  value={demoPadding}
                  onChange={e => setDemoPadding(Number(e.target.value))}
                  className="w-full accent-[#C7F36B]"
                />
              </div>
            </div>

            {/* Live Visual Box */}
            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] flex items-center justify-center">
              <div
                style={{
                  backgroundColor: '#0E1420',
                  border: `2px solid ${demoBorderColor}`,
                  borderRadius: `${demoBorderRadius}px`,
                  padding: `${demoPadding}px`,
                  width: '100%',
                  transition: 'all 0.15s ease'
                }}
              >
                <h3 style={{ color: demoBorderColor, margin: 0, fontSize: '1.15rem', fontWeight: 700 }}>
                  Terminal Displeyi
                </h3>
                <p style={{ color: '#9AA8BD', fontSize: '0.85rem', margin: '8px 0 0 0' }}>
                  Hozirgi sozlamalar real vaqtda qo'llanilmoqda.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentPhase('explanation')}>
              Orqaga: Nazariya
            </Button>
            <Button variant="primary" size="md" onClick={() => setCurrentPhase('practice')} icon={<ArrowRight className="w-4 h-4" />}>
              Keyingi: Erkin Mashq
            </Button>
          </div>
        </Card>
      )}

      {/* PHASE 5: PRACTICE */}
      {currentPhase === 'practice' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold font-mono border border-[#8AB4FF]/30">
                05
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#F3F6FC]">
                  5. Erkin CSS Mashqi
                </h2>
                <span className="text-xs font-mono text-[#9AA8BD]">
                  Kiberpank uslublarini yozib sinab ko'ring
                </span>
              </div>
            </div>
          </div>

          <InteractiveCodeSandbox
            initialCode={practiceCode}
            onChange={setPracticeCode}
            title="CSS Mashq Sandbox"
            language="html"
            height="320px"
          />

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentPhase('demonstration')}>
              Orqaga: Namuna
            </Button>
            <Button variant="primary" size="md" onClick={() => setCurrentPhase('challenge')} icon={<ArrowRight className="w-4 h-4" />}>
              Keyingi: Asosiy Sinov
            </Button>
          </div>
        </Card>
      )}

      {/* PHASE 6: CHALLENGE */}
      {currentPhase === 'challenge' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C7F36B]/15 text-[#C7F36B] flex items-center justify-center font-bold font-mono border border-[#C7F36B]/30">
                06
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#F3F6FC]">
                  6. Asosiy Sinov: Neon Terminalni Bezash
                </h2>
                <span className="text-xs font-mono text-[#C7F36B]">
                  Barcha talablarni bajaring va +120 XP yuting
                </span>
              </div>
            </div>

            <Button variant="outline" size="sm" onClick={handleNextHint} icon={<Lightbulb className="w-3.5 h-3.5 text-[#8AB4FF]" />}>
              AI Maslahati (Daraja {hintLevel}/3)
            </Button>
          </div>

          {/* Socratic Hint */}
          {validationResult?.activeHint && (
            <div className="p-3.5 rounded-xl bg-[#151E2C] border border-[#8AB4FF]/40 text-xs space-y-1">
              <div className="flex items-center gap-2 text-[#8AB4FF] font-mono font-bold text-[11px]">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>AI MASLAHATI:</span>
              </div>
              <p className="text-[#F3F6FC] leading-relaxed">
                {validationResult.activeHint}
              </p>
            </div>
          )}

          <InteractiveCodeSandbox
            initialCode={challengeCode}
            onChange={setChallengeCode}
            title="Neon Terminal CSS Tahrirlovchi"
            language="html"
            height="340px"
            onRun={handleVerify}
          />

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentPhase('practice')}>
              Orqaga: Mashq
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleVerify}
              disabled={isValidating}
              icon={<Play className="w-4 h-4 fill-current" />}
            >
              {isValidating ? 'Tekshirilmoqda...' : 'Kodni Tekshirish'}
            </Button>
          </div>
        </Card>
      )}

      {/* PHASE 7: FEEDBACK */}
      {currentPhase === 'feedback' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold font-mono border ${
              validationResult?.passed 
                ? 'bg-[#C7F36B]/15 text-[#C7F36B] border-[#C7F36B]/30'
                : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
            }`}>
              07
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#F3F6FC]">
                7. Natija Tahlili
              </h2>
              <span className="text-xs font-mono text-[#9AA8BD]">
                {validationResult?.passed ? "Barcha CSS uslublari to'g'ri qo'llandi!" : "Quyidagi kamchiliklarni to'g'rilang"}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {validationResult?.rules.map(r => (
              <div
                key={r.id}
                className={`p-3 rounded-lg border flex items-center justify-between gap-3 text-xs ${
                  r.passed
                    ? 'bg-[#0E1420] border-[#C7F36B]/30 text-[#F3F6FC]'
                    : 'bg-[#0E1420] border-rose-500/30 text-[#9AA8BD]'
                }`}
              >
                <div className="flex items-center gap-2">
                  {r.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#C7F36B]" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                  )}
                  <span>{r.label}</span>
                </div>
                <Badge variant={r.passed ? 'success' : 'outline'} size="sm">
                  {r.passed ? 'TO\'G\'RI' : 'XATO'}
                </Badge>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentPhase('challenge')}>
              Kodni Qayta Tahrirlash
            </Button>
            {validationResult?.passed ? (
              <Button variant="primary" size="md" onClick={() => setCurrentPhase('completion')} icon={<ArrowRight className="w-4 h-4" />}>
                Mukofotni Olish
              </Button>
            ) : (
              <Button variant="primary" size="md" onClick={handleNextHint} icon={<Lightbulb className="w-4 h-4" />}>
                Yana Maslahat
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* PHASE 8: COMPLETION */}
      {currentPhase === 'completion' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#C7F36B]/15 text-[#C7F36B] flex items-center justify-center mx-auto border border-[#C7F36B]/40">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-1 max-w-md mx-auto">
            <Badge variant="success" size="md">
              MISSIYA 02 YAKUNLANDI
            </Badge>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F3F6FC]">
              Neon Grid Muvaffaqiyatli Ranglandi!
            </h2>
            <p className="text-xs text-[#9AA8BD]">
              Terminal displeyi to'liq kiberpank dizayniga ega bo'ldi. Shahar quvvati 75% ga yetdi!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
            <div className="p-3 rounded-lg bg-[#080B12] border border-[#253148]">
              <span className="text-[10px] text-[#9AA8BD] block">XP MUKOFOT</span>
              <span className="text-base font-bold text-[#C7F36B]">+120 XP</span>
            </div>
            <div className="p-3 rounded-lg bg-[#080B12] border border-[#253148]">
              <span className="text-[10px] text-[#9AA8BD] block">QUVVAT</span>
              <span className="text-base font-bold text-[#8AB4FF]">75% FAOL</span>
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-2">
            <Link to="/world/code-city">
              <Button variant="primary" size="md">
                Code City Xaritasiga Qaytish
              </Button>
            </Link>
          </div>
        </Card>
      )}
    </GameMissionLayout>
  );
};
