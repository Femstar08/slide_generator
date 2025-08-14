import React from 'react';

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: 'row' | 'column';
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  wrap?: boolean;
  children: React.ReactNode;
}

const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  ({ 
    direction = 'column', 
    gap = 'md', 
    align = 'stretch', 
    justify = 'start',
    wrap = false,
    className = '', 
    children, 
    ...props 
  }, ref) => {
    const baseClasses = ['flex'];

    const directionClasses = direction === 'row' ? 'flex-row' : 'flex-col';
    const gapClasses = `gap-${gap}`;
    const wrapClasses = wrap ? 'flex-wrap' : '';

    const alignClasses = {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch'
    };

    const justifyClasses = {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
      around: 'justify-around',
      evenly: 'justify-evenly'
    };

    const classes = [
      ...baseClasses,
      directionClasses,
      gapClasses,
      wrapClasses,
      alignClasses[align],
      justifyClasses[justify],
      className
    ].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

Stack.displayName = 'Stack';

export default Stack;