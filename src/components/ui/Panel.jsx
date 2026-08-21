import React from 'react';

export default function Panel({ children, className = '' }) {
  return (
    <div
      className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 ${className}`}
    >
      {children}
    </div>
  );
}

