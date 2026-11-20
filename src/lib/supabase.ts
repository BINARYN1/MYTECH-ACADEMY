import { createClient } from '@supabase/supabase-js';

// Supabase konfiguratsiyasi
// Agar foydalanuvchi o'z Supabase URL va Anon Key ini .env ga kiritmagan bo'lsa,
// tizim avtomatik tarzda to'liq offline / mahalliy (LocalStorage) rejimida ishlaydi.
// Hech qanday soxta "server ulangan" ko'rsatilmaydi!

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl.startsWith('https://') &&
  !supabaseUrl.includes('your-project')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export const getBackendStatus = () => {
  if (isSupabaseConfigured) {
    return {
      connected: true,
      mode: 'cloud' as const,
      message: 'Supabase bulutli ma’lumotlar bazasi ulangan (Realtime sinxronizatsiya faol)',
    };
  }
  return {
    connected: false,
    mode: 'local' as const,
    message: 'Mahalliy rejim (Offline LocalStorage). Ma’lumotlar brauzeringizda xavfsiz saqlanmoqda.',
  };
};
