import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ 
    label, 
    error, 
    helperText, 
    fullWidth = false, 
    resize = 'vertical',
    className = '', 
    id,
    rows = 4,
    ...props 
  }, ref) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    
    const baseClasses = [
      'glass-surface rounded-md px-4 py-3',
      'text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)]',
      'transition-standard focus-ring',
      'border-0 focus:border-2 focus:border-[var(--color-primary)]',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      'min-h-[140px]'
    ];

    const errorClasses = error ? [
      'border-2 border-[var(--color-error)]',
      'focus:border-[var(--color-error)]'
    ] : [];

    const resizeClasses = {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize'
    };

    const widthClasses = fullWidth ? 'w-full' : '';

    const classes = [
      ...baseClasses,
      ...errorClasses,
      resizeClasses[resize],
      widthClasses,
      className
    ].filter(Boolean).join(' ');

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label 
            htmlFor={textareaId}
            className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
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

Textarea.displayName = 'Textarea';

export default Textarea;