// ============================================================================
// MYTECH ACADEMY — PROJECTS MONITOR
// ============================================================================

import React, { useState, useEffect } from 'react';
import { FolderGit2, RefreshCw, Star, Code2, ExternalLink } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

export const AdminProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProjects = async () => {
    setIsLoading(true);
    if (!isSupabaseConfigured || !supabase) {
      // Fallback: Read local projects
      try {
        const stored = localStorage.getItem('mytech_academy_progress');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.savedProjects && parsed.savedProjects.length > 0) {
            setProjects(parsed.savedProjects.map((p: any) => ({
              id: p.id,
              title: p.title,
              description: p.description,
              language: p.language,
              is_public: true,
              stars_count: 5,
              created_at: p.createdAt,
              profiles: { username: 'Lokal Talaba' }
            })));
            setIsLoading(false);
            return;
          }
        }
      } catch (_) {}
      setIsLoading(false);
      return;
    }

    try {
      const { data } = await supabase
        .from('projects')
        .select(`
          id,
          title,
          description,
          language,
          is_public,
          stars_count,
          created_at,
          profiles:user_id ( username, email )
        `)
        .order('created_at', { ascending: false });

      setProjects(data || []);
    } catch (_) {}
    setIsLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2.5">
            <FolderGit2 className="w-7 h-7 text-fuchsia-500" />
            <span>Foydalanuvchilar Loyihalari Monitoringi</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Amaliy laboratoriyada yaratilgan va saqlangan mustaqil IT loyihalar
          </p>
        </div>
        <button
          onClick={fetchProjects}
          disabled={isLoading}
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Yangilash</span>
        </button>
      </div>

      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        {isLoading ? (
          <div className="py-12 text-center text-muted-foreground">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-primary" />
            <span className="text-xs">Loyihalar yuklanmoqda...</span>
          </div>
        ) : projects.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            <FolderGit2 className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="font-semibold text-foreground">Hozircha loyihalar mavjud emas</p>
            <p className="text-xs mt-1">Talabalar Playground bo'limida kod yozib saqlaganda bu yerda paydo bo'ladi.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((proj) => (
              <div key={proj.id} className="p-4 rounded-2xl bg-muted/40 border border-border flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-foreground text-sm">{proj.title}</h4>
                    <span className="px-2 py-0.5 rounded bg-muted text-[10px] font-mono text-muted-foreground">
                      {proj.language}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                    {proj.description || 'Tavsif berilmagan'}
                  </p>
                </div>
                <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="font-mono">Muallif: {proj.profiles?.username || 'Talaba'}</span>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{proj.stars_count || 0}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
