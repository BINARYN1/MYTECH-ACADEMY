// ==========================================
// MYTECH ACADEMY — PROJECT LABORATORY TEMPLATES
// 7 High-Quality Real-World Project Starters
// ==========================================

import { ProjectTemplate } from '../types/ecosystem';

export const PROJECT_TEMPLATES: ProjectTemplate[] = [
  {
    id: 'tpl-portfolio',
    titleUz: 'Personal Portfolio',
    descriptionUz: 'Zamonaviy shaxsiy dasturchi portfolio sayti: Hero, Ko\'nikmalar, Loyihalar va Kontakt formasi.',
    category: 'frontend',
    difficulty: 'Beginner',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    initialHtml: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dasturchi Portfoliosi</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- Header & Navigation -->
  <header class="navbar">
    <div class="logo">PORTFOLIO<span>.DEV</span></div>
    <nav>
      <a href="#about">Haqimda</a>
      <a href="#skills">Ko'nikmalar</a>
      <a href="#projects">Loyihalar</a>
      <a href="#contact" class="btn-primary">Bog'lanish</a>
    </nav>
  </header>

  <!-- Hero Section -->
  <section class="hero">
    <div class="badge">Salom, men dasturchiman 👋</div>
    <h1>Zamonaviy & Tezkor <br><span class="gradient-text">Veb Loyihalar Yarataman</span></h1>
    <p>Frontend va Full-Stack texnologiyalar yordamida yuqori sifatli raqamli mahsulotlar yaratishga qiziquvchi mutaxassis.</p>
    <div class="hero-actions">
      <a href="#projects" class="btn-primary">Loyihalarimni ko'rish</a>
      <button id="themeToggleBtn" class="btn-outline">🌙 Rejimni o'zgartirish</button>
    </div>
  </section>

  <!-- Skills Section -->
  <section id="skills" class="section">
    <h2>Mening Texnologiyalarim</h2>
    <div class="skills-grid">
      <div class="skill-card">🌐 HTML5 & CSS3</div>
      <div class="skill-card">⚡ JavaScript ES6+</div>
      <div class="skill-card">⚛️ React 18+</div>
      <div class="skill-card">🎨 Tailwind CSS</div>
      <div class="skill-card">🗄 PostgreSQL & Supabase</div>
      <div class="skill-card">🛡 Git & GitHub</div>
    </div>
  </section>

  <!-- Projects Section -->
  <section id="projects" class="section">
    <h2>Tanlangan Loyihalar</h2>
    <div class="projects-grid">
      <div class="project-card">
        <div class="project-thumb">🚀</div>
        <h3>E-Commerce Platform</h3>
        <p>Zamonaviy onlayn do'kon interfeysi va savatcha tizimi.</p>
      </div>
      <div class="project-card">
        <div class="project-thumb">📊</div>
        <h3>SaaS Dashboard</h3>
        <p>Real-vaqt analitika va grafiklar ko'rsatuvchi boshqaruv paneli.</p>
      </div>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="section contact-section">
    <h2>Bog'lanish</h2>
    <form id="contactForm" class="contact-form">
      <input type="text" id="senderName" placeholder="Ismingiz" required />
      <input type="email" id="senderEmail" placeholder="Email manzilingiz" required />
      <textarea id="senderMsg" placeholder="Xabaringiz..." rows="4" required></textarea>
      <button type="submit" class="btn-primary">Xabar Yuborish ✉️</button>
    </form>
    <p id="formStatus" class="status-msg"></p>
  </section>

  <script src="script.js"></script>
</body>
</html>`,
    initialCss: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --bg-color: #0b0f19;
  --card-bg: #111827;
  --text-color: #f3f4f6;
  --muted-color: #9ca3af;
  --primary: #38bdf8;
  --primary-hover: #0284c7;
  --border-color: #1f2937;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
  line-height: 1.6;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 2rem;
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  background-color: rgba(11, 15, 25, 0.85);
  backdrop-filter: blur(10px);
}

.logo {
  font-weight: 800;
  font-size: 1.25rem;
  letter-spacing: -0.5px;
}

.logo span {
  color: var(--primary);
}

nav {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

nav a {
  color: var(--muted-color);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
}

nav a:hover {
  color: var(--text-color);
}

.btn-primary {
  background-color: var(--primary);
  color: #030712;
  font-weight: 700;
  padding: 0.6rem 1.2rem;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
  text-decoration: none;
  transition: opacity 0.2s;
}

.btn-primary:hover {
  opacity: 0.9;
}

.btn-outline {
  background: transparent;
  color: var(--text-color);
  border: 1px solid var(--border-color);
  padding: 0.6rem 1.2rem;
  border-radius: 0.5rem;
  cursor: pointer;
}

.hero {
  padding: 5rem 2rem;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: rgba(56, 189, 248, 0.1);
  border: 1px solid rgba(56, 189, 248, 0.2);
  color: var(--primary);
  border-radius: 9999px;
  font-size: 0.8rem;
  margin-bottom: 1rem;
}

.hero h1 {
  font-size: 2.75rem;
  font-weight: 900;
  margin-bottom: 1.25rem;
  line-height: 1.2;
}

.gradient-text {
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero p {
  color: var(--muted-color);
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.section {
  padding: 4rem 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.section h2 {
  font-size: 1.8rem;
  margin-bottom: 2rem;
  text-align: center;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.skill-card {
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  padding: 1.25rem;
  border-radius: 0.75rem;
  text-align: center;
  font-weight: 600;
  transition: transform 0.2s;
}

.skill-card:hover {
  transform: translateY(-4px);
  border-color: var(--primary);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.project-card {
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  padding: 1.5rem;
}

.project-thumb {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.project-card h3 {
  margin-bottom: 0.5rem;
}

.project-card p {
  color: var(--muted-color);
  font-size: 0.9rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 500px;
  margin: 0 auto;
}

.contact-form input,
.contact-form textarea {
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  color: var(--text-color);
  font-family: inherit;
}

.status-msg {
  text-align: center;
  margin-top: 1rem;
  color: var(--primary);
  font-weight: 600;
}`,
    initialJs: `// Interactive Portfolio Script
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  // Theme Toggle Demo
  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    toggleBtn.textContent = isLight ? '☀️ Tungi Rejim' : '🌙 Kunduzgi Rejim';
  });

  // Contact Form Submission
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value;
    formStatus.textContent = \`Rahmat, \${name}! Xabaringiz muvaffaqiyatli qabul qilindi. Tez orada javob beramiz.\`;
    contactForm.reset();
  });
});`
  },
  {
    id: 'tpl-landing',
    titleUz: 'Landing Page (SaaS)',
    descriptionUz: 'Konversiya uchun tayyorlangan SaaS mahsulot sahifasi: Pricing jadvali, FAQ va CTA bloklari.',
    category: 'frontend',
    difficulty: 'Intermediate',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Flex/Grid'],
    initialHtml: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>CloudFlow SaaS</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="landing-container">
    <header>
      <div class="brand">⚡ CloudFlow</div>
      <a href="#pricing" class="cta-mini">Sinov Boshlash</a>
    </header>
    <main>
      <section class="banner">
        <h1>Bulutli Avtomatizatsiya <br><span>10x Tezroq</span></h1>
        <p>Jamoangiz uchun API integratsiyasi va doimiy sinxronizatsiya.</p>
      </section>
      <section id="pricing" class="pricing-table">
        <div class="price-card">
          <h3>Starter</h3>
          <div class="price">$0<span>/oy</span></div>
          <button class="btn-select">Tanlash</button>
        </div>
        <div class="price-card featured">
          <div class="tag">Mashhur</div>
          <h3>Pro</h3>
          <div class="price">$29<span>/oy</span></div>
          <button class="btn-select primary">Sinov 14 Kun</button>
        </div>
      </section>
    </main>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
    initialCss: `body { background: #030712; color: #f9fafb; font-family: sans-serif; margin: 0; padding: 2rem; }
.landing-container { max-width: 900px; margin: 0 auto; }
header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem; }
.brand { font-size: 1.5rem; font-weight: bold; color: #6366f1; }
.cta-mini { background: #6366f1; color: white; padding: 0.5rem 1rem; border-radius: 8px; text-decoration: none; }
.banner { text-align: center; margin-bottom: 4rem; }
.banner h1 { font-size: 2.5rem; margin-bottom: 1rem; }
.banner h1 span { color: #818cf8; }
.banner p { color: #9ca3af; }
.pricing-table { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 2rem; }
.price-card { background: #111827; border: 1px solid #1f2937; padding: 2rem; border-radius: 1rem; text-align: center; position: relative; }
.price-card.featured { border-color: #6366f1; box-shadow: 0 0 25px rgba(99, 102, 241, 0.2); }
.tag { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: #6366f1; font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 9999px; }
.price { font-size: 2.2rem; font-weight: bold; margin: 1rem 0; }
.price span { font-size: 0.9rem; color: #9ca3af; }
.btn-select { width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid #374151; background: transparent; color: white; cursor: pointer; font-weight: bold; }
.btn-select.primary { background: #6366f1; border-color: #6366f1; }`,
    initialJs: `console.log("CloudFlow SaaS tayyor!");`
  },
  {
    id: 'tpl-calculator',
    titleUz: 'Calculator (Kalkulyator)',
    descriptionUz: 'Zamonaviy kiber-dizayndagi to\'liq ishlaydigan matematik kalkulyator va operatsiyalar tarixi.',
    category: 'utility',
    difficulty: 'Beginner',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Logic'],
    initialHtml: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>Kiber Kalkulyator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="calc-wrapper">
    <div class="display">
      <div id="prevVal" class="prev-val"></div>
      <div id="currVal" class="curr-val">0</div>
    </div>
    <div class="keys">
      <button class="key action" data-action="clear">C</button>
      <button class="key action" data-action="delete">⌫</button>
      <button class="key op" data-op="/">÷</button>
      <button class="key op" data-op="*">×</button>
      
      <button class="key num">7</button>
      <button class="key num">8</button>
      <button class="key num">9</button>
      <button class="key op" data-op="-">-</button>
      
      <button class="key num">4</button>
      <button class="key num">5</button>
      <button class="key num">6</button>
      <button class="key op" data-op="+">+</button>
      
      <button class="key num">1</button>
      <button class="key num">2</button>
      <button class="key num">3</button>
      <button class="key equals" id="equalsKey">=</button>
      
      <button class="key num zero">0</button>
      <button class="key num">.</button>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
    initialCss: `body {
  background: #090d16;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: monospace;
}
.calc-wrapper {
  background: #111827;
  border: 1px solid #1f2937;
  border-radius: 1.5rem;
  padding: 1.5rem;
  width: 320px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}
.display {
  background: #030712;
  border-radius: 1rem;
  padding: 1.25rem;
  text-align: right;
  margin-bottom: 1.5rem;
  border: 1px solid #1f2937;
}
.prev-val { color: #6b7280; font-size: 0.9rem; min-height: 1.2rem; }
.curr-val { color: #38bdf8; font-size: 2rem; font-weight: bold; overflow-x: auto; }
.keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.75rem; }
.key {
  background: #1f2937;
  color: #f3f4f6;
  border: none;
  padding: 1rem;
  border-radius: 0.75rem;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.15s;
}
.key:hover { background: #374151; }
.key:active { transform: scale(0.95); }
.key.op { color: #f59e0b; }
.key.action { color: #ef4444; }
.key.equals { background: #38bdf8; color: #030712; grid-row: span 2; display: flex; align-items: center; justify-content: center; }
.key.zero { grid-column: span 2; }`,
    initialJs: `let current = '0';
let previous = '';
let operation = null;

const currEl = document.getElementById('currVal');
const prevEl = document.getElementById('prevVal');

document.querySelectorAll('.key.num').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.innerText === '.' && current.includes('.')) return;
    if (current === '0' && btn.innerText !== '.') current = '';
    current += btn.innerText;
    updateDisplay();
  });
});

document.querySelectorAll('.key.op').forEach(btn => {
  btn.addEventListener('click', () => {
    if (current === '') return;
    if (previous !== '') compute();
    operation = btn.getAttribute('data-op');
    previous = current;
    current = '';
    updateDisplay();
  });
});

document.getElementById('equalsKey').addEventListener('click', () => {
  compute();
  updateDisplay();
});

document.querySelector('[data-action="clear"]').addEventListener('click', () => {
  current = '0';
  previous = '';
  operation = null;
  updateDisplay();
});

document.querySelector('[data-action="delete"]').addEventListener('click', () => {
  current = current.slice(0, -1) || '0';
  updateDisplay();
});

function compute() {
  const prev = parseFloat(previous);
  const curr = parseFloat(current);
  if (isNaN(prev) || isNaN(curr)) return;
  let result;
  switch (operation) {
    case '+': result = prev + curr; break;
    case '-': result = prev - curr; break;
    case '*': result = prev * curr; break;
    case '/': result = curr === 0 ? 'Error' : prev / curr; break;
    default: return;
  }
  current = String(result);
  operation = null;
  previous = '';
}

function updateDisplay() {
  currEl.innerText = current;
  prevEl.innerText = previous + (operation ? ' ' + operation : '');
}`
  },
  {
    id: 'tpl-weather',
    titleUz: 'Weather App (Ob-havo)',
    descriptionUz: 'Interaktiv shahar qidiruvi, harorat, namlik va 5 kunlik ob-havo prognozi simulyatori.',
    category: 'frontend',
    difficulty: 'Intermediate',
    tags: ['JavaScript', 'API Simulation', 'CSS Animation'],
    initialHtml: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>Kiber Ob-havo</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="weather-card">
    <div class="search-bar">
      <input type="text" id="cityInput" placeholder="Shahar kiriting (masalan: Toshkent)..." value="Toshkent" />
      <button id="searchBtn">Qidirish</button>
    </div>
    <div class="weather-info">
      <div class="weather-icon">☀️</div>
      <h2 id="cityName">Toshkent, O'zbekiston</h2>
      <div id="temperature" class="temp">+24°C</div>
      <div id="condition" class="condition">Quyoshli va ochiq havo</div>
      <div class="stats-row">
        <div>Namlik: <span id="humidity">42%</span></div>
        <div>Shamol: <span id="wind">12 km/soat</span></div>
      </div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
    initialCss: `body { background: #070b13; color: white; font-family: sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
.weather-card { background: linear-gradient(145deg, #131b2e, #0b1120); border: 1px solid #1e293b; border-radius: 1.5rem; padding: 2rem; width: 360px; text-align: center; box-shadow: 0 10px 25px rgba(0,0,0,0.4); }
.search-bar { display: flex; gap: 0.5rem; margin-bottom: 2rem; }
.search-bar input { flex: 1; padding: 0.6rem; border-radius: 8px; border: 1px solid #334155; background: #030712; color: white; }
.search-bar button { background: #0ea5e9; border: none; color: white; padding: 0.6rem 1rem; border-radius: 8px; cursor: pointer; font-weight: bold; }
.weather-icon { font-size: 3.5rem; margin-bottom: 0.5rem; }
.temp { font-size: 3rem; font-weight: 800; color: #38bdf8; margin: 0.5rem 0; }
.condition { color: #94a3b8; font-size: 1rem; margin-bottom: 1.5rem; }
.stats-row { display: flex; justify-content: space-around; border-top: 1px solid #1e293b; padding-top: 1rem; font-size: 0.85rem; color: #cbd5e1; }`,
    initialJs: `const cities = {
  'toshkent': { temp: '+24°C', cond: 'Quyoshli va ochiq havo', hum: '42%', wind: '12 km/soat', icon: '☀️' },
  'samarqand': { temp: '+22°C', cond: 'Yengil bulutli', hum: '48%', wind: '15 km/soat', icon: '⛅' },
  'buxoro': { temp: '+26°C', cond: 'Issiq va musaffo', hum: '35%', wind: '8 km/soat', icon: '🌤' },
  'fargona': { temp: '+21°C', cond: 'Yomg\'irli havo', hum: '65%', wind: '18 km/soat', icon: '🌧' }
};

document.getElementById('searchBtn').addEventListener('click', () => {
  const city = document.getElementById('cityInput').value.trim().toLowerCase();
  const data = cities[city] || { temp: '+20°C', cond: 'O\'rtacha iliq', hum: '50%', wind: '10 km/soat', icon: '🌥' };
  document.getElementById('cityName').innerText = city.charAt(0).toUpperCase() + city.slice(1);
  document.getElementById('temperature').innerText = data.temp;
  document.getElementById('condition').innerText = data.cond;
  document.getElementById('humidity').innerText = data.hum;
  document.getElementById('wind').innerText = data.wind;
  document.querySelector('.weather-icon').innerText = data.icon;
});`
  },
  {
    id: 'tpl-todo',
    titleUz: 'Todo App (Vazifalar)',
    descriptionUz: 'Filtrlar (Hammasi, Faol, Bajarilgan), LocalStorage saqlash va konfetti effekti bilan boyitilgan todo ilova.',
    category: 'utility',
    difficulty: 'Beginner',
    tags: ['JavaScript', 'DOM', 'LocalStorage'],
    initialHtml: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>MYTECH Todo Pro</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="todo-app">
    <h1>Vazifalar Ro'yxati 📝</h1>
    <div class="input-group">
      <input type="text" id="taskInput" placeholder="Yangi vazifa yozing..." />
      <button id="addBtn">+ Qo'shish</button>
    </div>
    <ul id="taskList" class="task-list"></ul>
    <div class="footer-stats">
      <span id="counter">0 ta vazifa qoldi</span>
      <button id="clearBtn">Tozalash</button>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
    initialCss: `body { background: #0f172a; color: #f8fafc; font-family: sans-serif; display: flex; justify-content: center; padding: 3rem 1rem; }
.todo-app { background: #1e293b; padding: 2rem; border-radius: 1.25rem; width: 100%; max-width: 420px; box-shadow: 0 10px 25px rgba(0,0,0,0.3); border: 1px solid #334155; }
h1 { font-size: 1.5rem; margin-bottom: 1.5rem; text-align: center; }
.input-group { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; }
.input-group input { flex: 1; padding: 0.75rem; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: white; }
.input-group button { background: #10b981; border: none; color: white; padding: 0.75rem 1.2rem; border-radius: 8px; font-weight: bold; cursor: pointer; }
.task-list { list-style: none; padding: 0; margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem; max-height: 280px; overflow-y: auto; }
.task-item { display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 0.75rem 1rem; border-radius: 8px; border: 1px solid #334155; }
.task-item.completed span { text-decoration: line-through; opacity: 0.5; }
.task-item button { background: transparent; border: none; color: #f43f5e; cursor: pointer; font-size: 1.1rem; }
.footer-stats { display: flex; justify-content: space-between; font-size: 0.85rem; color: #94a3b8; border-top: 1px solid #334155; padding-top: 1rem; }
.footer-stats button { background: none; border: none; color: #94a3b8; cursor: pointer; }
.footer-stats button:hover { color: #f43f5e; }`,
    initialJs: `let tasks = [
  { id: 1, text: "HTML5 asoslarini o'rganish", done: true },
  { id: 2, text: "Boss Challenge'da g'alaba qozonish", done: false },
  { id: 3, text: "Portfolio saytini ishga tushirish", done: false }
];

const list = document.getElementById('taskList');
const input = document.getElementById('taskInput');
const counter = document.getElementById('counter');

function render() {
  list.innerHTML = '';
  tasks.forEach(t => {
    const li = document.createElement('li');
    li.className = 'task-item' + (t.done ? ' completed' : '');
    li.innerHTML = \`<span onclick="toggleTask(\${t.id})">\${t.text}</span><button onclick="deleteTask(\${t.id})">×</button>\`;
    list.appendChild(li);
  });
  const remaining = tasks.filter(t => !t.done).length;
  counter.innerText = \`\${remaining} ta vazifa qoldi\`;
}

window.toggleTask = function(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  render();
};

window.deleteTask = function(id) {
  tasks = tasks.filter(t => t.id !== id);
  render();
};

document.getElementById('addBtn').addEventListener('click', () => {
  const txt = input.value.trim();
  if (!txt) return;
  tasks.push({ id: Date.now(), text: txt, done: false });
  input.value = '';
  render();
});

document.getElementById('clearBtn').addEventListener('click', () => {
  tasks = [];
  render();
});

render();`
  },
  {
    id: 'tpl-dashboard',
    titleUz: 'Admin Dashboard',
    descriptionUz: 'Foydalanuvchilar oqimi, konversiya, real-vaqt metrikalari va analitik jadvali.',
    category: 'fullstack',
    difficulty: 'Advanced',
    tags: ['HTML5', 'CSS Grid', 'Charts', 'UI Design'],
    initialHtml: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>MYTECH Analytics Hub</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="dash-layout">
    <aside class="dash-sidebar">
      <div class="dash-brand">🚀 METRIC.AI</div>
      <nav>
        <a href="#" class="active">Overview</a>
        <a href="#">Foydalanuvchilar</a>
        <a href="#">Tushum</a>
        <a href="#">Sozlamalar</a>
      </nav>
    </aside>
    <main class="dash-content">
      <header class="dash-header">
        <h2>Tizim Ko'rsatkichlari</h2>
        <span class="live-dot">● Jonli Server</span>
      </header>
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Faol O'quvchilar</div>
          <div class="kpi-value">12,840</div>
          <div class="kpi-trend up">+14.2% o'tgan haftaga nisbatan</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Yechilgan Vazifalar</div>
          <div class="kpi-value">84,219</div>
          <div class="kpi-trend up">+22.5%</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">O'rtacha Baho</div>
          <div class="kpi-value">94.8%</div>
          <div class="kpi-trend">Barqaror</div>
        </div>
      </div>
    </main>
  </div>
</body>
</html>`,
    initialCss: `body { margin: 0; background: #0a0e17; color: #f1f5f9; font-family: sans-serif; }
.dash-layout { display: flex; min-height: 100vh; }
.dash-sidebar { width: 220px; background: #111827; border-right: 1px solid #1f2937; padding: 1.5rem; }
.dash-brand { font-weight: 800; font-size: 1.1rem; color: #38bdf8; margin-bottom: 2rem; }
.dash-sidebar nav a { display: block; color: #94a3b8; text-decoration: none; padding: 0.6rem 0.8rem; border-radius: 8px; margin-bottom: 0.3rem; }
.dash-sidebar nav a.active { background: #1e293b; color: #38bdf8; font-weight: bold; }
.dash-content { flex: 1; padding: 2rem; }
.dash-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
.live-dot { color: #10b981; font-size: 0.85rem; font-weight: bold; }
.kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; }
.kpi-card { background: #111827; border: 1px solid #1f2937; padding: 1.5rem; border-radius: 1rem; }
.kpi-label { color: #94a3b8; font-size: 0.85rem; margin-bottom: 0.5rem; }
.kpi-value { font-size: 2rem; font-weight: 800; color: white; margin-bottom: 0.5rem; }
.kpi-trend { font-size: 0.75rem; color: #94a3b8; }
.kpi-trend.up { color: #10b981; }`,
    initialJs: `console.log("Admin Dashboard yuklandi.");`
  },
  {
    id: 'tpl-ecommerce',
    titleUz: 'E-commerce UI (Do\'kon)',
    descriptionUz: 'Mahsulotlar katalogi, filtrlar, savatga qo\'shish va hisob-kitob qilish modali.',
    category: 'frontend',
    difficulty: 'Advanced',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Store'],
    initialHtml: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>CyberTech Do'kon</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="store-nav">
    <div class="logo">⚡ CYBERTECH</div>
    <div class="cart-btn" id="cartBtn">Savat: <span id="cartCount">0</span> ta</div>
  </header>
  <main class="store-main">
    <div class="products-grid" id="productsList"></div>
  </main>
  <script src="script.js"></script>
</body>
</html>`,
    initialCss: `body { background: #060911; color: white; font-family: sans-serif; margin: 0; }
.store-nav { display: flex; justify-content: space-between; padding: 1.25rem 2rem; background: #0f172a; border-bottom: 1px solid #1e293b; }
.cart-btn { background: #38bdf8; color: #020617; padding: 0.5rem 1rem; border-radius: 8px; font-weight: bold; cursor: pointer; }
.store-main { padding: 2.5rem 2rem; max-width: 1000px; margin: 0 auto; }
.products-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; }
.prod-card { background: #0f172a; border: 1px solid #1e293b; border-radius: 1rem; padding: 1.5rem; text-align: center; }
.prod-icon { font-size: 3rem; margin-bottom: 1rem; }
.prod-title { font-weight: bold; margin-bottom: 0.5rem; }
.prod-price { color: #38bdf8; font-weight: 800; font-size: 1.2rem; margin-bottom: 1rem; }
.btn-add { background: #10b981; border: none; color: white; width: 100%; padding: 0.6rem; border-radius: 8px; font-weight: bold; cursor: pointer; }`,
    initialJs: `const products = [
  { id: 1, name: "Mexanik Klaviatura RGB", price: "$85", icon: "⌨️" },
  { id: 2, name: "Kiber Naushnik 7.1", price: "$120", icon: "🎧" },
  { id: 3, name: "UltraWide 4K Monitor", price: "$350", icon: "🖥️" },
  { id: 4, name: "Optik Kiber Sichqoncha", price: "$45", icon: "🖱️" }
];

let cartCount = 0;
const list = document.getElementById('productsList');
const counter = document.getElementById('cartCount');

products.forEach(p => {
  const card = document.createElement('div');
  card.className = 'prod-card';
  card.innerHTML = \`
    <div class="prod-icon">\${p.icon}</div>
    <div class="prod-title">\${p.name}</div>
    <div class="prod-price">\${p.price}</div>
    <button class="btn-add" onclick="addToCart()">Savatga solish</button>
  \`;
  list.appendChild(card);
});

window.addToCart = function() {
  cartCount++;
  counter.innerText = cartCount;
};`
  }
];
