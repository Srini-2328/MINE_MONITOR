import React from 'react';

const STATUS_STYLES = {
  loading: 'bg-amber-500/20 text-amber-200 border border-amber-500/30',
  resting: 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30',
  travelling: 'bg-purple-500/20 text-purple-200 border border-purple-500/30',
  unknown: 'bg-blue-500/20 text-blue-200 border border-blue-500/30',
  online: 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30',
  offline: 'bg-red-500/20 text-red-200 border border-red-500/30',
};

function normalize(status) {
  const s = (status || '').toString().toLowerCase();
  if (!s) return 'unknown';
  return s;
}

export default function StatusBadge({ status, className = '', prefix = '' }) {
  const key = normalize(status);
  const cls = STATUS_STYLES[key] || STATUS_STYLES.unknown;
  const text = `${prefix}${(status || '').toString().charAt(0).toUpperCase() + (status || '').toString().slice(1)}`.trim();
  const fallbackText = key === 'unknown' ? 'Unknown' : status;

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${cls} ${className}`}>
      {text || fallbackText}
    </span>
  );
}

