// ============================================================================
// MYTECH ACADEMY — OFFICIAL AI SHOWCASE DATA & SPECIFICATIONS
// Verified technical specs, provider identities, capabilities & benchmarks
// ============================================================================

export interface AIShowcaseModel {
  id: string;
  code: string;
  name: string;
  version: string;
  tier_level: 'Basic' | 'Standard' | 'Advanced' | 'Expert' | 'Premium';
  provider: 'Google' | 'Anthropic' | 'OpenAI' | 'DeepSeek';
  model_identifier: string;
  tagline: string;
  description: string;
  accentColor: string;
  glowColor: string;
  gradientBg: string;
  logoType: 'gemini' | 'claude' | 'openai' | 'deepseek';
  status: 'active' | 'testing' | 'disabled' | 'not_configured';
  contextWindow: string;
  maxOutputTokens: number;
  avgLatencyMs: number;
  freeLimitPerDay: number;
  pricingCategory: string;
  supportedLanguages: string[];
  capabilities: {
    codeGeneration: boolean;
    debugging: boolean;
    multimodalVision: boolean;
    voiceSpeech: boolean;
    functionCalling: boolean;
    reasoning: boolean;
  };
  tasks: string[];
  samplePrompt: string;
  sampleResponse: string;
}

export const AI_SHOWCASE_MODELS: AIShowcaseModel[] = [
  {
    id: 'ai-basic-gemini-flash-8b',
    code: 'ai_basic',
    name: 'AI Basic',
    version: 'Gemini 1.5 Flash-8B',
    tier_level: 'Basic',
    provider: 'Google',
    model_identifier: 'gemini-1.5-flash-8b',
    tagline: 'Tezkor, yengil va boshlang‘ich ta’lim uchun optimallashtirilgan',
    description: 'HTML, CSS va sodda sintaksis bo‘yicha o‘quvchilar savollariga soniyaning bir qismida javob beruvchi tejamkor model.',
    accentColor: '#38bdf8', // Sky
    glowColor: 'rgba(56, 189, 248, 0.4)',
    gradientBg: 'from-sky-500/10 via-cyan-500/5 to-transparent',
    logoType: 'gemini',
    status: 'active',
    contextWindow: '1 000 000 tokens',
    maxOutputTokens: 1024,
    avgLatencyMs: 240,
    freeLimitPerDay: 30,
    pricingCategory: 'Bepul Starter (Kunlik 30 ta)',
    supportedLanguages: ['O‘zbek tili', 'English', 'Русский', 'HTML/CSS', 'JavaScript'],
    capabilities: {
      codeGeneration: true,
      debugging: true,
      multimodalVision: true,
      voiceSpeech: false,
      functionCalling: false,
      reasoning: false
    },
    tasks: [
      'HTML/CSS sintaksisini tushuntirish',
      'Tezkor savol-javoblar (Q&A)',
      'Boshlang‘ich konsol xatolarini tahlil qilish',
      'Kod snippetlarini formatlash'
    ],
    samplePrompt: 'HTMLda <h1> va <p> teglari farqi nima?',
    sampleResponse: `\`<h1>\` tegi sahifaning asosiy birinchi darajali sarlavhasini belgilaydi va qidiruv tizimlari (SEO) uchun eng muhim hisoblanadi. 

\`<p>\` (paragraph) esa oddiy matnli xatboshilar uchun xizmat qiladi. Bitta sahifada odatda faqat bitta \`<h1>\`, lekin bir nechta \`<p>\` teglari bo‘ladi.`
  },
  {
    id: 'ai-standard-gemini-flash',
    code: 'ai_standard',
    name: 'AI Standard',
    version: 'Gemini 1.5 Flash',
    tier_level: 'Standard',
    provider: 'Google',
    model_identifier: 'gemini-1.5-flash',
    tagline: '3D AI Hamroh va jonli ovozli suhbatning asosiy dvigateli',
    description: 'MYTECH 3D Companion va jonli nutq (STT/TTS) integratsiyasi bilan ishlaydigan tezkor va serqirra multimodal intellekt.',
    accentColor: '#3b82f6', // Blue
    glowColor: 'rgba(59, 130, 246, 0.4)',
    gradientBg: 'from-blue-500/10 via-indigo-500/5 to-transparent',
    logoType: 'gemini',
    status: 'active',
    contextWindow: '1 000 000 tokens',
    maxOutputTokens: 2048,
    avgLatencyMs: 380,
    freeLimitPerDay: 60,
    pricingCategory: 'Standard Ta’lim Rejimi (Kunlik 60 ta)',
    supportedLanguages: ['O‘zbek tili', 'English', 'Русский', 'JavaScript', 'TypeScript', 'Python'],
    capabilities: {
      codeGeneration: true,
      debugging: true,
      multimodalVision: true,
      voiceSpeech: true,
      functionCalling: true,
      reasoning: true
    },
    tasks: [
      '3D Hamroh ovozli muloqoti',
      'Interaktiv kod tahlili va tuzatish',
      'Algoritmlar bo‘yicha bosqichma-bosqich yo‘riqnoma',
      'Amaliy mashqlar natijasini baholash'
    ],
    samplePrompt: 'JavaScript-da Array.filter() qanday ishlaydi? Misol keltir.',
    sampleResponse: `\`filter()\` metodi massivdagi har bir elementni tekshirib, shartga mos kelgan elementlardan iborat yangi massiv qaytaradi.

\`\`\`javascript
const sonlar = [12, 5, 8, 130, 44];
const kattalar = sonlar.filter(son => son > 10);
console.log(kattalar); // [12, 130, 44]
\`\`\`
U asl massivni o‘zgartirmaydi (immutable).`
  },
  {
    id: 'ai-advanced-gemini-pro',
    code: 'ai_advanced',
    name: 'AI Advanced',
    version: 'Gemini 1.5 Pro',
    tier_level: 'Advanced',
    provider: 'Google',
    model_identifier: 'gemini-1.5-pro',
    tagline: 'Murakkab tizimlar, arxitektura va 2M token kontekst tahlili',
    description: 'Katta kod bazalarini (Fullstack repos) to‘liq tushunadigan, 2 million tokenli ulkan kontekst oynasiga ega professional tahlilchi.',
    accentColor: '#a855f7', // Purple
    glowColor: 'rgba(168, 85, 247, 0.4)',
    gradientBg: 'from-purple-500/10 via-violet-500/5 to-transparent',
    logoType: 'gemini',
    status: 'active',
    contextWindow: '2 000 000 tokens',
    maxOutputTokens: 8192,
    avgLatencyMs: 780,
    freeLimitPerDay: 100,
    pricingCategory: 'Pro Muhandislik Kvotasi (Kunlik 100 ta)',
    supportedLanguages: ['O‘zbek tili', 'English', 'Русский', 'Python', 'Go', 'React', 'Node.js', 'SQL'],
    capabilities: {
      codeGeneration: true,
      debugging: true,
      multimodalVision: true,
      voiceSpeech: true,
      functionCalling: true,
      reasoning: true
    },
    tasks: [
      'Murakkab backend arxitekturasi dizayni',
      'Ma’lumotlar bazasi normalizatsiyasi va RLS qoidalari',
      'Xavfsizlik va Memory Leak auditlari',
      'Butun loyiha kodini refaktoring qilish'
    ],
    samplePrompt: 'Supabase-da RLS siyosatlarini recursion bo‘lmasdan tekshirishning eng xavfsiz yo‘li qanday?',
    sampleResponse: `RLS siyosatlarida cheksiz rekursiyani (infinite recursion) oldini olish uchun \`SECURITY DEFINER\` rejimida ishlovchi alohida yordamchi funksiya yaratiladi:

\`\`\`sql
CREATE OR REPLACE FUNCTION public.is_admin(check_user_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.user_roles 
        WHERE user_id = check_user_id AND role = 'admin'
    );
$$;
\`\`\`
Bu funksiya to‘g‘ridan-to‘g‘ri jadvalga qayta-qayta RLS chaqiruvini bajarmasdan, keshlangan huquqni xavfsiz qaytaradi.`
  },
  {
    id: 'ai-expert-claude-sonnet',
    code: 'ai_expert',
    name: 'AI Expert',
    version: 'Claude 3.5 Sonnet',
    tier_level: 'Expert',
    provider: 'Anthropic',
    model_identifier: 'claude-3-5-sonnet-20241022',
    tagline: 'Dunyo miqyosidagi yetakchi kod yozish va tahlil etalonlari',
    description: 'HumanEval va SWE-bench testlarida eng yuqori natija ko‘rsatgan, chuqur tahliliy fikrlash qobiliyatiga ega yetakchi dasturchi intellekt.',
    accentColor: '#f97316', // Orange / Terracotta
    glowColor: 'rgba(249, 115, 22, 0.4)',
    gradientBg: 'from-orange-500/10 via-amber-500/5 to-transparent',
    logoType: 'claude',
    status: 'testing',
    contextWindow: '200 000 tokens',
    maxOutputTokens: 8192,
    avgLatencyMs: 620,
    freeLimitPerDay: 150,
    pricingCategory: 'Ekspert API (Test Rejimida)',
    supportedLanguages: ['O‘zbek tili', 'English', 'Русский', 'Barcha dasturlash tillari'],
    capabilities: {
      codeGeneration: true,
      debugging: true,
      multimodalVision: true,
      voiceSpeech: false,
      functionCalling: true,
      reasoning: true
    },
    tasks: [
      'Murakkab algoritmik muammolarni yechish',
      'Katta ko‘lamli tizimlar integratsiyasi',
      'Chuqur mantiqiy xatolarni aniqlash',
      'Kiberxavfsizlik zaifliklarini skanerlash'
    ],
    samplePrompt: 'React 18 da useTransition va useDeferredValue qachon ishlatilishi kerak?',
    sampleResponse: `Ikkala hook ham UI ning qotib qolishini oldini oladi, lekin ularning qo‘llanish joyi farqlanadi:

1. **useTransition**: Siz boshqaradigan holat yangilanishlarida (state update) ishlatiladi (masalan \`startTransition(() => setSearch(val))\`).
2. **useDeferredValue**: Siz boshqarmaydigan, prop orqali kelayotgan qiymatlarni kechiktirishda ishlatiladi.

Bu orqali og‘ir renderlar fon jarayoniga o‘tib, kiritish maydoni 60 FPS silliqligini saqlaydi.`
  },
  {
    id: 'ai-premium-gpt4o',
    code: 'ai_premium',
    name: 'AI Premium',
    version: 'GPT-4o (Omni Engine)',
    tier_level: 'Premium',
    provider: 'OpenAI',
    model_identifier: 'gpt-4o',
    tagline: 'Multimodal ovoz, ko‘rish va avtonom AI murabbiylik tizimi',
    description: 'Haqiqiy vaqt rejimida audio, tasvir va matnni birlashtiruvchi, to‘liq avtonom yo‘l-yo‘riq beruvchi eng qudratli tizim.',
    accentColor: '#10b981', // Emerald
    glowColor: 'rgba(16, 185, 129, 0.4)',
    gradientBg: 'from-emerald-500/10 via-teal-500/5 to-transparent',
    logoType: 'openai',
    status: 'testing',
    contextWindow: '128 000 tokens',
    maxOutputTokens: 4096,
    avgLatencyMs: 450,
    freeLimitPerDay: 250,
    pricingCategory: 'Yuqori Daraja (Eksperimental Sandbox)',
    supportedLanguages: ['O‘zbek tili', 'English', 'Русский', 'Global 50+ tillar'],
    capabilities: {
      codeGeneration: true,
      debugging: true,
      multimodalVision: true,
      voiceSpeech: true,
      functionCalling: true,
      reasoning: true
    },
    tasks: [
      'To‘liq avtonom Shaxsiy Murabbiy (AI Coach)',
      'Ekrandagi 3D va Canvas chizmalarini tushunish',
      'Haqiqiy vaqt audio muloqoti',
      'Repozitoriy generatsiyasi va Git sinxronizatsiya'
    ],
    samplePrompt: 'Web Workers va SharedArrayBuffer qanday qilib Three.js da hisoblashlarni tezlashtiradi?',
    sampleResponse: `Asosiy JavaScript thread faqat 60 FPS WebGL renderlash bilan band bo‘lishi uchun, og‘ir fizik simulyatsiyalar (masalan, to‘qnashuvlar yoki zarrachalar dinamikasi) **Web Worker** ga chiqariladi.

\`SharedArrayBuffer\` orqali ma’lumotlarni sekin JSON serialized xabar sifatida emas, nol nusxalash (zero-copy) xotirada to‘g‘ridan-to‘g‘ri almashish mumkin.`
  }
];
