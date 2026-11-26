import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card } from './Card';

export interface StatCardProps {
  title: string;
  value: React.ReactNode;
  subtitle?: string;
  icon: LucideIcon;
  badge?: string;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  badge,
  trend,
  className = ''
}) => (
  <Card className={`p-4 sm:p-5 flex flex-col justify-between space-y-3 ${className}`}>
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
        {title}
      </span>
      <div className="w-7 h-7 rounded-lg bg-muted/80 text-muted-foreground flex items-center justify-center shrink-0">
        <Icon className="w-3.5 h-3.5 text-foreground" />
      </div>
    </div>
    <div>
      <div className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
        {value}
      </div>
      {subtitle && (
        <p className="text-xs text-muted-foreground mt-0.5 truncate">{subtitle}</p>
      )}
    </div>
    {(trend || badge) && (
      <div className="pt-1 flex items-center justify-between text-[11px] font-mono">
        {trend && (
          <span className={trend.isPositive ? 'text-emerald-500 font-medium' : 'text-muted-foreground'}>
            {trend.value}
          </span>
        )}
        {badge && (
          <span className="text-muted-foreground text-[10px] ml-auto">
            {badge}
          </span>
        )}
      </div>
    )}
  </Card>
);
