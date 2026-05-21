import { forwardRef, type ReactNode, type SelectHTMLAttributes } from 'react';

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
  options?: { value: string; label: string }[];
  children?: ReactNode;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, children, className = '', id, ...props }, ref) => {
    const selectId = id ?? props.name;
    return (
      <label className="block space-y-2" htmlFor={selectId}>
        {label ? <span className="text-sm font-medium text-white">{label}</span> : null}
        <select
          id={selectId}
          ref={ref}
          className={`h-12 w-full rounded-[10px] border border-app-line bg-white/[0.035] px-4 text-sm text-white outline-none transition focus:border-app-indigo/70 focus:ring-4 focus:ring-app-indigo/15 ${className}`}
          {...props}
        >
          {options
            ? options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))
            : children}
        </select>
        {error ? <span className="text-xs text-app-danger">{error}</span> : null}
      </label>
    );
  },
);

Select.displayName = 'Select';
