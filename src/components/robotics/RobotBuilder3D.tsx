// ==========================================
// MYTECH ACADEMY — ADVANCED 3D ROBOT BUILDER
// Modular Component Assembly, Electrical Compatibility Engine & Project Persistence
// ==========================================

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { 
  Bot, 
  Cpu, 
  Zap, 
  RotateCcw, 
  ShieldCheck, 
  Info, 
  CheckCircle2, 
  Sliders, 
  Sparkles, 
  Layers, 
  Box, 
  Activity,
  AlertTriangle,
  Play,
  Save,
  FolderOpen,
  Trash2,
  Check,
  X,
  FileCode,
  BatteryCharging
} from 'lucide-react';
import { TechCanvas } from '../3d/TechCanvas';
import { Card, Badge, Button } from '../ui';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ModalContext';

export interface RobotConfig {
  chassis: 'rover_2wd' | 'crawler_tank' | 'explorer_4wd';
  wheels: 'rubber_standard' | 'mecanum' | 'treads';
  motors: 'dc_tt' | 'metal_n20' | 'servo_high';
  sensor: 'ultrasonic_hcsr04' | 'ir_tracker' | 'ldr_light' | 'none';
  controller: 'arduino_uno' | 'esp32_core';
  indicator: 'rgb_neopixel' | 'piezo_buzzer' | 'none';
}

export interface SavedRobotProject {
  id: string;
  name: string;
  createdAt: string;
  config: RobotConfig;
  notes?: string;
}

export const DEFAULT_ROBOT_CONFIG: RobotConfig = {
  chassis: 'rover_2wd',
  wheels: 'rubber_standard',
  motors: 'dc_tt',
  sensor: 'ultrasonic_hcsr04',
  controller: 'arduino_uno',
  indicator: 'rgb_neopixel'
};

const STORAGE_KEY_ROBOT_PROJECTS = 'mytech_robot_saved_projects_v1';

// Initial Preset Projects
const INITIAL_PRESET_PROJECTS: SavedRobotProject[] = [
  {
    id: 'proj-scout-2wd',
    name: 'Cyber Scout 2WD (Boshlang\'ich)',
    createdAt: '2026-11-20T10:00:00.000Z',
    config: DEFAULT_ROBOT_CONFIG,
    notes: 'Standart 2WD o\'quv roveri. Arduino Uno va ultratovush datchigi bilan to\'liq xavfsiz.'
  },
  {
    id: 'proj-crawler-tank',
    name: 'Titan Gusenitsa Tanka',
    createdAt: '2026-11-22T14:30:00.000Z',
    config: {
      chassis: 'crawler_tank',
      wheels: 'treads',
      motors: 'dc_tt',
      sensor: 'ultrasonic_hcsr04',
      controller: 'arduino_uno',
      indicator: 'piezo_buzzer'
    },
    notes: 'Qiyin to\'siqli hududlar uchun og\'ir gusenitsa shassili tank.'
  },
  {
    id: 'proj-iot-rover',
    name: 'IoT Explorer (ESP32 Wireless)',
    createdAt: '2026-11-24T18:15:00.000Z',
    config: {
      chassis: 'explorer_4wd',
      wheels: 'mecanum',
      motors: 'metal_n20',
      sensor: 'ldr_light',
      controller: 'esp32_core',
      indicator: 'rgb_neopixel'
    },
    notes: 'Wi-Fi va Bluetooth orqali masofadan boshqariluvchi 4WD aqlli robot.'
  }
];

