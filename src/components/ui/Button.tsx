import { forwardRef, type ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

const variantClass: Record<ButtonVariant, string> = {
  primary: 'border-app-indigo bg-app-indigo text-white hover:bg-[#6f7aee] focus:ring-app-indigo/35',
  secondary: 'border-app-line bg-white/[0.03] text-white hover:bg-white/[0.06] focus:ring-white/15',
  danger: 'border-app-danger/25 bg-app-danger/10 text-app-danger hover:bg-app-danger/15 focus:ring-app-danger/25',
  ghost: 'border-transparent bg-transparent text-app-muted hover:bg-white/[0.05] hover:text-white focus:ring-white/15',
};

const sizeClass: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-sm',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'secondary', size = 'md', fullWidth, type = 'button', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={`inline-flex items-center justify-center gap-2 rounded-full border font-medium outline-none transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus:ring-4 ${variantClass[variant]} ${sizeClass[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
