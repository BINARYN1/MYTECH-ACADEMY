// ==========================================
// MYTECH ACADEMY — ROBOTICS MISSIONS MANAGER
// 4 Progressive Educational Missions:
// 1. Build Robot -> 2. Make It Move -> 3. Detect Object -> 4. Navigate Arena
// ==========================================

import React, { useState } from 'react';
import { 
  Bot, 
  Cpu, 
  Zap, 
  Play, 
  CheckCircle2, 
  Award, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  AlertTriangle, 
  Lightbulb, 
  Sliders,
  Layers,
  Sparkles,
  Lock,
  RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Card, Badge, Button, ProgressBar } from '../ui';
import { useProgress } from '../../context/ProgressContext';
import { useToast } from '../../context/ModalContext';
import { XPTransactionService } from '../../services/xpTransactionService';
import { useRPG } from '../../context/RPGContext';
import { RobotBuilder3D, DEFAULT_ROBOT_CONFIG, RobotConfig } from './RobotBuilder3D';
import { RoboticsSimulationArena, SimulationCommand } from './RoboticsSimulationArena';

export interface RoboticsMissionInfo {
  id: string;
  num: number;
  titleUz: string;
  topicUz: string;
  descUz: string;
  xpReward: number;
  stage: 'story' | 'learn' | 'demo' | 'challenge' | 'feedback' | 'success';
}

