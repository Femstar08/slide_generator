import React from 'react';
import Card, { CardProps } from './Card';

export interface GlassCardProps extends Omit<CardProps, 'variant'> {
  hover?: boolean;
  glow?: boolean;
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ hover = true, glow = false, className = '', children, ...props }, ref) => {
    const hoverClasses = hover ? 'hover-lift' : '';
    const glowClasses = glow ? 'hover-glow' : '';

    const classes = [
      hoverClasses,
      glowClasses,
      className
    ].filter(Boolean).join(' ');

    return (
      <Card
        ref={ref}
        variant="glass"
        className={classes}
        {...props}
      >
        {children}
      </Card>
    );
  }
);

GlassCard.displayName = 'GlassCard';

export default GlassCard;