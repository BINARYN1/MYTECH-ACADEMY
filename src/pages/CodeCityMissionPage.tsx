// ==========================================
// MYTECH ACADEMY — CODE CITY MISSION 01
// Topic: HTML Basics (Headings h1-h6 & Paragraphs <p>)
// Mission: "RESTORE THE CODE CITY TERMINAL"
// 8-Phase Complete Game Mission Architecture
// ==========================================

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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
  BookOpen,
  Check,
  Zap,
  HelpCircle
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

const MISSION_ID = 'mission-code-city-terminal';
const MISSION_STORAGE_KEY = 'mytech_mission_city_terminal_done';

export const CodeCityMissionPage: React.FC = () => {
  const navigate = useNavigate();
  const { markLessonComplete, isLessonCompleted } = useProgress();
  const { triggerQuestAction } = useRPG();
  const showToast = useToast();

  const isAlreadyDone = isLessonCompleted(MISSION_ID) || localStorage.getItem(MISSION_STORAGE_KEY) === 'true';

  const [currentPhase, setCurrentPhase] = useState<GameMissionPhase>('story');

  // Interactive Demo state (Heading Scale Inspector)
  const [demoSelectedHeading, setDemoSelectedHeading] = useState<'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'>('h1');
  const [demoCustomText, setDemoCustomText] = useState('Code City Markaziy Terminali');

  // Practice code
  const [practiceCode, setPracticeCode] = useState<string>(`<!-- Erkin mashq qilib ko'ring -->
<h1>Shahar Boshqaruv Markazi</h1>
<h2>Aloqa Kanali: Barqaror</h2>
<p>Barcha kiber-tizimlar ishchi holatda. Terminal yangi buyruqlarni kutmoqda.</p>
<p>Maslahat: Quyidagi natijada har bir sarlavha va matn qanday chiqishini kuzating.</p>`);

  // Challenge code
  const [challengeCode, setChallengeCode] = useState<string>(`<!-- TOPSHIRIQ: CODE CITY TERMINALINI QAYTA TIKLASH
  1. <h1>...</h1> tegi yordamida terminal nomini yozing (masalan, "Code City Terminal 2.0")
  2. <h2>...</h2> yoki <h3>...</h3> tegi yordamida tizim holatini belgilang (masalan, "Tizim Holati: Faol")
  3. <p>...</p> tegi ichida terminal vazifasi haqida tushuntirish yozing
  4. <ul> yoki <ol> ichida kamida 2 ta <li> elementi orqali faol modullar ro'yxatini tuzing
-->
`);

  // Progressive Hint level: 1 (Direction), 2 (Specific tag), 3 (Scaffold code)
  const [hintLevel, setHintLevel] = useState<number>(1);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  // Challenge Validation Rules
  const challengeRules: ValidationRule[] = [
    {
      id: 'rule-h1',
      label: 'Asosiy Bosh Sarlavha (<h1>)',
      check: (_, doc) => MissionValidationService.hasTagWithText(doc, 'h1', 3),
      errorMessage: 'Kodingizda mazmunli matnga ega bo\'lgan <h1>...</h1> bosh sarlavha tegi topilmadi.',
      hintLevel1: 'Sahifaning eng muhim bosh nomini ifodalash uchun asosiy sarlavha tegi kerak.',
      hintLevel2: '<h1> tegi ochilishi va </h1> bilan yopilishi shart. Masalan: <h1>Code City Terminal</h1>',
      hintLevel3: '<h1>Code City Boshqaruv Terminali</h1>'
    },
    {
      id: 'rule-subheading',
      label: 'Kichik Sarlavha (<h2> yoki <h3>)',
      check: (_, doc) => MissionValidationService.hasTagWithText(doc, 'h2', 2) || MissionValidationService.hasTagWithText(doc, 'h3', 2),
      errorMessage: 'Kodingizda tizim holatini ifodalovchi <h2> yoki <h3> kichik sarlavha tegi topilmadi.',
      hintLevel1: 'Asosiy sarlavhadan keyin bo\'lim yoki holatni ko\'rsatish uchun 2- yoki 3-darajali sarlavha yozing.',
      hintLevel2: '<h2>Tizim Holati: Faol</h2> yoki <h3>Kiber Xavfsizlik: Barqaror</h3> teglaridan foydalaning.',
      hintLevel3: '<h2>Tizim Holati: Ishchi Rejimda</h2>'
    },
    {
      id: 'rule-paragraph',
      label: 'Tushuntirish Xatboshisi (<p>)',
      check: (_, doc) => MissionValidationService.hasTagWithText(doc, 'p', 5),
      errorMessage: 'Kodingizda terminal haqida kamida 5 ta belgidan iborat <p>...</p> matn xatboshisi topilmadi.',
      hintLevel1: 'Oddiy matnli xabarni chiqarish uchun maxsus xatboshi tegi kerak.',
      hintLevel2: '<p> tegi yordamida terminalning nima ish bajarishi haqida yozing.',
      hintLevel3: '<p>Markaziy aloqa shlyuzi barcha kiber-kvartallarni elektr energiyasi bilan ta\'minlaydi.</p>'
    },
    {
      id: 'rule-list',
      label: 'Modullar Ro\'yxati (<ul> yoki <ol> va kamida 2 ta <li>)',
      check: (_, doc) => {
        if (!doc) return false;
        const listItems = doc.querySelectorAll('ul > li, ol > li, li');
        return listItems.length >= 2;
      },
      errorMessage: 'Terminal tizim modullarini ko\'rsatish uchun kamida 2 ta <li> ro\'yxat elementi bo\'lgan ro\'yxat (<ul> yoki <ol>) kiriting.',
      hintLevel1: 'Bir nechta modullarni tartibli ko\'rsatish uchun ro\'yxat teglari ishlatiladi.',
      hintLevel2: '<ul> ichiga ikkita <li> tegini joylang: <ul><li>Reaktor</li><li>Aloqa Tarmoq</li></ul>',
      hintLevel3: `<ul>
  <li>Aloqa Shlyuzi: Faol</li>
  <li>Reaktor Quvvati: 100%</li>
</ul>`
    }
  ];

  // Run Challenge Verification
  const handleVerifyChallenge = () => {
    setIsValidating(true);
    setTimeout(async () => {
      const result = MissionValidationService.validate(challengeCode, challengeRules, hintLevel);
      setValidationResult(result);
      setIsValidating(false);

      if (result.passed) {
        // Award XP Idempotently
        const txResult = await XPTransactionService.claimIdempotentXP(
          'mission_code_city_terminal_v2',
          'lesson_complete',
          MISSION_ID,
          100
        );

        markLessonComplete(MISSION_ID, txResult.alreadyAwarded ? 0 : 100);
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
            : 'Tabriklaymiz! Terminal tiklandi! +100 XP hisobingizga qo\'shildi!',
          'success'
        );

        setCurrentPhase('feedback');
      } else {
        showToast('Kodingizda ayrim talablar bajarilmagan. Maslahatlarni ko\'ring.', 'error');
        setCurrentPhase('feedback');
      }
    }, 450);
  };

  // Next Hint Level
  const handleNextHint = () => {
    const nextLvl = hintLevel < 3 ? hintLevel + 1 : 1;
    setHintLevel(nextLvl);
    if (validationResult) {
      const updated = MissionValidationService.validate(challengeCode, challengeRules, nextLvl);
      setValidationResult(updated);
    }
  };

  const headingDetails = {
    h1: { tag: '<h1>', rem: '2.0rem', weight: 'Eng yuqori (Kitob nomi)', usage: 'Har bir sahifada faqat 1 marta ishlatilishi tavsiya etiladi.' },
    h2: { tag: '<h2>', rem: '1.5rem', weight: 'Asosiy bo\'lim nomi', usage: 'Katta bo\'limlar va mavzular sarlavhasi sifatida qo\'llanadi.' },
    h3: { tag: '<h3>', rem: '1.25rem', weight: 'Kichik mavzu', usage: 'Bo\'lim ichidagi kichik mavzular va karta sarlavhalari uchun.' },
    h4: { tag: '<h4>', rem: '1.0rem', weight: 'Quyi darajadagi sarlavha', usage: 'Vidjetlar, kichik panellar yoki maxsus bloklar nomi.' },
    h5: { tag: '<h5>', rem: '0.875rem', weight: 'Kichik sarlavha', usage: 'Izohlar, yon paneldagi kichik ro\'yxat sarlavhalari.' },
    h6: { tag: '<h6>', rem: '0.75rem', weight: 'Eng kichik sarlavha', usage: 'Metama\'lumotlar, kichik parametrlar nomi uchun.' }
  };

  return (
    <GameMissionLayout
      missionNumber="CODE CITY • MISSIYA 01"
      title="Shahar Terminalini Qayta Tiklash"
      topic="HTML Asoslari: Sarlavhalar (h1-h6) va Xatboshilar (p)"
      xpReward={100}
      backRoute="/world/code-city"
      backLabel="Code City Markaziga Qaytish"
      currentPhase={currentPhase}
      onPhaseChange={setCurrentPhase}
      isCompleted={isAlreadyDone}
    >
      {/* ========================================== */}
      {/* PHASE 1: STORY INTRODUCTION */}
      {/* ========================================== */}
      {currentPhase === 'story' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold font-mono border border-[#8AB4FF]/30">
              01
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#F3F6FC]">
                1. Missiya Tarixi: Virtual Kiber-Avariya
              </h2>
              <span className="text-xs font-mono text-[#9AA8BD]">
                Code City Markaziy Kvartali • Xotira Buferi Shikastlangan
              </span>
            </div>
          </div>

          {/* Telemetry Alert Box */}
          <div className="p-5 rounded-xl bg-[#080B12] border border-rose-500/30 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-rose-400 font-bold">
              <span className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 animate-pulse" />
                AVARIYA HOLATI: TERMINAL EKRANI BO'SH
              </span>
              <span className="text-[#9AA8BD]">Status Kodu: ERR_HTML_BUFFER_EMPTY</span>
            </div>

            <p className="text-sm text-[#F3F6FC] leading-relaxed">
              Code City ning yuragi bo'lgan Markaziy Aloqa Terminali kutilmagan kuchli elektromagnit to'lqini oqibatida o'zining butun HTML strukturasini yo'qotdi. Hozirda shahardagi barcha sun'iy idrok reaktorlari va dasturchilar terminalga ulanolmayapti.
            </p>

            <p className="text-xs text-[#9AA8BD] leading-relaxed">
              Terminal ekranida xabarlarni tartibli ko'rsatish uchun siz boshlang'ich semantik <strong>HTML</strong> bloklarini noldan qayta tuzishingiz kerak.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-lg bg-[#0E1420] border border-[#253148] space-y-1">
              <span className="text-[11px] font-mono text-[#9AA8BD] block">Hozirgi Quvvat</span>
              <span className="text-sm font-bold font-mono text-rose-400">0% (Oflayn)</span>
            </div>
            <div className="p-3.5 rounded-lg bg-[#0E1420] border border-[#253148] space-y-1">
              <span className="text-[11px] font-mono text-[#9AA8BD] block">Kerakli Texnologiya</span>
              <span className="text-sm font-bold font-mono text-[#8AB4FF]">HTML5 Semantikasi</span>
            </div>
            <div className="p-3.5 rounded-lg bg-[#0E1420] border border-[#253148] space-y-1">
              <span className="text-[11px] font-mono text-[#9AA8BD] block">Missiya Mukofoti</span>
              <span className="text-sm font-bold font-mono text-[#C7F36B]">+100 XP & Neon Hudud</span>
            </div>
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

      {/* ========================================== */}
      {/* PHASE 2: LEARNING OBJECTIVES */}
      {/* ========================================== */}
      {currentPhase === 'objective' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold font-mono border border-[#8AB4FF]/30">
              02
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#F3F6FC]">
                2. Ta'lim Maqsadi va Kutilayotgan Bilimlar
              </h2>
              <span className="text-xs font-mono text-[#9AA8BD]">
                Ushbu darsni yakunlagach nimalarni mustaqil yarata olasiz?
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
              <div className="flex items-center gap-2 text-[#8AB4FF] font-mono text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>1. HTML Hujjat Qolipi</span>
              </div>
              <p className="text-xs text-[#9AA8BD] leading-relaxed">
                Teg nima ekanligi, ochiluvchi va yopiluvchi teglar, hamda brauzer kodni qanday o'qishini tushunib yetasiz.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
              <div className="flex items-center gap-2 text-[#C7F36B] font-mono text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>2. Sarlavhalar Ierarxiyasi (h1 - h6)</span>
              </div>
              <p className="text-xs text-[#9AA8BD] leading-relaxed">
                Nima uchun sarlavha faqat matnni kattalashtirish emas, balki qidiruv tizimlari (SEO) va foydalanuvchilar uchun struktura ekanligini o'rganasiz.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
              <div className="flex items-center gap-2 text-[#B9A2FF] font-mono text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>3. Matn Xatboshilari (&lt;p&gt;)</span>
              </div>
              <p className="text-xs text-[#9AA8BD] leading-relaxed">
                Oddiy matn bloklarini hosil qilish, satr oralig'ini to'g'ri taqsimlash va semantik xatboshilarni yaratish.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
              <div className="flex items-center gap-2 text-[#8AB4FF] font-mono text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>4. Amaliy Sinov: Terminal Yaratish</span>
              </div>
              <p className="text-xs text-[#9AA8BD] leading-relaxed">
                O'rgangan barcha teglaringizni birlashtirib, Code City ning markaziy kiber-terminalini to'liq kod orqali qayta yig'asiz.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPhase('story')}
            >
              Orqaga: Tarix
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => setCurrentPhase('explanation')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Keyingi: Sodda Nazariya
            </Button>
          </div>
        </Card>
      )}

      {/* ========================================== */}
      {/* PHASE 3: SIMPLE EXPLANATION */}
      {/* ========================================== */}
      {currentPhase === 'explanation' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold font-mono border border-[#8AB4FF]/30">
              03
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#F3F6FC]">
                3. Sodda Tushuntirish: HTML Teglari Qanday Ishlaydi?
              </h2>
              <span className="text-xs font-mono text-[#9AA8BD]">
                Hech qanday murakkab formulalarsiz, hayotiy misollar orqali
              </span>
            </div>
          </div>

          {/* Analogy Box */}
          <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
            <h4 className="text-xs font-mono font-bold text-[#8AB4FF] uppercase">
              Uy Qurish Analogiyasi
            </h4>
            <p className="text-xs text-[#F3F6FC] leading-relaxed">
              Tasavvur qiling, siz yangi bino quryapsiz. <strong>HTML</strong> — bu binoning poydevori, devorlari va xonalari taqsimotidir. U brauzerga qayerda asosiy eshik (sarlavha), qayerda xatboshilar va qayerda ro'yxatlar turishi kerakligini aytadi. Keyinchalik o'rganadigan <strong>CSS</strong> esa shu xonalarni bo'yash va chiroyli qilish uchun xizmat qiladi.
            </p>
          </div>

          {/* Syntax Breakdown Diagram */}
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-[#9AA8BD] block">
              HTML TEGI ANATOMIYASI:
            </span>
            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left">
              <div className="p-2.5 rounded bg-[#8AB4FF]/10 border border-[#8AB4FF]/30">
                <span className="font-mono text-sm text-[#8AB4FF] font-bold block">&lt;h1&gt;</span>
                <span className="text-[10px] text-[#9AA8BD]">Ochiluvchi Teg</span>
              </div>

              <span className="text-xs font-mono text-[#9AA8BD]">+</span>

              <div className="p-2.5 rounded bg-[#C7F36B]/10 border border-[#C7F36B]/30">
                <span className="font-mono text-sm text-[#C7F36B] font-bold block">Shahar Terminali</span>
                <span className="text-[10px] text-[#9AA8BD]">Matn (Kontent)</span>
              </div>

              <span className="text-xs font-mono text-[#9AA8BD]">+</span>

              <div className="p-2.5 rounded bg-[#8AB4FF]/10 border border-[#8AB4FF]/30">
                <span className="font-mono text-sm text-[#8AB4FF] font-bold block">&lt;/h1&gt;</span>
                <span className="text-[10px] text-[#9AA8BD]">Yopiluvchi Teg (slesh bilan)</span>
              </div>
            </div>
          </div>

          {/* Headings & Paragraph explanation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
              <span className="font-mono text-xs font-bold text-[#8AB4FF]">
                Sarlavhalar: &lt;h1&gt; dan &lt;h6&gt; gacha
              </span>
              <p className="text-xs text-[#9AA8BD] leading-relaxed">
                HTML da sarlavha uchun 6 ta daraja mavjud. <code>&lt;h1&gt;</code> eng katta va eng muhim hisoblanadi (kitob nomi kabi). <code>&lt;h2&gt;</code> va <code>&lt;h3&gt;</code> esa bo'limlar uchun qo'llanadi. Har bir sahifada faqat 1 dona <code>&lt;h1&gt;</code> yozish qat'iy qoida hisoblanadi.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
              <span className="font-mono text-xs font-bold text-[#C7F36B]">
                Matn Xatboshisi: &lt;p&gt;
              </span>
              <p className="text-xs text-[#9AA8BD] leading-relaxed">
                Inglizcha <em>paragraph</em> so'zidan olingan. Har qanday oddiy tushuntirish, xabar yoki maqola matni aynan <code>&lt;p&gt;...&lt;/p&gt;</code> teglari ichiga joylanadi. Brauzer xatboshilar orasiga avtomatik bo'sh joy qoldiradi.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPhase('objective')}
            >
              Orqaga: Maqsad
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => setCurrentPhase('demonstration')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Keyingi: Interaktiv Namuna
            </Button>
          </div>
        </Card>
      )}

      {/* ========================================== */}
      {/* PHASE 4: INTERACTIVE DEMONSTRATION */}
      {/* ========================================== */}
      {currentPhase === 'demonstration' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold font-mono border border-[#8AB4FF]/30">
              04
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#F3F6FC]">
                4. Interaktiv Sinov: Sarlavhalar Ierarxiyasi Vizualizatori
              </h2>
              <span className="text-xs font-mono text-[#9AA8BD]">
                h1 dan h6 gacha bo'lgan farqni jonli rejimda ko'rib chiqing
              </span>
            </div>
          </div>

          {/* Heading Selector Buttons */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-[#9AA8BD] block">
              Sarlavha darajasini tanlang:
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map(h => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setDemoSelectedHeading(h)}
                  className={`p-2.5 rounded-lg border font-mono text-xs font-bold transition-all ${
                    demoSelectedHeading === h
                      ? 'bg-[#8AB4FF] text-[#080B12] border-[#8AB4FF] shadow-sm'
                      : 'bg-[#080B12] text-[#9AA8BD] border-[#253148] hover:text-[#F3F6FC]'
                  }`}
                >
                  &lt;{h}&gt;
                </button>
              ))}
            </div>
          </div>

          {/* Custom Text Input for live comparison */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[#9AA8BD] block">
              Sinov uchun matn kiriting:
            </label>
            <input
              type="text"
              value={demoCustomText}
              onChange={e => setDemoCustomText(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#080B12] border border-[#253148] text-xs font-mono text-[#F3F6FC] focus:outline-none focus:border-[#8AB4FF]"
            />
          </div>

          {/* Live Dynamic Output Comparison Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Visual Screen Box */}
            <div className="p-5 rounded-xl bg-[#080B12] border border-[#253148] flex flex-col justify-center min-h-[160px]">
              <span className="text-[10px] font-mono uppercase text-[#9AA8BD] mb-2 block">
                Brauzerdagi Vizual Ko'rinishi:
              </span>
              {demoSelectedHeading === 'h1' && (
                <h1 className="text-3xl font-bold text-[#8AB4FF] leading-tight">
                  {demoCustomText || 'Sarlavha Matni'}
                </h1>
              )}
              {demoSelectedHeading === 'h2' && (
                <h2 className="text-2xl font-bold text-[#8AB4FF] leading-tight">
                  {demoCustomText || 'Sarlavha Matni'}
                </h2>
              )}
              {demoSelectedHeading === 'h3' && (
                <h3 className="text-xl font-bold text-[#8AB4FF] leading-tight">
                  {demoCustomText || 'Sarlavha Matni'}
                </h3>
              )}
              {demoSelectedHeading === 'h4' && (
                <h4 className="text-lg font-bold text-[#8AB4FF] leading-tight">
                  {demoCustomText || 'Sarlavha Matni'}
                </h4>
              )}
              {demoSelectedHeading === 'h5' && (
                <h5 className="text-base font-bold text-[#8AB4FF] leading-tight">
                  {demoCustomText || 'Sarlavha Matni'}
                </h5>
              )}
              {demoSelectedHeading === 'h6' && (
                <h6 className="text-sm font-bold text-[#8AB4FF] leading-tight">
                  {demoCustomText || 'Sarlavha Matni'}
                </h6>
              )}
            </div>

            {/* Spec & Semantics Card */}
            <div className="p-4 rounded-xl bg-[#0E1420] border border-[#253148] space-y-2.5 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[#253148]">
                <span className="font-mono text-[#8AB4FF] font-bold text-sm">
                  {headingDetails[demoSelectedHeading].tag} Xususiyatlari
                </span>
                <Badge variant="cyan" size="sm">
                  {headingDetails[demoSelectedHeading].rem}
                </Badge>
              </div>

              <div>
                <span className="text-[#9AA8BD] block text-[11px]">Semantik Ahamiyati:</span>
                <span className="text-[#F3F6FC] font-semibold">{headingDetails[demoSelectedHeading].weight}</span>
              </div>

              <div>
                <span className="text-[#9AA8BD] block text-[11px]">To'g'ri Qo'llanishi:</span>
                <p className="text-[#9AA8BD] text-[11px] leading-relaxed">
                  {headingDetails[demoSelectedHeading].usage}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPhase('explanation')}
            >
              Orqaga: Nazariya
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => setCurrentPhase('practice')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Keyingi: Erkin Mashq
            </Button>
          </div>
        </Card>
      )}

      {/* ========================================== */}
      {/* PHASE 5: PRACTICE */}
      {/* ========================================== */}
      {currentPhase === 'practice' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold font-mono border border-[#8AB4FF]/30">
                05
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#F3F6FC]">
                  5. Erkin Mashq (Live Sandbox)
                </h2>
                <span className="text-xs font-mono text-[#9AA8BD]">
                  Xohlagan teglarni yozib, ularning o'zgarishini o'ng tomonda ko'ring
                </span>
              </div>
            </div>

            <Badge variant="outline" size="sm">
              Cheklovlarsiz Mashq
            </Badge>
          </div>

          <p className="text-xs text-[#9AA8BD] leading-relaxed">
            Quyidagi maydonda o'zingiz xohlagan sarlavha va xatboshilarni yozib sinab ko'ring. O'zgarishlar darhol o'ng tarafdagi virtual ekranda aks etadi.
          </p>

          <InteractiveCodeSandbox
            initialCode={practiceCode}
            onChange={setPracticeCode}
            title="Erkin Mashq Maydoni"
            language="html"
            height="320px"
          />

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPhase('demonstration')}
            >
              Orqaga: Namuna
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => setCurrentPhase('challenge')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Keyingi: Asosiy Topshiriqqa O'tish
            </Button>
          </div>
        </Card>
      )}

      {/* ========================================== */}
      {/* PHASE 6: CHALLENGE */}
      {/* ========================================== */}
      {currentPhase === 'challenge' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C7F36B]/15 text-[#C7F36B] flex items-center justify-center font-bold font-mono border border-[#C7F36B]/30">
                06
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#F3F6FC]">
                  6. Asosiy Sinov: Terminal Boshqaruv Qobig'ini Tiklash
                </h2>
                <span className="text-xs font-mono text-[#C7F36B]">
                  Barcha qoidalarni bajaring va +100 XP ga ega bo'ling
                </span>
              </div>
            </div>

            {/* Socratic Hint Button */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleNextHint}
                icon={<Lightbulb className="w-3.5 h-3.5 text-[#8AB4FF]" />}
              >
                AI Maslahati (Daraja {hintLevel}/3)
              </Button>
            </div>
          </div>

          {/* Explicit Challenge Instructions */}
          <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2.5">
            <h4 className="text-xs font-mono font-bold text-[#F3F6FC] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#8AB4FF]" />
              <span>KODINGIZDAN TALAB QILINADIGAN 4 TA SHART:</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex items-start gap-2 text-[#9AA8BD]">
                <span className="text-[#8AB4FF] font-bold font-mono">1.</span>
                <span>Kamida bitta <code>&lt;h1&gt;</code> sarlavha (Terminal nomi)</span>
              </div>
              <div className="flex items-start gap-2 text-[#9AA8BD]">
                <span className="text-[#8AB4FF] font-bold font-mono">2.</span>
                <span>Kamida bitta <code>&lt;h2&gt;</code> yoki <code>&lt;h3&gt;</code> (Tizim holati)</span>
              </div>
              <div className="flex items-start gap-2 text-[#9AA8BD]">
                <span className="text-[#8AB4FF] font-bold font-mono">3.</span>
                <span>Kamida bitta <code>&lt;p&gt;</code> (Tushuntirish matni)</span>
              </div>
              <div className="flex items-start gap-2 text-[#9AA8BD]">
                <span className="text-[#8AB4FF] font-bold font-mono">4.</span>
                <span>Kamida 2 ta <code>&lt;li&gt;</code> ro'yxat elementi (Faol modullar)</span>
              </div>
            </div>
          </div>

          {/* Active Socratic Hint Alert if enabled */}
          {validationResult?.activeHint && (
            <div className="p-3.5 rounded-xl bg-[#151E2C] border border-[#8AB4FF]/40 text-xs space-y-1">
              <div className="flex items-center gap-2 text-[#8AB4FF] font-mono font-bold text-[11px]">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>AI MURABBIY MASLAHATI (BOSQICH {hintLevel}/3):</span>
              </div>
              <p className="text-[#F3F6FC] leading-relaxed">
                {validationResult.activeHint}
              </p>
            </div>
          )}

          {/* Code Sandbox for Challenge */}
          <InteractiveCodeSandbox
            initialCode={challengeCode}
            onChange={setChallengeCode}
            title="Terminal Tiklash Kodingiz"
            language="html"
            height="340px"
            onRun={handleVerifyChallenge}
          />

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPhase('practice')}
            >
              Orqaga: Mashq
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleVerifyChallenge}
              disabled={isValidating}
              icon={<Play className="w-4 h-4 fill-current" />}
            >
              {isValidating ? 'Tekshirilmoqda...' : 'Kodni Tekshirish & Natijani Ko\'rish'}
            </Button>
          </div>
        </Card>
      )}

      {/* ========================================== */}
      {/* PHASE 7: FEEDBACK & EVALUATION */}
      {/* ========================================== */}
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
                7. Natija Tahlili va Kod Tekshiruvi
              </h2>
              <span className="text-xs font-mono text-[#9AA8BD]">
                {validationResult?.passed ? "Barcha talablar bajarildi!" : "Koddagi kamchiliklar ro'yxati"}
              </span>
            </div>
          </div>

          {/* Overall score card */}
          <div className={`p-5 rounded-xl border space-y-2 ${
            validationResult?.passed
              ? 'bg-[#080B12] border-[#C7F36B]/40'
              : 'bg-[#080B12] border-rose-500/40'
          }`}>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#9AA8BD]">Umumiy Moslik Ko'rsatkichi:</span>
              <span className={`font-bold text-sm ${validationResult?.passed ? 'text-[#C7F36B]' : 'text-rose-400'}`}>
                {validationResult?.score || 0}%
              </span>
            </div>
            <ProgressBar
              value={validationResult?.score || 0}
              max={100}
              color={validationResult?.passed ? 'success' : 'primary'}
              size="md"
            />
            <p className="text-xs text-[#F3F6FC] pt-1">
              {validationResult?.generalFeedback || 'Topshiriq hali tekshirilmadi. Iltimos, tekshirish tugmasini bosing.'}
            </p>
          </div>

          {/* Rule breakdown checklist */}
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#9AA8BD] uppercase block">
              Talablar Bo'yicha Audit:
            </span>
            <div className="space-y-2">
              {validationResult?.rules.map(r => (
                <div
                  key={r.id}
                  className={`p-3 rounded-lg border flex items-start justify-between gap-3 text-xs ${
                    r.passed
                      ? 'bg-[#0E1420] border-[#C7F36B]/30 text-[#F3F6FC]'
                      : 'bg-[#0E1420] border-rose-500/30 text-[#9AA8BD]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {r.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#C7F36B] shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <span className="font-semibold text-[#F3F6FC] block">{r.label}</span>
                      {!r.passed && (
                        <p className="text-[11px] text-rose-300 mt-0.5 leading-relaxed">
                          {r.errorMessage}
                        </p>
                      )}
                    </div>
                  </div>

                  <Badge variant={r.passed ? 'success' : 'outline'} size="sm">
                    {r.passed ? 'TO\'G\'RI' : 'XATO'}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPhase('challenge')}
            >
              Kodni Qayta Tahrirlash
            </Button>

            {validationResult?.passed ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => setCurrentPhase('completion')}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Mukofotni Qabul Qilish
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={handleNextHint}
                icon={<Lightbulb className="w-4 h-4" />}
              >
                Yana Maslahat Olish (Daraja {hintLevel}/3)
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* ========================================== */}
      {/* PHASE 8: COMPLETION */}
      {/* ========================================== */}
      {currentPhase === 'completion' && (
        <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#C7F36B]/15 text-[#C7F36B] flex items-center justify-center mx-auto border border-[#C7F36B]/40">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-1.5 max-w-lg mx-auto">
            <Badge variant="success" size="md">
              MISSIYA MUVAFFAQIYATLI YAKUNLANDI
            </Badge>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F3F6FC] tracking-tight">
              Shahar Terminali 100% Qayta Tiklandi!
            </h2>
            <p className="text-xs sm:text-sm text-[#9AA8BD] leading-relaxed">
              Siz Code City ning markaziy kiber-terminalini semantik HTML teglari orqali muvaffaqiyatli tikladingiz. Shahar quvvati 25% dan 60% ga oshdi!
            </p>
          </div>

          {/* Reward badge card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-md mx-auto pt-2">
            <div className="p-3.5 rounded-xl bg-[#080B12] border border-[#253148] space-y-1">
              <span className="text-[10px] font-mono text-[#9AA8BD] block">XP MUKOFOT</span>
              <span className="text-base font-bold font-mono text-[#C7F36B]">+100 XP</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#080B12] border border-[#253148] space-y-1">
              <span className="text-[10px] font-mono text-[#9AA8BD] block">STATUS</span>
              <span className="text-base font-bold font-mono text-[#8AB4FF]">TERMINAL 2.0</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#080B12] border border-[#253148] space-y-1">
              <span className="text-[10px] font-mono text-[#9AA8BD] block">OCHILGAN HUDUD</span>
              <span className="text-base font-bold font-mono text-[#B9A2FF]">CSS Neon Grid</span>
            </div>
          </div>

          {/* Next steps buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link to="/world/code-city">
              <Button variant="outline" size="md" icon={<ArrowRight className="w-4 h-4" />}>
                Code City Markaziga Qaytish
              </Button>
            </Link>

            <Link to="/world/code-city/mission/neon-grid">
              <Button variant="primary" size="md" icon={<Sparkles className="w-4 h-4 text-[#080B12]" />}>
                2-Missiyani Boshlash (CSS Neon Grid)
              </Button>
            </Link>
          </div>
        </Card>
      )}
    </GameMissionLayout>
  );
};
