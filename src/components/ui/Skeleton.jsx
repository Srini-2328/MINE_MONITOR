import React from 'react';

export function SkeletonBlock({ className = '' }) {
  return (
    <div
      className={`rounded-xl bg-slate-700/40 animate-skeleton-shimmer ${className}`}
      aria-hidden="true"
    />
  );
}

export function SkeletonRow({ className = '' }) {
  return (
    <div
      className={`flex items-center gap-4 rounded-xl border border-slate-700/40 p-3 bg-slate-800/20 animate-skeleton-shimmer ${className}`}
      aria-hidden="true"
    >
      <div className="w-10 h-10 rounded-lg bg-slate-700/60" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-2/3 bg-slate-700/60 rounded" />
        <div className="h-3 w-1/2 bg-slate-700/60 rounded" />
      </div>
    </div>
  );
}

export default function SkeletonPanel({ className = '' }) {
  return (
    <div className={`p-6 ${className}`} aria-hidden="true">
      <div className="h-6 w-1/3 bg-slate-700/60 rounded mb-4 animate-skeleton-shimmer" />
      <div className="h-4 w-2/3 bg-slate-700/60 rounded animate-skeleton-shimmer" />
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="h-28 bg-slate-700/60 rounded animate-skeleton-shimmer" />
        <div className="h-28 bg-slate-700/60 rounded animate-skeleton-shimmer" />
      </div>
    </div>
  );
}

