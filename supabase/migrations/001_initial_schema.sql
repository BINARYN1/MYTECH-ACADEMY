-- ============================================================================
-- MYTECH ACADEMY — COMPLETE SUPABASE DATABASE SCHEMA & RLS POLICIES
-- Multi-Tier AI Analytics, Activity Monitor, User Profiles & Super Admin RBAC
-- ============================================================================

-- 0. Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ----------------------------------------------------------------------------
-- 1. PROFILES TABLE
-- Shaxsiy foydalanuvchi profili
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username VARCHAR(80) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL,
    avatar_url TEXT DEFAULT '',
    user_level INTEGER DEFAULT 1 CHECK (user_level >= 1),
    total_xp INTEGER DEFAULT 0 CHECK (total_xp >= 0),
    current_learning_path VARCHAR(50) DEFAULT 'frontend',
    companion_level INTEGER DEFAULT 1 CHECK (companion_level >= 1),
    selected_ai_model VARCHAR(50) DEFAULT 'AI Basic',
    account_status VARCHAR(20) DEFAULT 'active' CHECK (account_status IN ('active', 'suspended', 'banned')),
    role VARCHAR(30) DEFAULT 'student' CHECK (role IN ('student', 'researcher', 'engineer', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    last_active_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Indekslar
CREATE INDEX IF NOT EXISTS idx_profiles_username ON public.profiles(username);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_last_active ON public.profiles(last_active_at DESC);
CREATE INDEX IF NOT EXISTS idx_profiles_total_xp ON public.profiles(total_xp DESC);

-- ----------------------------------------------------------------------------
-- 2. USER ROLES TABLE (RBAC)
-- Xavfsiz rollar boshqaruvi
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    role VARCHAR(30) NOT NULL CHECK (role IN ('super_admin', 'admin', 'moderator', 'student')),
    granted_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    UNIQUE(user_id, role)
);

CREATE INDEX IF NOT EXISTS idx_user_roles_user ON public.user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_role ON public.user_roles(role);

-- Helper function: Is Admin Check (Security Definer to prevent recursion)
CREATE OR REPLACE FUNCTION public.is_admin(check_user_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.user_roles 
        WHERE user_id = check_user_id 
          AND role IN ('admin', 'super_admin')
    ) OR EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = check_user_id 
          AND role = 'admin'
    );
$$;

-- ----------------------------------------------------------------------------
-- 3. AI MODELS TABLE
-- Platformadagi AI Modellari va Darajalari
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.ai_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) NOT NULL UNIQUE,       -- 'ai_basic', 'ai_standard', 'ai_advanced', etc.
    name VARCHAR(100) NOT NULL,             -- 'AI Basic', 'AI Standard', etc.
    tier_level VARCHAR(30) NOT NULL,        -- 'Basic', 'Standard', 'Advanced', 'Expert', 'Premium'
    provider VARCHAR(50) DEFAULT 'Google Gemini',
    model_identifier VARCHAR(100) NOT NULL, -- 'gemini-1.5-flash', 'gemini-1.5-pro'
    description TEXT,
    max_tokens_per_req INTEGER DEFAULT 1024,
    daily_request_limit INTEGER DEFAULT 50,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Seed Initial AI Models
