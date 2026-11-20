import React, { useState } from 'react';
import { X, Send, AlertTriangle, MessageSquare, Volume2, Lightbulb, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MyLangFeedbackService } from '../../services/myLangFeedbackService';
import { FeedbackType } from '../../types/mylangInteractive';

interface MyLangFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  langCode: string;
  lessonId: string;
  lessonTitle: string;
}

export const MyLangFeedbackModal: React.FC<MyLangFeedbackModalProps> = ({
  isOpen,
  onClose,
  langCode,
  lessonId,
  lessonTitle
}) => {
  const { user } = useAuth();
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('translation');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await MyLangFeedbackService.submitFeedback({
        userId: user?.id || 'guest-user',
        userName: user?.name || 'Talaba',
        userEmail: user?.email || 'talaba@mytech.uz',
        langCode,
        lessonId,
        lessonTitle,
        feedbackType,
        message: message.trim()
      });
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setMessage('');
        onClose();
      }, 1800);
    } catch (err) {
      console.error('Feedback error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const types: { id: FeedbackType; label: string; icon: any; color: string }[] = [
    { id: 'translation', label: 'Tarjima xatosi', icon: MessageSquare, color: 'text-amber-500' },
    { id: 'audio', label: 'Audio muammosi', icon: Volume2, color: 'text-cyan-500' },
    { id: 'bug', label: 'Dastur xatoligi', icon: AlertTriangle, color: 'text-rose-500' },
    { id: 'suggestion', label: 'Yangi taklif / g\'oya', icon: Lightbulb, color: 'text-emerald-500' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-card border border-border rounded-3xl p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition"
        >
          <X className="w-4 h-4" />
        </button>

        {isSubmitted ? (
          <div className="py-10 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-black text-foreground">
              Rahmat! Xabaringiz qabul qilindi.
            </h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Sizning fikringiz MYTECH metodistlari va adminlari tomonidan ko'rib chiqiladi.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary mb-1 uppercase">
                <span>MYLANG Ta'lim Sifati</span>
              </div>
              <h3 className="text-lg font-black text-foreground">
                Dars yuzasidan fikr yoki xabar qoldirish
              </h3>
              <p className="text-xs text-muted-foreground font-mono mt-0.5">
                Dars: <span className="text-foreground font-semibold">{lessonTitle}</span>
              </p>
            </div>

            {/* Type selector */}
            <div className="grid grid-cols-2 gap-2">
              {types.map(t => {
                const Icon = t.icon;
                const isSelected = feedbackType === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setFeedbackType(t.id)}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-all text-xs font-semibold ${
                      isSelected
                        ? 'bg-primary/10 border-primary text-foreground shadow-xs'
                        : 'bg-muted/30 border-border text-muted-foreground hover:bg-muted/60'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${t.color}`} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Message input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-muted-foreground">
                Xabaringiz tavsifi:
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Qaysi so'z yoki mashqda kamchilik ko'rdingiz? Batafsil yozsangiz, tezroq tuzatamiz..."
                rows={4}
                required
                className="w-full bg-muted/40 border border-border rounded-2xl p-3.5 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-bold text-muted-foreground hover:bg-muted transition"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                disabled={!message.trim() || isSubmitting}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs flex items-center gap-2 shadow-sm hover:opacity-95 disabled:opacity-50 transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Yuborilmoqda...' : 'Yuborish'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
