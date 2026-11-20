// ==========================================
// MYTECH ACADEMY — 3D PERSONAL ROOM ITEMS CATALOG
// 30+ Tech Furniture, Monitors, Lights, Posters & Gadgets
// ==========================================

import { RoomItem } from '../../types/rpg';

export const ROOM_ITEMS_CATALOG: RoomItem[] = [
  // ==========================================
  // 1. DESKS (STOLLAR)
  // ==========================================
  {
    id: 'desk_starter',
    nameUz: 'Zamonaviy Minimal Stol',
    category: 'desk',
    unlockLevel: 1,
    unlockXpRequired: 0,
    descriptionUz: 'Qulay va toza oq-kulrang ish stoli.',
    iconVisual: '🪵',
    colorOptions: ['#334155', '#475569', '#1e293b'],
    defaultPosition: [0, 0, 0]
  },
  {
    id: 'desk_cyber',
    nameUz: 'Kiber Neon Shisha Stol',
    category: 'desk',
    unlockLevel: 2,
    unlockXpRequired: 300,
    descriptionUz: 'Chekkalarida ko\'k va siyan neon chiziqlari yonib turuvchi shisha stol.',
    iconVisual: '🖥️',
    colorOptions: ['#0284c7', '#0f172a', '#7c3aed'],
    defaultPosition: [0, 0, 0]
  },
  {
    id: 'desk_executive',
    nameUz: 'Qimmatbaho Eman Stol',
    category: 'desk',
    unlockLevel: 4,
    unlockXpRequired: 1200,
    descriptionUz: 'Katta qoramtir yog\'ochdan yasalgan professional dasturchi stoli.',
    iconVisual: '🏛️',
    colorOptions: ['#3f2314', '#1f2937', '#78350f'],
    defaultPosition: [0, 0, 0]
  },

  // ==========================================
  // 2. CHAIRS (GAMING VA OFIS KRESLOLARI)
  // ==========================================
  {
    id: 'chair_ergo',
    nameUz: 'Ergonomik Setkali Kreslo',
    category: 'chair',
    unlockLevel: 1,
    unlockXpRequired: 0,
    descriptionUz: 'Uzoq vaqt kod yozganda belni toliqtirmaydigan qulay kreslo.',
    iconVisual: '💺',
    colorOptions: ['#1e293b', '#0f172a', '#334155'],
    defaultPosition: [0, 0, 0.75]
  },
  {
    id: 'chair_cyber_samurai',
    nameUz: 'Kiber Samuray Gaming Kreslosi',
    category: 'chair',
    unlockLevel: 2,
    unlockXpRequired: 400,
    descriptionUz: 'Neon yostiqchali va yelka himoyachilariga ega sport kreslosi.',
    iconVisual: '🎮',
    colorOptions: ['#ef4444', '#06b6d4', '#8b5cf6'],
    defaultPosition: [0, 0, 0.75]
  },
  {
    id: 'chair_shogun_throne',
    nameUz: 'Oliy Shogun Koder Taxti',
    category: 'chair',
    unlockLevel: 5,
    unlockXpRequired: 2000,
    descriptionUz: 'Oltin chiziqli charm qoplamali afsonaviy dasturchi taxti.',
    iconVisual: '👑',
    colorOptions: ['#ca8a04', '#450a0a', '#172554'],
    defaultPosition: [0, 0, 0.75]
  },

  // ==========================================
  // 3. MONITORS (MONITOR SETUP)
  // ==========================================
  {
    id: 'mon_single_curved',
    nameUz: '34" Curved Ultra-Wide Monitor',
    category: 'monitor',
    unlockLevel: 1,
    unlockXpRequired: 0,
    descriptionUz: 'Kod muharriri va brauzerni yonma-yon ochish uchun keng egilgan ekran.',
    iconVisual: '🖥️',
    colorOptions: ['#0ea5e9', '#10b981', '#ffffff'],
    defaultPosition: [0, 0.72, -0.2]
  },
  {
    id: 'mon_dual_pro',
    nameUz: 'Dual Pro 4K Monitorlar',
    category: 'monitor',
    unlockLevel: 3,
    unlockXpRequired: 700,
    descriptionUz: 'Biri gorizontal kod uchun, biri vertikal hujjatlar uchun 2 ta monitor.',
    iconVisual: '📺',
    colorOptions: ['#00f0ff', '#f59e0b', '#ec4899'],
    defaultPosition: [0, 0.72, -0.2]
  },
  {
    id: 'mon_matrix_triple',
    nameUz: 'Xaker Triple-Screen Stansiyasi',
    category: 'monitor',
    unlockLevel: 5,
    unlockXpRequired: 2500,
    descriptionUz: 'Yashil matritsa kodlari va server terminallari oqib turuvchi 3 ta monitor.',
    iconVisual: '🟢',
    colorOptions: ['#00ff66', '#a855f7', '#38bdf8'],
    defaultPosition: [0, 0.72, -0.2]
  },

  // ==========================================
  // 4. BOOKSHELVES & SHELVES (JAVONLAR)
  // ==========================================
  {
    id: 'shelf_books',
    nameUz: 'Dasturlash Kitoblari Javoni',
    category: 'shelf',
    unlockLevel: 1,
    unlockXpRequired: 100,
    descriptionUz: 'Clean Code, Algoritmlar va JavaScript kitoblari joylashgan yog\'och javon.',
    iconVisual: '📚',
    colorOptions: ['#78350f', '#334155', '#1e293b'],
    defaultPosition: [-1.7, 0, 0]
  },
  {
    id: 'shelf_trophies',
    nameUz: 'Yutuqlar va Kuboklar Devor Javoni',
    category: 'shelf',
    unlockLevel: 3,
    unlockXpRequired: 800,
    descriptionUz: 'Hackathon medallari va IT kuboklari suzib turuvchi shaffof javon.',
    iconVisual: '🏆',
    colorOptions: ['#0284c7', '#ca8a04', '#e2e8f0'],
    defaultPosition: [-1.7, 1.1, 0]
  },

  // ==========================================
  // 5. LIGHTING (YORUG'LIK VA NEON)
  // ==========================================
  {
    id: 'light_desk_lamp',
    nameUz: 'Minimalist Stol Chirog\'i',
    category: 'lighting',
    unlockLevel: 1,
    unlockXpRequired: 0,
    descriptionUz: 'Ko\'zni toliqtirmaydigan iliq yorug\'lik chirog\'i.',
    iconVisual: '💡',
    colorOptions: ['#fef08a', '#ffffff', '#38bdf8'],
    defaultPosition: [-0.6, 0.72, -0.2]
  },
  {
    id: 'light_neon_strip',
    nameUz: 'RGB Neon Devor Chizig\'i',
    category: 'lighting',
    unlockLevel: 2,
    unlockXpRequired: 350,
    descriptionUz: 'Xonani kiber muhitga aylantiruvchi yorqin neon quvurcha.',
    iconVisual: '🏮',
    colorOptions: ['#00f0ff', '#ff0055', '#a855f7'],
    defaultPosition: [0, 1.8, -1.45]
  },
  {
    id: 'light_floor_ambient',
    nameUz: 'Silindrsimon Pol Chirog\'i',
    category: 'lighting',
    unlockLevel: 3,
    unlockXpRequired: 600,
    descriptionUz: 'Burchakda yumshoq nur taratuvchi zamonaviy ustun lampa.',
    iconVisual: '🕯️',
    colorOptions: ['#38bdf8', '#fbbf24', '#c084fc'],
    defaultPosition: [1.7, 0, -1.2]
  },

  // ==========================================
  // 6. WALL ART & POSTERS (POSTERLAR)
  // ==========================================
  {
    id: 'art_matrix_code',
    nameUz: '"Matrix Code Rain" Posteri',
    category: 'wall_art',
    unlockLevel: 1,
    unlockXpRequired: 50,
    descriptionUz: 'Yashil binar kodlar yomg\'iri tasvirlangan retro plakat.',
    iconVisual: '🖼️',
    colorOptions: ['#00ff66', '#0284c7', '#ffffff'],
    defaultPosition: [0, 1.4, -1.48]
  },
  {
    id: 'art_shinobi_scroll',
    nameUz: 'Kiber Shinobi Svitogi',
    category: 'wall_art',
    unlockLevel: 2,
    unlockXpRequired: 250,
    descriptionUz: 'Qadimiy samuray kod qoidalari yozilgan devor svitogi.',
    iconVisual: '📜',
    colorOptions: ['#881337', '#1e1b4b', '#1c1917'],
    defaultPosition: [-1.0, 1.4, -1.48]
  },
  {
    id: 'art_synthwave_sun',
    nameUz: 'Retro Synthwave Neon Quyosh',
    category: 'wall_art',
    unlockLevel: 4,
    unlockXpRequired: 1000,
    descriptionUz: '80-yillar kiber elektronika uslubidagi neon quyosh va palma tasviri.',
    iconVisual: '🌅',
    colorOptions: ['#ff007f', '#00f0ff', '#f59e0b'],
    defaultPosition: [1.0, 1.4, -1.48]
  },

  // ==========================================
  // 7. PLANTS (O'SIMLIKLAR)
  // ==========================================
  {
    id: 'plant_bonsai',
    nameUz: 'Kiber Bonsai Daraxti',
    category: 'plant',
    unlockLevel: 1,
    unlockXpRequired: 80,
    descriptionUz: 'Stol ustida turuvchi kichik tinchlantiruvchi yapon yaproqli daraxt.',
    iconVisual: '🪴',
    colorOptions: ['#15803d', '#22c55e', '#166534'],
    defaultPosition: [0.65, 0.72, -0.15]
  },
  {
    id: 'plant_floor_palm',
    nameUz: 'Katta Tropik Palma',
    category: 'plant',
    unlockLevel: 2,
    unlockXpRequired: 300,
    descriptionUz: 'Xonaga tabiat nafasi va toza havo bag\'ishlovchi pol gultuvagi.',
    iconVisual: '🌴',
    colorOptions: ['#16a34a', '#15803d'],
    defaultPosition: [-1.6, 0, 1.1]
  },

  // ==========================================
  // 8. GADGETS (TEXNOLOGIK QURILMALAR)
  // ==========================================
  {
    id: 'gadget_coffee_mug',
    nameUz: '"Code & Coffee" Issiq Krujkasi',
    category: 'gadget',
    unlockLevel: 1,
    unlockXpRequired: 0,
    descriptionUz: 'Dasturchining eng yaxshi do\'sti bo\'lgan issiq qahva idishi.',
    iconVisual: '☕',
    colorOptions: ['#ffffff', '#0284c7', '#e11d48'],
    defaultPosition: [0.38, 0.72, 0.15]
  },
  {
    id: 'gadget_mech_keyboard',
    nameUz: 'RGB Mexanik Klaviatura',
    category: 'gadget',
    unlockLevel: 1,
    unlockXpRequired: 100,
    descriptionUz: 'Yoqimli bosiluvchi ko\'k switchli RGB neon klaviatura.',
    iconVisual: '⌨️',
    colorOptions: ['#00f0ff', '#ff0055', '#a855f7'],
    defaultPosition: [0, 0.72, 0.18]
  },
  {
    id: 'gadget_holo_projector',
    nameUz: 'Golografik AI Proyektori',
    category: 'gadget',
    unlockLevel: 4,
    unlockXpRequired: 1500,
    descriptionUz: 'Havoda aylanuvchi gologramma kod va sayyoralar loyihasi.',
    iconVisual: '🌀',
    colorOptions: ['#00f0ff', '#a855f7', '#10b981'],
    defaultPosition: [0.65, 0.72, 0.15]
  },

  // ==========================================
  // 9. RUG (GILAMCHA)
  // ==========================================
  {
    id: 'rug_cyber_hex',
    nameUz: 'Kiber Geksagon Gilamcha',
    category: 'rug',
    unlockLevel: 2,
    unlockXpRequired: 250,
    descriptionUz: 'Pol ustida joylashgan yorug\'lik aks etuvchi geometrik gilamcha.',
    iconVisual: '💠',
    colorOptions: ['#1e293b', '#0369a1', '#581c87'],
    defaultPosition: [0, 0.01, 0.5]
  }
];