// Specifications Catalog
export const COMPONENT_SPECS = {
  chassis: {
    rover_2wd: {
      name: '2WD Cyber Rover Shassisi',
      weight: 180,
      material: 'Laser bilan kesilgan akril (3mm)',
      voltage: 'N/A',
      descUz: 'Ikki boshqariluvchi g\'ildirak va bitta erkin aylanuvchi sharli tayanch (caster wheel). Boshlang\'ich robotlar uchun ideal.',
      principleUz: 'Differensial burilish prinsipi: bir g\'ildirak oldinga, ikkinchisi to\'xtaganda yoki orqaga aylanganda robot o\'z o\'qi atrofida buriladi.'
    },
    crawler_tank: {
      name: 'Crawler Gusenitsa Shassisi',
      weight: 310,
      material: 'Mustahkamlangan ABS polimer',
      voltage: 'N/A',
      descUz: 'Har qanday to\'siq va notekis yuzalardan o\'tuvchi mustahkam zanjirli gusenitsa shassisi.',
      principleUz: 'Gusenitsa yer bilan yuqori tutashuv yuzasini ta\'minlaydi va sirpanishni kamaytiradi.'
    },
    explorer_4wd: {
      name: '4WD Cyber Explorer Shassisi',
      weight: 290,
      material: 'Alyuminiy qotishmasi',
      voltage: 'N/A',
      descUz: 'To\'rtta mustaqil motor bilan jihozlangan kuchli shassi.',
      principleUz: 'To\'liq g\'ildirakli tortish (AWD) yuqori tezlik va quvvat hosil qiladi.'
    }
  },
  wheels: {
    rubber_standard: {
      name: 'Standart Kauchuk G\'ildiraklar (65mm)',
      weight: 80,
      descUz: 'Yuqori sifatli rezina protektorga ega diskli g\'ildiraklar.',
      principleUz: 'Rezinaning yerga ishqalanish kuchi orqali motorning aylanma harakatini chiziqli tezlikka aylantiradi.'
    },
    mecanum: {
      name: 'Mecanum Ko\'p Yo\'nalishli G\'ildirak',
      weight: 120,
      descUz: '45 darajali burchak ostida joylashgan roliklarga ega g\'ildiraklar. Robot burilmasdan yonboshga harakatlana oladi.',
      principleUz: 'Har bir rolik vektor kuchi hosil qilib, vektorlar yig\'indisi orqali xohlagan yo\'nalishda harakatlanish imkonini beradi.'
    },
    treads: {
      name: 'Kauchuk Gusenitsa Tasmalar',
      weight: 140,
      descUz: 'Katta qamrovli kauchuk tishli lenta.',
      principleUz: 'Zanjirli tishlar yerga chuqur tishlashib, qum va toshli hududlarda sirpanmaydi.'
    }
  },
  motors: {
    dc_tt: {
      name: 'Dual DC TT Reduktorli Motor (1:48)',
      voltage: '3V - 6V DC',
      nominalCurrent: 180, // mA
      stallCurrent: 800, // mA
      weight: 70,
      descUz: 'Sariq rangli plastik reduktorli ommabop o\'quv motori.',
      principleUz: 'Reduktor (tishli g\'ildiraklar) motor tezligini kamaytirib, aylantirish momenti (kuchi)ni 48 barobarga oshiradi.'
    },
    metal_n20: {
      name: 'Micro Metal N20 Reduktorli Motor',
      voltage: '6V - 12V DC',
      nominalCurrent: 100,
      stallCurrent: 600,
      weight: 50,
      descUz: 'Aniq va ixcham po\'lat tishli mikromotor.',
      principleUz: 'Metall reduktor uzoq muddat yemirilmay, aniq mikrokurs boshqaruvini ta\'minlaydi.'
    },
    servo_high: {
      name: 'Yuqori Momentli Servo MG996R',
      voltage: '4.8V - 6V DC',
      nominalCurrent: 250,
      stallCurrent: 1200,
      weight: 55,
      descUz: 'Burilish burchagini aniq 0° dan 180° gacha o\'lchovchi servoprivod.',
      principleUz: 'Ichki potentsiometr va qayta aloqa zanjiri orqali belgilangan burchakni ushlab turadi.'
    }
  },
  sensor: {
    ultrasonic_hcsr04: {
      name: 'HC-SR04 Ultratovushli Masofa Datchigi',
      voltage: '5V DC (Mantiqiy: 5V)',
      current: 15,
      logicLevel: 5.0,
      pinsNeeded: 2,
      descUz: 'Ko\'rshapalaklar sonari kabi ultratovush to\'lqinlari orqali masofani aniqlaydi.',
      principleUz: 'Trig piniga 10µs impuls beriladi. 40kHz tovush chiqadi va to\'siqdan qaytadi. Masofa = (Vaqt * 0.0343) / 2 formulasi bilan hisoblanadi.'
    },
    ir_tracker: {
      name: 'TCRT5000 Infraqizil Chiziq Sensori',
      voltage: '3.3V - 5V DC',
      current: 10,
      logicLevel: 3.3,
      pinsNeeded: 2,
      descUz: 'Oq va qora chiziqlarni ajratish uchun infraqizil nur qaytishini o\'lchaydi.',
      principleUz: 'Oq sirt nurni qaytaradi, qora sirt nurni yutadi. Fototranzistor signali orqali chiziq kuzatiladi.'
    },
    ldr_light: {
      name: 'LDR Fotorezistor Yorug\'lik Sensori',
      voltage: '3.3V - 5V DC',
      current: 5,
      logicLevel: 3.3,
      pinsNeeded: 1,
      descUz: 'Atrofdagi yorug\'lik darajasini o\'lchaydi.',
      principleUz: 'Fotorezistorga yorug\'lik tushganda uning qarshiligi pasayadi va analog kuchlanish o\'zgaradi.'
    },
    none: {
      name: 'Sensorsiz (Faqat Mexanika)',
      voltage: '0V',
      current: 0,
      logicLevel: 0,
      pinsNeeded: 0,
      descUz: 'Hech qanday sensor o\'rnatilmagan.',
      principleUz: 'Robot to\'siqlarni seza olmaydi, faqat qat\'iy taymer yoki buyruq asosida harakatlanadi.'
    }
  },
  controller: {
    arduino_uno: {
      name: 'Arduino Uno R3 (ATmega328P)',
      voltage: '5V Mantiqiy (7-12V Vin)',
      logicVoltage: 5.0,
      digitalPins: 14,
      pwmPins: 6,
      clock: '16 MHz Kvars Rezonator',
      descUz: 'Dunyodagi eng ommabop 5V ta\'limiy mikrokontroller platasi.',
      principleUz: 'C++ dastur kodini yuklab, kiritish/chiqarish (I/O) pinlari orqali sensor va motorlarni boshqaradi.'
    },
    esp32_core: {
      name: 'ESP32 Dual-Core Cyber Platasi',
      voltage: '3.3V Mantiqiy (5V USB)',
      logicVoltage: 3.3,
      digitalPins: 26,
      pwmPins: 16,
      clock: '240 MHz Xtensa LX6',
      descUz: 'Wi-Fi va Bluetooth bilan jihozlangan 3.3V mantiqiy kuchlanishli IoT mikrokontroller.',
      principleUz: 'Ikki yadroli protsessor orqali bir vaqtning o\'zida robot harakatini boshqarib, internetga ma\'lumot uzata oladi.'
    }
  },
  indicator: {
    rgb_neopixel: {
      name: 'NeoPixel WS2812B RGB Smart Diode',
      voltage: '5V DC',
      current: 40,
      descUz: 'Bitta sim (Data In) orqali xohlagan rangni chiqaruvchi yorug\'lik indikatori.',
      principleUz: 'Ichki drayver chipi orqali qizil, yashil va ko\'k kristallarining yorqinligini PWM bilan boshqaradi.'
    },
    piezo_buzzer: {
      name: '5V Faol/Passiv Pezo Buzzer',
      voltage: '5V DC',
      current: 25,
      descUz: 'To\'siq yaqinlashganda ogohlantiruvchi tovush chiqaruvchi ovoz dinamigi.',
      principleUz: 'Pezoelektrik kristall o\'zgaruvchan kuchlanish ta\'sirida tebranadi va tovush to\'lqinini hosil qiladi.'
    },
    none: {
      name: 'Indikatorsiz',
      voltage: '0V',
      current: 0,
      descUz: 'Yorug\'lik yoki ovoz signallari o\'rnatilmagan.',
      principleUz: 'Energiya tejash maqsadida qo\'shimcha indikatorlar o\'chirilgan.'
    }
  }
};

