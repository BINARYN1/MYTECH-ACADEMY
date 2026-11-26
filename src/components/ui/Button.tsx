import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link' | 'ai';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', loading = false, disabled, icon, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]';

    const variants = {
      primary: 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm border border-transparent font-semibold',
      ai: 'bg-[#B9A2FF] text-[#080B12] hover:bg-[#B9A2FF]/90 font-semibold shadow-sm border border-transparent',
      secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border/80',
      outline: 'bg-transparent text-foreground border border-border hover:bg-muted/70 hover:border-foreground/20',
      ghost: 'bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted/60',
      destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm',
      link: 'text-primary underline-offset-4 hover:underline p-0 h-auto font-normal'
    };

    const sizes = {
      sm: 'h-8 px-3 rounded-lg text-xs gap-1.5',
      md: 'h-9 px-4 rounded-lg text-xs gap-2',
      lg: 'h-10 px-5 rounded-lg text-sm gap-2.5',
      icon: 'h-9 w-9 rounded-lg p-0'
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {loading ? (
          <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin shrink-0" />
        ) : icon ? (
          <span className="shrink-0">{icon}</span>
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
