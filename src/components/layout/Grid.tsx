import React from 'react';

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  responsive?: {
    sm?: 1 | 2 | 3 | 4 | 6 | 12;
    md?: 1 | 2 | 3 | 4 | 6 | 12;
    lg?: 1 | 2 | 3 | 4 | 6 | 12;
  };
  children: React.ReactNode;
}

const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ 
    cols = 1, 
    gap = 'md', 
    responsive, 
    className = '', 
    children, 
    ...props 
  }, ref) => {
    const baseClasses = ['grid'];

    // Base columns
    const colClasses = `grid-cols-${cols}`;

    // Gap classes
    const gapClasses = `gap-${gap}`;

    // Responsive classes
    const responsiveClasses = [];
    if (responsive?.sm) responsiveClasses.push(`sm:grid-cols-${responsive.sm}`);
    if (responsive?.md) responsiveClasses.push(`md:grid-cols-${responsive.md}`);
    if (responsive?.lg) responsiveClasses.push(`lg:grid-cols-${responsive.lg}`);

    const classes = [
      ...baseClasses,
      colClasses,
      gapClasses,
      ...responsiveClasses,
      className
    ].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

Grid.displayName = 'Grid';

export default Grid;