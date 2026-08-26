import React from 'react';

export interface MetricCardProps {
  label: string;
  value: string | number;
  changeText?: string;
  changeIcon?: string;
  changeColorClass?: string;
  icon: string;
  iconFill?: boolean;
  iconColorClass?: string;
  bottomBarColorClass?: string;
  progressValue?: number;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  changeText,
  changeIcon,
  changeColorClass = 'text-on-surface-variant',
  icon,
  iconFill = false,
  iconColorClass = 'text-primary',
  bottomBarColorClass,
  progressValue,
}) => {
  return (
    <div className="bg-surface rounded-lg border border-outline-variant p-4 flex flex-col gap-1 relative overflow-hidden group hover:border-secondary transition-colors cursor-default">
      <div className="flex justify-between items-start">
        <span className="font-label-md text-label-md text-on-surface-variant">
          {label}
        </span>
        <span
          className={`material-symbols-outlined text-lg ${iconColorClass}`}
          style={iconFill ? { fontVariationSettings: "'FILL' 1" } : undefined}
        >
          {icon}
        </span>
      </div>
      <div className="flex items-baseline gap-2 mt-1">
        <span className="font-headline-lg text-headline-lg text-on-surface">
          {value}
        </span>
        {changeText && (
          <span className={`font-label-md text-label-md flex items-center ${changeColorClass}`}>
            {changeIcon && (
              <span className="material-symbols-outlined text-xs mr-0.5">
                {changeIcon}
              </span>
            )}
            {changeText}
          </span>
        )}
      </div>

      {progressValue !== undefined && (
        <div className="w-full bg-surface-container-highest rounded-full h-1.5 mt-2">
          <div
            className="bg-secondary h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${progressValue}%` }}
          ></div>
        </div>
      )}

      {bottomBarColorClass && (
        <div className={`absolute bottom-0 left-0 h-1 w-full ${bottomBarColorClass}`}></div>
      )}
    </div>
  );
};
