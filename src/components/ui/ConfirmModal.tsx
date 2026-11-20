// ==========================================
// MYTECH ACADEMY — CUSTOM CONFIRMATION MODAL
// Replaces all native browser confirm() dialogs
// Dark/Light Mode, Accessible, Smooth Animations
// ==========================================

import React, { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  Trash2,
  HelpCircle,
  Info,
  X,
  Check
} from 'lucide-react';

export type ConfirmVariant = 'danger' | 'warning' | 'info' | 'primary';

export interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: ConfirmVariant;
  icon?: React.ReactNode;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Tasdiqlash',
  cancelText = 'Bekor qilish',
  variant = 'danger',
  icon
}) => {
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  // Keyboard accessibility: ESC to close, focus management
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Autofocus confirm button
    const timer = setTimeout(() => {
      confirmButtonRef.current?.focus();
    }, 50);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Variant styles
  const getVariantStyles = () => {
    switch (variant) {
      case 'danger':
        return {
          iconBg: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
          defaultIcon: <Trash2 className="w-6 h-6" />,
          confirmBtn: 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/30'
        };
      case 'warning':
        return {
          iconBg: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
          defaultIcon: <AlertTriangle className="w-6 h-6" />,
          confirmBtn: 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/30'
        };
      case 'info':
        return {
          iconBg: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
          defaultIcon: <Info className="w-6 h-6" />,
          confirmBtn: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30'
        };
      case 'primary':
      default:
        return {
          iconBg: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
          defaultIcon: <HelpCircle className="w-6 h-6" />,
          confirmBtn: 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/30'
        };
    }
  };

  const currentVariant = getVariantStyles();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="relative w-full max-w-md bg-card text-card-foreground border border-border rounded-3xl shadow-2xl overflow-hidden p-6 space-y-5 animate-scale-in">
        
        {/* Top Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition"
          aria-label="Yopish"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header with Icon and Title */}
        <div className="flex items-start gap-4 pr-6">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center border flex-shrink-0 shadow-sm ${currentVariant.iconBg}`}
          >
            {icon || currentVariant.defaultIcon}
          </div>
          <div>
            <h3 id="confirm-modal-title" className="text-lg font-bold text-foreground">
              {title}
            </h3>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-border/80">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-muted hover:bg-muted/80 text-foreground transition"
          >
            {cancelText}
          </button>

          <button
            ref={confirmButtonRef}
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-lg flex items-center gap-1.5 ${currentVariant.confirmBtn}`}
          >
            <span>{confirmText}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
