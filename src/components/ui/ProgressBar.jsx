import React from 'react';

export default function ProgressBar({ value = 0, label = '' }) {
  const v = typeof value === 'number' ? value : Number(value);
  const pct = Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : 0;

  return (
    <div className="mt-3">
      {label ? <div className="text-slate-400 text-xs mb-1">{label}</div> : null}
      <div className="h-2 w-full bg-slate-700/60 rounded-full overflow-hidden">
        <div
          className="h-full bg-white/80 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

