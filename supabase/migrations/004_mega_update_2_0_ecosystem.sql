-- ============================================================================
-- MYTECH ACADEMY — MIGRATION 004: MEGA UPDATE 2.0 ADVANCED RPG ECOSYSTEM
-- Database Schema for AI Mentor Sessions, Boss Battles, Project Laboratory,
-- Character Inventory & Gear, Competitions, Virtual Lab, Achievements & Workspace
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. AI MENTOR SESSIONS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.ai_mentor_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    mode VARCHAR(50) NOT NULL DEFAULT 'teacher' CHECK (mode IN ('teacher', 'code_review', 'debug', 'hint', 'challenge')),
    topic VARCHAR(255) DEFAULT 'Dasturlash Asoslari',
    messages JSONB DEFAULT '[]'::jsonb,
    detected_weaknesses TEXT[] DEFAULT '{}',
    is_socratic BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_mentor_sessions_user ON public.ai_mentor_sessions(user_id);

-- ----------------------------------------------------------------------------
-- 2. BOSS CHALLENGES & ATTEMPTS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.boss_challenges (
    id VARCHAR(50) PRIMARY KEY,
    tier VARCHAR(30) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    title_uz VARCHAR(255) NOT NULL,
    subtitle_uz VARCHAR(255),
    max_hp INTEGER NOT NULL DEFAULT 100,
    required_level INTEGER NOT NULL DEFAULT 1,
    starter_code TEXT NOT NULL,
    language VARCHAR(30) DEFAULT 'javascript',
    xp_reward INTEGER NOT NULL DEFAULT 150,
    unlock_item_id VARCHAR(100),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.boss_attempts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    boss_id VARCHAR(50) NOT NULL REFERENCES public.boss_challenges(id) ON DELETE CASCADE,
    passed_tests_count INTEGER NOT NULL DEFAULT 0,
    total_tests_count INTEGER NOT NULL DEFAULT 4,
    damage_dealt INTEGER NOT NULL DEFAULT 0,
    is_defeated BOOLEAN NOT NULL DEFAULT false,
    code_submitted TEXT,
    time_spent_seconds INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_boss_attempts_user ON public.boss_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_boss_attempts_boss ON public.boss_attempts(boss_id);

-- ----------------------------------------------------------------------------
-- 3. PROJECT VERSIONS (Extending public.projects)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.project_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    version_number INTEGER NOT NULL DEFAULT 1,
    title VARCHAR(255) NOT NULL,
    code_html TEXT DEFAULT '',
    code_css TEXT DEFAULT '',
    code_js TEXT DEFAULT '',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_project_versions_project ON public.project_versions(project_id);

-- ----------------------------------------------------------------------------
-- 4. CHARACTER INVENTORY & GEAR SLOTS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.character_inventory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    item_id VARCHAR(100) NOT NULL,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    unlocked_via VARCHAR(50) DEFAULT 'level_milestone',
    UNIQUE(user_id, item_id)
);

