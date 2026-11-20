// ============================================================================
// MYTECH ACADEMY — SUPER ADMIN MYLANG FEEDBACK MANAGEMENT
// Review Student Issue Reports & Suggestions (Zero User Chat Data Exposed)
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  AlertTriangle,
  Volume2,
  Lightbulb,
  CheckCircle2,
  Clock,
  Filter,
  Search,
  RefreshCw,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Edit2,
  Save,
  X
} from 'lucide-react';
import { MyLangFeedbackService } from '../../services/myLangFeedbackService';
import { StudentFeedbackRecord, FeedbackStatus, FeedbackType } from '../../types/mylangInteractive';
import { SUPPORTED_LANGUAGES } from '../../data/languages/myLangCurriculum';
import { useToast } from '../../context/ModalContext';

export const AdminMyLangFeedbackPage: React.FC = () => {
  const showToast = useToast();
  const [feedbacks, setFeedbacks] = useState<StudentFeedbackRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLang, setSelectedLang] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Edit modal
  const [editingItem, setEditingItem] = useState<StudentFeedbackRecord | null>(null);
  const [newStatus, setNewStatus] = useState<FeedbackStatus>('new');
  const [adminNotes, setAdminNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const loadFeedbacks = async () => {
    setIsLoading(true);
    try {
      const data = await MyLangFeedbackService.getAllFeedbacks();
      setFeedbacks(data);
    } catch (err) {
      console.error('Error loading feedbacks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const handleOpenEdit = (item: StudentFeedbackRecord) => {
    setEditingItem(item);
    setNewStatus(item.status);
    setAdminNotes(item.adminNotes || '');
  };

  const handleSaveStatus = async () => {
    if (!editingItem) return;
    setIsSaving(true);
    try {
      await MyLangFeedbackService.updateStatus(editingItem.id, newStatus, adminNotes);
      showToast('Xabar holati muvaffaqiyatli yangilandi', 'success');
      setFeedbacks(prev => prev.map(f => f.id === editingItem.id ? { ...f, status: newStatus, adminNotes } : f));
      setEditingItem(null);
    } catch (e) {
      showToast('Yangilashda xatolik yuz berdi', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const filteredFeedbacks = feedbacks.filter(f => {
    if (selectedLang !== 'all' && f.langCode !== selectedLang) return false;
    if (selectedStatus !== 'all' && f.status !== selectedStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        f.message.toLowerCase().includes(q) ||
        f.userName.toLowerCase().includes(q) ||
        f.lessonTitle.toLowerCase().includes(q) ||
        f.userEmail.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const stats = {
    total: feedbacks.length,
    new: feedbacks.filter(f => f.status === 'new').length,
    investigating: feedbacks.filter(f => f.status === 'investigating').length,
    resolved: feedbacks.filter(f => f.status === 'resolved').length
  };

  const getTypeBadge = (type: FeedbackType) => {
    switch (type) {
      case 'translation':
        return <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] font-bold">Tarjima</span>;
      case 'audio':
        return <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 text-[10px] font-bold">Audio</span>;
      case 'bug':
        return <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20 text-[10px] font-bold">Xatolik</span>;
      case 'suggestion':
        return <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-bold">Taklif</span>;
    }
  };

  const getStatusBadge = (status: FeedbackStatus) => {
    switch (status) {
      case 'new':
        return <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20 text-[10px] font-bold">Yangi</span>;
      case 'investigating':
        return <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] font-bold">Ko'rib chiqilmoqda</span>;
      case 'resolved':
        return <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-bold">Hal qilindi</span>;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary text-xs font-mono font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>MYLANG TA'LIM SIFATI NAZORATI</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
            MYLANG Taklif va Xabarlar Boshqaruvi
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
            Talabalarning darslar, tarjimalar, audioliklar yuzasidan yuborgan xabarlari. Foydalanuvchilarning shaxsiy chatlari saqlanmaydi va ko'rinmaydi — faqat ta'lim sifati bilan bog'liq xabarlar.
          </p>
        </div>

        <button
          onClick={loadFeedbacks}
          disabled={isLoading}
          className="px-4 py-2.5 rounded-2xl bg-muted hover:bg-muted/80 text-foreground border border-border font-bold text-xs flex items-center gap-2 transition self-start lg:self-auto cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Yangilash</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-card border border-border space-y-1">
          <span className="text-xs text-muted-foreground font-mono">Jami Xabarlar:</span>
          <div className="text-2xl font-black text-foreground">{stats.total} ta</div>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-rose-500/30 space-y-1">
          <span className="text-xs text-rose-500 font-mono">Yangi Xabarlar:</span>
          <div className="text-2xl font-black text-rose-500">{stats.new} ta</div>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-amber-500/30 space-y-1">
          <span className="text-xs text-amber-500 font-mono">Jarayonda:</span>
          <div className="text-2xl font-black text-amber-500">{stats.investigating} ta</div>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-emerald-500/30 space-y-1">
          <span className="text-xs text-emerald-500 font-mono">Hal Qilingan:</span>
          <div className="text-2xl font-black text-emerald-500">{stats.resolved} ta</div>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="p-4 rounded-2xl bg-card border border-border flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <div className="flex items-center p-1 bg-muted rounded-xl text-xs font-semibold">
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-3 py-1.5 rounded-lg transition ${selectedStatus === 'all' ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground'}`}
            >
              Barchasi
            </button>
            <button
              onClick={() => setSelectedStatus('new')}
              className={`px-3 py-1.5 rounded-lg transition ${selectedStatus === 'new' ? 'bg-card text-rose-500 font-bold shadow-xs' : 'text-muted-foreground'}`}
            >
              Yangi
            </button>
            <button
              onClick={() => setSelectedStatus('investigating')}
              className={`px-3 py-1.5 rounded-lg transition ${selectedStatus === 'investigating' ? 'bg-card text-amber-500 font-bold shadow-xs' : 'text-muted-foreground'}`}
            >
              Jarayonda
            </button>
            <button
              onClick={() => setSelectedStatus('resolved')}
              className={`px-3 py-1.5 rounded-lg transition ${selectedStatus === 'resolved' ? 'bg-card text-emerald-500 font-bold shadow-xs' : 'text-muted-foreground'}`}
            >
              Hal qilingan
            </button>
          </div>

          {/* Language filter */}
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            className="bg-muted border border-border text-xs text-foreground font-semibold rounded-xl px-3 py-2 outline-none"
          >
            <option value="all">Barcha Tillar</option>
            {SUPPORTED_LANGUAGES.map(l => (
              <option key={l.code} value={l.code}>
                {l.flag} {l.nameUz} ({l.code.toUpperCase()})
              </option>
            ))}
          </select>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Xabarlardan qidirish..."
            className="w-full bg-muted border border-border rounded-xl pl-9 pr-3 py-2 text-xs text-foreground placeholder:text-muted-foreground outline-none"
          />
        </div>
      </div>

      {/* Feedbacks Table */}
      <div className="rounded-2xl bg-card border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground font-mono uppercase text-[11px]">
              <tr>
                <th className="p-4">Talaba</th>
                <th className="p-4">Til & Dars</th>
                <th className="p-4">Turi</th>
                <th className="p-4">Xabar mazmuni</th>
                <th className="p-4">Holati</th>
                <th className="p-4 text-right">Amal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-sans">
              {filteredFeedbacks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-muted-foreground">
                    Hech qanday xabar topilmadi.
                  </td>
                </tr>
              ) : (
                filteredFeedbacks.map((item) => (
                  <tr key={item.id} className="hover:bg-muted/30 transition">
                    <td className="p-4">
                      <div className="font-bold text-foreground">{item.userName}</div>
                      <div className="text-[11px] text-muted-foreground font-mono">{item.userEmail}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-foreground uppercase font-mono">{item.langCode}</div>
                      <div className="text-[11px] text-muted-foreground truncate max-w-[160px]">{item.lessonTitle}</div>
                    </td>
                    <td className="p-4">
                      {getTypeBadge(item.feedbackType)}
                    </td>
                    <td className="p-4 max-w-sm">
                      <p className="text-foreground leading-relaxed line-clamp-2">
                        {item.message}
                      </p>
                      {item.adminNotes && (
                        <div className="mt-1 text-[11px] text-primary italic font-mono">
                          Admin izohi: {item.adminNotes}
                        </div>
                      )}
                    </td>
                    <td className="p-4">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleOpenEdit(item)}
                        className="px-3 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-bold text-xs inline-flex items-center gap-1 transition cursor-pointer"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>Holatni o'zgartirish</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Status Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-card border border-border rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-foreground">
                Xabar holatini yangilash
              </h3>
              <button
                onClick={() => setEditingItem(null)}
                className="p-1 rounded-xl text-muted-foreground hover:bg-muted"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-muted/40 border border-border space-y-1 text-xs">
              <div className="font-bold text-foreground">{editingItem.userName} ({editingItem.langCode.toUpperCase()})</div>
              <p className="text-muted-foreground">{editingItem.message}</p>
            </div>

            {/* Status Picker */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground">Yangi holat:</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setNewStatus('new')}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition ${
                    newStatus === 'new' ? 'bg-rose-500/10 border-rose-500 text-rose-500' : 'bg-muted/30 border-border text-muted-foreground'
                  }`}
                >
                  Yangi
                </button>
                <button
                  type="button"
                  onClick={() => setNewStatus('investigating')}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition ${
                    newStatus === 'investigating' ? 'bg-amber-500/10 border-amber-500 text-amber-500' : 'bg-muted/30 border-border text-muted-foreground'
                  }`}
                >
                  Jarayonda
                </button>
                <button
                  type="button"
                  onClick={() => setNewStatus('resolved')}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition ${
                    newStatus === 'resolved' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : 'bg-muted/30 border-border text-muted-foreground'
                  }`}
                >
                  Hal qilindi
                </button>
              </div>
            </div>

            {/* Admin notes */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground">Admin xulosasi (ixtiyoriy):</label>
              <input
                type="text"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Misol: Lug'at tarjimasi yangilandi..."
                className="w-full bg-muted border border-border rounded-xl px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-muted-foreground hover:bg-muted"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleSaveStatus}
                disabled={isSaving}
                className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-sm hover:opacity-95"
              >
                {isSaving ? 'Saqlanmoqda...' : 'Saqlash'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