export const RoboticsMissionsManager: React.FC = () => {
  const { markLessonComplete, isLessonCompleted } = useProgress();
  const { triggerQuestAction } = useRPG();
  const showToast = useToast();

  const [activeMissionId, setActiveMissionId] = useState<string>('robotics_m1');
  const [missionStage, setMissionStage] = useState<'story' | 'learn' | 'demo' | 'challenge' | 'feedback' | 'success'>('story');

  // Mission 1 State (Builder Challenge)
  const [m1Config, setM1Config] = useState<RobotConfig>(DEFAULT_ROBOT_CONFIG);

  // Mission 2 State (PWM Slider Demo)
  const [m2LeftPWM, setM2LeftPWM] = useState<number>(200);
  const [m2RightPWM, setM2RightPWM] = useState<number>(200);

  // Mission 3 State (Sonar Formula Quiz)
  const [m3Answer, setM3Answer] = useState<string>('');
  const [m3Result, setM3Result] = useState<boolean | null>(null);

  // Mission 4 State (Arena Run Result)
  const [m4Passed, setM4Passed] = useState<boolean>(false);

  const missions = [
    {
      id: 'robotics_m1',
      num: 1,
      titleUz: '1-Missiya: Birinchi Robotni Yig\'ish',
      topicUz: 'Robot qismlari: Shassi, DC motorlar, Akkumulyator va Arduino',
      descUz: 'Robotics Island baza skauti uchun mos shassi va mikrokontrollerni tanlab, robotning apparat qismini yig\'ing.',
      xpReward: 100
    },
    {
      id: 'robotics_m2',
      num: 2,
      titleUz: '2-Missiya: Harakatlantirish (Make It Move)',
      topicUz: 'PWM impuls boshqaruvi va differensial burilish fizikasi',
      descUz: 'L298N motor drayveriga to\'g\'ri PWM signallarini yuborib, robotni oldinga va burilish rejimlariga sozlang.',
      xpReward: 120
    },
    {
      id: 'robotics_m3',
      num: 3,
      titleUz: '3-Missiya: To\'siqni Aniqlash (HC-SR04 Sonar)',
      topicUz: 'Ultratovush fizikasi va d = (v * t) / 2 formulasi',
      descUz: 'Qorong\'u quvurlarda to\'qnashuvlarning oldini olish uchun sonar datchigini kalibrlang.',
      xpReward: 130
    },
    {
      id: 'robotics_m4',
      num: 4,
      titleUz: '4-Missiya: Arenani Avtonom Bosib O\'tish',
      topicUz: 'Reaktiv avtonom harakat algoritmi va to\'siqlardan qochish',
      descUz: 'Robotni boshlang\'ich nuqtadan zaryadlash stansiyasiga hech qanday to\'siqqa urilmasdan olib boring.',
      xpReward: 150
    }
  ];

  const currentMission = missions.find(m => m.id === activeMissionId) || missions[0];
  const isMissionDone = (id: string) => isLessonCompleted(id) || localStorage.getItem(`mytech_${id}_done`) === 'true';

  // Claim Mission XP Idempotently
  const handleCompleteMission = async (missionId: string, xp: number) => {
    const tx = await XPTransactionService.claimIdempotentXP(
      `tx_${missionId}`,
      'lesson_complete',
      missionId,
      xp
    );

    markLessonComplete(missionId, tx.alreadyAwarded ? 0 : xp);
    triggerQuestAction('complete_lesson', 1);
    localStorage.setItem(`mytech_${missionId}_done`, 'true');

    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    showToast(tx.alreadyAwarded ? 'Missiya tekshirildi!' : `Tabriklaymiz! +${xp} XP hisobingizga qo'shildi!`, 'success');
    setMissionStage('success');
  };

  return (
    <div className="space-y-6">
      {/* Missions Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {missions.map(m => {
          const done = isMissionDone(m.id);
          const isSelected = activeMissionId === m.id;

          return (
            <Card
              key={m.id}
              onClick={() => {
                setActiveMissionId(m.id);
                setMissionStage('story');
              }}
              className={`p-4 cursor-pointer transition-all border ${
                isSelected
                  ? 'bg-[#151E2C] border-[#8AB4FF] shadow-md'
                  : 'bg-[#111A29] border-[#253148] hover:border-[#8AB4FF]/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold font-mono text-xs ${
                  done ? 'bg-[#C7F36B]/15 text-[#C7F36B]' : 'bg-[#0E1420] text-[#8AB4FF]'
                }`}>
                  0{m.num}
                </span>
                <span className="text-xs font-mono text-[#C7F36B] font-bold">+{m.xpReward} XP</span>
              </div>
              <h4 className="text-xs font-bold text-[#F3F6FC] mt-2.5 truncate">{m.titleUz}</h4>
              <span className="text-[10px] font-mono text-[#9AA8BD] block mt-0.5 truncate">{m.topicUz}</span>
              <div className="pt-2">
                <Badge variant={done ? 'success' : isSelected ? 'cyan' : 'outline'} size="sm">
                  {done ? 'YAKUNLANGAN' : isSelected ? 'FAOL MISSIYA' : 'BOSHLASH'}
                </Badge>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Active Mission Workspace Container */}
      <Card className="p-6 bg-[#111A29] border-[#253148] space-y-6">
        
        {/* Mission Breadcrumb & Stages Stepper */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#253148]">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="cyan" size="sm">0{currentMission.num}-MISSIYA</Badge>
              <h3 className="text-base font-bold text-[#F3F6FC]">{currentMission.titleUz}</h3>
            </div>
            <span className="text-xs font-mono text-[#8AB4FF] mt-0.5 block">{currentMission.topicUz}</span>
          </div>

          {/* Stepper Tabs */}
          <div className="flex rounded-lg bg-[#080B12] border border-[#253148] p-0.5 text-xs font-mono overflow-x-auto">
            {[
              { id: 'story', label: '1. Tarix' },
              { id: 'learn', label: '2. Nazariya' },
              { id: 'demo', label: '3. Namuna' },
              { id: 'challenge', label: '4. Sinov' },
              { id: 'success', label: '5. Mukofot' }
            ].map(s => (
              <button
                key={s.id}
                type="button"
                onClick={() => setMissionStage(s.id as any)}
                className={`px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
                  missionStage === s.id
                    ? 'bg-[#8AB4FF] text-[#080B12] font-bold'
                    : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* ========================================== */}
        {/* MISSION 1: BUILD YOUR FIRST ROBOT */}
        {/* ========================================== */}
        {activeMissionId === 'robotics_m1' && (
          <div className="space-y-5">
            {missionStage === 'story' && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
                  <span className="text-xs font-mono text-rose-400 font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>OROL SKAUTI TALAB QILINADI</span>
                  </span>
                  <p className="text-xs sm:text-sm text-[#F3F6FC] leading-relaxed">
                    Robotics Island tadqiqot markazi elektr kabellarini tekshirish uchun mobil skaut robotiga muhtoj. 
                    Sizning vazifangiz — 2WD shassi, kuchli reduktorli motorlar, Arduino Uno platasi va ultratovush sensorini to'g'ri tanlab, robotning ilk versiyasini yig'ishdir.
                  </p>
                </div>
                <div className="flex justify-end">
                  <Button variant="primary" size="md" onClick={() => setMissionStage('learn')} icon={<ArrowRight className="w-4 h-4" />}>
                    Keyingi: Nazariyani O'rganish
                  </Button>
                </div>
              </div>
            )}

            {missionStage === 'learn' && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
                    <span className="font-bold font-mono text-[#8AB4FF]">Shassi va Mexanika</span>
                    <p className="text-[#9AA8BD] leading-relaxed">
                      2WD (ikki g'ildirakli) shassi differensial boshqaruv tamoyilida ishlaydi. Oldindagi erkin aylanuvchi sharli g'ildirak (caster) muvozanatni ushlaydi, orqa ikkita motor esa burilish va harakatni ta'minlaydi.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
                    <span className="font-bold font-mono text-[#C7F36B]">Arduino Uno — Robot Miyasi</span>
                    <p className="text-[#9AA8BD] leading-relaxed">
                      ATmega328P mikrokontrolleri datchiklardan kelgan signallarni o'qiydi va motor drayveriga PWM buyruqlari beradi.
                    </p>
                  </div>
                </div>
                <div className="flex justify-between pt-2">
                  <Button variant="outline" size="sm" onClick={() => setMissionStage('story')}>Orqaga</Button>
                  <Button variant="primary" size="md" onClick={() => setMissionStage('challenge')} icon={<ArrowRight className="w-4 h-4" />}>
                    Topshiriqni Bajarish
                  </Button>
                </div>
              </div>
            )}

            {(missionStage === 'demo' || missionStage === 'challenge') && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-[#151E2C] border border-[#8AB4FF]/30 text-xs">
                  💡 <strong>Topshiriq:</strong> Pastdagi ustaxonada <strong>2WD Shassi</strong>, <strong>DC TT Motorlar</strong>, <strong>Arduino Uno</strong> va <strong>HC-SR04 Datchigi</strong> tanlanganiga ishonch hosil qiling va "Tekshirish" tugmasini bosing.
                </div>
                <RobotBuilder3D />
                <div className="flex justify-end pt-3">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => handleCompleteMission('robotics_m1', 100)}
                    icon={<CheckCircle2 className="w-4 h-4" />}
                  >
                    Yig'ishni Tasdiqlash & +100 XP Olish
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================== */}
        {/* MISSION 2: MAKE IT MOVE (PWM) */}
        {/* ========================================== */}
        {activeMissionId === 'robotics_m2' && (
          <div className="space-y-5">
            {missionStage === 'story' && (
              <div className="space-y-4 text-xs">
                <p className="text-[#F3F6FC] leading-relaxed">
                  Robot yig'ildi, biroq u hali harakatlanmayapti! Motorlarga to'g'ri kuchlanish berish uchun L298N drayveri PWM (kenglik-impuls modulyatsiyasi) signallarini talab qiladi.
                </p>
                <div className="flex justify-end">
                  <Button variant="primary" size="sm" onClick={() => setMissionStage('learn')}>
                    Keyingi: PWM nima?
                  </Button>
                </div>
              </div>
            )}

            {missionStage === 'learn' && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
                  <span className="font-bold font-mono text-[#8AB4FF]">PWM (Pulse Width Modulation) Nima?</span>
                  <p className="text-[#9AA8BD] leading-relaxed">
                    Arduino chiqish kuchlanishini (0-5V) to'g'ridan-to'g'ri o'zgartira olmaydi. Buning o'rniga u sekundiga yuzlab marta tokni yoqib-o'chiradi. 
                    Qiymat 0 dan 255 gacha o'zgaradi: <strong>255</strong> = 100% quvvat (to'liq tezlik), <strong>128</strong> = 50% quvvat, <strong>0</strong> = to'xtash.
                  </p>
                </div>
                <div className="flex justify-between">
                  <Button variant="outline" size="sm" onClick={() => setMissionStage('story')}>Orqaga</Button>
                  <Button variant="primary" size="sm" onClick={() => setMissionStage('challenge')}>Amaliyotga O'tish</Button>
                </div>
              </div>
            )}

            {(missionStage === 'demo' || missionStage === 'challenge') && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-3">
                    <span className="font-mono text-[#8AB4FF] font-bold block">Chap Motor PWM (0 - 255): {m2LeftPWM}</span>
                    <input
                      type="range"
                      min="0"
                      max="255"
                      value={m2LeftPWM}
                      onChange={e => setM2LeftPWM(Number(e.target.value))}
                      className="w-full accent-[#8AB4FF]"
                    />
                  </div>
                  <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-3">
                    <span className="font-mono text-[#C7F36B] font-bold block">O'ng Motor PWM (0 - 255): {m2RightPWM}</span>
                    <input
                      type="range"
                      min="0"
                      max="255"
                      value={m2RightPWM}
                      onChange={e => setM2RightPWM(Number(e.target.value))}
                      className="w-full accent-[#C7F36B]"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] flex items-center justify-between">
                  <div>
                    <span className="text-[#9AA8BD] block text-[11px]">Hosil Bo'lgan Harakat Yo'nalishi:</span>
                    <span className="text-sm font-bold text-[#F3F6FC] font-mono">
                      {m2LeftPWM === m2RightPWM && m2LeftPWM > 0 ? 'To\'g\'riga (Oldinga)' : m2LeftPWM > m2RightPWM ? 'O\'ngga Burilish' : m2LeftPWM < m2RightPWM ? 'Chapga Burilish' : 'To\'xtagan'}
                    </span>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleCompleteMission('robotics_m2', 120)}
                    icon={<CheckCircle2 className="w-4 h-4" />}
                  >
                    PWM Sozlamasini Saqlash & +120 XP
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================== */}
        {/* MISSION 3: DETECT AN OBJECT (SONAR) */}
        {/* ========================================== */}
        {activeMissionId === 'robotics_m3' && (
          <div className="space-y-5">
            {missionStage === 'story' && (
              <div className="space-y-4 text-xs">
                <p className="text-[#F3F6FC] leading-relaxed">
                  Robot ko'r holatda harakatlansa, devorlarga uriladi! HC-SR04 sonari ultratovush to'lqinlarini yuborib qaytish vaqtini o'lchaydi.
                </p>
                <div className="flex justify-end">
                  <Button variant="primary" size="sm" onClick={() => setMissionStage('learn')}>
                    Keyingi: Masofa Formulasi
                  </Button>
                </div>
              </div>
            )}

            {missionStage === 'learn' && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
                  <span className="font-bold font-mono text-[#8AB4FF]">Ultratovush Masofa Formulasi:</span>
                  <div className="p-3 rounded bg-[#111A29] font-mono text-xs text-[#C7F36B]">
                    Masofa (sm) = (Vaqt (mikrosekund) * 0.0343) / 2
                  </div>
                  <p className="text-[#9AA8BD] leading-relaxed">
                    Tovush havoda taxminan 343 metr/sekund yoki 0.0343 sm/mikrosekund tezlikda tarqaladi. 
                    Nurning to'siqqa borishi va qaytishi ikki barobar masofa bo'lgani uchun natija 2 ga bo'linadi.
                  </p>
                </div>
                <div className="flex justify-between">
                  <Button variant="outline" size="sm" onClick={() => setMissionStage('story')}>Orqaga</Button>
                  <Button variant="primary" size="sm" onClick={() => setMissionStage('challenge')}>Sinov Masalasi</Button>
                </div>
              </div>
            )}

            {(missionStage === 'demo' || missionStage === 'challenge') && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-3">
                  <h4 className="font-mono text-sm font-bold text-[#F3F6FC]">
                    Muhandislik Savoli:
                  </h4>
                  <p className="text-[#9AA8BD] leading-relaxed">
                    Agar datchikdan chiqqan tovush to'siqdan qaytib kelishi uchun <strong>1749 mikrosekund (µs)</strong> vaqt ketgan bo'lsa, to'siqqacha bo'lgan masofa necha santimetr?
                  </p>
                  <div className="flex items-center gap-2 max-w-xs">
                    <input
                      type="number"
                      placeholder="Masofa (sm)..."
                      value={m3Answer}
                      onChange={e => setM3Answer(e.target.value)}
                      className="px-3 py-2 rounded-lg bg-[#111A29] border border-[#253148] text-[#F3F6FC] font-mono text-xs w-full focus:outline-none focus:border-[#8AB4FF]"
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        const val = parseInt(m3Answer.trim());
                        if (val === 30 || (val >= 29 && val <= 31)) {
                          setM3Result(true);
                          handleCompleteMission('robotics_m3', 130);
                        } else {
                          setM3Result(false);
                          showToast('Hisob-kitobni tekshiring: (1749 * 0.0343) / 2 ≈ 30 sm', 'error');
                        }
                      }}
                    >
                      Tekshirish
                    </Button>
                  </div>

                  {m3Result === false && (
                    <span className="text-rose-400 font-mono text-[11px] block">
                      Noto'g'ri. Maslahat: (1749 * 0.0343) / 2 = 29.99 ≈ 30 sm.
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================== */}
        {/* MISSION 4: NAVIGATE THE ARENA */}
        {/* ========================================== */}
        {activeMissionId === 'robotics_m4' && (
          <div className="space-y-5">
            {missionStage === 'story' && (
              <div className="space-y-4 text-xs">
                <p className="text-[#F3F6FC] leading-relaxed">
                  Yakuniy malaka sinovi! Robot barcha to'siqlarni avtonom aylanib o'tib, maydonning narigi burchagidagi zaryadlash stansiyasiga xavfsiz yetib borishi shart.
                </p>
                <div className="flex justify-end">
                  <Button variant="primary" size="sm" onClick={() => setMissionStage('challenge')}>
                    Simulyatsiyani Boshlash
                  </Button>
                </div>
              </div>
            )}

            {(missionStage === 'learn' || missionStage === 'demo' || missionStage === 'challenge') && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-[#151E2C] border border-[#C7F36B]/30 text-xs text-[#9AA8BD]">
                  💡 <strong>Ko'rsatma:</strong> "Simulyatsiyani Boshlash" tugmasini bosing. Reaktiv sonar algoritmi to'siqlarni aniqlaydi va robotni xavfsiz zaryadlash stansiyasiga yetkazadi.
                </div>

                <RoboticsSimulationArena
                  autonomousAvoidance={true}
                  onMissionSuccess={() => {
                    setM4Passed(true);
                    handleCompleteMission('robotics_m4', 150);
                  }}
                />
              </div>
            )}
          </div>
        )}

        {/* SUCCESS SUMMARY */}
        {missionStage === 'success' && (
          <div className="p-6 rounded-xl bg-[#080B12] border border-[#C7F36B]/30 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#C7F36B]/15 text-[#C7F36B] flex items-center justify-center mx-auto border border-[#C7F36B]/40">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#F3F6FC]">
                {currentMission.titleUz} Muvaffaqiyatli Yakunlandi!
              </h3>
              <p className="text-xs text-[#9AA8BD] mt-1">
                Sizga +{currentMission.xpReward} XP berildi va bilimlar daraxtingiz yangilandi.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  const nextIdx = missions.findIndex(m => m.id === activeMissionId) + 1;
                  if (nextIdx < missions.length) {
                    setActiveMissionId(missions[nextIdx].id);
                    setMissionStage('story');
                  }
                }}
              >
                Keyingi Missiyaga O'tish
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
