import React from 'react';

export default function LiveIndicator({
  live = false,
  labelLive = 'LIVE',
  label = 'Syncing...',
  className = '',
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`} aria-live="polite">
      <span
        className={
          `inline-flex items-center justify-center w-2.5 h-2.5 rounded-full ` +
          (live
            ? 'bg-emerald-500 animate-pulse'
            : 'bg-amber-500/90')
        }
      />
      <span className={`text-sm font-semibold ${live ? 'text-emerald-200' : 'text-amber-200'}`}>
        {live ? labelLive : label}
      </span>
    </div>
  );
}

