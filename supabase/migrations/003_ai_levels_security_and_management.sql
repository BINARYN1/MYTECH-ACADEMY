-- ============================================================================
-- MYTECH ACADEMY — MIGRATION 003: 5 AI LEVELS, RLS RESTRICTIONS & TAMPER PROTECTION
-- 1. 5 AI Levels Catalog Alignment (Basic, Standard, Advanced, Expert, Premium)
-- 2. Strict RLS on ai_models: Users only see their assigned AI model; Admin sees all
-- 3. Bulletproof Profile Tamper Protection: Regular users CANNOT change role or selected_ai_model
-- 4. Server-Side RPC Functions for AI Permission Verification & Admin Assignment
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. SEED / UPDATE THE 5 OFFICIAL AI TIERS IN public.ai_models
-- ----------------------------------------------------------------------------
INSERT INTO public.ai_models (code, name, tier_level, provider, model_identifier, description, max_tokens_per_req, daily_request_limit, is_active)
VALUES
(
    'ai_basic',
    'AI Basic',
    'Basic',
    'Google Gemini',
    'gemini-1.5-flash-8b',
    'Aero Core — Boshlang''ich talabalar uchun tezkor, yengil va do''stona skaut droni',
    1024,
    35,
    true
),
(
    'ai_standard',
    'AI Standard',
    'Standard',
    'Google Gemini',
    'gemini-1.5-flash',
    'Nexus Guardian — Kiber-qo''riqchi, Clean Code va toza backend/frontend arxitekturasi',
    2048,
    75,
    true
),
(
    'ai_advanced',
    'AI Advanced',
    'Advanced',
    'Google Gemini',
    'gemini-1.5-pro',
    'Quantum Archon — Kvant intellekti, 2M token kontekst, RLS va tizimli arxitektura tahlili',
    8192,
    120,
    true
),
(
    'ai_expert',
    'AI Expert',
    'Expert',
    'Anthropic Claude',
    'claude-3-5-sonnet-20241022',
    'Solaris Apex — Quyosh Titani, SWE-bench jahon etaloni va kiber-xavfsizlik auditi',
    8192,
    180,
    true
),
(
    'ai_premium',
    'AI Premium',
    'Premium',
    'OpenAI GPT',
    'gpt-4o',
    'Singularity Sovereign — 4D giperkub matritsasi, multimodal ko''rish va avtonom shaxsiy murabbiy',
    4096,
    300,
    true
)
ON CONFLICT (code) DO UPDATE SET
    name = EXCLUDED.name,
    tier_level = EXCLUDED.tier_level,
    provider = EXCLUDED.provider,
    model_identifier = EXCLUDED.model_identifier,
    description = EXCLUDED.description,
    max_tokens_per_req = EXCLUDED.max_tokens_per_req,
    daily_request_limit = EXCLUDED.daily_request_limit,
    is_active = EXCLUDED.is_active,
    updated_at = TIMEZONE('utc'::text, NOW());

-- ----------------------------------------------------------------------------
-- 2. ROW LEVEL SECURITY (RLS) FOR ai_models
-- Oddiy foydalanuvchi FAQAT o'ziga biriktirilgan AI darajasini ko'ra oladi
-- Super Admin esa barcha 5 ta darajani ko'radi
-- ----------------------------------------------------------------------------
ALTER TABLE public.ai_models ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "AI models viewable" ON public.ai_models;
DROP POLICY IF EXISTS "AI models tier access" ON public.ai_models;

CREATE POLICY "AI models tier access" ON public.ai_models
    FOR SELECT
    USING (
        -- 1. Super Admin ko'ra oladi
        public.is_admin(auth.uid())
        OR
        -- 2. Oddiy foydalanuvchi faqat o'ziga biriktirilgan tier_level ni ko'ra oladi
        tier_level = (
            SELECT COALESCE(NULLIF(regexp_replace(selected_ai_model, '^AI\s+', '', 'i'), ''), 'Basic')
            FROM public.profiles
            WHERE id = auth.uid()
        )
        OR
        -- 3. Yoki kod bo'yicha mos kelgan yozuvni ko'ra oladi
        code = (
            SELECT 'ai_' || LOWER(COALESCE(NULLIF(regexp_replace(selected_ai_model, '^AI\s+', '', 'i'), ''), 'basic'))
            FROM public.profiles
            WHERE id = auth.uid()
        )
    );

