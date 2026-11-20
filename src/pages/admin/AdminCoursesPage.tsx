// ============================================================================
// MYTECH ACADEMY — COURSES & LESSONS MONITORING
// ============================================================================

import React, { useState, useEffect } from 'react';
import { BookOpen, RefreshCw, CheckCircle, Clock, Award, Layers } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

export const AdminCoursesPage: React.FC = () => {
  const [coursesCount, setCoursesCount] = useState<number>(0);
  const [completedStats, setCompletedStats] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCourseData = async () => {
    setIsLoading(true);
    if (!isSupabaseConfigured || !supabase) {
      setIsLoading(false);
      return;
    }

    try {
      // Fetch user_progress summary grouped by course
      const { data } = await supabase
        .from('user_progress')
        .select('course_id, status');

      if (data) {
        const groups: Record<string, { total: number; completed: number }> = {};
        data.forEach((p) => {
          if (!groups[p.course_id]) {
            groups[p.course_id] = { total: 0, completed: 0 };
          }
          groups[p.course_id].total++;
          if (p.status === 'completed') {
            groups[p.course_id].completed++;
          }
        });

        const list = Object.entries(groups).map(([cid, val]) => ({
          courseId: cid,
          total: val.total,
          completed: val.completed,
          completionRate: val.total > 0 ? Math.round((val.completed / val.total) * 100) : 0
        }));

        setCompletedStats(list);
        setCoursesCount(list.length);
      }
    } catch (_) {}
    setIsLoading(false);
  };

  useEffect(() => {
    fetchCourseData();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-foreground flex items-center gap-2.5">
            <BookOpen className="w-7 h-7 text-primary" />
            <span>Kurslar va Darslar Monitoringi</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            O'quvchilar tomonidan o'zlashtirilayotgan dars modullari va tugatish ko'rsatkichlari
          </p>
        </div>
        <button
          onClick={fetchCourseData}
          disabled={isLoading}
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Yangilash</span>
        </button>
      </div>

      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
        <h3 className="font-bold text-sm text-foreground mb-4">
          Kurslar Bo'yicha Progress Statistikalari
        </h3>

        {completedStats.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            <Layers className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="font-semibold text-foreground">Hozircha kurslar bo'yicha ma'lumotlar yo'q</p>
            <p className="text-xs mt-1">Talabalar darslarni o'tishi bilan statistika to'planadi.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedStats.map((c) => (
              <div key={c.courseId} className="p-4 rounded-2xl bg-muted/40 border border-border">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-foreground text-sm uppercase font-mono">{c.courseId}</h4>
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">
                    {c.completionRate}% yakunlandi
                  </span>
                </div>
                <div className="space-y-1.5 text-xs text-muted-foreground">
                  <p>Boshlangan darslar: <strong className="text-foreground">{c.total}</strong></p>
                  <p>Muvaffaqiyatli tugatilgan: <strong className="text-emerald-500">{c.completed}</strong></p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
