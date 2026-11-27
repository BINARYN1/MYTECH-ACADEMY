-- ============================================================================
-- MYTECH ACADEMY — COMPLETE ONE-CLICK DATABASE SCHEMA ROLLUP (Supabase SQL Editor)
-- NOTE: For Supabase CLI migrations, use sequential files: 001, 002, 003, 004.
-- This file is a monolithic rollup convenience script for empty databases.
-- ============================================================================

-- 0. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PROFILES TABLE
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

CREATE INDEX IF NOT EXISTS idx_profiles_username ON public.profiles(username);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_last_active ON public.profiles(last_active_at DESC);
CREATE INDEX IF NOT EXISTS idx_profiles_total_xp ON public.profiles(total_xp DESC);

-- ----------------------------------------------------------------------------
-- 2. USER ROLES TABLE (RBAC)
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

-- Helper function: Is Admin Check (Security Definer)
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
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.ai_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    tier_level VARCHAR(30) NOT NULL,
    provider VARCHAR(50) DEFAULT 'Google Gemini',
    model_identifier VARCHAR(100) NOT NULL,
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
    action_type VARCHAR(50) DEFAULT 'chat',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ai_usage_user ON public.ai_usage_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_usage_model ON public.ai_usage_logs(ai_model_code);
CREATE INDEX IF NOT EXISTS idx_ai_usage_created ON public.ai_usage_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_usage_status ON public.ai_usage_logs(status);