// Procedural 3D Robot Assembly Component
const ProceduralRobot3D: React.FC<{ config: RobotConfig }> = ({ config }) => {
  const groupRef = useRef<THREE.Group>(null);
  const sensorRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.05;
    }
    if (sensorRef.current && config.sensor === 'ultrasonic_hcsr04') {
      sensorRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.25;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* 1. CHASSIS PLATFORM */}
      {config.chassis === 'rover_2wd' && (
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.8, 0.12, 2.2]} />
          <meshStandardMaterial color="#111A29" metalness={0.8} roughness={0.2} />
        </mesh>
      )}

      {config.chassis === 'crawler_tank' && (
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.0, 0.25, 2.4]} />
          <meshStandardMaterial color="#151E2C" metalness={0.9} roughness={0.3} />
        </mesh>
      )}

      {config.chassis === 'explorer_4wd' && (
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.2, 0.14, 2.6]} />
          <meshStandardMaterial color="#0E1420" metalness={0.85} roughness={0.25} />
        </mesh>
      )}

      {/* Decorative Chassis Edge Trim */}
      <mesh position={[0, 0.07, 0]}>
        <boxGeometry args={[1.7, 0.02, 2.1]} />
        <meshStandardMaterial color="#8AB4FF" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* 2. WHEELS / TRACKS */}
      {config.wheels === 'treads' ? (
        <group>
          {/* Left Track Belt */}
          <mesh position={[-1.05, -0.15, 0]}>
            <boxGeometry args={[0.3, 0.45, 2.3]} />
            <meshStandardMaterial color="#080B12" roughness={0.9} />
          </mesh>
          {/* Right Track Belt */}
          <mesh position={[1.05, -0.15, 0]}>
            <boxGeometry args={[0.3, 0.45, 2.3]} />
            <meshStandardMaterial color="#080B12" roughness={0.9} />
          </mesh>
        </group>
      ) : (
        <group>
          {/* Left Wheel */}
          <group position={[-1.05, -0.15, 0.2]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.45, 0.45, 0.25, 24]} />
              <meshStandardMaterial color="#080B12" roughness={0.8} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.25, 0.25, 0.27, 16]} />
              <meshStandardMaterial color="#8AB4FF" metalness={0.7} roughness={0.3} />
            </mesh>
          </group>

          {/* Right Wheel */}
          <group position={[1.05, -0.15, 0.2]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.45, 0.45, 0.25, 24]} />
              <meshStandardMaterial color="#080B12" roughness={0.8} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.25, 0.25, 0.27, 16]} />
              <meshStandardMaterial color="#8AB4FF" metalness={0.7} roughness={0.3} />
            </mesh>
          </group>

          {/* Front Caster Wheel */}
          <mesh position={[0, -0.4, 0.85]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="#F3F6FC" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      )}

      {/* 3. MOTORS */}
      <mesh position={[-0.7, -0.15, 0.2]}>
        <boxGeometry args={[0.4, 0.25, 0.6]} />
        <meshStandardMaterial color={config.motors === 'metal_n20' ? '#94A3B8' : '#F59E0B'} roughness={0.4} />
      </mesh>
      <mesh position={[0.7, -0.15, 0.2]}>
        <boxGeometry args={[0.4, 0.25, 0.6]} />
        <meshStandardMaterial color={config.motors === 'metal_n20' ? '#94A3B8' : '#F59E0B'} roughness={0.4} />
      </mesh>

      {/* 4. CONTROLLER BOARD */}
      <group position={[0, 0.15, -0.2]}>
        <mesh>
          <boxGeometry args={[1.1, 0.06, 1.4]} />
          <meshStandardMaterial 
            color={config.controller === 'arduino_uno' ? '#1D4ED8' : '#111827'} 
            roughness={0.3} 
          />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[0.3, 0.04, 0.7]} />
          <meshStandardMaterial color="#080B12" metalness={0.6} />
        </mesh>
        <mesh position={[-0.45, 0.07, -0.55]}>
          <boxGeometry args={[0.25, 0.15, 0.3]} />
          <meshStandardMaterial color="#9AA8BD" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* 5. SENSORS (Only rendered if not 'none') */}
      {config.sensor !== 'none' && (
        <group ref={sensorRef} position={[0, 0.3, 1.0]}>
          {config.sensor === 'ultrasonic_hcsr04' && (
            <group>
              <mesh>
                <boxGeometry args={[0.9, 0.35, 0.06]} />
                <meshStandardMaterial color="#2563EB" roughness={0.4} />
              </mesh>
              <mesh position={[-0.25, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.13, 0.13, 0.18, 20]} />
                <meshStandardMaterial color="#F3F6FC" metalness={0.9} roughness={0.1} />
              </mesh>
              <mesh position={[0.25, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.13, 0.13, 0.18, 20]} />
                <meshStandardMaterial color="#F3F6FC" metalness={0.9} roughness={0.1} />
              </mesh>
            </group>
          )}

          {config.sensor === 'ir_tracker' && (
            <group position={[0, -0.4, 0]}>
              <mesh>
                <boxGeometry args={[0.4, 0.1, 0.4]} />
                <meshStandardMaterial color="#DC2626" />
              </mesh>
              <mesh position={[0, -0.08, 0]}>
                <sphereGeometry args={[0.08, 12, 12]} />
                <meshStandardMaterial color="#8AB4FF" />
              </mesh>
            </group>
          )}

          {config.sensor === 'ldr_light' && (
            <group>
              <mesh>
                <cylinderGeometry args={[0.12, 0.12, 0.1, 16]} />
                <meshStandardMaterial color="#F59E0B" />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* 6. INDICATORS (Only rendered if not 'none') */}
      {config.indicator === 'rgb_neopixel' && (
        <mesh position={[0, 0.25, 0.6]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#C7F36B" />
        </mesh>
      )}

      {config.indicator === 'piezo_buzzer' && (
        <mesh position={[0, 0.24, 0.6]}>
          <cylinderGeometry args={[0.16, 0.16, 0.12, 20]} />
          <meshStandardMaterial color="#080B12" roughness={0.4} />
        </mesh>
      )}
    </group>
  );
};

export const RobotBuilder3D: React.FC<{
  onLaunchSimulation?: (config: RobotConfig) => void;
}> = ({ onLaunchSimulation }) => {
  const { performanceMode } = useTheme();
  const showToast = useToast();

  const [config, setConfig] = useState<RobotConfig>(DEFAULT_ROBOT_CONFIG);
  const [activeCategory, setActiveCategory] = useState<keyof RobotConfig>('chassis');
  
  // Persistence state
  const [savedProjects, setSavedProjects] = useState<SavedRobotProject[]>(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEY_ROBOT_PROJECTS);
      return data ? JSON.parse(data) : INITIAL_PRESET_PROJECTS;
    } catch {
      return INITIAL_PRESET_PROJECTS;
    }
  });

  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  // Save projects to localStorage
  const persistProjects = (projects: SavedRobotProject[]) => {
    setSavedProjects(projects);
    try {
      localStorage.setItem(STORAGE_KEY_ROBOT_PROJECTS, JSON.stringify(projects));
    } catch (e) {
      console.error('Failed to save robot projects:', e);
    }
  };

  const handleSaveProject = () => {
    const trimmed = newProjectName.trim();
    if (!trimmed) {
      showToast('Iltimos, robot loyihasi nomini kiriting', 'error');
      return;
    }

    const newProj: SavedRobotProject = {
      id: `robot-proj-${Date.now()}`,
      name: trimmed,
      createdAt: new Date().toISOString(),
      config: { ...config }
    };

    const updated = [newProj, ...savedProjects];
    persistProjects(updated);
    setIsSaveModalOpen(false);
    setNewProjectName('');
    showToast(`"${trimmed}" loyihasi muvaffaqiyatli saqlandi!`, 'success');
  };

  const handleLoadProject = (proj: SavedRobotProject) => {
    setConfig({ ...proj.config });
    setIsLoadModalOpen(false);
    showToast(`"${proj.name}" konfiguratsiyasi 3D maydonga yuklandi!`, 'info');
  };

  const handleDeleteProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedProjects.filter(p => p.id !== id);
    persistProjects(updated);
    showToast('Loyiha o\'chirildi', 'info');
  };

  // ==========================================
  // ELECTRICAL COMPATIBILITY & SAFETY ENGINE
  // ==========================================
  const currentChassisSpec = COMPONENT_SPECS.chassis[config.chassis];
  const currentMotorSpec = COMPONENT_SPECS.motors[config.motors];
  const currentSensorSpec = COMPONENT_SPECS.sensor[config.sensor];
  const currentControllerSpec = COMPONENT_SPECS.controller[config.controller];
  const currentIndicatorSpec = COMPONENT_SPECS.indicator[config.indicator];

  // Weight & Current calculations
  const totalWeight = currentChassisSpec.weight + currentMotorSpec.weight + 80 + 35; // grams
  const maxCurrentDraw = currentMotorSpec.nominalCurrent * 2 + 60 + currentSensorSpec.current + currentIndicatorSpec.current; // mA
  const estimatedTopSpeed = config.chassis === 'explorer_4wd' ? 45 : config.chassis === 'crawler_tank' ? 25 : 35; // cm/s

  // Compatibility Checks
  const compatibilityIssues: { type: 'warning' | 'critical'; titleUz: string; messageUz: string }[] = [];

  // Check 1: Voltage & Logic Level Mismatch (ESP32 3.3V vs HC-SR04 5V)
  if (config.controller === 'esp32_core' && config.sensor === 'ultrasonic_hcsr04') {
    compatibilityIssues.push({
      type: 'warning',
      titleUz: 'Mantiqiy Kuchlanish Mos Kelmasligi (3.3V vs 5V)',
      messageUz: 'ESP32 kirish pinlari 3.3V ga mo\'ljallangan. HC-SR04 datchigi esa 5V echo signali qaytaradi. To\'g\'ridan-to\'g\'ri ulanganda ESP32 pinlari shikastlanishi mumkin. Rezistorli kuchlanish bo\'lgich (Voltage Divider 1kΩ / 2kΩ) yoki daraja o\'zgartiruvchi (Level Shifter) qo\'yish shart!'
    });
  }

  // Check 2: High current draw with Servo on standard MCU regulator
  if (config.motors === 'servo_high') {
    compatibilityIssues.push({
      type: 'warning',
      titleUz: 'Yuqori Tok Iste\'moli (Servo Motor)',
      messageUz: 'MG996R servosi harakat vaqtida 1A dan ortiq tok talab qilishi mumkin. Uni to\'g\'ridan-to\'g\'ri mikrokontrollerning 5V pinidan oziqlantirmang, alohida tashqi quvvat manbai (UBEC yoki 5V 2A regulator) bering.'
    });
  }

  // Check 3: Missing Sensor warning
  if (config.sensor === 'none') {
    compatibilityIssues.push({
      type: 'warning',
      titleUz: 'Masofa Datchigi O\'rnatilmagan',
      messageUz: 'Robot to\'siqlarni seza olmaydi. U simulyatsiya maydonida to\'qnashuvlarning oldini ololmaydi.'
    });
  }

  const isElectricallySafe = compatibilityIssues.filter(i => i.type === 'critical').length === 0;

  const categories = [
    { id: 'chassis', label: '1. Shassi' },
    { id: 'wheels', label: '2. G\'ildirak' },
    { id: 'motors', label: '3. Motor' },
    { id: 'sensor', label: '4. Sensor' },
    { id: 'controller', label: '5. Platasi' },
    { id: 'indicator', label: '6. Indikator' }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner / Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C7F36B]" />
            <h2 className="text-base sm:text-lg font-bold text-[#F3F6FC] tracking-tight">
              Kengaytirilgan Robot Qurish Ustaxonasi (Phase 3.1 Advanced Builder)
            </h2>
            <Badge variant="cyan" size="sm">
              MODULAR 3D
            </Badge>
          </div>
          <p className="text-xs text-[#9AA8BD] mt-0.5">
            Komponentlarni tanlang, elektr muvofiqligini tekshiring va loyihalarni saqlang.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsLoadModalOpen(true)}
            icon={<FolderOpen className="w-3.5 h-3.5 text-[#8AB4FF]" />}
          >
            Loyihalarni Yuklash ({savedProjects.length})
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsSaveModalOpen(true)}
            icon={<Save className="w-3.5 h-3.5 text-[#C7F36B]" />}
          >
            Loyihani Saqlash
          </Button>

          {onLaunchSimulation && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onLaunchSimulation(config)}
              icon={<Play className="w-3.5 h-3.5 fill-current" />}
            >
              Simulyatsiyada Sinash
            </Button>
          )}
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* 3D Viewport Box */}
        <div className="lg:col-span-7 flex flex-col space-y-3">
          <div className="h-[380px] sm:h-[440px] rounded-xl bg-[#080B12] border border-[#253148] relative overflow-hidden">
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-[#0E1420]/90 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-[#253148] text-xs font-mono text-[#F3F6FC]">
              <Bot className="w-3.5 h-3.5 text-[#C7F36B]" />
              <span>Interaktiv 3D Robot Qolipi</span>
            </div>

            <div className="absolute top-3 right-3 z-10 px-2 py-1 rounded bg-[#0E1420]/90 border border-[#253148] text-[10px] font-mono text-[#9AA8BD]">
              Sichqoncha bilan aylantiring
            </div>

            <TechCanvas cameraPosition={[0, 2, 4.2]} autoRotate={performanceMode !== 'eco'}>
              <ProceduralRobot3D config={config} />
            </TechCanvas>
          </div>

          {/* Real-Time Telemetry Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-lg bg-[#111A29] border border-[#253148] space-y-0.5">
              <span className="text-[10px] font-mono text-[#9AA8BD] block">Og'irligi:</span>
              <span className="text-sm font-bold font-mono text-[#F3F6FC]">{totalWeight} g</span>
            </div>
            <div className="p-3 rounded-lg bg-[#111A29] border border-[#253148] space-y-0.5">
              <span className="text-[10px] font-mono text-[#9AA8BD] block">Iste'mol Toki:</span>
              <span className="text-sm font-bold font-mono text-[#8AB4FF]">~{maxCurrentDraw} mA</span>
            </div>
            <div className="p-3 rounded-lg bg-[#111A29] border border-[#253148] space-y-0.5">
              <span className="text-[10px] font-mono text-[#9AA8BD] block">Maksimal Tezlik:</span>
              <span className="text-sm font-bold font-mono text-[#C7F36B]">{estimatedTopSpeed} cm/s</span>
            </div>
            <div className="p-3 rounded-lg bg-[#111A29] border border-[#253148] space-y-0.5">
              <span className="text-[10px] font-mono text-[#9AA8BD] block">Elektr Holati:</span>
              <span className={`text-xs font-bold font-mono flex items-center gap-1 ${
                compatibilityIssues.length === 0 ? 'text-[#C7F36B]' : 'text-amber-400'
              }`}>
                {compatibilityIssues.length === 0 ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                {compatibilityIssues.length === 0 ? '100% Mos' : `${compatibilityIssues.length} ta Ogohlantirish`}
              </span>
            </div>
          </div>

          {/* Electrical Safety & Diagnostics Card */}
          {compatibilityIssues.length > 0 && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-2">
              <div className="flex items-center gap-1.5 text-amber-400 font-mono font-bold text-xs">
                <AlertTriangle className="w-4 h-4" />
                <span>ELEKTR VA MANTIQIY MUVOFIQLIK AUDITI:</span>
              </div>
              {compatibilityIssues.map((issue, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#080B12] border border-[#253148] text-[11px] space-y-1">
                  <span className="font-bold text-[#F3F6FC] block">{issue.titleUz}</span>
                  <p className="text-[#9AA8BD] leading-relaxed">{issue.messageUz}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Component Selector & Inspector Panel */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Category Tabs */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0E1420] border border-[#253148] rounded-xl text-xs font-mono">
            {categories.map(c => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCategory(c.id as keyof RobotConfig)}
                className={`py-2 px-1 text-center truncate rounded-lg transition-all ${
                  activeCategory === c.id
                    ? 'bg-[#8AB4FF] text-[#080B12] font-bold shadow-sm'
                    : 'text-[#9AA8BD] hover:text-[#F3F6FC]'
                }`}
              >
                {c.label.split(' ')[1]}
              </button>
            ))}
          </div>

          {/* Component Options List */}
          <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
            {/* Chassis */}
            {activeCategory === 'chassis' && (
              <>
                {(['rover_2wd', 'crawler_tank', 'explorer_4wd'] as const).map(key => {
                  const spec = COMPONENT_SPECS.chassis[key];
                  const isSelected = config.chassis === key;
                  return (
                    <div
                      key={key}
                      onClick={() => setConfig(prev => ({ ...prev, chassis: key }))}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC]'
                          : 'bg-[#111A29] border-[#253148] text-[#9AA8BD] hover:border-[#8AB4FF]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold font-mono">
                        <span>{spec.name}</span>
                        {isSelected && <Badge variant="cyan" size="sm">TANLANGAN</Badge>}
                      </div>
                      <p className="text-[11px] text-[#9AA8BD] mt-1">{spec.descUz}</p>
                    </div>
                  );
                })}
              </>
            )}

            {/* Wheels */}
            {activeCategory === 'wheels' && (
              <>
                {(['rubber_standard', 'mecanum', 'treads'] as const).map(key => {
                  const spec = COMPONENT_SPECS.wheels[key];
                  const isSelected = config.wheels === key;
                  return (
                    <div
                      key={key}
                      onClick={() => setConfig(prev => ({ ...prev, wheels: key }))}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC]'
                          : 'bg-[#111A29] border-[#253148] text-[#9AA8BD] hover:border-[#8AB4FF]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold font-mono">
                        <span>{spec.name}</span>
                        {isSelected && <Badge variant="cyan" size="sm">TANLANGAN</Badge>}
                      </div>
                      <p className="text-[11px] text-[#9AA8BD] mt-1">{spec.descUz}</p>
                    </div>
                  );
                })}
              </>
            )}

            {/* Motors */}
            {activeCategory === 'motors' && (
              <>
                {(['dc_tt', 'metal_n20', 'servo_high'] as const).map(key => {
                  const spec = COMPONENT_SPECS.motors[key];
                  const isSelected = config.motors === key;
                  return (
                    <div
                      key={key}
                      onClick={() => setConfig(prev => ({ ...prev, motors: key }))}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC]'
                          : 'bg-[#111A29] border-[#253148] text-[#9AA8BD] hover:border-[#8AB4FF]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold font-mono">
                        <span>{spec.name}</span>
                        {isSelected && <Badge variant="cyan" size="sm">TANLANGAN</Badge>}
                      </div>
                      <div className="text-[10px] font-mono text-[#8AB4FF] mt-0.5">
                        {spec.voltage} • Tok: ~{spec.nominalCurrent}mA
                      </div>
                    </div>
                  );
                })}
              </>
            )}

            {/* Sensor (Can also be toggled to 'none') */}
            {activeCategory === 'sensor' && (
              <>
                {(['ultrasonic_hcsr04', 'ir_tracker', 'ldr_light', 'none'] as const).map(key => {
                  const spec = COMPONENT_SPECS.sensor[key];
                  const isSelected = config.sensor === key;
                  return (
                    <div
                      key={key}
                      onClick={() => setConfig(prev => ({ ...prev, sensor: key }))}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC]'
                          : 'bg-[#111A29] border-[#253148] text-[#9AA8BD] hover:border-[#8AB4FF]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold font-mono">
                        <span>{spec.name}</span>
                        {isSelected && <Badge variant="cyan" size="sm">TANLANGAN</Badge>}
                      </div>
                      <p className="text-[11px] text-[#9AA8BD] mt-1">{spec.descUz}</p>
                    </div>
                  );
                })}
              </>
            )}

            {/* Controller */}
            {activeCategory === 'controller' && (
              <>
                {(['arduino_uno', 'esp32_core'] as const).map(key => {
                  const spec = COMPONENT_SPECS.controller[key];
                  const isSelected = config.controller === key;
                  return (
                    <div
                      key={key}
                      onClick={() => setConfig(prev => ({ ...prev, controller: key }))}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC]'
                          : 'bg-[#111A29] border-[#253148] text-[#9AA8BD] hover:border-[#8AB4FF]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold font-mono">
                        <span>{spec.name}</span>
                        {isSelected && <Badge variant="cyan" size="sm">TANLANGAN</Badge>}
                      </div>
                      <div className="text-[10px] font-mono text-[#8AB4FF] mt-0.5">
                        {spec.clock} • {spec.voltage}
                      </div>
                    </div>
                  );
                })}
              </>
            )}

            {/* Indicator (Can be 'none') */}
            {activeCategory === 'indicator' && (
              <>
                {(['rgb_neopixel', 'piezo_buzzer', 'none'] as const).map(key => {
                  const spec = COMPONENT_SPECS.indicator[key];
                  const isSelected = config.indicator === key;
                  return (
                    <div
                      key={key}
                      onClick={() => setConfig(prev => ({ ...prev, indicator: key }))}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#151E2C] border-[#8AB4FF] text-[#F3F6FC]'
                          : 'bg-[#111A29] border-[#253148] text-[#9AA8BD] hover:border-[#8AB4FF]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold font-mono">
                        <span>{spec.name}</span>
                        {isSelected && <Badge variant="cyan" size="sm">TANLANGAN</Badge>}
                      </div>
                      <p className="text-[11px] text-[#9AA8BD] mt-1">{spec.descUz}</p>
                    </div>
                  );
                })}
              </>
            )}
          </div>

          {/* Technical Inspector Card */}
          <Card className="p-4 bg-[#080B12] border-[#253148] space-y-2 text-xs">
            <div className="flex items-center gap-1.5 text-[#8AB4FF] font-mono font-bold text-xs pb-1 border-b border-[#253148]">
              <Info className="w-3.5 h-3.5" />
              <span>Muhandislik Ko'rsatmasi & Ishlash Prinsipi</span>
            </div>

            <div className="space-y-1.5 pt-1">
              <div>
                <span className="text-[#9AA8BD] font-mono text-[10px] uppercase block">Datchik Prinsipi:</span>
                <p className="text-[#F3F6FC] text-xs leading-relaxed">
                  {currentSensorSpec.principleUz}
                </p>
              </div>

              <div>
                <span className="text-[#9AA8BD] font-mono text-[10px] uppercase block">Motor va Drayver:</span>
                <p className="text-[#9AA8BD] text-xs leading-relaxed">
                  {currentMotorSpec.principleUz}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* ========================================== */}
      {/* MODAL 1: SAVE ROBOT PROJECT */}
      {/* ========================================== */}
      {isSaveModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#111A29] border border-[#253148] rounded-xl p-5 space-y-4 text-[#F3F6FC]">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold font-mono">Yangi Robot Loyihasini Saqlash</h3>
              <button onClick={() => setIsSaveModalOpen(false)} className="text-[#9AA8BD] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-[#9AA8BD]">Loyiha Nomi:</label>
              <input
                type="text"
                placeholder="Masalan: Scout Rover V2"
                value={newProjectName}
                onChange={e => setNewProjectName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#080B12] border border-[#253148] text-xs font-mono text-[#F3F6FC] focus:outline-none focus:border-[#8AB4FF]"
              />
            </div>

            <div className="p-3 rounded-lg bg-[#080B12] border border-[#253148] text-xs text-[#9AA8BD] space-y-1 font-mono">
              <div>Shassi: <span className="text-[#F3F6FC]">{currentChassisSpec.name}</span></div>
              <div>Plata: <span className="text-[#8AB4FF]">{currentControllerSpec.name}</span></div>
              <div>Sensor: <span className="text-[#C7F36B]">{currentSensorSpec.name}</span></div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setIsSaveModalOpen(false)}>Bekor Qilish</Button>
              <Button variant="primary" size="sm" onClick={handleSaveProject} icon={<Save className="w-3.5 h-3.5" />}>Saqlash</Button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* MODAL 2: LOAD SAVED ROBOT PROJECTS */}
      {/* ========================================== */}
      {isLoadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#111A29] border border-[#253148] rounded-xl p-5 space-y-4 text-[#F3F6FC]">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold font-mono">Saqlangan Robot Loyihalari ({savedProjects.length})</h3>
              <button onClick={() => setIsLoadModalOpen(false)} className="text-[#9AA8BD] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
              {savedProjects.map(proj => (
                <div
                  key={proj.id}
                  onClick={() => handleLoadProject(proj)}
                  className="p-3.5 rounded-xl bg-[#080B12] border border-[#253148] hover:border-[#8AB4FF] cursor-pointer flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-bold font-mono text-[#F3F6FC] block">{proj.name}</span>
                    <span className="text-[10px] font-mono text-[#9AA8BD] block">
                      {proj.config.chassis} • {proj.config.controller} • {proj.config.sensor}
                    </span>
                    {proj.notes && <p className="text-[11px] text-[#9AA8BD]">{proj.notes}</p>}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button variant="primary" size="sm">Yuklash</Button>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteProject(proj.id, e)}
                      className="p-1.5 rounded-lg text-[#9AA8BD] hover:text-rose-400 hover:bg-[#111A29]"
                      title="O'chirish"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="outline" size="sm" onClick={() => setIsLoadModalOpen(false)}>Yopish</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
