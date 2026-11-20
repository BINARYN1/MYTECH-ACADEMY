// ==========================================
// MYTECH ACADEMY — MYLANG FEEDBACK SERVICE
// Direct Student-to-Admin Lesson Feedback System
// ==========================================

import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { StudentFeedbackRecord, FeedbackStatus } from '../types/mylangInteractive';

const STORAGE_KEY = 'mytech_mylang_feedbacks';

export class MyLangFeedbackService {
  /**
   * Talaba dars davomida xatolik yoki taklif yuborishi
   */
  public static async submitFeedback(feedback: {
    userId: string;
    userName: string;
    userEmail: string;
    langCode: string;
    lessonId: string;
    lessonTitle: string;
    feedbackType: 'bug' | 'translation' | 'audio' | 'suggestion';
    message: string;
  }): Promise<{ success: boolean; id: string; error?: string }> {
    const newRecord: StudentFeedbackRecord = {
      id: `fb-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      userId: feedback.userId || 'guest-user',
      userName: feedback.userName || 'Talaba',
      userEmail: feedback.userEmail || 'talaba@mytech.uz',
      langCode: feedback.langCode as any,
      lessonId: feedback.lessonId,
      lessonTitle: feedback.lessonTitle,
      feedbackType: feedback.feedbackType,
      message: feedback.message,
      status: 'new',
      createdAt: new Date().toISOString()
    };

    // 1. Try Supabase insert
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase
          .from('mylang_feedback')
          .insert([
            {
              id: newRecord.id,
              user_id: newRecord.userId,
              user_name: newRecord.userName,
              user_email: newRecord.userEmail,
              lang_code: newRecord.langCode,
              lesson_id: newRecord.lessonId,
              lesson_title: newRecord.lessonTitle,
              feedback_type: newRecord.feedbackType,
              message: newRecord.message,
              status: newRecord.status,
              created_at: newRecord.createdAt
            }
          ]);

        if (!error) {
          this.saveLocalFeedback(newRecord);
          return { success: true, id: newRecord.id };
        }
      } catch (err) {
        console.warn('Supabase feedback insert error, falling back to local storage:', err);
      }
    }

    // 2. Fallback to LocalStorage
    this.saveLocalFeedback(newRecord);
    return { success: true, id: newRecord.id };
  }

  /**
   * Admin panel uchun barcha feedbacklarni yuklash
   */
  public static async getAllFeedbacks(): Promise<StudentFeedbackRecord[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('mylang_feedback')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          return data.map((d: any) => ({
            id: d.id,
            userId: d.user_id,
            userName: d.user_name,
            userEmail: d.user_email,
            langCode: d.lang_code,
            lessonId: d.lesson_id,
            lessonTitle: d.lesson_title,
            feedbackType: d.feedback_type,
            message: d.message,
            status: d.status,
            createdAt: d.created_at,
            adminNotes: d.admin_notes
          }));
        }
      } catch (err) {
        console.warn('Supabase feedback fetch error, using local storage:', err);
      }
    }

    // Fallback to local storage
    return this.getLocalFeedbacks();
  }

  /**
   * Admin tomonidan xabar holatini o'zgartirish (Yangi / Ko'rib chiqilmoqda / Hal qilindi)
   */
  public static async updateStatus(
    id: string, 
    status: FeedbackStatus, 
    adminNotes?: string
  ): Promise<boolean> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase
          .from('mylang_feedback')
          .update({ status, admin_notes: adminNotes })
          .eq('id', id);

        if (!error) {
          this.updateLocalStatus(id, status, adminNotes);
          return true;
        }
      } catch (err) {
        console.warn('Supabase feedback update error:', err);
      }
    }

    this.updateLocalStatus(id, status, adminNotes);
    return true;
  }

  // Local storage helpers
  private static getLocalFeedbacks(): StudentFeedbackRecord[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('LocalStorage read error:', e);
    }
    // Return initial seed feedback so admin has sample data right away
    return [
      {
        id: 'fb-seed-1',
        userId: 'demo-user-1',
        userName: 'Sardorbek Alimov',
        userEmail: 'sardor@gmail.com',
        langCode: 'en',
        lessonId: 'en-a1-food',
        lessonTitle: 'Oziq-ovqat va Taomlar (Food & Drinks)',
        feedbackType: 'translation',
        message: '"Carrot" so\'zining o\'zbekcha tarjimasi sabzi deb juda to\'g\'ri berilgan, lekin misoldagi gapda talaffuz juda tez yangradi.',
        status: 'investigating',
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
        adminNotes: 'Audio tezligi 0.9x ga tushirildi.'
      },
      {
        id: 'fb-seed-2',
        userId: 'demo-user-2',
        userName: 'Dildora Rahimova',
        userEmail: 'dildora@gmail.com',
        langCode: 'ja',
        lessonId: 'ja-a1-greetings',
        lessonTitle: 'Salomlashish va Odob (Greetings)',
        feedbackType: 'suggestion',
        message: 'Yapon tili A1 darsiga Hiragana belgilari bilan birga Romaji o\'qilishini ham doimiy ko\'rinib turadigan qilsangiz yangi boshlovchilar uchun yanada qulay bo\'lardi.',
        status: 'resolved',
        createdAt: new Date(Date.now() - 3600000 * 20).toISOString(),
        adminNotes: 'Romaji badge barcha yaponcha kartalarga qo\'shildi.'
      }
    ];
  }

  private static saveLocalFeedback(record: StudentFeedbackRecord): void {
    try {
      const current = this.getLocalFeedbacks();
      const updated = [record, ...current];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }

  private static updateLocalStatus(id: string, status: FeedbackStatus, adminNotes?: string): void {
    try {
      const current = this.getLocalFeedbacks();
      const updated = current.map(item => 
        item.id === id ? { ...item, status, adminNotes: adminNotes ?? item.adminNotes } : item
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn('LocalStorage update error:', e);
    }
  }
}
