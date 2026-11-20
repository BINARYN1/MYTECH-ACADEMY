// ==========================================
// MYTECH ACADEMY — RPG SKILL TREE REPOSITORY
// Multi-branch tech tree with prerequisites and lesson links
// ==========================================

import { SkillBranch } from '../../types/rpg';

export const SKILL_TREE_BRANCHES: SkillBranch[] = [
  // ==========================================
  // 1. FRONTEND WEB DEVELOPMENT
  // ==========================================
  {
    id: 'frontend',
    nameUz: 'Frontend Veb Dasturlash',
    nameEn: 'Frontend Web Development',
    icon: '🌐',
    accentColor: '#0284c7',
    descriptionUz: 'Veb-saytlar, interfeyslar, HTML/CSS, zamonaviy JavaScript va React texnologiyalari daraxti.',
    nodes: [
      {
        id: 'fe_html_basics',
        branchId: 'frontend',
        titleUz: 'HTML Asoslari',
        descriptionUz: 'HTML nima, teglar tushunchasi, h1-h6 sarlavhalari, p matn tegi va br/hr chiziqlari.',
        tier: 1,
        prerequisites: [],
        associatedLessonIds: ['html-01-nima', 'html-05-hujjat-tuzilishi', 'html-06-h1', 'html-12-p'],
        xpReward: 80,
        masteryPercentage: 100,
        status: 'completed',
        iconName: 'FileCode',
        position: { x: 100, y: 150 },
        keyConcepts: ['HTML tuzilishi', '<html>, <head>, <body>', '<h1>-<h6>', '<p>']
      },
      {
        id: 'fe_html_semantics',
        branchId: 'frontend',
        titleUz: 'Semantik HTML & Formalar',
        descriptionUz: 'img rasmlar, a havolalar, ro\'yxatlar, jadvallar va foydalanuvchi ma\'lumot kiritish formalari.',
        tier: 2,
        prerequisites: ['fe_html_basics'],
        associatedLessonIds: ['html-26-img', 'html-27-a', 'html-forms-input'],
        xpReward: 120,
        masteryPercentage: 75,
        status: 'in_progress',
        iconName: 'Layout',
        position: { x: 260, y: 150 },
        keyConcepts: ['<a> havolalar', '<img> rasmlar', '<form> va <input>', 'Semantika']
      },
      {
        id: 'fe_css_basics',
        branchId: 'frontend',
        titleUz: 'CSS Dizayn & Ranglar',
        descriptionUz: 'CSS selektorlar, color, background, fontlar, border va Box Model (margin, padding, border).',
        tier: 2,
        prerequisites: ['fe_html_basics'],
        associatedLessonIds: ['css-01-nima', 'css-02-ulash', 'css-box-model'],
        xpReward: 120,
        masteryPercentage: 50,
        status: 'in_progress',
        iconName: 'Palette',
        position: { x: 260, y: 280 },
        keyConcepts: ['Selektorlar', 'Box Model', 'Ranglar va Fontlar', 'Border va Margin']
      },
      {
        id: 'fe_css_layout',
        branchId: 'frontend',
        titleUz: 'Flexbox & CSS Grid',
        descriptionUz: 'Zamonaviy 1D va 2D joylashtirish tizimlari: Flexbox yo\'nalishlari, o\'qlari va Grid katakchalari.',
        tier: 3,
        prerequisites: ['fe_css_basics'],
        associatedLessonIds: ['css-flexbox-asoslari', 'css-grid-layout'],
        xpReward: 160,
        masteryPercentage: 0,
        status: 'available',
        iconName: 'Grid',
        position: { x: 420, y: 280 },
        keyConcepts: ['display: flex', 'justify-content', 'align-items', 'grid-template-columns']
      },
      {
        id: 'fe_js_fundamentals',
        branchId: 'frontend',
        titleUz: 'JavaScript Asoslari',
        descriptionUz: 'O\'zgaruvchilar (let, const), ma\'lumot turlari, arifmetik amallar, shartlar va sikllar.',
        tier: 3,
        prerequisites: ['fe_html_semantics', 'fe_css_basics'],
        associatedLessonIds: ['js-01-nima', 'js-variables', 'js-functions'],
        xpReward: 180,
        masteryPercentage: 0,
        status: 'available',
        iconName: 'Code',
        position: { x: 420, y: 150 },
        keyConcepts: ['let va const', 'Funksiyalar', 'if/else', 'for sikli']
      },
      {
        id: 'fe_dom_events',
        branchId: 'frontend',
        titleUz: 'DOM Manipulyatsiyasi & Hodisalar',
        descriptionUz: 'Brauzer elementlarini topish, matn va stillarni o\'zgartirish, click va input hodisalarini ushlash.',
        tier: 4,
        prerequisites: ['fe_js_fundamentals'],
        associatedLessonIds: ['js-dom-selection', 'js-event-listeners'],
        xpReward: 200,
        masteryPercentage: 0,
        status: 'locked',
        iconName: 'MousePointer',
        position: { x: 580, y: 150 },
        keyConcepts: ['querySelector', 'addEventListener', 'classList', 'Inner HTML']
      },
      {
        id: 'fe_async_fetch',
        branchId: 'frontend',
        titleUz: 'Async/Await & API So\'rovlar',
        descriptionUz: 'Serverlar bilan aloqa, Promise, async/await va fetch orqali JSON ma\'lumotlarni yuklash.',
        tier: 4,
        prerequisites: ['fe_dom_events'],
        associatedLessonIds: ['js-promises', 'js-fetch-api'],
        xpReward: 220,
        masteryPercentage: 0,
        status: 'locked',
        iconName: 'Zap',
        position: { x: 740, y: 150 },
        keyConcepts: ['Promise', 'async/await', 'fetch()', 'JSON parsing']
      },
      {
        id: 'fe_react_components',
        branchId: 'frontend',
        titleUz: 'React Komponentlar & JSX',
        descriptionUz: 'Zamonaviy komponentli arxitektura, JSX sintaksisi, Props uzatish va UI modullashtirish.',
        tier: 5,
        prerequisites: ['fe_async_fetch', 'fe_css_layout'],
        associatedLessonIds: ['react-jsx-basics', 'react-props-components'],
        xpReward: 300,
        masteryPercentage: 0,
        status: 'locked',
        iconName: 'Cpu',
        position: { x: 900, y: 215 },
        keyConcepts: ['Functional Components', 'JSX', 'Props', 'UI Reusability']
      }
    ]
  },

  // ==========================================
  // 2. BACKEND & PYTHON DEVELOPMENT
  // ==========================================
  {
    id: 'backend',
    nameUz: 'Backend & Python Dasturlash',
    nameEn: 'Backend & Python Development',
    icon: '🐍',
    accentColor: '#10b981',
    descriptionUz: 'Python, server mantiqlari, RESTful APIlar va ma\'lumotlar bilan ishlash yo\'nalishi.',
    nodes: [
      {
        id: 'py_basics',
        branchId: 'backend',
        titleUz: 'Python Asoslari & Sintaksis',
        descriptionUz: 'print(), o\'zgaruvchilar, int/float/str, input() va qatorlar bilan ishlash.',
        tier: 1,
        prerequisites: [],
        associatedLessonIds: ['py-intro', 'py-variables'],
        xpReward: 80,
        masteryPercentage: 100,
        status: 'completed',
        iconName: 'Terminal',
        position: { x: 100, y: 150 },
        keyConcepts: ['print()', 'Variables', 'Data Types', 'input()']
      },
      {
        id: 'py_control_flow',
        branchId: 'backend',
        titleUz: 'Shartlar & Sikllar (if, for, while)',
        descriptionUz: 'Mantiqiy if/elif/else shoxlanishlari, for va while sikllari, range() funksiyasi.',
        tier: 2,
        prerequisites: ['py_basics'],
        associatedLessonIds: ['py-conditions', 'py-loops'],
        xpReward: 120,
        masteryPercentage: 60,
        status: 'in_progress',
        iconName: 'Repeat',
        position: { x: 260, y: 150 },
        keyConcepts: ['if/elif/else', 'for loop', 'while loop', 'break/continue']
      },
      {
        id: 'py_functions_datastruct',
        branchId: 'backend',
        titleUz: 'Funksiyalar, List va Dict',
        descriptionUz: 'def bilan funksiya yaratish, return, listlar, dictionarylar va tuplelar.',
        tier: 3,
        prerequisites: ['py_control_flow'],
        associatedLessonIds: ['py-functions', 'py-lists-dicts'],
        xpReward: 160,
        masteryPercentage: 0,
        status: 'available',
        iconName: 'Layers',
        position: { x: 420, y: 150 },
        keyConcepts: ['def funksiyalar', 'List metodlari', 'Dict kalit-qiymat', 'Return']
      },
      {
        id: 'py_oop',
        branchId: 'backend',
        titleUz: 'Obyektga Yo\'naltirilgan Dasturlash (OOP)',
        descriptionUz: 'Class, __init__, self, obyektlar, merosxo\'rlik (inheritance) va inkapsulyatsiya.',
        tier: 4,
        prerequisites: ['py_functions_datastruct'],
        associatedLessonIds: ['py-oop-classes', 'py-inheritance'],
        xpReward: 220,
        masteryPercentage: 0,
        status: 'locked',
        iconName: 'Box',
        position: { x: 580, y: 150 },
        keyConcepts: ['class', '__init__', 'Merosxo\'rlik', 'Polimorfizm']
      },
      {
        id: 'py_fastapi_backend',
        branchId: 'backend',
        titleUz: 'FastAPI & RESTful API Arxitekturasi',
        descriptionUz: 'Server marshrutlari (@app.get, @app.post), Pydantic modellar va JSON javoblar.',
        tier: 5,
        prerequisites: ['py_oop'],
        associatedLessonIds: ['backend-fastapi-routes', 'backend-api-design'],
        xpReward: 300,
        masteryPercentage: 0,
        status: 'locked',
        iconName: 'Server',
        position: { x: 740, y: 150 },
        keyConcepts: ['HTTP Metodlar', 'FastAPI routes', 'Request Body', 'API Swagger']
      }
    ]
  },

  // ==========================================
  // 3. DATABASE & SQL ARCHITECTURE
  // ==========================================
  {
    id: 'database',
    nameUz: 'Ma\'lumotlar Bazasi & SQL',
    nameEn: 'Database & SQL Architecture',
    icon: '🗄️',
    accentColor: '#f59e0b',
    descriptionUz: 'Jadvallar, relyatsion tuzilmalar, SQL so\'rovlari, PostgreSQL va kesh tizimlari.',
    nodes: [
      {
        id: 'db_sql_basics',
        branchId: 'database',
        titleUz: 'SQL Asoslari & SELECT',
        descriptionUz: 'Jadvallardan ma\'lumot olish: SELECT, WHERE, ORDER BY va LIMIT operatorlari.',
        tier: 1,
        prerequisites: [],
        associatedLessonIds: ['sql-select-basics'],
        xpReward: 80,
        masteryPercentage: 100,
        status: 'completed',
        iconName: 'Database',
        position: { x: 100, y: 150 },
        keyConcepts: ['SELECT', 'FROM', 'WHERE', 'ORDER BY']
      },
      {
        id: 'db_crud_ops',
        branchId: 'database',
        titleUz: 'CRUD Amallari (INSERT, UPDATE, DELETE)',
        descriptionUz: 'Jadvallarga yangi yozuv qo\'shish, tahrirlash va xavfsiz o\'chirish.',
        tier: 2,
        prerequisites: ['db_sql_basics'],
        associatedLessonIds: ['sql-crud-operations'],
        xpReward: 120,
        masteryPercentage: 40,
        status: 'in_progress',
        iconName: 'Edit',
        position: { x: 260, y: 150 },
        keyConcepts: ['INSERT INTO', 'UPDATE ... SET', 'DELETE FROM', 'Tranzaksiyalar']
      },
      {
        id: 'db_joins_relational',
        branchId: 'database',
        titleUz: 'Relyatsion Aloqalar & JOINs',
        descriptionUz: 'Primary Key, Foreign Key, INNER JOIN, LEFT JOIN va ko\'p jadvalli so\'rovlar.',
        tier: 3,
        prerequisites: ['db_crud_ops'],
        associatedLessonIds: ['sql-joins-relations'],
        xpReward: 180,
        masteryPercentage: 0,
        status: 'available',
        iconName: 'GitMerge',
        position: { x: 420, y: 150 },
        keyConcepts: ['Primary Key', 'Foreign Key', 'INNER JOIN', 'LEFT JOIN']
      },
      {
        id: 'db_postgres_indexing',
        branchId: 'database',
        titleUz: 'PostgreSQL & Indekslar',
        descriptionUz: 'Indekslar (B-Tree), so\'rovlarni tezlashtirish (EXPLAIN ANALYZE) va ma\'lumotlar yaxlitligi.',
        tier: 4,
        prerequisites: ['db_joins_relational'],
        associatedLessonIds: ['postgres-indexing-performance'],
        xpReward: 250,
        masteryPercentage: 0,
        status: 'locked',
        iconName: 'Zap',
        position: { x: 580, y: 150 },
        keyConcepts: ['CREATE INDEX', 'B-Tree', 'EXPLAIN ANALYZE', 'Performance']
      }
    ]
  }
];
