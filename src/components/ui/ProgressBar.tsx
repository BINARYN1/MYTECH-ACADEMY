import React from 'react';

export interface ProgressBarProps {
  value: number; // 0 - 100
  max?: number;
  label?: string;
  showPercent?: boolean;
  color?: 'primary' | 'ai' | 'success' | 'cyan' | 'emerald' | 'amber' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showPercent = false,
  color = 'primary',
  size = 'md',
  className = ''
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const heights = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3'
  };

  const colorStyles = {
    primary: 'bg-[#8AB4FF]',
    ai: 'bg-[#B9A2FF]',
    success: 'bg-[#C7F36B]',
    cyan: 'bg-[#8AB4FF]',
    emerald: 'bg-[#C7F36B]',
    amber: 'bg-amber-400',
    purple: 'bg-[#B9A2FF]'
  };

  return (
    <div className={`w-full space-y-1.5 ${className}`}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between text-xs font-mono">
          {label && <span className="text-muted-foreground truncate">{label}</span>}
          {showPercent && <span className="font-semibold text-foreground">{percentage}%</span>}
        </div>
      )}
      <div className={`w-full ${heights[size]} bg-muted rounded-full overflow-hidden`}>
        <div
          className={`h-full ${colorStyles[color]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
