import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, icon, ...props }, ref) => (
    <div className="w-full space-y-1">
      {label && (
        <label className="block text-xs font-medium text-foreground">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span className="absolute left-3 text-muted-foreground pointer-events-none">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          className={`w-full h-9 rounded-lg bg-background border border-input px-3 text-xs text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50 ${
            icon ? 'pl-9' : ''
          } ${error ? 'border-destructive focus-visible:ring-destructive' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-[11px] text-destructive">{error}</p>}
    </div>
  )
);
Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = '', label, error, ...props }, ref) => (
    <div className="w-full space-y-1">
      {label && (
        <label className="block text-xs font-medium text-foreground">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={`w-full min-h-[80px] rounded-lg bg-background border border-input p-3 text-xs text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? 'border-destructive' : ''
        } ${className}`}
        {...props}
      />
      {error && <p className="text-[11px] text-destructive">{error}</p>}
    </div>
  )
);
Textarea.displayName = 'Textarea';
