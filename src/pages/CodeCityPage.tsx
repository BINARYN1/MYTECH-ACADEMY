import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Code2, 
  Terminal, 
  CheckCircle2, 
  Lock, 
  Play, 
  Award, 
  Zap, 
  Layers, 
  Sparkles, 
  ChevronRight,
  ShieldCheck,
  Compass,
  Palette
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { PageHeader, Card, Badge, Button, ProgressBar } from '../components/ui';

export const CodeCityPage: React.FC = () => {
  const { isLessonCompleted } = useProgress();

  const isMission1Done = isLessonCompleted('mission-code-city-terminal') || localStorage.getItem('mytech_mission_city_terminal_done') === 'true';
  const isMission2Done = isLessonCompleted('mission-code-city-neon') || localStorage.getItem('mytech_mission_city_neon_done') === 'true';

  const completedCount = (isMission1Done ? 1 : 0) + (isMission2Done ? 1 : 0);
  const totalPower = isMission2Done ? 80 : isMission1Done ? 55 : 20;
  const totalCityXP = (isMission1Done ? 100 : 0) + (isMission2Done ? 120 : 0);

  const missions = [
    {
      id: 'mission-terminal',
      title: 'Missiya 01: Shahar Terminalini Qayta Tiklash',
      topic: 'HTML5 Bosh Sarlavhalar va Xatboshilar',
      desc: 'Code City markaziy terminali xotirasini semantik HTML teglari yordamida qayta tiklang.',
      status: isMission1Done ? 'completed' : 'available',
      xp: 100,
      route: '/world/code-city/mission/terminal'
    },
    {
      id: 'mission-neon-grid',
      title: 'Missiya 02: Neon Tarmoqni Ranglash (CSS Styling)',
      topic: 'CSS3 Ranglar, Chegaralar, Radius va Padding',
      desc: 'Tiklangan terminal oynasiga kiberpank uslubidagi CSS neon chegaralar, radius va ranglar qo\'shing.',
      status: isMission2Done ? 'completed' : isMission1Done ? 'available' : 'locked',
      xp: 120,
      route: '/world/code-city/mission/neon-grid'
    },
    {
      id: 'mission-reactor',
      title: 'Missiya 03: Reaktor Relelarini Faollashtirish (JS Logic)',
      topic: 'JavaScript Funksiyalar va Hodisalar (Events)',
      desc: 'Tugma bosilganda quvvat relelarini yoquvchi interaktiv JavaScript hodisa va logikasini tuzing.',
      status: isMission2Done ? 'available' : 'locked',
      xp: 150,
      route: '#'
    }
  ];

  return (
    <div className="space-y-6 pb-16 max-w-6xl mx-auto">
      {/* Return to World Map */}
      <div className="flex items-center justify-between">
        <Link
          to="/world"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9AA8BD] hover:text-[#F3F6FC] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Virtual Ta'lim Dunyosiga Qaytish</span>
        </Link>

        <div className="flex items-center gap-2">
          <Badge variant={isMission1Done ? 'success' : 'warning'} size="sm">
            TERMINAL: {isMission1Done ? 'ONLINE (100%)' : 'OFFLINE (Avariya)'}
          </Badge>
          <Badge variant={isMission2Done ? 'cyan' : 'outline'} size="sm">
            NEON GRID: {isMission2Done ? 'FAOL (100%)' : 'REJIMDA'}
          </Badge>
        </div>
      </div>

      {/* Code City Banner */}
      <PageHeader
        badge="CODE CITY — FRONTEND HUDIRI"
        badgeVariant="cyan"
        title="Code City Megapolisi"
        description="HTML5, CSS3, JavaScript va React arxitekturasi bilan qurilgan kiber-shahar. Virtual terminallarni qayta tiklang, shahar energiyasini oshiring va dasturchilik mahoratingizni rivojlantiring."
        actions={
          <div className="flex items-center gap-2">
            {!isMission1Done ? (
              <Link to="/world/code-city/mission/terminal">
                <Button variant="primary" size="md" icon={<Play className="w-3.5 h-3.5 fill-current" />}>
                  1-Missiyani Boshlash
                </Button>
              </Link>
            ) : !isMission2Done ? (
              <Link to="/world/code-city/mission/neon-grid">
                <Button variant="primary" size="md" icon={<Play className="w-3.5 h-3.5 fill-current" />}>
                  2-Missiyani Boshlash (Neon Grid)
                </Button>
              </Link>
            ) : (
              <Link to="/world/code-city/mission/terminal">
                <Button variant="outline" size="md" icon={<Play className="w-3.5 h-3.5 fill-current" />}>
                  Missiyalarni Ko'rish
                </Button>
              </Link>
            )}
          </div>
        }
      />

      {/* City Status & Telemetry Cockpit */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-[#111A29] border-[#253148] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#9AA8BD]">Shahar Quvvati:</span>
            <span className="text-[#8AB4FF] font-bold">{totalPower}%</span>
          </div>
          <ProgressBar value={totalPower} max={100} color={totalPower > 70 ? 'success' : 'primary'} size="sm" />
          <span className="text-[10px] font-mono text-[#9AA8BD] block">
            {isMission2Done
              ? 'Neon tarmoq va terminal to\'liq quvvatda ishlamoqda'
              : isMission1Done
              ? 'Terminal ishga tushdi, neon tarmoq ulanmoqda'
              : 'Markaziy terminal oflayn holatda'}
          </span>
        </Card>

        <Card className="p-4 bg-[#111A29] border-[#253148] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#9AA8BD]">Bajarilgan Missiyalar:</span>
            <span className="text-[#C7F36B] font-bold">{completedCount} / 3</span>
          </div>
          <ProgressBar value={completedCount} max={3} color="success" size="sm" />
          <span className="text-[10px] font-mono text-[#9AA8BD] block">
            {completedCount === 2 ? 'CSS Neon District o\'zlashtirildi' : completedCount === 1 ? '1-bosqich: HTML Commons' : 'Hali boshlanmagan'}
          </span>
        </Card>

        <Card className="p-4 bg-[#111A29] border-[#253148] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#9AA8BD]">Yig'ilgan Shahar XP:</span>
            <span className="text-[#C7F36B] font-bold">+{totalCityXP} XP</span>
          </div>
          <span className="text-[10px] font-mono text-[#9AA8BD] block pt-3">
            O'quv darajangizga avtomatik qo'shiladi
          </span>
        </Card>
      </div>

      {/* Playable Missions Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#F3F6FC]">
              Shahar Missiyalari & Qutqaruv Vazifalari
            </h3>
            <p className="text-xs text-[#9AA8BD] mt-0.5">
              Bosqichma-bosqich kod yozish orqali shaharning o'chib qolgan modullarini qayta yoqing.
            </p>
          </div>
        </div>

        <div className="space-y-3.5">
          {missions.map((m, idx) => {
            const isCompleted = m.status === 'completed';
            const isAvailable = m.status === 'available';
            const isLocked = m.status === 'locked';

            return (
              <Card
                key={m.id}
                className={`p-5 bg-[#111A29] border-[#253148] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isAvailable ? 'border-[#8AB4FF]/50 shadow-md' : ''
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                    isCompleted
                      ? 'bg-[#C7F36B]/15 text-[#C7F36B] border border-[#C7F36B]/30'
                      : isAvailable
                      ? 'bg-[#8AB4FF]/10 text-[#8AB4FF] border border-[#8AB4FF]/30'
                      : 'bg-[#151E2C] text-[#9AA8BD] border border-[#253148]'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : isLocked ? <Lock className="w-4 h-4" /> : `0${idx + 1}`}
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-[#F3F6FC]">{m.title}</span>
                      <Badge variant={isCompleted ? 'success' : isAvailable ? 'primary' : 'outline'} size="sm">
                        {isCompleted ? 'YAKUNLANGAN' : isAvailable ? 'FAOL MISSIYA' : 'QULFLANGAN'}
                      </Badge>
                      <span className="text-xs font-mono text-[#C7F36B] font-semibold">+{m.xp} XP</span>
                    </div>

                    <p className="text-xs text-[#9AA8BD] leading-relaxed">
                      {m.desc}
                    </p>
                    <span className="text-[11px] font-mono text-[#8AB4FF] block">
                      Mavzu: {m.topic}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 self-end sm:self-auto">
                  {isAvailable || isCompleted ? (
                    <Link to={m.route}>
                      <Button
                        variant={isCompleted ? 'outline' : 'primary'}
                        size="md"
                        icon={<Play className="w-3.5 h-3.5 fill-current" />}
                      >
                        {isCompleted ? 'Qayta O\'ynash' : 'Missiyani Boshlash'}
                      </Button>
                    </Link>
                  ) : (
                    <Button variant="outline" size="sm" disabled icon={<Lock className="w-3.5 h-3.5" />}>
                      Avvalgi darsni yakunlang
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* City Districts Breakdown */}
      <div className="space-y-3 pt-2">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA8BD] font-semibold">
          Code City Tumanlari:
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              name: 'HTML Commons',
              desc: 'Bosh sarlavhalar, matnlar va semantik veb',
              status: isMission1Done ? 'O\'zlashtirilgan' : 'Faol'
            },
            {
              name: 'CSS Neon District',
              desc: 'Ranglar, chegaralar, padding va kiberpank dizayn',
              status: isMission2Done ? 'O\'zlashtirilgan' : isMission1Done ? 'Ochiq' : 'Qulflangan'
            },
            {
              name: 'JS Power Plant',
              desc: 'DOM, funksiyalar, algoritmlar va hodisalar',
              status: isMission2Done ? 'Ochiq' : 'Qulflangan'
            },
            {
              name: 'React Citadel',
              desc: 'Zamonaviy komponentlar va holat boshqaruvi',
              status: 'Rejalashtirilgan'
            }
          ].map((d, i) => (
            <Card key={i} className="p-4 bg-[#111A29] border-[#253148] space-y-1.5">
              <div className="text-xs font-bold text-[#F3F6FC]">{d.name}</div>
              <p className="text-[11px] text-[#9AA8BD]">{d.desc}</p>
              <span className={`text-[10px] font-mono block pt-1 ${
                d.status.includes('O\'zlashtirilgan')
                  ? 'text-[#C7F36B]'
                  : d.status === 'Ochiq' || d.status === 'Faol'
                  ? 'text-[#8AB4FF]'
                  : 'text-[#9AA8BD]'
              }`}>
                {d.status}
              </span>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
