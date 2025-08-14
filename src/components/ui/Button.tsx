import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    variant = 'primary', 
    size = 'md', 
    fullWidth = false, 
    loading = false, 
    className = '', 
    children, 
    disabled,
    ...props 
  }, ref) => {
    const baseClasses = [
      'inline-flex items-center justify-center font-semibold',
      'transition-standard focus-ring rounded-md',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      'hover-lift hover-glow'
    ];

    const variantClasses = {
      primary: [
        'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]',
        'text-white shadow-2',
        'hover:shadow-3'
      ],
      secondary: [
        'glass-surface text-[var(--color-text-secondary)]',
        'shadow-1 hover:shadow-2'
      ],
      danger: [
        'bg-gradient-to-r from-[var(--color-error)] to-red-600',
        'text-white shadow-2',
        'hover:shadow-3'
      ],
      ghost: [
        'text-[var(--color-text-secondary)]',
        'hover:bg-[var(--glass-surface)]'
      ]
    };

    const sizeClasses = {
      sm: 'px-3 py-2 text-sm h-8',
      md: 'px-6 py-3 text-base h-12',
      lg: 'px-8 py-4 text-lg h-14'
    };

    const widthClasses = fullWidth ? 'w-full' : '';

    const classes = [
      ...baseClasses,
      ...variantClasses[variant],
      sizeClasses[size],
      widthClasses,
      className
    ].filter(Boolean).join(' ');

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg 
            className="animate-spin -ml-1 mr-3 h-5 w-5" 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24"
          >
            <circle 
              className="opacity-25" 
              cx="12" 
              cy="12" 
              r="10" 
              stroke="currentColor" 
              strokeWidth="4"
            />
            <path 
              className="opacity-75" 
              fill="currentColor" 
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;