// ============================================================================
// MYTECH ACADEMY — AI MODELS MANAGEMENT CATALOG
// Model Identifiers, Token Limits, Daily Quotas & Provider Status
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  Cpu,
  RefreshCw,
  Plus,
  CheckCircle2,
  XCircle,
  Zap,
  Shield,
  Layers,
  Sparkles
} from 'lucide-react';
import { AdminService } from '../../services/adminService';
import { AIModelRecord } from '../../types/admin';

export const AdminAIModelsPage: React.FC = () => {
  const [models, setModels] = useState<AIModelRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchModels = async () => {
    setIsLoading(true);
    try {
      const res = await AdminService.getAIModelsCatalog();
      setModels(res.models);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchModels();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2.5">
            <Cpu className="w-7 h-7 text-primary" />
            <span>AI Modellari Katalogi</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            MYTECH ACADEMY platformasidagi barcha rasmiy sun'iy intellekt arxitekturalari
          </p>
        </div>
        <button
          onClick={fetchModels}
          disabled={isLoading}
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Modellarni yangilash</span>
        </button>
      </div>

      {/* Models Table */}
      <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground font-mono uppercase text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Model Nomi & Kodi</th>
                <th className="py-3.5 px-4">Darajasi (Tier)</th>
                <th className="py-3.5 px-4">Provayder</th>
                <th className="py-3.5 px-4">Model Identifier</th>
                <th className="py-3.5 px-4">Token Limiti</th>
                <th className="py-3.5 px-4">Kunlik Limit</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Tavsifi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-muted-foreground">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-primary" />
                    <span>Modellar yuklanmoqda...</span>
                  </td>
                </tr>
              ) : models.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-muted-foreground">
                    <Cpu className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="font-semibold text-foreground">Modellar topilmadi</p>
                    <p className="text-[11px] mt-1">
                      <code className="font-mono">ai_models</code> jadvalida yozuvlar yo'q. SQL skriptini ishga tushiring.
                    </p>
                  </td>
                </tr>
              ) : (
                models.map((m) => (
                  <tr key={m.id} className="hover:bg-muted/40 transition">
                    <td className="py-3 px-4">
                      <div>
                        <span className="font-bold text-foreground block">{m.name}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">{m.code}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20 text-[10px] font-mono font-bold">
                        {m.tier_level}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-muted-foreground">
                      {m.provider}
                    </td>
                    <td className="py-3 px-4 font-mono font-semibold text-foreground">
                      {m.model_identifier}
                    </td>
                    <td className="py-3 px-4 font-mono text-muted-foreground">
                      {m.max_tokens_per_req.toLocaleString()} tokens
                    </td>
                    <td className="py-3 px-4 font-mono text-cyan-500 font-bold">
                      {m.daily_request_limit} req/kun
                    </td>
                    <td className="py-3 px-4">
                      {m.is_active ? (
                        <span className="inline-flex items-center gap-1 text-emerald-500 font-semibold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Faol</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-500 font-semibold text-[11px]">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Nofaol</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-muted-foreground max-w-xs truncate text-[11px]">
                      {m.description}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
