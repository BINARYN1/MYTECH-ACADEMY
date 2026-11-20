// ============================================================================
// MYTECH ACADEMY — AUTHENTICATION MODAL (LOGIN, REGISTER, FORGOT PASSWORD)
// Secure Supabase Authentication UI with Dark/Light Support
// ============================================================================

import React, { useState } from 'react';
import { 
  X, 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  Shield,
  Loader2,
  Compass
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'login' | 'signup' | 'forgot';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'login'
}) => {
  const { signIn, signUp, resetPassword, authError, clearAuthError } = useAuth();

  const [activeTab, setActiveTab] = useState<'login' | 'signup' | 'forgot'>(defaultTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [learningPath, setLearningPath] = useState('frontend');
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleTabChange = (tab: 'login' | 'signup' | 'forgot') => {
    setActiveTab(tab);
    clearAuthError();
    setSuccessMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    clearAuthError();
    setSuccessMessage(null);

    try {
      if (activeTab === 'login') {
        const res = await signIn(email, password);
        if (res.success) {
          onClose();
        }
      } else if (activeTab === 'signup') {
        if (!username.trim()) {
          setIsLoading(false);
          return;
        }
        const res = await signUp(email, password, username, learningPath);
        if (res.success) {
          setSuccessMessage('Ro\'yxatdan o\'tish muvaffaqiyatli! Agar tasdiqlash xati yuborilgan bo\'lsa, emailingizni tekshiring.');
          setTimeout(() => {
            onClose();
          }, 2000);
        }
      } else if (activeTab === 'forgot') {
        const res = await resetPassword(email);
        if (res.success) {
          setSuccessMessage('Parolni tiklash havolasi emailingizga yuborildi. Pochtangizni tekshiring.');
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-card border border-border rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary border border-primary/20 mb-3 shadow-inner">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black tracking-tight text-foreground">
            {activeTab === 'login' && 'MYTECH ACADEMY ga kirish'}
            {activeTab === 'signup' && 'Yangi talaba akkounti'}
            {activeTab === 'forgot' && 'Parolni tiklash'}
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            {activeTab === 'login' && 'O\'z hisobingizga kiring va progressni saqlang'}
            {activeTab === 'signup' && 'Dasturlash, 3D AI va RPG olamiga bepul qo\'shiling'}
            {activeTab === 'forgot' && 'Emailingizni kiriting, tiklash xatini jo\'natamiz'}
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex rounded-xl bg-muted p-1 mb-6 text-xs font-semibold">
          <button
            type="button"
            onClick={() => handleTabChange('login')}
            className={`flex-1 py-2 rounded-lg transition ${
              activeTab === 'login'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Kirish
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('signup')}
            className={`flex-1 py-2 rounded-lg transition ${
              activeTab === 'signup'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Ro'yxatdan o'tish
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('forgot')}
            className={`flex-1 py-2 rounded-lg transition ${
              activeTab === 'forgot'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Tiklash
          </button>
        </div>

        {/* Error notification */}
        {authError && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{authError}</span>
          </div>
        )}

        {/* Success notification */}
        {successMessage && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Username (Only for Sign Up) */}
          {activeTab === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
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
          )}

          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-foreground mb-1">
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

          {/* Password (for Login and Signup) */}
          {activeTab !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-foreground">
                  Parol
                </label>
                {activeTab === 'login' && (
                  <button
                    type="button"
                    onClick={() => handleTabChange('forgot')}
                    className="text-[11px] text-primary hover:underline"
                  >
                    Parolni unutdingizmi?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Kamida 6 ta belgi"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                />
              </div>
            </div>
          )}

          {/* Learning path selection (Sign up only) */}
          {activeTab === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                Boshlang'ich yo'nalishingiz
              </label>
              <div className="relative">
                <Compass className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  value={learningPath}
                  onChange={(e) => setLearningPath(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition appearance-none"
                >
                  <option value="frontend">Frontend Dasturlash (HTML/CSS/JS/React)</option>
                  <option value="backend">Backend Dasturlash (Node.js/Python/Go)</option>
                  <option value="ai">Sun'iy Intellekt & Data Science</option>
                  <option value="cybersecurity">Kiberxavfsizlik & Tarmoqlar</option>
                  <option value="robotics">Robototexnika & IoT</option>
                </select>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 px-4 rounded-xl bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition shadow-md disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Tekshirilmoqda...</span>
              </>
            ) : (
              <>
                <span>
                  {activeTab === 'login' && 'Kirish'}
                  {activeTab === 'signup' && 'Ro\'yxatdan o\'tish'}
                  {activeTab === 'forgot' && 'Tiklash xatini jo\'natish'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="mt-6 pt-4 border-t border-border text-center text-[11px] text-muted-foreground">
          {activeTab === 'login' ? (
            <p>
              Akkauntingiz yo'qmi?{' '}
              <button
                type="button"
                onClick={() => handleTabChange('signup')}
                className="text-primary font-semibold hover:underline"
              >
                Bepul ro'yxatdan o'ting
              </button>
            </p>
          ) : (
            <p>
              Akkauntingiz bormi?{' '}
              <button
                type="button"
                onClick={() => handleTabChange('login')}
                className="text-primary font-semibold hover:underline"
              >
                Kirish sahifasi
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
