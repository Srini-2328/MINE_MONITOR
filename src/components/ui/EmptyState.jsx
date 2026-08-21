import React from 'react';

export default function EmptyState({
  icon,
  title = 'Nothing to show',
  subtitle = 'Try adjusting filters or check back shortly.',
  className = '',
}) {
  return (
    <div className={`py-12 text-center ${className}`}>
      <div className="w-20 h-20 mx-auto rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center">
        {icon || (
          <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16a1 1 0 001 1h1m-1-1a1 1 0 00-1 1" />
          </svg>
        )}
      </div>
      <div className="mt-4 text-slate-400 font-medium">{title}</div>
      <div className="mt-1 text-slate-500 text-sm">{subtitle}</div>
    </div>
  );
}

