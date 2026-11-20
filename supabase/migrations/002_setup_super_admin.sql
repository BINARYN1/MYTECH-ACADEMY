-- ============================================================================
-- MYTECH ACADEMY — SUPER ADMIN SETUP SCRIPT
-- Configures: malumotlar61@gmail.com as verified 'super_admin'
-- Security: Prevents unauthorized role escalation and public signup of admins
-- ============================================================================

-- 1. Function to ensure malumotlar61@gmail.com is granted SUPER ADMIN role
CREATE OR REPLACE FUNCTION public.setup_super_admin_account(
    admin_email TEXT DEFAULT 'malumotlar61@gmail.com',
    admin_username TEXT DEFAULT 'SuperAdmin_Malumotlar'
)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
    target_user_id UUID;
BEGIN
    -- 1. Find user in auth.users
    SELECT id INTO target_user_id 
    FROM auth.users 
    WHERE email = LOWER(admin_email);

    IF target_user_id IS NULL THEN
        RETURN 'OGOHLANTIRISH: ' || admin_email || ' hali auth.users da mavjud emas. Avval /admin/login sahifasida yoki Supabase Auth da ro''yxatdan o''ting.';
    END IF;

    -- 2. Confirm email automatically if not confirmed
    UPDATE auth.users
    SET email_confirmed_at = COALESCE(email_confirmed_at, NOW()),
        raw_user_meta_data = jsonb_set(
            COALESCE(raw_user_meta_data, '{}'::jsonb),
            '{role}',
            '"admin"'
        )
    WHERE id = target_user_id;

    -- 3. Upsert profiles table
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
    VALUES (
        target_user_id,
        admin_username,
        admin_email,
        99,
        99999,
        'ai',
        5,
        'AI Premium',
        'active',
        'admin',
        NOW()
    )
    ON CONFLICT (id) DO UPDATE SET
        role = 'admin',
        account_status = 'active',
        user_level = GREATEST(profiles.user_level, 99),
        updated_at = NOW();

    -- 4. Upsert user_roles table with 'super_admin'
    INSERT INTO public.user_roles (user_id, role)
    VALUES (target_user_id, 'super_admin')
    ON CONFLICT (user_id, role) DO NOTHING;

    -- Also add 'admin' role if needed
    INSERT INTO public.user_roles (user_id, role)
    VALUES (target_user_id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;

    -- 5. Audit log
    INSERT INTO public.admin_audit_logs (
        admin_id,
        admin_email,
        action,
        target_type,
        target_id,
        details
    )
    VALUES (
        target_user_id,
        admin_email,
        'super_admin_verified_and_granted',
        'user',
        target_user_id::text,
        jsonb_build_object('role', 'super_admin', 'email', admin_email)
    );

    RETURN 'MUVAFFAQIN: ' || admin_email || ' muvaffaqiyatli SUPER ADMIN qilindi va emaili tasdiqlandi!';
END;
$$;

-- 2. Security Trigger: Prevent any user from assigning admin roles via public signup
CREATE OR REPLACE FUNCTION public.protect_admin_role_escalation()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- If created via normal public signup, force role to 'student'
    IF NEW.role IN ('admin', 'super_admin') THEN
        -- Allow only if called by a service role or specific setup function
        IF current_user <> 'postgres' AND current_user <> 'supabase_admin' THEN
            NEW.role := 'student';
        END IF;
    END IF;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_admin_role ON public.profiles;
CREATE TRIGGER trg_protect_admin_role
    BEFORE INSERT OR UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.protect_admin_role_escalation();

-- 3. Execute setup for malumotlar61@gmail.com
SELECT public.setup_super_admin_account('malumotlar61@gmail.com', 'SuperAdmin_Malumotlar');
