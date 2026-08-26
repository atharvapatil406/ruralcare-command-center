import React from 'react';

export type StatusVariant =
  | 'critical'
  | 'urgent'
  | 'available'
  | 'at_hospital'
  | 'maintenance'
  | 'default';

export interface StatusBadgeProps {
  label: string;
  variant?: StatusVariant;
  icon?: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  variant = 'default',
  icon,
  className = '',
}) => {
  const getStyles = () => {
    switch (variant) {
      case 'critical':
        return 'bg-error text-on-error uppercase tracking-wider font-label-md text-[10px] px-1.5 py-0.5 rounded';
      case 'urgent':
        return 'bg-amber-100 text-amber-800 border border-amber-200 font-label-md text-[10px] px-1.5 py-0.5 rounded uppercase tracking-wider';
      case 'available':
        return 'bg-secondary-container text-on-secondary-container font-label-md text-[10px] px-2 py-0.5 rounded-full';
      case 'at_hospital':
        return 'bg-surface-variant text-on-surface-variant font-label-md text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider';
      case 'maintenance':
        return 'bg-outline-variant/30 text-on-surface-variant font-label-md text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider';
      default:
        return 'bg-surface-container-high text-on-surface-variant font-label-md text-[10px] px-2 py-0.5 rounded';
    }
  };

  return (
    <span className={`inline-flex items-center gap-1 font-semibold ${getStyles()} ${className}`}>
      {icon && <span className="material-symbols-outlined text-[12px]">{icon}</span>}
      {label}
    </span>
  );
};
