import React from 'react';
import { Search, X } from 'lucide-react';

export interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
  showKbd?: boolean;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className = '', value, onChange, onClear, showKbd = false, placeholder = "Qidirish...", ...props }, ref) => (
    <div className={`relative flex items-center w-full ${className}`}>
      <Search className="w-3.5 h-3.5 absolute left-3 text-muted-foreground pointer-events-none" />
      <input
        ref={ref}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full h-9 rounded-lg bg-muted/40 border border-input pl-9 pr-9 text-xs text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:bg-background focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary"
        {...props}
      />
      {value && onClear ? (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-3 p-0.5 text-muted-foreground hover:text-foreground rounded"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      ) : showKbd ? (
        <kbd className="absolute right-2.5 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground bg-background border border-border rounded pointer-events-none">
          Ctrl K
        </kbd>
      ) : null}
    </div>
  )
);
SearchInput.displayName = 'SearchInput';
