import React from 'react';

interface ProgressBarProps {
  progress: number; // 0 to 100
  colorClass?: string;
  heightClass?: string;
  showPercentText?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  colorClass = 'bg-accent-blue',
  heightClass = 'h-2',
  showPercentText = false,
}) => {
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full flex items-center gap-3">
      <div className={`w-full bg-bg-border rounded-full overflow-hidden ${heightClass}`}>
        <div
          className={`${colorClass} ${heightClass} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showPercentText && (
        <span className="text-xs font-mono font-medium text-gray-400 min-w-[36px]">
          {clamped}%
        </span>
      )}
    </div>
  );
};
