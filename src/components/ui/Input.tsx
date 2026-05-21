import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  hint?: string;
  leading?: ReactNode;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leading, className = '', id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <label className="block space-y-2" htmlFor={inputId}>
        {label ? <span className="text-sm font-medium text-white">{label}</span> : null}
        <span className="relative block">
          {leading ? <span className="absolute inset-y-0 start-3 flex items-center text-app-faint">{leading}</span> : null}
          <input
            id={inputId}
            ref={ref}
            className={`h-12 w-full rounded-[10px] border border-app-line bg-white/[0.035] px-4 text-sm text-white outline-none transition placeholder:text-app-faint focus:border-app-indigo/70 focus:ring-4 focus:ring-app-indigo/15 ${leading ? 'ps-10' : ''} ${className}`}
            {...props}
          />
        </span>
        {error ? <span className="text-xs text-app-danger">{error}</span> : null}
        {!error && hint ? <span className="text-xs text-app-faint">{hint}</span> : null}
      </label>
    );
  },
);

Input.displayName = 'Input';
