import React from 'react';

export interface ProgressBarProps {
  value: number; // 0-100
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'gradient';
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  size = 'md',
  variant = 'gradient',
  showLabel = false,
  label,
  animated = false
}) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };

  const barClasses = variant === 'gradient' 
    ? 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]'
    : 'bg-[var(--color-primary)]';

  const animationClasses = animated ? 'transition-all duration-500 ease-out' : '';

  return (
    <div className="w-full">
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-[var(--color-text-secondary)]">
            {label || 'Progress'}
          </span>
          {showLabel && (
            <span className="text-sm font-medium text-[var(--color-text-secondary)]">
              {Math.round(clampedValue)}%
            </span>
          )}
        </div>
      )}
      
      <div className={`
        w-full bg-[var(--glass-surface)] rounded-full overflow-hidden
        ${sizeClasses[size]}
      `}>
        <div
          className={`
            h-full rounded-full ${barClasses} ${animationClasses}
            ${animated ? 'animate-pulse' : ''}
          `}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;