INSERT INTO public.ai_models (code, name, tier_level, provider, model_identifier, description, daily_request_limit)
VALUES
('ai_basic', 'AI Basic', 'Basic', 'Google Gemini', 'gemini-1.5-flash-8b', 'Boshlang''ich talabalar uchun tezkor yordamchi', 30),
('ai_standard', 'AI Standard', 'Standard', 'Google Gemini', 'gemini-1.5-flash', 'Standart kod tushuntirish va sintaksis diagnostikasi', 60),
('ai_advanced', 'AI Advanced', 'Advanced', 'Google Gemini', 'gemini-1.5-pro', 'Chuqur arxitektura va loyihaviy tahlil', 100),
('ai_expert', 'AI Expert', 'Expert', 'Google Gemini', 'gemini-1.5-pro-exp', 'Murakkab algoritmlar va xavfsizlik auditi', 150),
('ai_premium', 'AI Premium', 'Premium', 'Google Gemini', 'gemini-ultra', 'To''liq avtonom 3D AI Murabbiy va shaxsiy repozitoriy sintezi', 250)
ON CONFLICT (code) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 4. AI USAGE LOGS TABLE
-- AI so'rovlari va token sarfi statistikasi (Maxfiylik: suhbat matni saqlanmaydi!)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.ai_usage_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    ai_model_code VARCHAR(50) NOT NULL REFERENCES public.ai_models(code) ON DELETE RESTRICT,
    model_name VARCHAR(100) NOT NULL,
    status VARCHAR(20) DEFAULT 'success' CHECK (status IN ('success', 'error', 'timeout')),
    prompt_tokens INTEGER DEFAULT 0,
    completion_tokens INTEGER DEFAULT 0,
    total_tokens INTEGER DEFAULT 0,
    latency_ms INTEGER DEFAULT 0,
    error_message TEXT,
    action_type VARCHAR(50) DEFAULT 'chat', -- 'chat', 'code_review', 'voice_companion', 'diagnostics'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ai_usage_user ON public.ai_usage_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_usage_model ON public.ai_usage_logs(ai_model_code);
CREATE INDEX IF NOT EXISTS idx_ai_usage_created ON public.ai_usage_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_usage_status ON public.ai_usage_logs(status);

