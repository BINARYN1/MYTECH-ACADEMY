import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'primary' | 'ai' | 'cyan' | 'success' | 'warning' | 'destructive' | 'purple';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  className = '',
  variant = 'default',
  size = 'sm',
  children,
  ...props
}) => {
  const base = 'inline-flex items-center font-mono font-medium rounded-md border transition-colors select-none';

  const variants = {
    default: 'bg-primary/10 text-primary border-primary/25',
    primary: 'bg-[#8AB4FF]/10 text-[#8AB4FF] border-[#8AB4FF]/25',
    ai: 'bg-[#B9A2FF]/10 text-[#B9A2FF] border-[#B9A2FF]/25',
    secondary: 'bg-secondary text-secondary-foreground border-border',
    outline: 'bg-transparent text-muted-foreground border-border',
    cyan: 'bg-[#8AB4FF]/10 text-[#8AB4FF] border-[#8AB4FF]/25',
    success: 'bg-[#C7F36B]/10 text-[#C7F36B] border-[#C7F36B]/25',
    warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    destructive: 'bg-destructive/10 text-destructive border-destructive/20',
    purple: 'bg-[#B9A2FF]/10 text-[#B9A2FF] border-[#B9A2FF]/25'
  };

  const sizes = {
    sm: 'px-1.5 py-0.5 text-[10px] leading-tight gap-1',
    md: 'px-2 py-0.5 text-xs gap-1.5'
  };

  return (
    <span className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </span>
  );
};
