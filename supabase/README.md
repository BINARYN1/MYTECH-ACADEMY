# MYTECH ACADEMY — Supabase Database Architecture & Migrations

This directory contains the database schemas, security rules (RLS), and functions for MYTECH ACADEMY.

## 1. Migration Sequence (Sequential Execution)

When setting up a new Supabase project or using Supabase CLI (`supabase db push` / `supabase migration up`), apply migrations in this exact chronological order:

| Step | Migration File | Description | Key Features |
|---|---|---|---|
| **1** | `001_initial_schema.sql` | Baseline Schema | `profiles`, `user_roles`, `ai_models`, `ai_usage_logs`, `user_progress`, `projects`, `admin_audit_logs`, base RLS |
| **2** | `002_setup_super_admin.sql` | Super Admin Security | Role escalation prevention trigger (`trg_protect_admin_role`), admin setup function |
| **3** | `003_ai_levels_security_and_management.sql` | 5 AI Levels & RLS | Strict RLS on `ai_models`, profile tamper protection (`selected_ai_model` locked to admins) |
| **4** | `004_mega_update_2_0_ecosystem.sql` | RPG & Game Ecosystem | `ai_mentor_sessions`, `boss_challenges`, `boss_attempts`, `project_versions`, `character_inventory`, `character_equipment`, `xp_transactions`, atomic RPC `award_idempotent_xp` |

## 2. All-in-One Rollup (`000_FULL_SETUP_MYTECH_ACADEMY.sql`)

`000_FULL_SETUP_MYTECH_ACADEMY.sql` is a convenience rollup script specifically prepared for one-click execution inside the **Supabase Dashboard SQL Editor** when starting a completely empty project.

> **Warning for Supabase CLI**: Do NOT run `000_FULL_SETUP_MYTECH_ACADEMY.sql` together with `001_initial_schema.sql` as both define baseline tables. Use either the numbered sequential migrations (`001` → `004`) OR the one-click rollup (`000`).

## 3. Row-Level Security (RLS) Policies Overview

- **Profiles**:
  - Anyone authenticated can read user profiles (`SELECT`).
  - Users can update their own avatar and non-sensitive fields.
  - Role escalation is blocked: only service role or admins can change `role` and `selected_ai_model`.
- **User Roles (`user_roles`)**:
  - Readable by user or admin; insert/update restricted to Super Admin.
- **AI Models (`ai_models`)**:
  - Regular students only see their assigned tier; admins see all 5 tiers.
- **Projects & Versions (`projects`, `project_versions`)**:
  - Users can read public projects, but can only mutate their own projects (`user_id = auth.uid()`).
- **XP Transactions (`xp_transactions`)**:
  - Atomic idempotency handled via `award_idempotent_xp` RPC to prevent replay attacks or infinite refresh exploitation.

## 4. Supabase Edge Functions

- `supabase/functions/gemini-proxy`: Secure proxy for Google Gemini AI requests. Validates JWT, verifies user tier from database, logs usage, and calls Gemini using the private `GEMINI_API_KEY` stored in Supabase Secrets.
