import React, { useState } from 'react';
import { ExternalLink, BookOpen, Search, ShieldCheck, Terminal, Cpu, Database, Box } from 'lucide-react';

interface ResourceItem {
  title: string;
  category: 'web' | 'backend' | 'python' | 'database' | 'robotics' | 'ai' | '3d' | 'cs';
  url: string;
  source: string;
  description: string;
  isOfficial: boolean;
}

const resourcesList: ResourceItem[] = [
  // Web & Frontend
  {
    title: 'MDN Web Docs (Mozilla Developer Network)',
    category: 'web',
    url: 'https://developer.mozilla.org/en-US/',
    source: 'Mozilla Foundation',
    description: 'Dunyodagi eng ishonchli va keng qamrovli HTML5, CSS3, JavaScript Web API ma’lumotnomasi.',
    isOfficial: true
  },
  {
    title: 'React.dev Rasmiy Hujjatlari',
    category: 'web',
    url: 'https://react.dev/',
    source: 'Meta / React Team',
    description: 'React komponentlari, zamonaviy hooklar, Virtual DOM va interaktiv qumdonlar.',
    isOfficial: true
  },
  {
    title: 'freeCodeCamp Ochiq Kurslar',
    category: 'web',
    url: 'https://www.freecodecamp.org/',
    source: 'freeCodeCamp',
    description: '100% bepul sertifikatli dasturlash o‘quv dasturlari va amaliy mashg‘ulotlar.',
    isOfficial: false
  },
  {
    title: 'W3Schools Web Tutorials',
    category: 'web',
    url: 'https://www.w3schools.com/',
    source: 'Refsnes Data',
    description: 'Boshlovchilar uchun sodda tushuntirishlar, sintaksis misollari va "Try It Yourself" muharrirlari.',
    isOfficial: false
  },

  // Backend & Systems
  {
    title: 'Node.js Rasmiy Hujjatlari',
    category: 'backend',
    url: 'https://nodejs.org/docs/latest/api/',
    source: 'OpenJS Foundation',
    description: 'Node.js arxitekturasi, modullar, fs, http, streams va event loop tafsilotlari.',
    isOfficial: true
  },
  {
    title: 'Express.js Framework Guide',
    category: 'backend',
    url: 'https://expressjs.com/',
    source: 'Express Core Team',
    description: 'Minimalist va moslashuvchan Node.js web ilovalar freymvorki bo‘yicha qo‘llanma.',
    isOfficial: true
  },

  // Python & AI
  {
    title: 'Python.org Rasmiy Darslik (Tutorial)',
    category: 'python',
    url: 'https://docs.python.org/3/tutorial/',
    source: 'Python Software Foundation',
    description: 'Python tilining yaratuvchilari tomonidan taqdim etilgan rasmiy mukammal o‘quv qo‘llanmasi.',
    isOfficial: true
  },
  {
    title: 'PyTorch Rasmiy Hujjatlari & Tutorials',
    category: 'ai',
    url: 'https://pytorch.org/tutorials/',
    source: 'Linux Foundation / Meta AI',
    description: 'Chuqur neyron tarmoqlarni (Deep Learning) yaratish va o‘rgatish bo‘yicha rasmiy laboratoriya.',
    isOfficial: true
  },

  // Database
  {
    title: 'PostgreSQL Rasmiy Hujjatlari',
    category: 'database',
    url: 'https://www.postgresql.org/docs/',
    source: 'PostgreSQL Global Development Group',
    description: 'Dunyodagi eng ilg‘or ochiq manbali relyatsion ma’lumotlar bazasi hujjatlari.',
    isOfficial: true
  },
  {
    title: 'Redis Documentation',
    category: 'database',
    url: 'https://redis.io/docs/latest/',
    source: 'Redis Ltd.',
    description: 'Tezkor xotiradagi (In-Memory) kalit-qiymat ma’lumotlar tuzilmasi serveri.',
    isOfficial: true
  },

  // Robotics & Hardware
  {
    title: 'Arduino Documentation & Reference',
    category: 'robotics',
    url: 'https://docs.arduino.cc/',
    source: 'Arduino LLC',
    description: 'Barcha rasmiy mikrokontroller platalari, C++ pinout va sensor kutubxonalari.',
    isOfficial: true
  },
  {
    title: 'Wokwi Simulator (Arduino & ESP32)',
    category: 'robotics',
    url: 'https://wokwi.com/',
    source: 'Wokwi',
    description: 'Brauzerda elektron qismlarsiz Arduino, ESP32 va Raspberry Pi PiPico simulyatsiyasi.',
    isOfficial: false
  },

  // 3D & WebGL
  {
    title: 'Three.js Rasmiy Hujjatlari va Misollari',
    category: '3d',
    url: 'https://threejs.org/docs/',
    source: 'Mr.doob & Three.js Community',
    description: 'Brauzerda 3D grafika, WebGL renderer, geometriyalar va shaderlar ma’lumotnomasi.',
    isOfficial: true
  },
  {
    title: 'Blender Rasmiy Qo‘llanmasi',
    category: '3d',
    url: 'https://docs.blender.org/manual/en/latest/',
    source: 'Blender Foundation',
    description: '3D modellashtirish, animatsiya, render va materiallar yaratish bo‘yicha to‘liq darslik.',
    isOfficial: true
  },

  // Computer Science
  {
    title: 'Big-O Cheat Sheet',
    category: 'cs',
    url: 'https://www.bigocheatsheet.com/',
    source: 'Eric Rowell',
    description: 'Barcha ma’lumotlar tuzilmalari va algoritmlarining vaqt va xotira murakkablik jadvallari.',
    isOfficial: false
  },
  {
    title: 'MIT OpenCourseWare: Algorithms',
    category: 'cs',
    url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/',
    source: 'MIT University',
    description: 'MIT universitetining bepul algoritmlar va ma’lumotlar tuzilmasi kursi.',
    isOfficial: true
  }
];

export const ResourcesPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  const filtered = resourcesList.filter((item) => {
    const matchesFilter = filter === 'all' || item.category === filter;
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.source.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-semibold mb-1">
            <BookOpen className="w-4 h-4" />
            <span>BEPUL VA ISHONCHLI MANBALAR KATALOGI</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">
            Rasmiy Ta’limiy Resurslar
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Hech qanday to‘qima yoki soxta ma’lumotlarsiz: MDN, Python.org, React.dev, Arduino, Blender, MIT kabi jahon miqyosidagi rasmiy va bepul platformalar ro‘yxati.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Resurslarni qidirish..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-800">
        {[
          { id: 'all', label: 'Barchasi' },
          { id: 'web', label: 'Web (MDN, React, W3)' },
          { id: 'backend', label: 'Backend (Node, Express)' },
          { id: 'python', label: 'Python' },
          { id: 'database', label: 'Ma’lumotlar Bazasi' },
          { id: 'robotics', label: 'Robototexnika & Arduino' },
          { id: '3d', label: '3D (Three.js, Blender)' },
          { id: 'cs', label: 'Computer Science' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === tab.id
                ? 'bg-slate-800 text-cyan-400 font-semibold border border-slate-700'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 flex flex-col justify-between group transition-all shadow-lg hover:shadow-cyan-500/5"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-400 font-semibold">
                  {item.source}
                </span>
                {item.isOfficial && (
                  <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Rasmiy
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                {item.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-cyan-400 font-semibold">
              <span>Hujjatni Ochish</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
