// ============================================================================
// MYTECH ACADEMY — SUPABASE AUTHENTICATION & SESSION CONTEXT
// Secure Sign Up, Login, Forgot Password, RBAC & Profile Management
// ============================================================================

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured, getBackendStatus } from '../lib/supabase';
import { DbUserProfile, UserPlatformRole } from '../types/admin';
import { AdminService } from '../services/adminService';
import { ActivityLoggerService } from '../services/activityLoggerService';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserPlatformRole;
  avatar?: string;
  isGuest: boolean;
  level: number;
  totalXp: number;
  learningPath: string;
  companionLevel: number;
  selectedAiModel: string;
  accountStatus: 'active' | 'suspended' | 'banned';
  createdAt?: string;
  lastActive?: string;
}

interface AuthContextType {
  user: UserProfile;
  dbProfile: DbUserProfile | null;
  session: Session | null;
  supabaseUser: User | null;
  isAdmin: boolean;
  isLoading: boolean;
  authError: string | null;
  backendStatus: {
    connected: boolean;
    mode: 'cloud' | 'local';
    message: string;
  };
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (email: string, password: string, username: string, learningPath?: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  refreshProfile: () => Promise<void>;
  loginAsGuest: () => void;
  updateProfileName: (name: string) => Promise<void>;
  clearAuthError: () => void;
}

const defaultGuestUser: UserProfile = {
  id: 'student-guest-01',
  name: 'Texnologiya Muhandisi',
  email: 'talaba@mytech.academy',
  role: 'student',
  avatar: '🚀',
  isGuest: true,
  level: 1,
  totalXp: 0,
  learningPath: 'frontend',
  companionLevel: 1,
  selectedAiModel: 'AI Basic',
  accountStatus: 'active'
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [supabaseUser, setSupabaseUser] = useState<User | null>(null);
  const [dbProfile, setDbProfile] = useState<DbUserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Synced high-level user state for UI components
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('mytech_user');
      return saved ? JSON.parse(saved) : defaultGuestUser;
    } catch {
      return defaultGuestUser;
    }
  });

  const backendStatus = getBackendStatus();

  // Load user profile from Supabase profiles table
  const fetchProfile = useCallback(async (userId: string, authEmail?: string) => {
    if (!isSupabaseConfigured || !supabase) return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error && error.code === 'PGRST116') {
        // Profile does not exist yet; try creating it
        const fallbackUsername = (authEmail ? authEmail.split('@')[0] : 'talaba') + '_' + userId.slice(0, 4);
        const newProfile = {
          id: userId,
          username: fallbackUsername,
          email: authEmail || 'user@mytech.academy',
          user_level: 1,
          total_xp: 0,
          current_learning_path: 'frontend',
          companion_level: 1,
          selected_ai_model: 'AI Basic',
          account_status: 'active',
          role: 'student'
        };

        const { data: inserted } = await supabase.from('profiles').insert([newProfile]).select().single();
        if (inserted) {
          setDbProfile(inserted as DbUserProfile);
          setUser({
            id: inserted.id,
            name: inserted.username,
            email: inserted.email,
            role: inserted.role,
            avatar: inserted.avatar_url || '🚀',
            isGuest: false,
            level: inserted.user_level,
            totalXp: inserted.total_xp,
            learningPath: inserted.current_learning_path,
            companionLevel: inserted.companion_level,
            selectedAiModel: inserted.selected_ai_model,
            accountStatus: inserted.account_status,
            createdAt: inserted.created_at,
            lastActive: inserted.last_active_at
          });
        }
      } else if (data) {
        setDbProfile(data as DbUserProfile);
        setUser({
          id: data.id,
          name: data.username,
          email: data.email,
          role: data.role,
          avatar: data.avatar_url || '🚀',
          isGuest: false,
          level: data.user_level,
          totalXp: data.total_xp,
          learningPath: data.current_learning_path,
          companionLevel: data.companion_level,
          selectedAiModel: data.selected_ai_model,
          accountStatus: data.account_status,
          createdAt: data.created_at,
          lastActive: data.last_active_at
        });

        // Update last_active timestamp
        await supabase.from('profiles').update({
          last_active_at: new Date().toISOString()
        }).eq('id', userId);
      }

      // Check admin status strictly through AdminService & database roles
      const adminFlag = await AdminService.checkIsAdmin(userId);
      setIsAdmin(adminFlag);
    } catch (err: any) {
      console.warn('Profile fetch warning (schema might need init):', err);
    }
  }, []);

  // Initialize auth listener
  useEffect(() => {
    let mounted = true;

    if (!isSupabaseConfigured || !supabase) {
      setIsLoading(false);
      return;
    }

    // 1. Get initial session securely and await profile before completing loading
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!mounted) return;
      setSession(session);
      setSupabaseUser(session?.user ?? null);
      if (session?.user) {
        await fetchProfile(session.user.id, session.user.email);
      }
      if (mounted) setIsLoading(false);
    }).catch(err => {
      if (mounted) {
        console.warn('Initial session error:', err);
        setIsLoading(false);
      }
    });

    // 2. Subscribe to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      if (!mounted) return;
      setSession(newSession);
      setSupabaseUser(newSession?.user ?? null);

      if (newSession?.user) {
        await fetchProfile(newSession.user.id, newSession.user.email);
      } else {
        setDbProfile(null);
        setIsAdmin(false);
        setUser(defaultGuestUser);
      }
      setIsLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [fetchProfile]);

  // Persist user cache in localStorage
  useEffect(() => {
    localStorage.setItem('mytech_user', JSON.stringify(user));
  }, [user]);

  // Sign In with email & password
  const signIn = async (email: string, password: string) => {
    setAuthError(null);
    if (!isSupabaseConfigured || !supabase) {
      return { success: false, error: 'Supabase buluti ulanmagan. Iltimos .env faylini tekshiring.' };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });

      if (error) {
        setAuthError(error.message);
        return { success: false, error: error.message };
      }

      if (data.user) {
        await fetchProfile(data.user.id, data.user.email);
        await ActivityLoggerService.logActivity({
          userId: data.user.id,
          activityType: 'login',
          title: 'Tizimga muvaffaqiyatli kirdi',
          details: { email: data.user.email }
        });
      }

      return { success: true };
    } catch (err: any) {
      setAuthError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Sign Up with email, password, username, path
  const signUp = async (
    email: string, 
    password: string, 
    username: string, 
    learningPath = 'frontend'
  ) => {
    setAuthError(null);
    if (!isSupabaseConfigured || !supabase) {
      return { success: false, error: 'Supabase buluti ulanmagan.' };
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            username: username.trim(),
            learning_path: learningPath
          }
        }
      });

      if (error) {
        setAuthError(error.message);
        return { success: false, error: error.message };
      }

      if (data.user) {
        // Create initial profile row directly as fallback if trigger didn't run
        try {
          const { error: profileErr } = await supabase.from('profiles').insert([
            {
              id: data.user.id,
              username: username.trim(),
              email: data.user.email || email,
              current_learning_path: learningPath,
              user_level: 1,
              total_xp: 50,
              account_status: 'active',
              role: 'student'
            }
          ]);
          if (profileErr && profileErr.code !== '23505') {
            console.error('Profile creation error during signup:', profileErr.message);
          }
        } catch (insertCatchErr) {
          console.error('Unexpected profile creation exception:', insertCatchErr);
        }

        await fetchProfile(data.user.id, data.user.email);
      }

      return { success: true };
    } catch (err: any) {
      setAuthError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Sign Out
  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setSupabaseUser(null);
    setDbProfile(null);
    setIsAdmin(false);
    setUser(defaultGuestUser);
    localStorage.removeItem('mytech_user');
  };

  // Forgot / Reset Password
  const resetPassword = async (email: string) => {
    setAuthError(null);
    if (!isSupabaseConfigured || !supabase) {
      return { success: false, error: 'Supabase ulanmagan.' };
    }

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/settings`
      });

      if (error) {
        setAuthError(error.message);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (err: any) {
      setAuthError(err.message);
      return { success: false, error: err.message };
    }
  };

  const refreshProfile = async () => {
    if (supabaseUser) {
      await fetchProfile(supabaseUser.id, supabaseUser.email);
    }
  };

  const loginAsGuest = () => {
    setUser(defaultGuestUser);
  };

  const updateProfileName = async (name: string) => {
    setUser(prev => ({ ...prev, name }));
    if (supabaseUser && isSupabaseConfigured && supabase) {
      try {
        await supabase.from('profiles').update({ username: name }).eq('id', supabaseUser.id);
      } catch (_) {}
    }
  };

  const clearAuthError = () => {
    setAuthError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        dbProfile,
        session,
        supabaseUser,
        isAdmin,
        isLoading,
        authError,
        backendStatus,
        signIn,
        signUp,
        signOut,
        resetPassword,
        refreshProfile,
        loginAsGuest,
        updateProfileName,
        clearAuthError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
