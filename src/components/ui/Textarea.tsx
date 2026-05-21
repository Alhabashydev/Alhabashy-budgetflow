import { forwardRef, type TextareaHTMLAttributes } from 'react';

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const textareaId = id ?? props.name;
    return (
      <label className="block space-y-2" htmlFor={textareaId}>
        {label ? <span className="text-sm font-medium text-white">{label}</span> : null}
        <textarea
          id={textareaId}
          ref={ref}
          className={`min-h-24 w-full resize-none rounded-[10px] border border-app-line bg-white/[0.035] px-4 py-3 text-sm text-white outline-none transition placeholder:text-app-faint focus:border-app-indigo/70 focus:ring-4 focus:ring-app-indigo/15 ${className}`}
          {...props}
        />
        {error ? <span className="text-xs text-app-danger">{error}</span> : null}
      </label>
    );
  },
);

Textarea.displayName = 'Textarea';
