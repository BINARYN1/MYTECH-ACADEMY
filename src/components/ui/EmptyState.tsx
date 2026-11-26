import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Button } from './Button';

export interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  className = ''
}) => (
  <div className={`flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-xl bg-card border border-border border-dashed space-y-3 ${className}`}>
    <div className="w-10 h-10 rounded-lg bg-muted text-muted-foreground flex items-center justify-center">
      <Icon className="w-5 h-5" />
    </div>
    <div className="max-w-sm space-y-1">
      <h4 className="text-sm font-semibold text-foreground tracking-tight">{title}</h4>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
    {actionLabel && onAction && (
      <div className="pt-2">
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      </div>
    )}
  </div>
);