export const DEFAULT_USER_ROOM_CONFIG = {
  theme: 'cyberpunk' as const,
  wallColor: '#0b1120',
  floorColor: '#030712',
  ambientLightColor: '#00f0ff',
  placedItems: {
    desk_starter: { itemId: 'desk_starter', position: [0, 0, 0] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], color: '#334155', active: true },
    chair_ergo: { itemId: 'chair_ergo', position: [0, 0, 0.75] as [number, number, number], rotation: [0, Math.PI, 0] as [number, number, number], color: '#1e293b', active: true },
    mon_single_curved: { itemId: 'mon_single_curved', position: [0, 0.72, -0.2] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], color: '#0ea5e9', active: true },
    light_desk_lamp: { itemId: 'light_desk_lamp', position: [-0.6, 0.72, -0.2] as [number, number, number], rotation: [0, 0.4, 0] as [number, number, number], color: '#fef08a', active: true },
    gadget_coffee_mug: { itemId: 'gadget_coffee_mug', position: [0.38, 0.72, 0.15] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], color: '#ffffff', active: true },
    art_matrix_code: { itemId: 'art_matrix_code', position: [0, 1.4, -1.48] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], color: '#00ff66', active: true },
    plant_bonsai: { itemId: 'plant_bonsai', position: [0.65, 0.72, -0.15] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], color: '#15803d', active: true }
  }
};