-- ----------------------------------------------------------------------------
-- 3. TAMPER PROTECTION TRIGGER FOR public.profiles
-- Foydalanuvchi o'zining role yoki selected_ai_model qiymatlarini ruxsatsiz
-- frontend orqali o'zgartira olmasligini server darajasida kafolatlash
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.prevent_unauthorized_profile_escalation()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    -- Agar o'zgartirayotgan foydalanuvchi admin bo'lmasa:
    IF NOT public.is_admin(auth.uid()) THEN
        -- A. Rolni o'zgartirishga urinish
        IF NEW.role IS DISTINCT FROM OLD.role THEN
            RAISE EXCEPTION 'XAVFSIZLIK XATOSI: Foydalanuvchi o''z rolini o''zgartira olmaydi!';
        END IF;

        -- B. AI darajasini o'zgartirishga urinish
        IF NEW.selected_ai_model IS DISTINCT FROM OLD.selected_ai_model THEN
            RAISE EXCEPTION 'XAVFSIZLIK XATOSI: Foydalanuvchi o''z AI darajasini (selected_ai_model) o''zgartira olmaydi! Faqat administrator ruxsat bera oladi.';
        END IF;

        -- C. Account statusini o'zgartirishga urinish
        IF NEW.account_status IS DISTINCT FROM OLD.account_status THEN
            RAISE EXCEPTION 'XAVFSIZLIK XATOSI: Foydalanuvchi o''z hisob holatini o''zgartira olmaydi!';
        END IF;
    END IF;

    NEW.updated_at := TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_prevent_unauthorized_profile_escalation ON public.profiles;
CREATE TRIGGER trg_prevent_unauthorized_profile_escalation
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.prevent_unauthorized_profile_escalation();

-- ----------------------------------------------------------------------------
-- 4. SERVER-SIDE RPC: VERIFY USER AI PERMISSION
-- Server tomondan berilgan model kodi bo'yicha ruxsatni tekshirish
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.verify_user_ai_permission(p_model_code text)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
DECLARE
    v_user_tier text;
    v_req_tier text;
    v_is_adm boolean;
BEGIN
    -- Super Admin tekshiruvi
    v_is_adm := public.is_admin(auth.uid());
    IF v_is_adm THEN
        RETURN true;
    END IF;

    -- Foydalanuvchiga biriktirilgan darajani olish
    SELECT COALESCE(NULLIF(regexp_replace(selected_ai_model, '^AI\s+', '', 'i'), ''), 'Basic')
    INTO v_user_tier
    FROM public.profiles
    WHERE id = auth.uid();

    -- So'ralgan modelning tier_level ini olish
    SELECT tier_level
    INTO v_req_tier
    FROM public.ai_models
    WHERE code = p_model_code OR code = 'ai_' || LOWER(p_model_code)
    LIMIT 1;

    IF v_req_tier IS NULL THEN
        RETURN false;
    END IF;

    -- Faqat bir xil bo'lsa ruxsat berish
    RETURN LOWER(v_user_tier) = LOWER(v_req_tier);
END;
$$;

-- ----------------------------------------------------------------------------
-- 5. SERVER-SIDE RPC: ADMIN ASSIGN AI TIER TO USER
-- Faqat Super Admin tomonidan chaqirilishi mumkin bo'lgan xavfsiz RPC
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.admin_assign_user_ai_level(
    p_target_user_id UUID,
    p_new_tier TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_caller_id UUID;
    v_is_adm BOOLEAN;
    v_cleaned_tier TEXT;
    v_new_model_string TEXT;
BEGIN
    v_caller_id := auth.uid();
    v_is_adm := public.is_admin(v_caller_id);

    IF NOT v_is_adm THEN
        RAISE EXCEPTION 'XAVFSIZLIK: Faqat administratorlar foydalanuvchiga AI darajasi biriktira oladi!';
    END IF;

    v_cleaned_tier := regexp_replace(p_new_tier, '^AI\s+', '', 'i');
    IF v_cleaned_tier NOT IN ('Basic', 'Standard', 'Advanced', 'Expert', 'Premium') THEN
        RAISE EXCEPTION 'XATO: Noto''g''ri AI darajasi ko''rsatildi: %', p_new_tier;
    END IF;

    v_new_model_string := 'AI ' || v_cleaned_tier;

    UPDATE public.profiles
    SET selected_ai_model = v_new_model_string,
        updated_at = TIMEZONE('utc'::text, NOW())
    WHERE id = p_target_user_id;

    -- Audit log yozish
    INSERT INTO public.admin_audit_logs (
        admin_id,
        admin_email,
        action,
        target_type,
        target_id,
        details
    )
    SELECT
        v_caller_id,
        COALESCE(email, 'admin@mytech.academy'),
        'ASSIGN_AI_LEVEL',
        'user',
        p_target_user_id::text,
        jsonb_build_object(
            'new_tier', v_cleaned_tier,
            'selected_ai_model', v_new_model_string,
            'assigned_at', NOW()
        )
    FROM auth.users
    WHERE id = v_caller_id;

    RETURN jsonb_build_object(
        'success', true,
        'user_id', p_target_user_id,
        'new_tier', v_cleaned_tier,
        'selected_ai_model', v_new_model_string
    );
END;
$$;
