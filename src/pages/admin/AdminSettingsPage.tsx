// ============================================================================
// MYTECH ACADEMY — ADMIN SETTINGS & AUDIT LOGS
// Security Settings, Database Migration Guide & Immutable Audit Trail
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  Settings,
  Shield,
  FileText,
  RefreshCw,
  Copy,
  Check,
  Lock,
  Database,
  Terminal,
  Clock
} from 'lucide-react';
import { AdminService } from '../../services/adminService';
import { AdminAuditLog } from '../../types/admin';

export const AdminSettingsPage: React.FC = () => {
  const [logs, setLogs] = useState<AdminAuditLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedSql, setCopiedSql] = useState(false);

  const fetchLogs = async () => {
    setIsLoading(true);
    try {
      const res = await AdminService.getAuditLogs(50);
      setLogs(res.logs);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const sampleSqlSnippet = `-- Yangi admin qo'shish yoki mavjud userni admin qilish:
SELECT public.set_user_as_admin('admin@mytech.academy');`;

  const handleCopySql = () => {
    navigator.clipboard.writeText(sampleSqlSnippet);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2.5">
            <Settings className="w-7 h-7 text-primary" />
            <span>Tizim Sozlamalari va Audit Jurnali</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Admin harakatlari nazorati, ma'lumotlar bazasi migratsiyasi va xavfsizlik protokollari
          </p>
        </div>
        <button
          onClick={fetchLogs}
          disabled={isLoading}
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Auditni yangilash</span>
        </button>
      </div>

      {/* Database Schema Setup Instruction Box */}
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-blue-500" />
            <h3 className="font-bold text-sm text-foreground">
              Supabase Bazasini Sozlash va Admin Tayinlash
            </h3>
          </div>
          <button
            onClick={handleCopySql}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition"
          >
            {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSql ? 'Nusxa olindi!' : 'SQL buyrug\'ini nusxalash'}</span>
          </button>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Barcha 10 ta jadval, avtomatik triggerlar va RLS xavfsizlik qoidalari loyihadagi quyidagi faylda to'liq jamlangan:
          <code className="block mt-1 font-mono bg-muted p-2 rounded-xl text-primary text-xs">
            supabase/migrations/001_initial_schema.sql
          </code>
        </p>
        <div className="p-3 rounded-2xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto">
          <pre>{sampleSqlSnippet}</pre>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        <h3 className="font-bold text-sm text-foreground flex items-center gap-2 mb-4">
          <Shield className="w-4 h-4 text-emerald-500" />
          <span>Admin Harakatlari Audit Jurnali (admin_audit_logs)</span>
        </h3>

        {isLoading ? (
          <div className="py-12 text-center text-muted-foreground">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-primary" />
            <span className="text-xs">Audit yozuvlari yuklanmoqda...</span>
          </div>
        ) : logs.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            <Clock className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="font-semibold text-foreground">Audit jurnali hozircha bo'sh</p>
            <p className="text-xs mt-1">Admin har qanday o'zgarish (rol berish, status o'zgartirish) bajarganda bu yerda qayd etiladi.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {logs.map((log) => {
              const timeStr = new Date(log.created_at).toLocaleDateString('uz-UZ', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              });

              return (
                <div
                  key={log.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-2xl bg-muted/30 border border-border text-xs gap-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <div>
                      <span className="font-bold text-foreground mr-2">{log.action}</span>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        Ma'mur: {log.admin_email}
                      </span>
                    </div>
                  </div>
                  <div className="text-right font-mono text-muted-foreground text-[11px]">
                    {timeStr}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
