import React, { useState } from 'react';
import { TechCanvas } from './TechCanvas';
import { Frontend3DScene } from './Frontend3D';
import { Backend3DScene } from './Backend3D';
import { NeuralNetwork3DScene } from './NeuralNetwork3D';
import { Robotics3DScene } from './Robotics3D';
import { Cybersecurity3DScene } from './Cybersecurity3D';
import { Database3DScene } from './Database3D';
import { Networking3DScene } from './Networking3D';
import { Link } from 'react-router-dom';
import { 
  Monitor, 
  Server, 
  Brain, 
  Cpu, 
  ShieldCheck, 
  Database, 
  Network, 
  Zap, 
  Maximize2,
  RotateCcw
} from 'lucide-react';

export type LabSceneType = 'frontend' | 'backend' | 'ai' | 'robotics' | 'cybersecurity' | 'database' | 'networking';

const sceneConfigs: {
  [key in LabSceneType]: {
    name: string;
    uzTitle: string;
    trackId: string;
    icon: any;
    color: string;
    description: string;
    techDetails: string[];
  };
} = {
  frontend: {
    name: 'Frontend DOM Layer Viewport',
    uzTitle: '3D Brauzer va DOM Qatlamlari',
    trackId: 'frontend',
    icon: Monitor,
    color: '#00f0ff',
    description: 'HTML5 semantik teglari va CSS Flexbox/Grid qatlamlari qanday qilib 3D fazoda joylashishini vizual kuzating. Qatlamlarni bosib tekshiring.',
    techDetails: ['HTML5 Semantics', 'CSS Stacking Context', 'Z-Index Depth', 'Event Bubbling']
  },
  backend: {
    name: 'Backend Server & Packet Bus',
    uzTitle: 'Server Klasteri va Ma’lumot Oqimi',
    trackId: 'backend',
    icon: Server,
    color: '#10b981',
    description: '10Gbps tarmoqli blade-serverlar, protsessor orqali mijozlarga uzatilayotgan asinxron HTTP paketlar oqimi.',
    techDetails: ['REST API Hub', 'Microservices', 'Async Event Loop', 'Packet Throughput']
  },
  ai: {
    name: 'Deep Neural Network Multi-Layer Perceptron',
    uzTitle: 'Neyron Tarmoq va Sinapslar',
    trackId: 'ai-ml',
    icon: Brain,
    color: '#a855f7',
    description: 'Kirish qatlamidan (matn, tasvir) chiqish qatlamigacha bo\'lgan faollashtiruvchi neyronlar. Bosib neyron signali to\'lqinini ishga tushiring.',
    techDetails: ['Forward Propagation', 'Weights & Biases', 'Activation Functions', 'Matrix Dot-Product']
  },
  robotics: {
    name: 'Robotic Arm & Ultrasonic Sonar Sensor',
    uzTitle: 'Robot Manipulyator va Sonar',
    trackId: 'robotics',
    icon: Cpu,
    color: '#eab308',
    description: 'Ultratovush signallari orqali to\'siqlargacha masofani o\'lchovchi HC-SR04 sensori va harakatlanuvchi C++ boshqaruvidagi servomotor.',
    techDetails: ['HC-SR04 Sonar (40kHz)', 'PWM Angle Control', 'Arduino ATmega328P', 'Hardware Safety']
  },
  cybersecurity: {
    name: 'Cyber Defense Shield Matrix',
    uzTitle: 'Kiber Xavfsizlik Qalqoni',
    trackId: 'cybersecurity',
    icon: ShieldCheck,
    color: '#ef4444',
    description: '256-bit AES shifrlangan ma\'lumotlar yadrosi va unga yo\'naltirilgan xavfli hujumlarni bartaraf etuvchi doiraviy himoya to\'sig\'i.',
    techDetails: ['AES-256 Encryption', 'Firewall Rules', 'DDoS Mitigation', 'Zero-Trust Architecture']
  },
  database: {
    name: 'Distributed Database & SQL Query Engine',
    uzTitle: 'Relyatsion Baza va Replikatsiya',
    trackId: 'database',
    icon: Database,
    color: '#3b82f6',
    description: 'PostgreSQL asosiy disklari, Redis tezkor kesh va ular o\'rtasidagi real vaqtli replikatsiya hamda lazerli SQL so\'rov skaneri.',
    techDetails: ['ACID Transactions', 'B-Tree Indexing', 'Redis In-Memory Cache', 'Sub-millisecond Latency']
  },
  networking: {
    name: 'Computer Science Network Topology',
    uzTitle: 'Tarmoq Topologiyasi va Router',
    trackId: 'computer-science',
    icon: Network,
    color: '#6366f1',
    description: 'DNS, mijozlar va bulutli shlyuzlar o\'rtasida paketlarni marshrutlash (routing) tizimi.',
    techDetails: ['TCP/IP Protocol', 'DNS Resolution', 'Packet Switching', 'OSI 7 Layers']
  }
};

