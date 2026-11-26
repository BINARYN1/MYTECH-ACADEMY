import React from 'react';
import { Badge } from './Badge';

export interface PageHeaderProps {
  badge?: string;
  badgeVariant?: 'default' | 'cyan' | 'secondary' | 'outline' | 'success' | 'purple';
  badgeIcon?: React.ReactNode;
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  badgeVariant = 'default',
  badgeIcon,
  title,
  description,
  actions,
  children,
  className = ''
}) => (
  <div className={`p-6 sm:p-7 rounded-xl bg-card border border-border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 ${className}`}>
    <div className="space-y-1.5 max-w-2xl">
      {badge && (
        <Badge variant={badgeVariant} size="sm" className="mb-1">
          {badgeIcon && <span className="mr-1">{badgeIcon}</span>}
          {badge}
        </Badge>
      )}
      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
        {title}
      </h1>
      {description && (
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </div>
    {actions && (
      <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start md:self-auto">
        {actions}
      </div>
    )}
    {children}
  </div>
);
