// ============================================================================
// MYTECH ACADEMY — 8 OFFICIAL CAREER PATHS & SKILL TREES DATA
// ============================================================================

export type CareerPathId = 
  | 'frontend' 
  | 'backend' 
  | 'fullstack' 
  | 'ai' 
  | 'robotics' 
  | 'gamedev' 
  | 'uiux' 
  | 'data';

export interface CareerSkill {
  id: string;
  name: string;
  category: 'core' | 'framework' | 'tools' | 'architecture';
  requiredLevel: number;
  linkedLessonIds: string[];
}

export interface CareerPathDefinition {
  id: CareerPathId;
  titleUz: string;
  role: string;
  salaryRange: string;
  marketDemand: 'Juda Yuqori' | 'Yuqori' | 'O\'rtacha';
  description: string;
  accentColor: string;
  skills: CareerSkill[];
  recommendedProjects: string[];
}

export const CAREER_PATHS: Record<CareerPathId, CareerPathDefinition> = {
  frontend: {
    id: 'frontend',
    titleUz: 'Frontend Dasturchi',
    role: 'Frontend Web Engineer',
    salaryRange: '$500 - $2,500 / oy',
    marketDemand: 'Juda Yuqori',
    description: 'Foydalanuvchi interfeyslari (UI), reaktiv veb-ilovalar, zamonaviy CSS va TypeScript arxitekturasi.',
    accentColor: '#38BDF8',
    skills: [
      { id: 'fe-html', name: 'HTML5 Semantik Skelet', category: 'core', requiredLevel: 1, linkedLessonIds: ['html-01', 'html-06'] },
      { id: 'fe-css', name: 'CSS Flexbox & Grid', category: 'core', requiredLevel: 1, linkedLessonIds: ['css-01', 'css-05'] },
      { id: 'fe-js', name: 'JavaScript ES6+ & DOM', category: 'core', requiredLevel: 2, linkedLessonIds: ['js-01', 'js-10'] },
      { id: 'fe-react', name: 'React SPA & Hooks', category: 'framework', requiredLevel: 3, linkedLessonIds: ['react-01'] },
      { id: 'fe-ts', name: 'TypeScript Strict Typing', category: 'tools', requiredLevel: 3, linkedLessonIds: ['ts-01'] }
    ],
    recommendedProjects: ['E-tijorat Katalogi', 'Interaktiv 3D Portfolio', 'Kiber-Boshqaruv Paneli']
  },

  backend: {
    id: 'backend',
    titleUz: 'Backend Dasturchi',
    role: 'Backend & Systems Engineer',
    salaryRange: '$700 - $3,200 / oy',
    marketDemand: 'Juda Yuqori',
    description: 'Server tizimlari, REST va GraphQL API lar, ma\'lumotlar bazasi optimallashtirish va xavfsizlik.',
    accentColor: '#10B981',
    skills: [
      { id: 'be-node', name: 'Node.js & Express / NestJS', category: 'framework', requiredLevel: 2, linkedLessonIds: ['node-01'] },
      { id: 'be-sql', name: 'PostgreSQL & SQL Schema', category: 'core', requiredLevel: 2, linkedLessonIds: ['sql-01'] },
      { id: 'be-auth', name: 'JWT, OAuth & Xavfsizlik', category: 'architecture', requiredLevel: 3, linkedLessonIds: ['sec-01'] },
      { id: 'be-docker', name: 'Docker & Microservices', category: 'tools', requiredLevel: 4, linkedLessonIds: ['docker-01'] }
    ],
    recommendedProjects: ['Yuqori Yuklamali REST API', 'Kiber-Chat Serveri', 'To\'lov Tizimi Gateway']
  },

  fullstack: {
    id: 'fullstack',
    titleUz: 'Full-Stack Me\'mor',
    role: 'Full-Stack Web Architect',
    salaryRange: '$900 - $4,000 / oy',
    marketDemand: 'Juda Yuqori',
    description: 'Frontend va backend tizimlarini to\'liq birlashtiruvchi universal dasturiy ta\'minot me\'mori.',
    accentColor: '#8AB4FF',
    skills: [
      { id: 'fs-fe', name: 'React & Next.js SSR', category: 'framework', requiredLevel: 3, linkedLessonIds: ['react-01'] },
      { id: 'fs-be', name: 'REST & Supabase Backend', category: 'core', requiredLevel: 3, linkedLessonIds: ['node-01'] },
      { id: 'fs-db', name: 'Relatsion & NoSQL Bazalar', category: 'core', requiredLevel: 3, linkedLessonIds: ['sql-01'] },
      { id: 'fs-ci', name: 'CI/CD & Cloud Deployment', category: 'architecture', requiredLevel: 4, linkedLessonIds: ['cloud-01'] }
    ],
    recommendedProjects: ['To\'liq CRM Tizimi', 'SaaS Ta\'lim Portali', 'Ko\'p Foydalanuvchili Boshqaruv']
  },

  ai: {
    id: 'ai',
    titleUz: 'Sun\'iy Intellekt Muhandisi',
    role: 'AI / Machine Learning Engineer',
    salaryRange: '$1,000 - $4,500 / oy',
    marketDemand: 'Juda Yuqori',
    description: 'Neyron tarmoqlar, Katta Tilli Modellar (LLM), RAG arxitekturasi va kompyuter ko\'rishi.',
    accentColor: '#8B5CF6',
    skills: [
      { id: 'ai-py', name: 'Python & NumPy / Pandas', category: 'core', requiredLevel: 2, linkedLessonIds: ['py-01'] },
      { id: 'ai-nn', name: 'Neyron Tarmoqlar & PyTorch', category: 'framework', requiredLevel: 3, linkedLessonIds: ['ai-01'] },
      { id: 'ai-llm', name: 'LLM Fine-tuning & Prompt Eng', category: 'architecture', requiredLevel: 4, linkedLessonIds: ['ai-05'] }
    ],
    recommendedProjects: ['Shaxsiy AI RAG Yordamchisi', 'Tasvirlarni Aniqlash Modeli', 'Aqlli Analitika']
  },

  robotics: {
    id: 'robotics',
    titleUz: 'Robototexnika Muhandisi',
    role: 'Robotics & Embedded Engineer',
    salaryRange: '$600 - $2,800 / oy',
    marketDemand: 'Yuqori',
    description: 'Mikrokontrollerlar, Arduino/ESP32, sensorlar integratsiyasi va avtonom robot boshqaruvi.',
    accentColor: '#EC4899',
    skills: [
      { id: 'rob-c', name: 'C / C++ Dasturlash', category: 'core', requiredLevel: 2, linkedLessonIds: ['cpp-01'] },
      { id: 'rob-ard', name: 'Arduino & GPIO Sxemalar', category: 'tools', requiredLevel: 2, linkedLessonIds: ['rob-01'] },
      { id: 'rob-pwm', name: 'Motor Drayverlar & PWM', category: 'core', requiredLevel: 3, linkedLessonIds: ['rob-05'] }
    ],
    recommendedProjects: ['To\'siqdan Qochuvchi Avtonom Robot', '4-DOF Manipulyator', 'IoT Aqlli Uy']
  },

  gamedev: {
    id: 'gamedev',
    titleUz: 'O\'yin Dasturchisi',
    role: 'Game Developer (WebGL / Three.js)',
    salaryRange: '$700 - $3,000 / oy',
    marketDemand: 'Yuqori',
    description: '3D virtual dunyolar, WebGL rendering, o\'yin fizikasi va Game Loop arxitekturasi.',
    accentColor: '#14B8A6',
    skills: [
      { id: 'gm-three', name: 'Three.js & React Three Fiber', category: 'framework', requiredLevel: 3, linkedLessonIds: ['3d-01'] },
      { id: 'gm-phys', name: 'Fizika va To\'qnashuvlar (Cannon)', category: 'core', requiredLevel: 3, linkedLessonIds: ['3d-05'] },
      { id: 'gm-shad', name: 'Shaderlar (GLSL) & Yoritish', category: 'architecture', requiredLevel: 4, linkedLessonIds: ['3d-10'] }
    ],
    recommendedProjects: ['3D Galaktika Simulyatori', '2D Platformer', 'WebGL Kiber-Shahar']
  },

  uiux: {
    id: 'uiux',
    titleUz: 'UI/UX Dizayner & Muhandis',
    role: 'Product Designer & Design System Lead',
    salaryRange: '$500 - $2,300 / oy',
    marketDemand: 'Yuqori',
    description: 'Figma, foydalanuvchi tajribasi (UX), komponentlar dizayn tizimi va dizayndan kodga o\'tish.',
    accentColor: '#F59E0B',
    skills: [
      { id: 'ui-figma', name: 'Figma & Auto-Layout', category: 'tools', requiredLevel: 1, linkedLessonIds: ['des-01'] },
      { id: 'ui-ds', name: 'Design Tokens & Tizimlar', category: 'architecture', requiredLevel: 2, linkedLessonIds: ['des-05'] },
      { id: 'ui-tail', name: 'Tailwind CSS & Prototiping', category: 'framework', requiredLevel: 2, linkedLessonIds: ['css-01'] }
    ],
    recommendedProjects: ['Kiberpank Dizayn Tizimi', 'Mobil Bank UI/UX', 'Ta\'lim Portali Dizayni']
  },

  data: {
    id: 'data',
    titleUz: 'Ma\'lumotlar Tahlilchisi',
    role: 'Data Analyst & BI Specialist',
    salaryRange: '$600 - $2,600 / oy',
    marketDemand: 'Yuqori',
    description: 'Katta ma\'lumotlar tahlili, SQL, Python, vizualizatsiya va biznes qarorlar qabul qilish.',
    accentColor: '#6366F1',
    skills: [
      { id: 'dt-sql', name: 'Kengaytirilgan SQL & Window Fn', category: 'core', requiredLevel: 2, linkedLessonIds: ['sql-01'] },
      { id: 'dt-py', name: 'Pandas & Matplotlib', category: 'framework', requiredLevel: 2, linkedLessonIds: ['py-01'] },
      { id: 'dt-bi', name: 'Power BI & Dashboards', category: 'tools', requiredLevel: 3, linkedLessonIds: ['bi-01'] }
    ],
    recommendedProjects: ['Foydalanuvchilar Faolligi Tahlili', 'Sotuvlar Dinamikasi Grafiki', 'Bashoratli Model']
  }
};
