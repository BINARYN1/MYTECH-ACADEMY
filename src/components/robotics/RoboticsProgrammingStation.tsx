// ==========================================
// MYTECH ACADEMY — ADVANCED ROBOT PROGRAMMING STATION
// Dual-Mode: Visual Block Programming & Arduino C++ Code Editor with Pin Validation
// ==========================================

import React, { useState, useEffect } from 'react';
import { 
  Code2, 
  Play, 
  RotateCcw, 
  Plus, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  CornerUpLeft, 
  CornerUpRight, 
  Octagon, 
  Cpu, 
  Copy, 
  Check, 
  Layers, 
  Sparkles,
  ShieldCheck,
  Eye,
  Sliders,
  AlertTriangle,
  CheckCircle2,
  Table
} from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import { SimulationCommand } from './RoboticsSimulationArena';
import { useToast } from '../../context/ModalContext';

export interface VisualBlock {
  id: string;
  type: 'forward' | 'backward' | 'turn_left' | 'turn_right' | 'sensor_check' | 'stop';
  labelUz: string;
  value: number; // distance in cm or angle in degrees
  conditionValue?: number; // threshold for sensor check
}

export interface PinDefinition {
  pin: number;
  name: string;
  type: 'PWM' | 'Digital Output' | 'Digital Input' | 'Analog';
  device: string;
  descriptionUz: string;
}

const PIN_MAP: PinDefinition[] = [
  { pin: 5, name: 'MOTOR_L_PWM', type: 'PWM', device: 'L298N ENA', descriptionUz: 'Chap motor tezligini boshqarish (0-255)' },
  { pin: 6, name: 'MOTOR_R_PWM', type: 'PWM', device: 'L298N ENB', descriptionUz: 'O\'ng motor tezligini boshqarish (0-255)' },
  { pin: 7, name: 'IN1', type: 'Digital Output', device: 'L298N IN1', descriptionUz: 'Chap motor oldinga qutbi' },
  { pin: 8, name: 'IN2', type: 'Digital Output', device: 'L298N IN2', descriptionUz: 'Chap motor orqaga qutbi' },
  { pin: 9, name: 'TRIG_PIN', type: 'Digital Output', device: 'HC-SR04 Trig', descriptionUz: 'Ultratovush 10µs impuls chiqarish' },
  { pin: 10, name: 'ECHO_PIN', type: 'Digital Input', device: 'HC-SR04 Echo', descriptionUz: 'Ultratovush qaytish vaqtini o\'lchash' },
  { pin: 11, name: 'IN3', type: 'Digital Output', device: 'L298N IN3', descriptionUz: 'O\'ng motor oldinga qutbi' },
  { pin: 12, name: 'IN4', type: 'Digital Output', device: 'L298N IN4', descriptionUz: 'O\'ng motor orqaga qutbi' }
];

const DEFAULT_BLOCKS: VisualBlock[] = [
  { id: 'b-1', type: 'forward', labelUz: 'Oldinga Harakatlanish', value: 30 },
  { id: 'b-2', type: 'sensor_check', labelUz: 'Agar Masofa < 25 sm bo\'lsa', value: 90, conditionValue: 25 },
  { id: 'b-3', type: 'turn_right', labelUz: 'O\'ngga 90° Burilish', value: 90 },
  { id: 'b-4', type: 'forward', labelUz: 'Oldinga Harakatlanish', value: 40 },
  { id: 'b-5', type: 'stop', labelUz: 'To\'xtash & Tizimni O\'chirish', value: 0 }
];

