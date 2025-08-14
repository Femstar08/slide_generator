import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ 
    variant = 'default', 
    padding = 'md', 
    className = '', 
    children, 
    ...props 
  }, ref) => {
    const baseClasses = [
      'rounded-lg transition-standard'
    ];

    const variantClasses = {
      default: [
        'bg-[var(--color-surface-solid)]',
        'border border-[var(--color-border)]',
        'shadow-2'
      ],
      glass: [
        'glass-surface',
        'shadow-glass'
      ],
      elevated: [
        'bg-[var(--color-surface-solid)]',
        'shadow-3 hover:shadow-4',
        'hover-lift'
      ]
    };

    const paddingClasses = {
      none: '',
      sm: 'p-sm',
      md: 'p-md',
      lg: 'p-lg',
      xl: 'p-xl'
    };

    const classes = [
      ...baseClasses,
      ...variantClasses[variant],
      paddingClasses[padding],
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        ref={ref}
        className={classes}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;