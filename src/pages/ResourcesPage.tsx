import React, { useState } from 'react';
import { ExternalLink, BookOpen, Search, ShieldCheck } from 'lucide-react';
import { PageHeader, Card, Badge, SearchInput, EmptyState } from '../components/ui';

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
    source: 'OpenJS Foundation',
    description: 'Node.js uchun eng mashhur minimalistik web server frameworki qo‘llanmasi.',
    isOfficial: true
  },

  // Python & Data Science
  {
    title: 'Python.org Rasmiy Hujjatlari va Tutorial',
    category: 'python',
    url: 'https://docs.python.org/3/tutorial/',
    source: 'Python Software Foundation',
    description: 'Python tilining asosiy sintaksisi, ma’lumotlar tuzilmalari va standart kutubxona hujjatlari.',
    isOfficial: true
  },
  {
    title: 'FastAPI Rasmiy Hujjatlari',
    category: 'python',
    url: 'https://fastapi.tiangolo.com/',
    source: 'Sebastián Ramírez',
    description: 'Python 3.8+ tiplari asosidagi zamonaviy, tezkor REST API frameworki.',
    isOfficial: true
  },

  // Database & SQL
  {
    title: 'PostgreSQL Rasmiy Hujjatlari',
    category: 'database',
    url: 'https://www.postgresql.org/docs/',
    source: 'PostgreSQL Global Development Group',
    description: 'Dunyodagi eng ilg‘or ochiq manbali relyatsion ma’lumotlar bazasi hujjatlari.',
    isOfficial: true
  },
  {
    title: 'SQLZoo Interaktiv SQL Qo‘llanma',
    category: 'database',
    url: 'https://sqlzoo.net/',
    source: 'SQLZoo',
    description: 'SELECT, JOIN, GROUP BY va murakkab so‘rovlarni brauzerda mashq qilish platformasi.',
    isOfficial: false
  },

  // Robotics & IoT
  {
    title: 'Arduino Documentation & Tutorials',
    category: 'robotics',
    url: 'https://docs.arduino.cc/',
    source: 'Arduino AG',
    description: 'Sxemalar, C++ mikrokontroller dasturlash va sensorlar bilan ishlash bo‘yicha qo‘llanma.',
    isOfficial: true
  },
  {
    title: 'Wokwi Online Arduino Simulator',
    category: 'robotics',
    url: 'https://wokwi.com/',
    source: 'Wokwi',
    description: 'Jismoniy platalarsiz, brauzerda Arduino, ESP32 va Raspberry Pi Pico simulyatsiyasi.',
    isOfficial: false
  },

  // 3D & WebGL
  {
    title: 'Three.js Rasmiy Hujjatlari va Misollar',
    category: '3d',
    url: 'https://threejs.org/docs/',
    source: 'Mr.doob and Three.js contributors',
    description: 'WebGL asosidagi 3D grafika, yorug‘lik, materiallar va kamera boshqaruvi kutubxonasi.',
    isOfficial: true
  },
  {
    title: 'Blender Manual',
    category: '3d',
    url: 'https://docs.blender.org/manual/en/latest/',
    source: 'Blender Foundation',
    description: 'Ochiq manbali 3D modellashtirish, animatsiya va renderlash dasturi qo‘llanmasi.',
    isOfficial: true
  },

  // Computer Science & Algorithms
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
    <div className="space-y-6 pb-12">
      {/* Header */}
      <PageHeader
        badge="BEPUL VA ISHONCHLI MANBALAR KATALOGI"
        badgeVariant="cyan"
        title="Rasmiy Ta’limiy Resurslar"
        description="Hech qanday to‘qima ma’lumotlarsiz: MDN, Python.org, React.dev, Arduino, Blender, MIT kabi jahon miqyosidagi rasmiy va bepul platformalar ro‘yxati."
        actions={
          <div className="w-full sm:w-72">
            <SearchInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClear={() => setSearch('')}
              placeholder="Resurslarni qidirish..."
            />
          </div>
        }
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-card rounded-lg border border-border">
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
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              filter === tab.id
                ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item, idx) => (
          <Card key={idx} hover className="p-5 flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant={item.isOfficial ? 'success' : 'secondary'} size="sm">
                  {item.isOfficial ? 'Rasmiy Hujjat' : 'Ochiq Ta’lim'}
                </Badge>
                <span className="text-[10px] font-mono text-muted-foreground">
                  {item.source}
                </span>
              </div>
              <h3 className="text-sm font-bold text-foreground">
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {item.description}
              </p>
            </div>

            <div className="pt-3 border-t border-border mt-2">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline font-mono"
              >
                <span>Resursga o‘tish</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <EmptyState
          icon={BookOpen}
          title="Resurs topilmadi"
          description="Kiritilgan so'z yoki filtr bo'yicha manbalar topilmadi."
          actionLabel="Filtrni tozalash"
          onAction={() => {
            setSearch('');
            setFilter('all');
          }}
        />
      )}
    </div>
  );
};