export const TechLabShowroom: React.FC<{ initialScene?: LabSceneType; compact?: boolean }> = ({
  initialScene = 'frontend',
  compact = false
}) => {
  const [currentScene, setCurrentScene] = useState<LabSceneType>(initialScene);
  const activeConfig = sceneConfigs[currentScene];

  return (
    <div className="w-full bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl">
      {/* Top Header / Switcher Bar */}
      <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-950/40">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Zap className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white tracking-wide flex items-center gap-2">
              MYTECH 3D Real-Time Laboratoriya
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono">
                Three.js + WebGL
              </span>
            </h3>
            <p className="text-xs text-slate-400">Interaktiv 3D fazo — sichqoncha bilan aylantiring, yaqinlashtiring va obyektlarni bosing</p>
          </div>
        </div>

        {/* Scene Selector Buttons */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-800">
          {(Object.keys(sceneConfigs) as LabSceneType[]).map((key) => {
            const item = sceneConfigs[key];
            const Icon = item.icon;
            const isSelected = currentScene === key;
            return (
              <button
                key={key}
                onClick={() => setCurrentScene(key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-slate-800 text-white shadow-sm border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
                style={isSelected ? { color: item.color, borderColor: `${item.color}40` } : {}}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.uzTitle.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 3D Canvas Area */}
      <div className={`relative ${compact ? 'h-[360px]' : 'h-[460px] md:h-[540px]'} w-full bg-slate-950/70`}>
        <TechCanvas cameraPosition={[0, 0, 4.5]}>
          {currentScene === 'frontend' && <Frontend3DScene />}
          {currentScene === 'backend' && <Backend3DScene />}
          {currentScene === 'ai' && <NeuralNetwork3DScene />}
          {currentScene === 'robotics' && <Robotics3DScene />}
          {currentScene === 'cybersecurity' && <Cybersecurity3DScene />}
          {currentScene === 'database' && <Database3DScene />}
          {currentScene === 'networking' && <Networking3DScene />}
        </TechCanvas>

        {/* Floating Info Overlay on 3D Canvas */}
        <div className="absolute top-4 left-4 max-w-sm p-4 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800 text-left pointer-events-auto">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="w-2.5 h-2.5 rounded-full animate-ping"
              style={{ backgroundColor: activeConfig.color }}
            />
            <span className="text-xs font-mono font-semibold" style={{ color: activeConfig.color }}>
              {activeConfig.name}
            </span>
          </div>
          <h4 className="text-sm font-bold text-white mb-1.5">{activeConfig.uzTitle}</h4>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">{activeConfig.description}</p>

          <div className="flex flex-wrap gap-1 mb-3">
            {activeConfig.techDetails.map((t, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 text-[10px] rounded bg-slate-900 border border-slate-800 text-slate-300 font-mono"
              >
                {t}
              </span>
            ))}
          </div>

          <Link
            to={`/tracks/${activeConfig.trackId}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-colors"
          >
            Mavzuni to‘liq o‘rganish &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};
