import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    label, 
    error, 
    helperText, 
    fullWidth = false, 
    className = '', 
    id,
    ...props 
  }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    
    const baseClasses = [
      'glass-surface rounded-md px-4 py-3',
      'text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)]',
      'transition-standard focus-ring',
      'border-0 focus:border-2 focus:border-[var(--color-primary)]',
      'disabled:opacity-50 disabled:cursor-not-allowed'
    ];

    const errorClasses = error ? [
      'border-2 border-[var(--color-error)]',
      'focus:border-[var(--color-error)]'
    ] : [];

    const widthClasses = fullWidth ? 'w-full' : '';

    const classes = [
      ...baseClasses,
      ...errorClasses,
      widthClasses,
      className
    ].filter(Boolean).join(' ');

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label 
            htmlFor={inputId}
            className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={classes}
          {...props}
        />
        {error && (
          <p className="mt-2 text-sm text-[var(--color-error)]">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;