CREATE TABLE IF NOT EXISTS public.character_equipment (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    helmet_item_id VARCHAR(100),
    armor_item_id VARCHAR(100),
    weapon_item_id VARCHAR(100),
    aura_item_id VARCHAR(100),
    accessory_item_id VARCHAR(100),
    suit_color VARCHAR(30) DEFAULT '#334155',
    visor_color VARCHAR(30) DEFAULT '#38bdf8',
    aura_color VARCHAR(30) DEFAULT '#38bdf8',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ----------------------------------------------------------------------------
-- 5. SKILL STATISTICS (8-Domain Intelligence Radar)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.skill_statistics (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    html_score INTEGER DEFAULT 0 CHECK (html_score BETWEEN 0 AND 100),
    css_score INTEGER DEFAULT 0 CHECK (css_score BETWEEN 0 AND 100),
    js_score INTEGER DEFAULT 0 CHECK (js_score BETWEEN 0 AND 100),
    react_score INTEGER DEFAULT 0 CHECK (react_score BETWEEN 0 AND 100),
    python_score INTEGER DEFAULT 0 CHECK (python_score BETWEEN 0 AND 100),
    backend_score INTEGER DEFAULT 0 CHECK (backend_score BETWEEN 0 AND 100),
    database_score INTEGER DEFAULT 0 CHECK (database_score BETWEEN 0 AND 100),
    ai_score INTEGER DEFAULT 0 CHECK (ai_score BETWEEN 0 AND 100),
    cyber_iq_index INTEGER DEFAULT 100,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ----------------------------------------------------------------------------
-- 6. CENTRALIZED XP TRANSACTIONS (Idempotency Audit)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.xp_transactions (
    id VARCHAR(120) PRIMARY KEY, -- e.g. "boss_defeat_boss-html_uid"
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    source_type VARCHAR(50) NOT NULL,
    source_id VARCHAR(100) NOT NULL,
    amount INTEGER NOT NULL CHECK (amount > 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_xp_tx_user ON public.xp_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_xp_tx_source ON public.xp_transactions(source_type, source_id);

-- ----------------------------------------------------------------------------
-- 7. CODE ARENA COMPETITIONS & SUBMISSIONS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.competitions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    mode VARCHAR(30) NOT NULL CHECK (mode IN ('solo', '1v1', 'group', 'daily', 'tournament')),
    title_uz VARCHAR(255) NOT NULL,
    description_uz TEXT,
    difficulty VARCHAR(30) DEFAULT 'Medium',
    starter_code TEXT NOT NULL,
    time_limit_seconds INTEGER DEFAULT 300,
    xp_reward INTEGER DEFAULT 150,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.competition_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    competition_id UUID NOT NULL REFERENCES public.competitions(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    code TEXT NOT NULL,
    passed_tests INTEGER NOT NULL DEFAULT 0,
    total_tests INTEGER NOT NULL DEFAULT 0,
    time_spent_seconds INTEGER DEFAULT 0,
    score INTEGER NOT NULL DEFAULT 0,
    status VARCHAR(30) DEFAULT 'submitted',
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ----------------------------------------------------------------------------
-- 8. VIRTUAL IT LAB PROGRESS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lab_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    module_type VARCHAR(50) NOT NULL CHECK (module_type IN ('linux', 'git', 'sql', 'html-css', 'javascript', 'api-testing', 'python')),
    task_id VARCHAR(100) NOT NULL,
    is_completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(user_id, module_type, task_id)
);

-- ----------------------------------------------------------------------------
-- 9. ACHIEVEMENTS & USER UNLOCKS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.achievements (
    id VARCHAR(100) PRIMARY KEY,
    title_uz VARCHAR(255) NOT NULL,
    description_uz TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    rarity VARCHAR(30) DEFAULT 'common',
    icon VARCHAR(20) DEFAULT '🏆',
    xp_reward INTEGER NOT NULL DEFAULT 100,
    is_active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS public.user_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    achievement_id VARCHAR(100) NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    claimed_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(user_id, achievement_id)
);

-- ----------------------------------------------------------------------------
-- 10. PERSONAL WORKSPACE (Snippets, Notes, Tasks, Bookmarks)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.code_snippets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    language VARCHAR(50) DEFAULT 'javascript',
    code TEXT NOT NULL,
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.user_notes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) DEFAULT 'Dasturlash',
    content TEXT DEFAULT '',
    tags TEXT[] DEFAULT '{}',
    is_pinned BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.user_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    status VARCHAR(30) DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
    priority VARCHAR(30) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    due_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS public.user_bookmarks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    url TEXT NOT NULL,
    category VARCHAR(100) DEFAULT 'Hujjatlar',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ----------------------------------------------------------------------------
-- 11. ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.ai_mentor_sessions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own mentor sessions" ON public.ai_mentor_sessions;
CREATE POLICY "Users access own mentor sessions" ON public.ai_mentor_sessions
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.boss_challenges ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read boss challenges" ON public.boss_challenges;
CREATE POLICY "Public read boss challenges" ON public.boss_challenges
    FOR SELECT USING (is_active = true OR public.is_admin(auth.uid()));

ALTER TABLE public.boss_attempts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own boss attempts" ON public.boss_attempts;
CREATE POLICY "Users access own boss attempts" ON public.boss_attempts
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.project_versions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own project versions" ON public.project_versions;
CREATE POLICY "Users access own project versions" ON public.project_versions
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.character_inventory ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own inventory" ON public.character_inventory;
CREATE POLICY "Users access own inventory" ON public.character_inventory
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.character_equipment ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own equipment" ON public.character_equipment;
CREATE POLICY "Users access own equipment" ON public.character_equipment
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.skill_statistics ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own skills" ON public.skill_statistics;
CREATE POLICY "Users access own skills" ON public.skill_statistics
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.xp_transactions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users view own xp transactions" ON public.xp_transactions;
CREATE POLICY "Users view own xp transactions" ON public.xp_transactions
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.competitions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read competitions" ON public.competitions;
CREATE POLICY "Public read competitions" ON public.competitions
    FOR SELECT USING (is_active = true OR public.is_admin(auth.uid()));

ALTER TABLE public.competition_submissions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users view submissions" ON public.competition_submissions;
CREATE POLICY "Users view submissions" ON public.competition_submissions
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.lab_progress ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own lab progress" ON public.lab_progress;
CREATE POLICY "Users access own lab progress" ON public.lab_progress
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read achievements" ON public.achievements;
CREATE POLICY "Public read achievements" ON public.achievements
    FOR SELECT USING (is_active = true OR public.is_admin(auth.uid()));

ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own achievements" ON public.user_achievements;
CREATE POLICY "Users access own achievements" ON public.user_achievements
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.code_snippets ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own snippets" ON public.code_snippets;
CREATE POLICY "Users access own snippets" ON public.code_snippets
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.user_notes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own notes" ON public.user_notes;
CREATE POLICY "Users access own notes" ON public.user_notes
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.user_tasks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own tasks" ON public.user_tasks;
CREATE POLICY "Users access own tasks" ON public.user_tasks
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

ALTER TABLE public.user_bookmarks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users access own bookmarks" ON public.user_bookmarks;
CREATE POLICY "Users access own bookmarks" ON public.user_bookmarks
    FOR ALL USING (auth.uid() = user_id OR public.is_admin(auth.uid()));

-- ----------------------------------------------------------------------------
-- 12. SERVER-SIDE RPC: IDEMPOTENT XP CLAIM FUNCTION
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.claim_xp_reward_idempotent(
    p_tx_id TEXT,
    p_source_type TEXT,
    p_source_id TEXT,
    p_amount INTEGER
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user_id UUID;
    v_already_awarded BOOLEAN;
    v_current_xp INTEGER;
    v_current_lvl INTEGER;
    v_new_xp INTEGER;
    v_new_lvl INTEGER;
BEGIN
    v_user_id := auth.uid();
    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Xatolik: Autentifikatsiya qilinmagan foydalanuvchi!';
    END IF;

    -- Tekshirish: bu tranzaksiya oldin berilganmi?
    SELECT EXISTS (
        SELECT 1 FROM public.xp_transactions
        WHERE id = p_tx_id AND user_id = v_user_id
    ) INTO v_already_awarded;

    IF v_already_awarded THEN
        RETURN jsonb_build_object(
            'success', true,
            'already_awarded', true,
            'awarded_amount', 0
        );
    END IF;

    -- Yangi tranzaksiyani kiritish
    INSERT INTO public.xp_transactions (id, user_id, source_type, source_id, amount)
    VALUES (p_tx_id, v_user_id, p_source_type, p_source_id, p_amount);

    -- Profil XP va Levelini yangilash
    SELECT total_xp, user_level INTO v_current_xp, v_current_lvl
    FROM public.profiles
    WHERE id = v_user_id;

    v_new_xp := COALESCE(v_current_xp, 0) + p_amount;
    v_new_lvl := GREATEST(1, FLOOR(v_new_xp / 250) + 1);

    UPDATE public.profiles
    SET total_xp = v_new_xp,
        user_level = v_new_lvl,
        updated_at = TIMEZONE('utc'::text, NOW())
    WHERE id = v_user_id;

    RETURN jsonb_build_object(
        'success', true,
        'already_awarded', false,
        'awarded_amount', p_amount,
        'new_total_xp', v_new_xp,
        'new_user_level', v_new_lvl
    );
END;
$$;
