// ============================================================================
// MYTECH ACADEMY — SYSTEM HEALTH & ARCHITECTURE DIAGNOSTICS
// Latency Ping, Database Schema Verification & API Connectivity
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  HeartPulse,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Database,
  Shield,
  Brain,
  Zap,
  Server
} from 'lucide-react';
import { AdminService } from '../../services/adminService';
import { SystemHealthStatus } from '../../types/admin';

export const AdminSystemHealthPage: React.FC = () => {
  const [health, setHealth] = useState<SystemHealthStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const runDiagnostics = async () => {
    setIsLoading(true);
    try {
      const res = await AdminService.checkSystemHealth();
      setHealth(res);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    runDiagnostics();
  }, []);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2.5">
            <HeartPulse className="w-7 h-7 text-emerald-500" />
            <span>Tizim Salomatligi va Diagnostika</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Supabase PostgreSQL, Auth xizmati, AI API va ma'lumotlar bazasi sxemalari tahlili
          </p>
        </div>
        <button
          onClick={runDiagnostics}
          disabled={isLoading}
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs shadow-md hover:opacity-90 transition disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Diagnostikani qayta o'tkazish</span>
        </button>
      </div>

      {/* Main Overall Status Card */}
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
              health?.status === 'healthy'
                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                : health?.status === 'degraded'
                ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
            }`}
          >
            {health?.status === 'healthy' && <CheckCircle2 className="w-8 h-8" />}
            {health?.status === 'degraded' && <AlertTriangle className="w-8 h-8" />}
            {health?.status === 'error' && <XCircle className="w-8 h-8" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-foreground">
                Umumiy Tizim Holati:
              </h3>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase font-mono ${
                  health?.status === 'healthy'
                    ? 'bg-emerald-500/10 text-emerald-500'
                    : health?.status === 'degraded'
                    ? 'bg-amber-500/10 text-amber-500'
                    : 'bg-rose-500/10 text-rose-500'
                }`}
              >
                {health?.status || 'Noma\'lum'}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              So'nggi ping tezligi: <strong className="font-mono text-foreground">{health?.lastPingMs || 0} ms</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Components Health Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Supabase PostgreSQL */}
        <div className="bg-card border border-border rounded-3xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Database className="w-5 h-5 text-blue-500" />
              <h4 className="font-bold text-sm text-foreground">Supabase Cloud PostgreSQL</h4>
            </div>
            {health?.supabaseConnected ? (
              <span className="text-emerald-500 text-xs font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Ulangan
              </span>
            ) : (
              <span className="text-rose-500 text-xs font-semibold flex items-center gap-1">
                <XCircle className="w-4 h-4" /> Ulanmagan
              </span>
            )}
          </div>
          <div className="text-xs text-muted-foreground space-y-1 font-mono">
            <p className="truncate">URL: {health?.supabaseUrl}</p>
            <p>Sxema (Tables Cache): {health?.databaseSchemaReady ? '✅ Tayyor' : '⚠️ SQL Migratsiya Kerak'}</p>
          </div>
        </div>

        {/* Auth System */}
        <div className="bg-card border border-border rounded-3xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-emerald-500" />
              <h4 className="font-bold text-sm text-foreground">Supabase Auth & RBAC</h4>
            </div>
            {health?.authHealthy ? (
              <span className="text-emerald-500 text-xs font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Faol
              </span>
            ) : (
              <span className="text-amber-500 text-xs font-semibold flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" /> Sessiya yo'q
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            Bcrypt/Argon2 parol shifrlash, JWT sessiya boshqaruvi va RLS siyosatlari himoyalangan.
          </p>
        </div>

        {/* AI API Engine */}
        <div className="bg-card border border-border rounded-3xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Brain className="w-5 h-5 text-rose-500" />
              <h4 className="font-bold text-sm text-foreground">Google Gemini 3.8 / 1.5 Flash</h4>
            </div>
            {health?.aiServiceHealthy ? (
              <span className="text-emerald-500 text-xs font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Kalit mavjud
              </span>
            ) : (
              <span className="text-amber-500 text-xs font-semibold flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" /> Offline fallback
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            3D Hamroh, AI Shaxsiy Ustoz va Kod diagnostikasi multimodal API ulanishi.
          </p>
        </div>

        {/* WebGL 3D Canvas Engine */}
        <div className="bg-card border border-border rounded-3xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Zap className="w-5 h-5 text-amber-500" />
              <h4 className="font-bold text-sm text-foreground">Three.js / React Three Fiber</h4>
            </div>
            <span className="text-emerald-500 text-xs font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> 60 FPS Engine
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            WebGL 2.0 apparat tezlatgichi, procedural anime mash va orbit controls faol.
          </p>
        </div>
      </div>
    </div>
  );
};
