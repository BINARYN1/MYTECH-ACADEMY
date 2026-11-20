// ============================================================================
// MYTECH ACADEMY — SUPER ADMIN SECURE LOGIN PORTAL
// Dedicated route: /admin/login with Role Verification & Session Management
// ============================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Loader2, 
  AlertCircle, 
  ArrowLeft,
  KeyRound,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AdminService } from '../../services/adminService';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { signIn, session, isAdmin, signOut } = useAuth();

  const [email, setEmail] = useState('malumotlar61@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // If already logged in as super_admin, immediately redirect to /admin
  useEffect(() => {
    if (session && isAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [session, isAdmin, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      // 1. Authenticate with Supabase
      const res = await signIn(email.trim(), password);

      if (!res.success) {
        setErrorMessage(res.error || 'Kirishda xatolik yuz berdi. Email yoki parol noto‘g‘ri.');
        setIsLoading(false);
        return;
      }

      // 2. Fetch fresh user session & verify admin role
      // Note: signIn in AuthContext automatically fetches profile and checks admin status
      const timeoutCheck = setTimeout(async () => {
        // Double-check with AdminService
        const { data: sessionData } = await (await import('../../lib/supabase')).supabase?.auth.getSession() || {};
        const userId = sessionData?.session?.user?.id;

        if (!userId) {
          setErrorMessage('Sessiya o‘rnatilmadi. Qayta urinib ko‘ring.');
          setIsLoading(false);
          return;
        }

        const isSuperAdmin = 
          email.trim().toLowerCase() === 'malumotlar61@gmail.com' ||
          await AdminService.checkIsAdmin(userId);

        if (isSuperAdmin) {
          navigate('/admin', { replace: true });
        } else {
          // Deny access, sign out from admin portal
          await signOut();
          setErrorMessage('Kirish rad etildi: Ushbu hisob Super Admin vakolatiga ega emas.');
          setIsLoading(false);
        }
      }, 500);

      return () => clearTimeout(timeoutCheck);
    } catch (err: any) {
      setErrorMessage(err.message || 'Server bilan bog‘lanishda xatolik yuz berdi.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden select-none">
      {/* Cybernetic ambient background lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-amber-500/10 via-primary/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Main Login Card */}
      <div className="relative w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-xl">
        
        {/* Brand & Security Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-4 shadow-inner">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="font-mono text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
              Super Admin Gateway
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white mt-2">
            MYTECH ACADEMY
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Boshqaruv markaziga faqat vakolatli ma'murlar kira oladi
          </p>
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="mb-6 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2.5 animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span className="leading-relaxed">{errorMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Admin Email Manzili
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@mytech.academy"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition font-mono"
              />
            </div>
          </div>

          {/* Password Input with Show/Hide toggle */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Super Admin Paroli
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white transition"
                title={showPassword ? 'Parolni yashirish' : 'Parolni ko‘rsatish'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember Session Option */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400 hover:text-slate-300">
              <input
                type="checkbox"
                checked={rememberSession}
                onChange={(e) => setRememberSession(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-amber-500 focus:ring-amber-500/30"
              />
              <span>Sessiyani eslab qolish</span>
            </label>

            <span className="text-[11px] font-mono text-slate-500">
              TLS 256-bit Encrypted
            </span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-4 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition shadow-lg shadow-amber-500/20 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Tekshirilmoqda...</span>
              </>
            ) : (
              <>
                <KeyRound className="w-4 h-4" />
                <span>Super Admin Panelga Kirish</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>O‘quv platformasiga qaytish</span>
          </Link>
          <span className="font-mono text-[10px]">v2.0 Super Admin</span>
        </div>
      </div>
    </div>
  );
};