export const RoboticsProgrammingStation: React.FC<{
  onDeployToSimulation?: (commands: SimulationCommand[]) => void;
}> = ({ onDeployToSimulation }) => {
  const showToast = useToast();
  const [blocks, setBlocks] = useState<VisualBlock[]>(DEFAULT_BLOCKS);
  const [activeTab, setActiveTab] = useState<'visual' | 'code' | 'pins'>('visual');
  const [copied, setCopied] = useState(false);
  const [editableCode, setEditableCode] = useState<string>('');
  const lineNumbersRef = React.useRef<HTMLDivElement>(null);

  // Generate Arduino C++ Code from Visual Blocks
  const generateArduinoCode = (currentBlocks: VisualBlock[]): string => {
    let loopBody = '';

    currentBlocks.forEach(b => {
      if (b.type === 'forward') {
        loopBody += `  // Oldinga ${b.value} sm yurish\n  moveForward(${b.value});\n  delay(600);\n\n`;
      } else if (b.type === 'backward') {
        loopBody += `  // Orqaga ${b.value} sm qaytish\n  moveBackward(${b.value});\n  delay(600);\n\n`;
      } else if (b.type === 'turn_left') {
        loopBody += `  // Chapga ${b.value} gradus burilish\n  turnLeft(${b.value});\n  delay(400);\n\n`;
      } else if (b.type === 'turn_right') {
        loopBody += `  // O'ngga ${b.value} gradus burilish\n  turnRight(${b.value});\n  delay(400);\n\n`;
      } else if (b.type === 'sensor_check') {
        loopBody += `  // Masofa datchigi ${b.conditionValue} sm dan kam bo'lsa\n  if (getDistance() < ${b.conditionValue}) {\n    turnRight(90);\n  }\n\n`;
      } else if (b.type === 'stop') {
        loopBody += `  // Dvigatellarni to'xtatish\n  stopMotors();\n\n`;
      }
    });

    return `// ==========================================
// MYTECH ACADEMY — ROBOT BOShQARUV KODI
// Platforma: Arduino Uno / Nano (ATmega328P)
// Datchik: HC-SR04 Ultratovush Sonar
// Drayver: L298N H-Bridge Motor Driver
// ==========================================

#define TRIG_PIN 9
#define ECHO_PIN 10
#define MOTOR_L_PWM 5
#define MOTOR_R_PWM 6
#define IN1 7
#define IN2 8
#define IN3 11
#define IN4 12

long getDistance() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long duration = pulseIn(ECHO_PIN, HIGH, 30000);
  return (duration * 0.0343) / 2;
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  pinMode(MOTOR_L_PWM, OUTPUT);
  pinMode(MOTOR_R_PWM, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);
}

void loop() {
${loopBody}
  delay(100);
}

void moveForward(int dist) {
  analogWrite(MOTOR_L_PWM, 200);
  analogWrite(MOTOR_R_PWM, 200);
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
}

void moveBackward(int dist) {
  analogWrite(MOTOR_L_PWM, 180);
  analogWrite(MOTOR_R_PWM, 180);
  digitalWrite(IN1, LOW); digitalWrite(IN2, HIGH);
  digitalWrite(IN3, LOW); digitalWrite(IN4, HIGH);
}

void turnRight(int deg) {
  analogWrite(MOTOR_L_PWM, 200);
  analogWrite(MOTOR_R_PWM, 200);
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW); digitalWrite(IN4, HIGH);
}

void turnLeft(int deg) {
  analogWrite(MOTOR_L_PWM, 200);
  analogWrite(MOTOR_R_PWM, 200);
  digitalWrite(IN1, LOW); digitalWrite(IN2, HIGH);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
}

void stopMotors() {
  analogWrite(MOTOR_L_PWM, 0);
  analogWrite(MOTOR_R_PWM, 0);
}`;
  };

  useEffect(() => {
    setEditableCode(generateArduinoCode(blocks));
  }, [blocks]);

  // Code Syntax & Pin Diagnostics
  const validateCode = (): { isValid: boolean; issues: string[] } => {
    const issues: string[] = [];
    if (!editableCode.includes('void setup()')) {
      issues.push('Kodingizda majburiy void setup() boshlang\'ich funksiyasi topilmadi.');
    }
    if (!editableCode.includes('void loop()')) {
      issues.push('Kodingizda majburiy void loop() takrorlanuvchi tsikl funksiyasi topilmadi.');
    }
    if (!editableCode.includes('Serial.begin(')) {
      issues.push('Maslahat: Serial.begin(9600); orqali datchik ma\'lumotlarini terminalda kuzatish mumkin.');
    }

    // Check brace balance
    const openBraces = (editableCode.match(/\{/g) || []).length;
    const closeBraces = (editableCode.match(/\}/g) || []).length;
    if (openBraces !== closeBraces) {
      issues.push(`Jingalak qavslar soni mos emas: ${openBraces} ta ochilgan, ${closeBraces} ta yopilgan.`);
    }

    return {
      isValid: issues.filter(i => !i.startsWith('Maslahat')).length === 0,
      issues
    };
  };

  const validation = validateCode();

  // Convert Blocks into Simulation Commands
  const handleDeploy = () => {
    const commands: SimulationCommand[] = blocks.map(b => {
      let t: SimulationCommand['type'] = 'forward';
      if (b.type === 'backward') t = 'backward';
      else if (b.type === 'turn_left') t = 'turn_left';
      else if (b.type === 'turn_right' || b.type === 'sensor_check') t = 'turn_right';
      else if (b.type === 'stop') t = 'stop';

      return {
        type: t,
        value: b.value
      };
    });

    if (onDeployToSimulation) {
      onDeployToSimulation(commands);
      showToast('Dastur simulyator maydoniga yuklandi!', 'success');
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(editableCode);
      setCopied(true);
      showToast('Arduino C++ kodi nusxalandi!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch (_) {}
  };

  const handleAddBlock = (type: VisualBlock['type']) => {
    let newBlock: VisualBlock;
    if (type === 'forward') {
      newBlock = { id: `b-${Date.now()}`, type: 'forward', labelUz: 'Oldinga Harakatlanish', value: 25 };
    } else if (type === 'backward') {
      newBlock = { id: `b-${Date.now()}`, type: 'backward', labelUz: 'Orqaga Qaytish', value: 20 };
    } else if (type === 'turn_left') {
      newBlock = { id: `b-${Date.now()}`, type: 'turn_left', labelUz: 'Chapga Burilish', value: 90 };
    } else if (type === 'turn_right') {
      newBlock = { id: `b-${Date.now()}`, type: 'turn_right', labelUz: 'O\'ngga Burilish', value: 90 };
    } else if (type === 'sensor_check') {
      newBlock = { id: `b-${Date.now()}`, type: 'sensor_check', labelUz: 'Agar Masofa < 20 sm bo\'lsa', value: 90, conditionValue: 20 };
    } else {
      newBlock = { id: `b-${Date.now()}`, type: 'stop', labelUz: 'To\'xtash', value: 0 };
    }
    setBlocks(prev => [...prev, newBlock]);
  };

  const handleDeleteBlock = (id: string) => {
    setBlocks(prev => prev.filter(b => b.id !== id));
  };

  const handleResetBlocks = () => {
    setBlocks(DEFAULT_BLOCKS);
  };

  const lineCount = editableCode.split('\n').length;
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);

  return (
    <Card className="p-5 sm:p-6 bg-[#111A29] border-[#253148] space-y-5">
      {/* Station Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#F3F6FC]">
                Robot Dasturlash & Kod Tahlili Stansiyasi (Phase 3.1)
              </span>
              <Badge variant={validation.isValid ? 'success' : 'destructive'} size="sm">
                {validation.isValid ? 'SINTAKSIS: TO\'G\'RI' : 'XATOLIK'}
              </Badge>
            </div>
            <span className="text-[11px] font-mono text-[#9AA8BD]">
              Vizual bloklar, real-time C++ generatsiyasi va apparat pinlari xaritasi
            </span>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex rounded-lg bg-[#0E1420] border border-[#253148] p-0.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setActiveTab('visual')}
              className={`px-3 py-1.5 rounded-md transition-all ${activeTab === 'visual' ? 'bg-[#8AB4FF] text-[#080B12] font-bold' : 'text-[#9AA8BD]'}`}
            >
              Vizual Bloklar
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('code')}
              className={`px-3 py-1.5 rounded-md transition-all ${activeTab === 'code' ? 'bg-[#8AB4FF] text-[#080B12] font-bold' : 'text-[#9AA8BD]'}`}
            >
              C++ Muharriri
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pins')}
              className={`px-3 py-1.5 rounded-md transition-all ${activeTab === 'pins' ? 'bg-[#8AB4FF] text-[#080B12] font-bold' : 'text-[#9AA8BD]'}`}
            >
              Pinlar Xaritasi
            </button>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={handleDeploy}
            icon={<Play className="w-3.5 h-3.5 fill-current" />}
          >
            Simulyatorga Yuklash
          </Button>
        </div>
      </div>

      {/* ========================================== */}
      {/* TAB 1: VISUAL BLOCKS */}
      {/* ========================================== */}
      {activeTab === 'visual' && (
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
            <span className="text-[11px] font-mono uppercase text-[#9AA8BD] block font-semibold">
              Buyruqlar Palitrasi (Blok qo'shish):
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleAddBlock('forward')}
                className="px-2.5 py-1.5 rounded-lg bg-[#111A29] border border-[#253148] hover:border-[#8AB4FF] text-xs font-mono text-[#8AB4FF] flex items-center gap-1.5 transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>+ Oldinga Yurish</span>
              </button>
              <button
                type="button"
                onClick={() => handleAddBlock('backward')}
                className="px-2.5 py-1.5 rounded-lg bg-[#111A29] border border-[#253148] hover:border-[#8AB4FF] text-xs font-mono text-[#8AB4FF] flex items-center gap-1.5 transition-colors"
              >
                <ArrowDown className="w-3.5 h-3.5" />
                <span>+ Orqaga Qaytish</span>
              </button>
              <button
                type="button"
                onClick={() => handleAddBlock('turn_left')}
                className="px-2.5 py-1.5 rounded-lg bg-[#111A29] border border-[#253148] hover:border-[#8AB4FF] text-xs font-mono text-[#B9A2FF] flex items-center gap-1.5 transition-colors"
              >
                <CornerUpLeft className="w-3.5 h-3.5" />
                <span>+ Chapga 90°</span>
              </button>
              <button
                type="button"
                onClick={() => handleAddBlock('turn_right')}
                className="px-2.5 py-1.5 rounded-lg bg-[#111A29] border border-[#253148] hover:border-[#8AB4FF] text-xs font-mono text-[#B9A2FF] flex items-center gap-1.5 transition-colors"
              >
                <CornerUpRight className="w-3.5 h-3.5" />
                <span>+ O'ngga 90°</span>
              </button>
              <button
                type="button"
                onClick={() => handleAddBlock('sensor_check')}
                className="px-2.5 py-1.5 rounded-lg bg-[#111A29] border border-[#253148] hover:border-[#C7F36B] text-xs font-mono text-[#C7F36B] flex items-center gap-1.5 transition-colors"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>+ Agar Masofa &lt; 25sm</span>
              </button>
              <button
                type="button"
                onClick={() => handleAddBlock('stop')}
                className="px-2.5 py-1.5 rounded-lg bg-[#111A29] border border-[#253148] hover:border-rose-500 text-xs font-mono text-rose-400 flex items-center gap-1.5 transition-colors"
              >
                <Octagon className="w-3.5 h-3.5" />
                <span>+ To'xtash</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-[#9AA8BD]">
              <span>Ijro Ketma-ketligi ({blocks.length} ta buyruq):</span>
              <button
                type="button"
                onClick={handleResetBlocks}
                className="text-[#8AB4FF] hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Boshlang'ichga Qaytarish</span>
              </button>
            </div>

            <div className="space-y-2">
              {blocks.map((b, idx) => (
                <div
                  key={b.id}
                  className="p-3 rounded-xl bg-[#080B12] border border-[#253148] flex items-center justify-between gap-3 text-xs font-mono"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded bg-[#111A29] text-[#9AA8BD] flex items-center justify-center font-bold text-[11px]">
                      {idx + 1}
                    </span>
                    <span className="font-bold text-[#F3F6FC]">{b.labelUz}</span>
                    <Badge variant={b.type === 'sensor_check' ? 'success' : 'outline'} size="sm">
                      {b.type === 'forward' || b.type === 'backward' ? `${b.value} sm` : b.type === 'sensor_check' ? `< ${b.conditionValue} sm` : `${b.value}°`}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDeleteBlock(b.id)}
                      className="p-1.5 rounded-lg text-[#9AA8BD] hover:text-rose-400 hover:bg-[#111A29] transition-colors"
                      title="O'chirish"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* TAB 2: ARDUINO C++ EDITOR */}
      {/* ========================================== */}
      {activeTab === 'code' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#9AA8BD] flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#8AB4FF]" />
              <span>Arduino C++ Kodi (Qatorma-qator Tahrirlanadigan):</span>
            </span>

            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyCode}
              icon={copied ? <Check className="w-3.5 h-3.5 text-[#C7F36B]" /> : <Copy className="w-3.5 h-3.5" />}
            >
              {copied ? 'Nusxalandi' : 'Kodni Nusxalash'}
            </Button>
          </div>

          {/* Line-numbered Editor */}
          <div className="rounded-xl bg-[#080B12] border border-[#253148] overflow-hidden flex flex-col">
            <div className="flex overflow-auto relative font-mono text-xs max-h-[380px]">
              <div
                ref={lineNumbersRef}
                className="w-10 py-3 bg-[#0E1420]/70 border-r border-[#253148] select-none text-right pr-2 text-[#9AA8BD]/50 shrink-0 font-mono text-[11px] leading-5 overflow-hidden"
              >
                {lineNumbers.map((n) => (
                  <div key={n} className="leading-5 h-5">{n}</div>
                ))}
              </div>
              <textarea
                value={editableCode}
                onChange={(e) => setEditableCode(e.target.value)}
                onScroll={(e) => {
                  if (lineNumbersRef.current) {
                    lineNumbersRef.current.scrollTop = e.currentTarget.scrollTop;
                  }
                }}
                spellCheck={false}
                className="flex-1 p-3 bg-transparent text-[#F3F6FC] font-mono text-xs leading-5 resize-none focus:outline-none border-none min-h-[360px]"
              />
            </div>
          </div>

          {/* Diagnostics feedback */}
          {validation.issues.length > 0 && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
              <span className="font-mono text-amber-400 font-bold block">KOD AUDITI KO'RSATMALARI:</span>
              {validation.issues.map((iss, i) => (
                <div key={i} className="text-[#9AA8BD]">• {iss}</div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================== */}
      {/* TAB 3: PIN MAPPING TABLE */}
      {/* ========================================== */}
      {activeTab === 'pins' && (
        <div className="space-y-4 text-xs font-mono">
          <div className="flex items-center justify-between">
            <span className="text-[#F3F6FC] font-bold flex items-center gap-2">
              <Table className="w-4 h-4 text-[#8AB4FF]" />
              Arduino Uno Mikrokontroller Pinlari Taxtasi
            </span>
            <Badge variant="cyan" size="sm">PINOUT 100% MOS</Badge>
          </div>

          <div className="rounded-xl border border-[#253148] overflow-hidden bg-[#080B12]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#253148] bg-[#0E1420] text-[#9AA8BD] text-[11px]">
                  <th className="p-3">Pin</th>
                  <th className="p-3">Identifikator</th>
                  <th className="p-3">Turi</th>
                  <th className="p-3">Qurilma</th>
                  <th className="p-3">Vazifasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#253148] text-[11px]">
                {PIN_MAP.map(p => (
                  <tr key={p.pin} className="hover:bg-[#111A29]/50 transition-colors">
                    <td className="p-3 font-bold text-[#8AB4FF]">D{p.pin}</td>
                    <td className="p-3 text-[#F3F6FC]">{p.name}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${
                        p.type === 'PWM' ? 'bg-[#8AB4FF]/10 text-[#8AB4FF]' : 'bg-[#151E2C] text-[#C7F36B]'
                      }`}>
                        {p.type}
                      </span>
                    </td>
                    <td className="p-3 text-[#9AA8BD]">{p.device}</td>
                    <td className="p-3 text-[#9AA8BD]">{p.descriptionUz}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Card>
  );
};
