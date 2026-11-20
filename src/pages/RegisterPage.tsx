// ============================================================================
// MYTECH ACADEMY — DEDICATED STUDENT REGISTRATION PAGE (/register & /signup)
// Fullscreen, Responsive, Modern Sign Up Portal with Supabase Auth
// ============================================================================

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  Compass,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
  GraduationCap,
  ShieldCheck,
  Bot
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { signUp, session, authError, clearAuthError } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [learningPath, setLearningPath] = useState('frontend');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // If already logged in, redirect to courses
  React.useEffect(() => {
    if (session) {
      navigate('/courses', { replace: true });
    }
  }, [session, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    clearAuthError();
    setSuccessMessage(null);

    // Validations
    if (!username.trim()) {
      setLocalError('Iltimos, foydalanuvchi nomini kiriting.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Parol kamida 6 ta belgidan iborat bo‘lishi kerak.');
      return;
    }
    if (password !== confirmPassword) {
      setLocalError('Kiritilgan parollar bir-biriga mos kelmadi.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await signUp(email.trim(), password, username.trim(), learningPath);
      if (res.success) {
        setSuccessMessage('Tabriklaymiz! Siz muvaffaqiyatli ro‘yxatdan o‘tdingiz. Tizimga yo‘naltirilmoqdasiz...');
        setTimeout(() => {
          navigate('/courses', { replace: true });
        }, 1500);
      } else {
        setLocalError(res.error || 'Ro‘yxatdan o‘tishda xatolik yuz berdi.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const currentError = localError || authError;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-center items-center p-4 relative overflow-hidden select-none">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-lg bg-card border border-border rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-xl">
        
        {/* Top Brand Logo */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-black text-lg shadow-md">
              M
            </div>
            <span className="font-extrabold text-lg tracking-tight text-foreground">
              MYTECH <span className="text-primary">ACADEMY</span>
            </span>
          </Link>
          <h1 className="text-2xl font-black tracking-tight text-foreground">
            Yangi Talaba Akkaunti
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Dasturlash, 3D AI Hamroh va RPG laboratoriyasiga bepul a'zo bo'ling
          </p>
        </div>

        {/* Error notification */}
        {currentError && (
          <div className="mb-5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{currentError}</span>
          </div>
        )}

        {/* Success notification */}
        {successMessage && (
          <div className="mb-5 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Sign Up Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Username */}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Foydalanuvchi nomi (Username)
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="masalan: jasur_dev"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Elektron pochta (Email)
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="talaba@domain.uz"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
              />
            </div>
          </div>

          {/* Learning Path */}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Boshlang'ich yo'nalishingiz
            </label>
            <div className="relative">
              <Compass className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                value={learningPath}
                onChange={(e) => setLearningPath(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition appearance-none"
              >
                <option value="frontend">Frontend Dasturlash (HTML / CSS / JavaScript / React)</option>
                <option value="backend">Backend Dasturlash (Node.js / Python / SQL)</option>
                <option value="ai">Sun'iy Intellekt & Data Science (Gemini / Python / ML)</option>
                <option value="cybersecurity">Kiberxavfsizlik & Tarmoqlar</option>
                <option value="robotics">Robototexnika & IoT</option>
              </select>
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Parol (kamida 6 ta belgi)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Parolni tasdiqlang
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Parolni qayta kiriting"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-4 py-3 px-4 rounded-xl bg-primary text-primary-foreground font-black text-xs flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition shadow-lg shadow-primary/20 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Akkaunt yaratilmoqda...</span>
              </>
            ) : (
              <>
                <span>Ro'yxatdan O'tish</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer switch to login */}
        <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <span>Akkauntingiz bormi?</span>
          <Link
            to="/login"
            className="text-primary font-bold hover:underline"
          >
            Tizimga kirish
          </Link>
        </div>

        <div className="mt-4 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Bosh sahifaga qaytish</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