-- ----------------------------------------------------------------------------
-- 5. USER ACTIVITY TABLE
-- Foydalanuvchilar harakati monitori (Real-time Activity Stream)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_activity (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    activity_type VARCHAR(50) NOT NULL, -- 'lesson_start', 'lesson_finish', 'quest_completed', 'skill_unlocked', 'project_saved', 'ai_chat', 'login'
    title VARCHAR(255) NOT NULL,
    details JSONB DEFAULT '{}'::jsonb,  -- { lessonId, courseId, questId, xpEarned, skillId, etc. }
    xp_earned INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_user_activity_user ON public.user_activity(user_id);
CREATE INDEX IF NOT EXISTS idx_user_activity_type ON public.user_activity(activity_type);
CREATE INDEX IF NOT EXISTS idx_user_activity_created ON public.user_activity(created_at DESC);

-- ----------------------------------------------------------------------------
-- 6. USER PROGRESS TABLE
-- O'quvchining har bir kurs va dars bo'yicha progressi
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    course_id VARCHAR(50) NOT NULL,
    lesson_id VARCHAR(100) NOT NULL,
    status VARCHAR(20) DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed')),
    code_snapshot TEXT,
    xp_awarded INTEGER DEFAULT 0,
    completed_at TIMESTAMP WITH TIME ZONE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    UNIQUE(user_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_user_progress_user ON public.user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_course ON public.user_progress(course_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_status ON public.user_progress(status);

-- ----------------------------------------------------------------------------
-- 7. LESSONS TABLE (Directory / Metadata)
-- Darslar katalogi
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lessons (
    id VARCHAR(100) PRIMARY KEY,
    course_id VARCHAR(50) NOT NULL,
    track_id VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    duration_minutes INTEGER DEFAULT 15,
    xp_reward INTEGER DEFAULT 50,
    order_index INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_lessons_course ON public.lessons(course_id);
CREATE INDEX IF NOT EXISTS idx_lessons_track ON public.lessons(track_id);

-- ----------------------------------------------------------------------------
-- 8. QUESTS TABLE
-- RPG Missiyalar va topshiriqlar
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.quests (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL, -- 'daily', 'milestone', 'story', 'special'
    xp_reward INTEGER DEFAULT 100,
    coins_reward INTEGER DEFAULT 50,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ----------------------------------------------------------------------------
-- 9. PROJECTS TABLE
-- O'quvchilar tomonidan saqlangan amaliy loyihalar
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    code TEXT,
    language VARCHAR(50) DEFAULT 'html',
    is_public BOOLEAN DEFAULT false,
    stars_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_projects_user ON public.projects(user_id);
CREATE INDEX IF NOT EXISTS idx_projects_public ON public.projects(is_public);

-- ----------------------------------------------------------------------------
-- 10. ADMIN AUDIT LOGS TABLE
-- Super admin harakatlari va xavfsizlik auditi
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID NOT NULL REFERENCES auth.users(id),
    admin_email VARCHAR(255) NOT NULL,
    action VARCHAR(100) NOT NULL, -- 'update_user_role', 'suspend_user', 'change_ai_model', 'system_setting_updated'
    target_type VARCHAR(50) NOT NULL, -- 'user', 'ai_model', 'lesson', 'settings'
    target_id VARCHAR(255),
    details JSONB DEFAULT '{}'::jsonb,
    ip_address VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_admin_audit_admin ON public.admin_audit_logs(admin_id);
CREATE INDEX IF NOT EXISTS idx_admin_audit_action ON public.admin_audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_admin_audit_created ON public.admin_audit_logs(created_at DESC);

-- ============================================================================
-- AUTOMATED TRIGGERS & FUNCTIONS
-- ============================================================================

-- A. Automatically create profile when a new user signs up in auth.users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    clean_username TEXT;
BEGIN
    clean_username := COALESCE(
        NEW.raw_user_meta_data->>'username',
        SPLIT_PART(NEW.email, '@', 1)
    );

    -- Ensure unique username if duplicate
    IF EXISTS (SELECT 1 FROM public.profiles WHERE username = clean_username) THEN
        clean_username := clean_username || '_' || SUBSTRING(NEW.id::text, 1, 4);
    END IF;

    INSERT INTO public.profiles (
        id,
        username,
        email,
        avatar_url,
        user_level,
        total_xp,
        current_learning_path,
        companion_level,
        selected_ai_model,
        account_status,
        role
    )
    VALUES (
        NEW.id,
        clean_username,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
        1,
        0,
        COALESCE(NEW.raw_user_meta_data->>'learning_path', 'frontend'),
        1,
        'AI Basic',
        'active',
        COALESCE(NEW.raw_user_meta_data->>'role', 'student')
    )
    ON CONFLICT (id) DO NOTHING;

    -- Add default student role
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'student')
    ON CONFLICT (user_id, role) DO NOTHING;

    -- Log initial signup activity
    INSERT INTO public.user_activity (user_id, activity_type, title, details, xp_earned)
    VALUES (
        NEW.id,
        'signup',
        'MYTECH ACADEMY ga muvaffaqiyatli a''zo bo''ldi',
        jsonb_build_object('email', NEW.email),
        50
    );

    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- B. Automatically update updated_at timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS set_profiles_updated_at ON public.profiles;
CREATE TRIGGER set_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS set_ai_models_updated_at ON public.ai_models;
CREATE TRIGGER set_ai_models_updated_at
    BEFORE UPDATE ON public.ai_models
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS set_user_progress_updated_at ON public.user_progress;
CREATE TRIGGER set_user_progress_updated_at
    BEFORE UPDATE ON public.user_progress
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS set_projects_updated_at ON public.projects;
CREATE TRIGGER set_projects_updated_at
    BEFORE UPDATE ON public.projects
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Xavfsiz ruxsatlar tizimi
-- ============================================================================

-- 1. Profiles RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by owner or admin"
    ON public.profiles FOR SELECT
    USING (
        auth.uid() = id 
        OR public.is_admin(auth.uid())
    );

CREATE POLICY "Users can update their own personal info"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (
        auth.uid() = id
        -- Regular users cannot self-escalate role or change account status
        AND (
            role IS NOT DISTINCT FROM (SELECT role FROM public.profiles WHERE id = auth.uid())
            OR public.is_admin(auth.uid())
        )
        AND (
            account_status IS NOT DISTINCT FROM (SELECT account_status FROM public.profiles WHERE id = auth.uid())
            OR public.is_admin(auth.uid())
        )
    );

CREATE POLICY "Admins can manage any profile"
    ON public.profiles FOR ALL
    USING (public.is_admin(auth.uid()));

-- 2. User Roles RLS
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "User roles viewable by owner or admin"
    ON public.user_roles FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

CREATE POLICY "Only admins can modify user roles"
    ON public.user_roles FOR ALL
    USING (public.is_admin(auth.uid()));

-- 3. AI Models RLS
ALTER TABLE public.ai_models ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone authenticated can view active AI models"
    ON public.ai_models FOR SELECT
    USING (auth.role() = 'authenticated');

CREATE POLICY "Only admins can insert or modify AI models"
    ON public.ai_models FOR ALL
    USING (public.is_admin(auth.uid()));

-- 4. AI Usage Logs RLS
ALTER TABLE public.ai_usage_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own AI logs, admins view all"
    ON public.ai_usage_logs FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

CREATE POLICY "Authenticated users can insert AI logs"
    ON public.ai_usage_logs FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- 5. User Activity RLS
ALTER TABLE public.user_activity ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own activity, admins view all"
    ON public.user_activity FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

CREATE POLICY "Authenticated users can record their activity"
    ON public.user_activity FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- 6. User Progress RLS
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view and manage own progress, admins view all"
    ON public.user_progress FOR ALL
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

-- 7. Lessons RLS
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published lessons viewable by everyone"
    ON public.lessons FOR SELECT
    USING (is_published = true OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage lessons"
    ON public.lessons FOR ALL
    USING (public.is_admin(auth.uid()));

-- 8. Quests RLS
ALTER TABLE public.quests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Active quests viewable by everyone"
    ON public.quests FOR SELECT
    USING (is_active = true OR public.is_admin(auth.uid()));

CREATE POLICY "Admins can manage quests"
    ON public.quests FOR ALL
    USING (public.is_admin(auth.uid()));

-- 9. Projects RLS
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public projects viewable by all, private by owner/admin"
    ON public.projects FOR SELECT
    USING (is_public = true OR auth.uid() = user_id OR public.is_admin(auth.uid()));

CREATE POLICY "Users manage own projects"
    ON public.projects FOR ALL
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

-- 10. Admin Audit Logs RLS
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Only admins can view audit logs"
    ON public.admin_audit_logs FOR SELECT
    USING (public.is_admin(auth.uid()));

CREATE POLICY "Only admins can insert audit logs"
    ON public.admin_audit_logs FOR INSERT
    WITH CHECK (public.is_admin(auth.uid()));

-- ============================================================================
-- HELPER SCRIPT TO SET SUPER ADMIN
-- Foydalanuvchini admin qilish uchun SQL (Supabase SQL Editor orqali bajariladi)
-- Misol: SELECT public.set_user_as_admin('admin@mytech.academy');
-- ============================================================================
CREATE OR REPLACE FUNCTION public.set_user_as_admin(target_email TEXT)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    target_uid UUID;
BEGIN
    SELECT id INTO target_uid FROM auth.users WHERE email = target_email;
    IF target_uid IS NULL THEN
        RETURN 'XATO: Foydalanuvchi auth.users da topilmadi: ' || target_email;
    END IF;

    -- Update profile
    UPDATE public.profiles
    SET role = 'admin'
    WHERE id = target_uid;

    -- Insert role
    INSERT INTO public.user_roles (user_id, role)
    VALUES (target_uid, 'super_admin')
    ON CONFLICT (user_id, role) DO NOTHING;

    RETURN 'Muvaffaqiyatli: ' || target_email || ' Super Admin qilindi!';
END;
$$;