-- ----------------------------------------------------------------------------
-- 5. USER ACTIVITY TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_activity (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    activity_type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    details JSONB DEFAULT '{}'::jsonb,
    xp_earned INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_user_activity_user ON public.user_activity(user_id);
CREATE INDEX IF NOT EXISTS idx_user_activity_type ON public.user_activity(activity_type);
CREATE INDEX IF NOT EXISTS idx_user_activity_created ON public.user_activity(created_at DESC);

-- ----------------------------------------------------------------------------
-- 6. USER PROGRESS TABLE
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
-- 7. LESSONS TABLE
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

-- ----------------------------------------------------------------------------
-- 8. QUESTS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.quests (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    xp_reward INTEGER DEFAULT 100,
    coins_reward INTEGER DEFAULT 50,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ----------------------------------------------------------------------------
-- 9. PROJECTS TABLE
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
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID NOT NULL REFERENCES auth.users(id),
    admin_email VARCHAR(255) NOT NULL,
    action VARCHAR(100) NOT NULL,
    target_type VARCHAR(50) NOT NULL,
    target_id VARCHAR(255),
    details JSONB DEFAULT '{}'::jsonb,
    ip_address VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_admin_audit_admin ON public.admin_audit_logs(admin_id);
CREATE INDEX IF NOT EXISTS idx_admin_audit_action ON public.admin_audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_admin_audit_created ON public.admin_audit_logs(created_at DESC);

-- ----------------------------------------------------------------------------
-- AUTOMATED TRIGGERS
-- ----------------------------------------------------------------------------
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

    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'student')
    ON CONFLICT (user_id, role) DO NOTHING;

    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ----------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Profiles viewable" ON public.profiles;
CREATE POLICY "Profiles viewable" ON public.profiles FOR SELECT
    USING (auth.uid() = id OR public.is_admin(auth.uid()));

DROP POLICY IF EXISTS "Profiles update" ON public.profiles;
CREATE POLICY "Profiles update" ON public.profiles FOR UPDATE
    USING (auth.uid() = id OR public.is_admin(auth.uid()));

DROP POLICY IF EXISTS "Profiles admin all" ON public.profiles;
CREATE POLICY "Profiles admin all" ON public.profiles FOR ALL
    USING (public.is_admin(auth.uid()));

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "User roles viewable" ON public.user_roles;
CREATE POLICY "User roles viewable" ON public.user_roles FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

DROP POLICY IF EXISTS "User roles admin" ON public.user_roles;
CREATE POLICY "User roles admin" ON public.user_roles FOR ALL
    USING (public.is_admin(auth.uid()));

ALTER TABLE public.ai_models ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "AI models viewable" ON public.ai_models;
CREATE POLICY "AI models viewable" ON public.ai_models FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "AI models admin" ON public.ai_models;
CREATE POLICY "AI models admin" ON public.ai_models FOR ALL
    USING (public.is_admin(auth.uid()));

ALTER TABLE public.ai_usage_logs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "AI usage viewable" ON public.ai_usage_logs;
CREATE POLICY "AI usage viewable" ON public.ai_usage_logs FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

DROP POLICY IF EXISTS "AI usage insert" ON public.ai_usage_logs;
CREATE POLICY "AI usage insert" ON public.ai_usage_logs FOR INSERT
    WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

ALTER TABLE public.user_activity ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "User activity viewable" ON public.user_activity;
CREATE POLICY "User activity viewable" ON public.user_activity FOR SELECT
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

DROP POLICY IF EXISTS "User activity insert" ON public.user_activity;
CREATE POLICY "User activity insert" ON public.user_activity FOR INSERT
    WITH CHECK (auth.uid() = user_id);

ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Progress all" ON public.user_progress;
CREATE POLICY "Progress all" ON public.user_progress FOR ALL
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Lessons select" ON public.lessons;
CREATE POLICY "Lessons select" ON public.lessons FOR SELECT USING (true);

ALTER TABLE public.quests ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Quests select" ON public.quests;
CREATE POLICY "Quests select" ON public.quests FOR SELECT USING (true);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Projects all" ON public.projects;
CREATE POLICY "Projects all" ON public.projects FOR ALL
    USING (auth.uid() = user_id OR public.is_admin(auth.uid()) OR is_public = true);

ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Audit logs admin" ON public.admin_audit_logs;
CREATE POLICY "Audit logs admin" ON public.admin_audit_logs FOR ALL
    USING (public.is_admin(auth.uid()));

-- ============================================================================
-- SUPER ADMIN CONFIGURATION FOR: malumotlar61@gmail.com
-- ============================================================================

-- A. Emailni avtomatik tasdiqlash
UPDATE auth.users
SET email_confirmed_at = COALESCE(email_confirmed_at, NOW()),
    raw_user_meta_data = jsonb_set(
        COALESCE(raw_user_meta_data, '{}'::jsonb),
        '{role}',
        '"admin"'
    )
WHERE email = 'malumotlar61@gmail.com';

-- B. Profiles jadvaliga Super Admin yozuvini kiritish/yangilash
INSERT INTO public.profiles (
    id,
    username,
    email,
    user_level,
    total_xp,
    current_learning_path,
    companion_level,
    selected_ai_model,
    account_status,
    role,
    last_active_at
)
SELECT 
    id,
    'SuperAdmin_Malumotlar',
    email,
    99,
    99999,
    'ai',
    5,
    'AI Premium',
    'active',
    'admin',
    NOW()
FROM auth.users
WHERE email = 'malumotlar61@gmail.com'
ON CONFLICT (id) DO UPDATE SET
    role = 'admin',
    account_status = 'active',
    user_level = 99,
    total_xp = 99999,
    updated_at = NOW();

-- C. User Roles jadvaliga 'super_admin' va 'admin' huquqlarini biriktirish
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'super_admin' FROM auth.users WHERE email = 'malumotlar61@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users WHERE email = 'malumotlar61@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- D. Initial audit log yozish
INSERT INTO public.admin_audit_logs (
    admin_id,
    admin_email,
    action,
    target_type,
    target_id,
    details
)
SELECT 
    id,
    email,
    'super_admin_verified_and_granted',
    'user',
    id::text,
    jsonb_build_object('role', 'super_admin', 'status', 'active')
FROM auth.users
WHERE email = 'malumotlar61@gmail.com';
